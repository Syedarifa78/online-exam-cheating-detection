import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div style={{ display: "flex" }}>
      <div
        style={{
          width: "200px",
          background: "#1f2937",
          color: "#fff",
          padding: "20px",
          minHeight: "100vh",
        }}
      >
        <h3>Admin Panel</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>
            <Link to="/dashboard" style={{ color: "#fff" }}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/analysis" style={{ color: "#fff" }}>
              Student Analysis
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
