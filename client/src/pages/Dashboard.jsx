import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Online Exam Cheating Detection</h1>

      <p>
        Graph-based similarity analysis to detect suspicious student behavior
      </p>

      <button
        onClick={() => navigate("/analysis")}
        style={{ padding: "10px 20px", cursor: "pointer" }}
      >
        Start Exam Analysis
      </button>
    </div>
  );
};

export default Dashboard;
