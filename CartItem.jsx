import { useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "../store/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item card">
      <img src={item.image} alt={item.title} />
      <div className="cart-info">
        <h4>{item.title}</h4>
        <p className="price">${item.price.toFixed(2)}</p>
        <div className="qty">
          <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
        </div>
      </div>
      <button className="btn btn-danger" onClick={() => dispatch(removeFromCart(item.id))}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;
