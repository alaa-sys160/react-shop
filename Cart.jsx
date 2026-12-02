import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { clearCart } from "../store/cartSlice";
import CartItem from "../components/CartItem";
import CheckoutForm from "../components/CheckoutForm";

function Cart() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [ordered, setOrdered] = useState("");

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleOrder = (form) => {
    setOrdered(`Thank you for your order, ${form.name}!`);
    dispatch(clearCart());
  };

  if (items.length === 0) {
    return (
      <div className="center">
        <h2 className="title">Your Cart</h2>
        {ordered && <p className="success">{ordered}</p>}
        <p>Your cart is empty.</p>
        <Link to="/products" className="btn">Browse Products</Link>
      </div>
    );
  }

  return (
    <>
      <h2 className="title">Your Cart</h2>
      <div className="cart-layout">
        <div>
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          <h3 className="total">Total: ${total.toFixed(2)}</h3>
          <button className="btn btn-danger" onClick={() => dispatch(clearCart())}>
            Clear Cart
          </button>
        </div>
        <CheckoutForm onSubmit={handleOrder} />
      </div>
    </>
  );
}

export default Cart;
