from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from .. import models, schemas, auth
from ..database import get_db

router = APIRouter(prefix="/api/cart", tags=["cart"])


def _build_summary(db: Session, user_id: int) -> schemas.CartSummary:
    items = db.query(models.CartItem).filter(models.CartItem.user_id == user_id).all()
    subtotal = sum(item.product.price * item.quantity for item in items)
    item_count = sum(item.quantity for item in items)
    return schemas.CartSummary(items=items, subtotal=round(subtotal, 2), item_count=item_count)


@router.get("", response_model=schemas.CartSummary)
def get_cart(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    return _build_summary(db, current_user.id)


@router.post("", response_model=schemas.CartSummary)
def add_to_cart(
    item_in: schemas.CartItemCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    product = db.query(models.Product).filter(models.Product.id == item_in.product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    existing = (
        db.query(models.CartItem)
        .filter(
            models.CartItem.user_id == current_user.id,
            models.CartItem.product_id == item_in.product_id,
            models.CartItem.size == item_in.size,
        )
        .first()
    )
    if existing:
        existing.quantity += item_in.quantity
    else:
        db.add(
            models.CartItem(
                user_id=current_user.id,
                product_id=item_in.product_id,
                size=item_in.size,
                quantity=item_in.quantity,
            )
        )
    db.commit()
    return _build_summary(db, current_user.id)


@router.put("/{item_id}", response_model=schemas.CartSummary)
def update_cart_item(
    item_id: int,
    item_in: schemas.CartItemUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    item = (
        db.query(models.CartItem)
        .filter(models.CartItem.id == item_id, models.CartItem.user_id == current_user.id)
        .first()
    )
    if not item:
        raise HTTPException(status_code=404, detail="Cart item not found")

    if item_in.quantity <= 0:
        db.delete(item)
    else:
        item.quantity = item_in.quantity
    db.commit()
    return _build_summary(db, current_user.id)


@router.delete("/{item_id}", response_model=schemas.CartSummary)
def remove_cart_item(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    item = (
        db.query(models.CartItem)
        .filter(models.CartItem.id == item_id, models.CartItem.user_id == current_user.id)
        .first()
    )
    if not item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    db.delete(item)
    db.commit()
    return _build_summary(db, current_user.id)
