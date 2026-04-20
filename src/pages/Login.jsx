import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Login</h2>
      <button onClick={() => navigate("/dashboard")}>
        Enter
      </button>
    </div>
  );
}

export default Login;