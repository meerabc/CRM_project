import { useNavigate, useLocation } from "react-router-dom";
import AuthForm from "@/components/auth/AuthForm";

const Auth = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Determine initial mode based on route
  const getInitialMode = (): "login" | "signup" => {
    if (location.pathname === "/signup") {
      return "signup";
    }
    return "login";
  };

  const handleSuccess = () => {
    // Navigate to dashboard after successful authentication
    navigate("/demo-login");
  };

  return <AuthForm mode={getInitialMode()} onSuccess={handleSuccess} />;
};

export default Auth;

