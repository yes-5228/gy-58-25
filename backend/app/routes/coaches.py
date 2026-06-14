from fastapi import APIRouter

from app.models.domain import Coach
from app.services import coaches as coach_service

router = APIRouter(tags=["coaches"])


@router.get("/coaches", response_model=list[Coach])
def list_coaches() -> list[Coach]:
    return coach_service.list_coaches()
