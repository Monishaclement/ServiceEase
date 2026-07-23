import { useEffect, useState } from "react";
import Message from "../components/Message";
import api from "../services/api";

const emptyService = { title: "", description: "", category: "", price: "", providerName: "" };

const AdminDashboardPage = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [serviceForm, setServiceForm] = useState(emptyService);
  const [categoryName, setCategoryName] = useState("");
  const [editingService, setEditingService] = useState("");
  const [editingCategory, setEditingCategory] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      const responses = await Promise.all([api.get("/dashboard"), api.get("/users"), api.get("/services"), api.get("/categories"), api.get("/bookings"), api.get("/reviews")]);
      setStats(responses[0].data.data); setUsers(responses[1].data.data); setServices(responses[2].data.data);
      setCategories(responses[3].data.data); setBookings(responses[4].data.data); setReviews(responses[5].data.data);
    } catch (requestError) { setError(requestError.response?.data?.message || "Could not load admin data"); }
  };
  useEffect(() => { loadData(); }, []);

  const showSuccess = (text) => { setMessage(text); setError(""); loadData(); };
  const showError = (requestError) => { setError(requestError.response?.data?.message || "Action failed"); setMessage(""); };
  const handleServiceChange = (event) => setServiceForm({ ...serviceForm, [event.target.name]: event.target.value });
  const handleServiceSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = editingService ? await api.put(`/services/${editingService}`, serviceForm) : await api.post("/services", serviceForm);
      showSuccess(response.data.message); setServiceForm(emptyService); setEditingService("");
    } catch (requestError) { showError(requestError); }
  };
  const handleEditService = (service) => {
    setEditingService(service._id);
    setServiceForm({ title: service.title, description: service.description, category: service.category?._id, price: service.price, providerName: service.providerName });
  };
  const handleCategorySubmit = async (event) => {
    event.preventDefault();
    try {
      const response = editingCategory ? await api.put(`/categories/${editingCategory}`, { name: categoryName }) : await api.post("/categories", { name: categoryName });
      showSuccess(response.data.message); setCategoryName(""); setEditingCategory("");
    } catch (requestError) { showError(requestError); }
  };
  const handleDelete = async (path) => {
    if (!window.confirm("Delete this item? This action cannot be undone.")) return;
    try { const response = await api.delete(path); showSuccess(response.data.message); }
    catch (requestError) { showError(requestError); }
  };
  const handleStatus = async (booking, status) => {
    try { const response = await api.put(`/bookings/${booking._id}`, { status }); showSuccess(response.data.message); }
    catch (requestError) { showError(requestError); }
  };
  const handleRole = async (user) => {
    try { const response = await api.put(`/users/${user._id}`, { role: user.role === "admin" ? "user" : "admin" }); showSuccess(response.data.message); }
    catch (requestError) { showError(requestError); }
  };

  return (
    <main className="admin-page">
      <aside className="admin-sidebar"><div className="brand brand-light"><span>Service</span>Ease</div><p>Admin workspace</p>{["overview","services","categories","bookings","users","reviews"].map((tab) => <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>)}</aside>
      <section className="admin-content">
        <div className="admin-heading"><div><p className="eyebrow">Management centre</p><h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1></div><button className="button button-ghost" onClick={loadData}>Refresh data</button></div>
        <Message message={message} /><Message message={error} type="error" />
        {activeTab === "overview" && <><div className="stat-grid"><div><span>Users</span><strong>{stats.totalUsers || 0}</strong></div><div><span>Services</span><strong>{stats.totalServices || 0}</strong></div><div><span>Bookings</span><strong>{stats.totalBookings || 0}</strong></div><div><span>Reviews</span><strong>{stats.totalReviews || 0}</strong></div></div><div className="admin-welcome"><p className="eyebrow">At a glance</p><h2>Everything is under control.</h2><p>Use the menu to add services, organize categories, update bookings, and moderate the community.</p></div></>}
        {activeTab === "services" && <><form className="admin-form" onSubmit={handleServiceSubmit}><h2>{editingService ? "Edit service" : "Add a service"}</h2><input name="title" value={serviceForm.title} onChange={handleServiceChange} placeholder="Service title" required /><textarea name="description" value={serviceForm.description} onChange={handleServiceChange} placeholder="Description" required /><select name="category" value={serviceForm.category} onChange={handleServiceChange} required><option value="">Select category</option>{categories.map((item) => <option value={item._id} key={item._id}>{item.name}</option>)}</select><input type="number" name="price" value={serviceForm.price} onChange={handleServiceChange} placeholder="Price" required /><input name="providerName" value={serviceForm.providerName} onChange={handleServiceChange} placeholder="Provider name" required /><button className="button">{editingService ? "Save service" : "Add service"}</button></form><div className="data-list">{services.map((service) => <article key={service._id}><div><strong>{service.title}</strong><small>{service.category?.name} · ₹{service.price}</small></div><div><button onClick={() => handleEditService(service)}>Edit</button><button className="danger" onClick={() => handleDelete(`/services/${service._id}`)}>Delete</button></div></article>)}</div></>}
        {activeTab === "categories" && <><form className="admin-form compact" onSubmit={handleCategorySubmit}><h2>{editingCategory ? "Edit category" : "Add a category"}</h2><input value={categoryName} onChange={(event) => setCategoryName(event.target.value)} placeholder="Category name" required /><button className="button">{editingCategory ? "Save" : "Add category"}</button></form><div className="data-list">{categories.map((category) => <article key={category._id}><strong>{category.name}</strong><div><button onClick={() => { setEditingCategory(category._id); setCategoryName(category.name); }}>Edit</button><button className="danger" onClick={() => handleDelete(`/categories/${category._id}`)}>Delete</button></div></article>)}</div></>}
        {activeTab === "bookings" && <div className="data-list">{bookings.map((booking) => <article key={booking._id}><div><strong>{booking.service?.title}</strong><small>{booking.user?.name} · {new Date(booking.bookingDate).toLocaleDateString()}</small></div><select value={booking.status} onChange={(event) => handleStatus(booking, event.target.value)}>{["Pending","Confirmed","Completed","Cancelled"].map((status) => <option key={status}>{status}</option>)}</select></article>)}</div>}
        {activeTab === "users" && <div className="data-list">{users.map((user) => <article key={user._id}><div><strong>{user.name}</strong><small>{user.email} · {user.role}</small></div><div><button onClick={() => handleRole(user)}>Make {user.role === "admin" ? "user" : "admin"}</button><button className="danger" onClick={() => handleDelete(`/users/${user._id}`)}>Delete</button></div></article>)}</div>}
        {activeTab === "reviews" && <div className="data-list">{reviews.map((review) => <article key={review._id}><div><strong>{review.service?.title} · {"★".repeat(review.rating)}</strong><small>{review.user?.name}: {review.comment}</small></div><button className="danger" onClick={() => handleDelete(`/reviews/${review._id}`)}>Delete</button></article>)}</div>}
      </section>
    </main>
  );
};
export default AdminDashboardPage;

