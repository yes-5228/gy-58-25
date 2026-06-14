from app.data.store import store
from app.models.domain import Coach


def list_coaches() -> list[Coach]:
    return list(store.coaches.values())
