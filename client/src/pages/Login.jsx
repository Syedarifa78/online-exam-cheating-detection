import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [adminKey, setAdminKey] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    // Demo-only hardcoded admin key
    if (adminKey.trim() === "admin-secret-key") {
      navigate("/dashboard");
    } else {
      alert("Invalid admin key");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div style={{ width: "350px" }}>
        <h2 style={{ textAlign: "center" }}>Admin Login</h2>

        <input
          type="password"
          placeholder="Enter Admin Key"
          value={adminKey}
          onChange={(e) => setAdminKey(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
            boxSizing: "border-box",
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
