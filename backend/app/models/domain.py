from pydantic import BaseModel, Field


class Court(BaseModel):
    id: int
    name: str
    surface: str
    indoor: bool = True


class Member(BaseModel):
    id: int
    name: str
    level: str
    discount_rate: float = Field(ge=0.0, le=1.0)
    phone: str = ""


class TimeSlot(BaseModel):
    id: int
    court_id: int
    date: str
    label: str
    price: float
    status: str = "available"


class Coach(BaseModel):
    id: int
    name: str
    level: str
    hourly_rate: float
    phone: str = ""


class Booking(BaseModel):
    id: int
    slot_id: int
    court_id: int
    member_id: int
    member_name: str
    contact_name: str
    court_fee: float
    coach_id: int | None = None
    coach_name: str | None = None
    coach_fee: float = 0.0
    original_amount: float
    discount_rate: float
    payable_amount: float
    status: str = "pending"
    created_at: str
