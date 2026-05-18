from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from datetime import date
from database import get_db
from models import Reservation
from schemas import ReservationCreate, ReservationOut
import os

router = APIRouter(prefix="/api/admin", tags=["admin"])

def verify_admin(x_admin_password: str = Header(...)):
    if x_admin_password != os.getenv("ADMIN_PASSWORD"):
        raise HTTPException(status_code=401, detail="Nieprawidłowe hasło")

@router.get("/reservations", response_model=list[ReservationOut])
def list_reservations(db: Session = Depends(get_db), _=Depends(verify_admin)):
    return db.query(Reservation).order_by(Reservation.check_in).all()

@router.delete("/reservations/{reservation_id}")
def cancel_reservation(reservation_id: int, db: Session = Depends(get_db), _=Depends(verify_admin)):
    r = db.query(Reservation).filter(Reservation.id == reservation_id).first()
    if not r:
        raise HTTPException(status_code=404, detail="Rezerwacja nie znaleziona")
    r.status = "cancelled"
    db.commit()
    return {"ok": True, "id": reservation_id}

@router.post("/reservations/{reservation_id}/confirm", response_model=ReservationOut)
def confirm_reservation(reservation_id: int, db: Session = Depends(get_db), _=Depends(verify_admin)):
    reservation = db.query(Reservation).filter(Reservation.id == reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Rezerwacja nie znaleziona")

    if reservation.status == "cancelled":
        raise HTTPException(status_code=400, detail="Nie mozna potwierdzic anulowanej rezerwacji")

    conflict = db.query(Reservation).filter(
        Reservation.id != reservation_id,
        Reservation.status == "confirmed",
        Reservation.check_in < reservation.check_out,
        Reservation.check_out > reservation.check_in,
    ).first()

    if conflict:
        raise HTTPException(status_code=409, detail="Termin koliduje z inna potwierdzona rezerwacja")

    reservation.status = "confirmed"
    db.commit()
    db.refresh(reservation)
    return reservation

@router.post("/reservations", response_model=ReservationOut)
def add_reservation(data: ReservationCreate, db: Session = Depends(get_db), _=Depends(verify_admin)):
    if data.check_out <= data.check_in:
        raise HTTPException(status_code=400, detail="Data wyjazdu musi być po dacie przyjazdu")

    conflict = db.query(Reservation).filter(
        Reservation.status == "confirmed",
        Reservation.check_in < data.check_out,
        Reservation.check_out > data.check_in,
    ).first()

    if conflict:
        raise HTTPException(status_code=409, detail="Wybrany termin jest już zajęty")

    r = Reservation(**data.model_dump(), status="confirmed")
    db.add(r)
    db.commit()
    db.refresh(r)
    return r
