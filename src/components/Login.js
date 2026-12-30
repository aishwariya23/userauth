import { useNavigate } from "react-router-dom";
import { useUserAuth } from "../context/UserAuthContext";

function Login() {

  const { googleSignIn } = useUserAuth();
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();

      console.log("Google login successful");

      navigate("/home");
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div>
      <h1>Firebase Auth Login</h1>

      <button onClick={handleGoogleSignIn}>
        Sign in with Google
      </button>
    </div>
  );
}

export default Login;