import { useEffect, useContext } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function LoginSuccess() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  useEffect(() => {
    const token = params.get("token");

    if (token) {
      login(token);
      navigate("/dashboard");
    }
  }, []);

  return <div>Autenticando...</div>;
}
