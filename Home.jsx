import { Link } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";

function Home() {
  const { products, loading, error } = useProducts();
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="hero">
        <h1>Welcome to React Shop</h1>
        <p>Find great products at great prices.</p>
        <Link to="/products" className="btn btn-light">Shop Now</Link>
      </section>

      <h2 className="title">Featured Products</h2>
      {loading && <p className="center">Loading...</p>}
      {error && <p className="error center">{error}</p>}
      <div className="grid">
        {featured.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}

export default Home;
