import { useState } from "react";
import Message from "../components/Message";
import { useAuth } from "../context/AuthContext";
import api, { API_URL } from "../services/api";

const ProfilePage = () => {
  const { user, saveUser } = useAuth();
  const [formData, setFormData] = useState({ name: user.name, phone: user.phone || "", address: user.address || "" });
  const [passwordData, setPasswordData] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (event) => setFormData({ ...formData, [event.target.name]: event.target.value });
  const handlePasswordChange = (event) => setPasswordData({ ...passwordData, [event.target.name]: event.target.value });
  const handleSubmit = async (event) => {
    event.preventDefault();
    try { const response = await api.put("/users/profile", formData); saveUser(response.data.data); setMessage(response.data.message); }
    catch (requestError) { setError(requestError.response?.data?.message || "Update failed"); }
  };
  const handleImage = async (event) => {
    const data = new FormData(); data.append("image", event.target.files[0]);
    try { const response = await api.put("/users/profile/image", data); saveUser(response.data.data); setMessage(response.data.message); }
    catch (requestError) { setError(requestError.response?.data?.message || "Upload failed"); }
  };
  const handlePassword = async (event) => {
    event.preventDefault();
    try { const response = await api.put("/users/change-password", passwordData); setMessage(response.data.message); setPasswordData({ currentPassword: "", newPassword: "" }); }
    catch (requestError) { setError(requestError.response?.data?.message || "Password change failed"); }
  };

  return <main className="page container profile-page"><div className="page-title"><p className="eyebrow">Your account</p><h1>Profile settings</h1></div><Message message={message} /><Message message={error} type="error" /><div className="profile-grid"><aside className="profile-summary"><div className="avatar">{user.profileImage ? <img src={`${API_URL}${user.profileImage}`} alt={user.name} /> : user.name.charAt(0)}</div><h2>{user.name}</h2><p>{user.email}</p><span className="role">{user.role}</span><label className="button button-ghost upload-button">Change photo<input type="file" accept="image/*" onChange={handleImage} /></label></aside><section className="settings"><form className="panel-form" onSubmit={handleSubmit}><h2>Personal information</h2><label>Name<input name="name" value={formData.name} onChange={handleChange} required /></label><label>Phone<input name="phone" value={formData.phone} onChange={handleChange} /></label><label>Address<textarea name="address" value={formData.address} onChange={handleChange} /></label><button className="button">Save changes</button></form><form className="panel-form" onSubmit={handlePassword}><h2>Change password</h2><label>Current password<input type="password" name="currentPassword" value={passwordData.currentPassword} onChange={handlePasswordChange} required /></label><label>New password<input type="password" name="newPassword" minLength="6" value={passwordData.newPassword} onChange={handlePasswordChange} required /></label><button className="button button-dark">Update password</button></form></section></div></main>;
};
export default ProfilePage;

