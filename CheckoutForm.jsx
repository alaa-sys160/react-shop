import { useState } from "react";

function CheckoutForm({ onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.address.trim()) {
      setError("All fields are required.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Email must contain @.");
      return;
    }
    setError("");
    onSubmit(form);
    setForm({ name: "", email: "", address: "" });
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h3>Checkout</h3>
      <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <textarea name="address" rows="3" placeholder="Address" value={form.address} onChange={handleChange} />
      {error && <p className="error">{error}</p>}
      <button type="submit" className="btn">Place Order</button>
    </form>
  );
}

export default CheckoutForm;
