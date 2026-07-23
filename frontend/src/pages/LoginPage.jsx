import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Message from "../components/Message";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => setFormData({ ...formData, [event.target.name]: event.target.value });
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/auth/login", formData);
      setMessage(response.data.message);
      login(response.data.data);
      navigate(response.data.data.user.role === "admin" ? "/admin" : "/services");
    } catch (requestError) { setError(requestError.response?.data?.message || "Login failed"); }
  };

  return <main className="auth-page"><form className="form-card" onSubmit={handleSubmit}><p className="eyebrow">Welcome back</p><h1>Sign in to ServiceEase</h1><p>Manage your bookings and find trusted local help.</p><Message message={message} /><Message message={error} type="error" /><label>Email<input type="email" name="email" value={formData.email} onChange={handleChange} required /></label><label>Password<input type="password" name="password" value={formData.password} onChange={handleChange} required /></label><button className="button button-full">Sign in</button><p className="form-footer">New here? <Link to="/register">Create an account</Link></p></form></main>;
};
export default LoginPage;

