from app.models.domain import Coach, Member, TimeSlot


def calculate_payable(
    slot: TimeSlot,
    member: Member,
    coach: Coach | None = None,
) -> tuple[float, float, float, float]:
    court_fee = round(slot.price, 2)
    coach_fee = round(coach.hourly_rate * 2, 2) if coach else 0.0
    original = round(court_fee + coach_fee, 2)
    discount = member.discount_rate
    payable = round(original * discount, 2)
    return court_fee, coach_fee, original, discount, payable
