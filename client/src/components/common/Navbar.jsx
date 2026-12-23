import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        padding: "15px 30px",
        background: "#222",
        display: "flex",
        gap: "20px"
      }}
    >
      <Link style={linkStyle} to="/">
        Dashboard
      </Link>

      <Link style={linkStyle} to="/analysis">
        Exam Analysis
      </Link>

      <Link style={linkStyle} to="/students">
        Student Reports
      </Link>
    </nav>
  );
}

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: "bold"
};

export default Navbar;
