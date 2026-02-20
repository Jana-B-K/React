import { useState } from "react";
import './LoginPage.css';
import { Link, useNavigate } from "react-router-dom";
import SignUp from "./SignUpPage";
import { loginApi } from "../api/authService";
import { useAuth } from "../context/AuthContext";
interface LoginForm {
  email: string;
  password: string;
}

export default function Login(){
  const navigate = useNavigate();
  const {login} = useAuth();
  const [formData, setFormData] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit =async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await loginApi(formData);
      const token = result.data.access_token;

      login(token);
      navigate("/dashboard");

    } catch (error: any) {
      console.log("Login failed:", error.response?.data);
    }
  };

  return (
    <div className="login-form-container">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="email"
          placeholder="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
      </form>
      <p><Link to={"/register"}>SignUp</Link></p>
    </div>
  );
}