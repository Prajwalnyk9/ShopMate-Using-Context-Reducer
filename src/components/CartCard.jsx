import { useCart } from "../context/CartContext";
import "./CartCard.css";

export const CartCard = ({ product }) => {
  const { name, image, price } = product;
  const { removeFromCart, cartList } = useCart();

  console.log(cartList);

  return (
    <div className="cartCard">
      <img src={image} alt={name} />
      <p className="productName">{name}</p>
      <p className="productPrice">${price}</p>
      <button className="button" onClick={() => removeFromCart(product)}>
        Remove
      </button>
    </div>
  );
};
