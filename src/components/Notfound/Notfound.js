/**
 * Notfound.js — Improved
 *
 * Changes:
 * 1. Added a proper 404 page with a link back to home
 *    (original was just a bare <h1> with no navigation)
 * 2. Uses semantic <main> element
 */

import { Link } from "react-router-dom";
import Button from "react-bootstrap/Button";

function Notfound() {
  return (
    <main className="text-center py-5">
      <h1 className="display-1 fw-bold text-warning">404</h1>
      <h2 className="mb-3">Page Not Found</h2>
      <p className="text-muted mb-4">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/">
        <Button variant="warning">← Back to Home</Button>
      </Link>
    </main>
  );
}

export default Notfound;