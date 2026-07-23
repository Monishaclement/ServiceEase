import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Message from "../components/Message";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => setFormData({ ...formData, [event.target.name]: event.target.value });
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/auth/register", formData);
      login(response.data.data);
      navigate("/services");
    } catch (requestError) { setError(requestError.response?.data?.message || "Registration failed"); }
  };

  return <main className="auth-page"><form className="form-card" onSubmit={handleSubmit}><p className="eyebrow">Join ServiceEase</p><h1>Create your account</h1><p>Good local help is only a few clicks away.</p><Message message={error} type="error" /><label>Full name<input name="name" value={formData.name} onChange={handleChange} required /></label><label>Email<input type="email" name="email" value={formData.email} onChange={handleChange} required /></label><label>Phone<input name="phone" value={formData.phone} onChange={handleChange} /></label><label>Password<input type="password" name="password" minLength="6" value={formData.password} onChange={handleChange} required /></label><button className="button button-full">Create account</button><p className="form-footer">Already registered? <Link to="/login">Sign in</Link></p></form></main>;
};
export default RegisterPage;

