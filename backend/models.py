from sqlalchemy import Column, Integer, String, Date, DateTime
from sqlalchemy.sql import func
from database import Base

class Reservation(Base):
    __tablename__ = "reservations"

    id         = Column(Integer, primary_key=True, index=True)
    name       = Column(String, nullable=False)
    email      = Column(String, nullable=False)
    phone      = Column(String, nullable=True)
    guests     = Column(Integer, nullable=False, default=1)
    check_in   = Column(Date, nullable=False)
    check_out  = Column(Date, nullable=False)
    status     = Column(String, nullable=False, default="pending")  # pending / confirmed / cancelled
    created_at = Column(DateTime(timezone=True), server_default=func.now())
