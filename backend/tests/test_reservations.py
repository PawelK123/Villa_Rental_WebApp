import pytest

# ── Dane testowe ───────────────────────────────────────────────
VALID = {
    "name": "Jan Kowalski",
    "email": "jan@test.com",
    "phone": "+48500000000",
    "guests": 2,
    "check_in": "2025-06-10",
    "check_out": "2025-06-15",
}


# ── POST /api/reservations ─────────────────────────────────────

def test_create_reservation_success(client):
    res = client.post("/api/reservations", json=VALID)
    assert res.status_code == 200
    data = res.json()
    assert data["name"] == "Jan Kowalski"
    assert data["check_in"] == "2025-06-10"
    assert data["status"] == "confirmed"


def test_create_reservation_conflict(client):
    # Pierwsza rezerwacja — powinna przejść
    client.post("/api/reservations", json=VALID)

    # Ta sama rezerwacja — konflikt dat
    res = client.post("/api/reservations", json=VALID)
    assert res.status_code == 409
    assert "zajęty" in res.json()["detail"]


def test_create_reservation_overlapping_dates(client):
    # Pierwsza rezerwacja 10-15 czerwca
    client.post("/api/reservations", json=VALID)

    # Nachodzące daty 12-18 czerwca
    overlap = {**VALID, "check_in": "2025-06-12", "check_out": "2025-06-18"}
    res = client.post("/api/reservations", json=overlap)
    assert res.status_code == 409


def test_create_reservation_adjacent_dates_allowed(client):
    # Rezerwacja kończy się 15 — następna zaczyna się 15, nie powinno być konfliktu
    client.post("/api/reservations", json=VALID)

    next_stay = {**VALID, "check_in": "2025-06-15", "check_out": "2025-06-20"}
    res = client.post("/api/reservations", json=next_stay)
    assert res.status_code == 200


def test_create_reservation_checkout_before_checkin(client):
    bad = {**VALID, "check_in": "2025-06-15", "check_out": "2025-06-10"}
    res = client.post("/api/reservations", json=bad)
    assert res.status_code == 422
    assert "wyjazdu" in str(res.json()["detail"])


def test_create_reservation_same_day(client):
    bad = {**VALID, "check_in": "2025-06-10", "check_out": "2025-06-10"}
    res = client.post("/api/reservations", json=bad)
    assert res.status_code == 422


def test_create_reservation_missing_name(client):
    bad = {**VALID, "name": ""}
    res = client.post("/api/reservations", json=bad)
    assert res.status_code in [400, 422]


def test_create_reservation_invalid_email(client):
    bad = {**VALID, "email": "nie-to-email"}
    res = client.post("/api/reservations", json=bad)
    assert res.status_code == 422


def test_create_reservation_invalid_phone_takes_priority_over_conflict(client):
    # Najpierw poprawna rezerwacja, by wymusić potencjalny konflikt dat
    client.post("/api/reservations", json=VALID)

    # Numer telefonu niepoprawny (za dużo cyfr) musi zwrócić błąd telefonu
    bad_phone = {**VALID, "phone": "12345678901234567890"}
    res = client.post("/api/reservations", json=bad_phone)
    assert res.status_code == 422
    assert "Numer telefonu jest niepoprawny" in str(res.json()["detail"])


def test_create_reservation_missing_fields(client):
    res = client.post("/api/reservations", json={"name": "Jan"})
    assert res.status_code == 422


# ── GET /api/availability ──────────────────────────────────────

def test_availability_empty_month(client):
    res = client.get("/api/availability?month=2025-06")
    assert res.status_code == 200
    assert res.json()["booked_dates"] == []


def test_availability_shows_booked_dates(client):
    client.post("/api/reservations", json=VALID)  # 10-15 czerwca

    res = client.get("/api/availability?month=2025-06")
    booked = res.json()["booked_dates"]

    # Dni 10, 11, 12, 13, 14 powinny być zajęte (check_out = 15 jest wolny)
    assert "2025-06-10" in booked
    assert "2025-06-14" in booked
    assert "2025-06-15" not in booked  # dzień wyjazdu jest wolny


def test_availability_different_month(client):
    client.post("/api/reservations", json=VALID)  # czerwiec

    res = client.get("/api/availability?month=2025-07")
    assert res.json()["booked_dates"] == []


def test_availability_invalid_format(client):
    res = client.get("/api/availability?month=2025-6")
    # Powinien zwrócić błąd lub pustą listę — nie crashować
    assert res.status_code in [200, 400]


def test_availability_december(client):
    # Edge case — grudzień, sprawdzamy czy nie crashuje przy mon=12
    december = {**VALID, "check_in": "2025-12-20", "check_out": "2025-12-27"}
    client.post("/api/reservations", json=december)

    res = client.get("/api/availability?month=2025-12")
    assert res.status_code == 200
    booked = res.json()["booked_dates"]
    assert "2025-12-20" in booked
    assert "2025-12-26" in booked
    assert "2025-12-27" not in booked  # dzień wyjazdu wolny


def test_availability_reservation_spanning_months(client):
    # Rezerwacja która przechodzi przez koniec miesiąca
    span = {**VALID, "check_in": "2025-06-28", "check_out": "2025-07-03"}
    client.post("/api/reservations", json=span)

    # Czerwiec — tylko dni 28, 29, 30
    june = client.get("/api/availability?month=2025-06").json()["booked_dates"]
    assert "2025-06-28" in june
    assert "2025-06-30" in june

    # Lipiec — dni 1, 2 (nie 3 — to check_out)
    july = client.get("/api/availability?month=2025-07").json()["booked_dates"]
    assert "2025-07-01" in july
    assert "2025-07-02" in july
    assert "2025-07-03" not in july