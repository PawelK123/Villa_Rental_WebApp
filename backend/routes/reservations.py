from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import date, timedelta
from database import get_db
from models import Reservation
from schemas import ReservationCreate, ReservationOut

router = APIRouter(prefix="/api", tags=["reservations"])


@router.get("/availability")
def get_availability(month: str, db: Session = Depends(get_db)):
    try:
        year, mon = map(int, month.split("-"))
    except ValueError:
        raise HTTPException(status_code=400, detail="Format miesiąca: YYYY-MM")

    first = date(year, mon, 1)
    last = date(year + 1, 1, 1) if mon == 12 else date(year, mon + 1, 1)

    reservations = db.query(Reservation).filter(
        Reservation.status == "confirmed",
        Reservation.check_in < last,
        Reservation.check_out > first,
    ).all()

    booked_dates = set()
    for r in reservations:
        d = max(r.check_in, first)
        while d < min(r.check_out, last):
            booked_dates.add(d.isoformat())
            d += timedelta(days=1)

    return {"month": month, "booked_dates": sorted(booked_dates)}


@router.post("/reservations", response_model=ReservationOut)
def create_reservation(data: ReservationCreate, db: Session = Depends(get_db)):
    conflict = db.query(Reservation).filter(
        Reservation.status == "confirmed",
        Reservation.check_in < data.check_out,
        Reservation.check_out > data.check_in,
    ).first()

    if conflict:
        raise HTTPException(status_code=409, detail="Wybrany termin jest już zajęty")

    reservation = Reservation(
        name=data.name,
        email=data.email,
        phone=data.phone,
        guests=data.guests,
        check_in=data.check_in,
        check_out=data.check_out,
        status="pending",
    )
    db.add(reservation)
    db.commit()
    db.refresh(reservation)
    return reservation
