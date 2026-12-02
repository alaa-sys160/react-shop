import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="center">
      <h2 className="title">404 - Page not found</h2>
      <Link to="/" className="btn">Go Home</Link>
    </div>
  );
}

export default NotFound;
