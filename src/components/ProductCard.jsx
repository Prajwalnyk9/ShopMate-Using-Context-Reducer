import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";
export const ProductCard = ({ product }) => {
  const { id, name, price, image } = product;
  const { cartList, addToCart, removeFromCart } = useCart();

  const [isInCart, setIsInCart] = useState(false);

  useEffect(() => {
    const ProductIsInCart = cartList.find((cartItem) => cartItem.id === id);
    if (ProductIsInCart) {
      setIsInCart(true);
    } else {
      setIsInCart(false);
    }
  }, [cartList, id]);

  console.log(cartList);
  return (
    <div className="productCard">
      <img src={image} alt={name} />
      <p className="name">{name}</p>
      <div className="action">
        <p>${price}</p>
        {isInCart ? (
          <button className="remove" onClick={() => removeFromCart(product)}>
            Remove
          </button>
        ) : (
          <button className="button" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};
