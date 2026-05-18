from datetime import date
import re
from email_validator import EmailNotValidError, validate_email
from pydantic import BaseModel, field_validator, model_validator

class ReservationCreate(BaseModel):
    name: str
    email: str
    phone: str | None = None
    guests: int = 1
    check_in: date
    check_out: date

    @field_validator('name')
    @classmethod
    def name_not_empty(cls, v):
        if not v.strip():
            raise ValueError('Imię nie może być puste')
        return v.strip()

    @field_validator('email')
    @classmethod
    def email_must_be_valid(cls, v):
        try:
            return validate_email(v, check_deliverability=False).normalized
        except EmailNotValidError:
            raise ValueError('Email jest niepoprawny')

    @field_validator('phone')
    @classmethod
    def phone_must_be_valid(cls, v):
        if v is None:
            return None

        phone = v.strip()
        if not phone:
            return None

        if not re.fullmatch(r'^[0-9+\-\s()]+$', phone):
            raise ValueError('Numer telefonu jest niepoprawny')

        digits_count = len(re.sub(r'\D', '', phone))
        if digits_count < 9 or digits_count > 15:
            raise ValueError('Numer telefonu jest niepoprawny')

        return phone

    @field_validator('guests')
    @classmethod
    def guests_must_be_in_range(cls, v):
        if v < 1 or v > 10:
            raise ValueError('Liczba gości jest niepoprawna')
        return v

    @model_validator(mode='after')
    def dates_must_be_valid(self):
        if self.check_out <= self.check_in:
            raise ValueError('Data wyjazdu musi być po dacie przyjazdu')
        return self

class ReservationOut(BaseModel):
    id: int
    name: str
    email: str
    phone: str | None = None
    guests: int
    check_in: date
    check_out: date
    status: str

    class Config:
        from_attributes = True
