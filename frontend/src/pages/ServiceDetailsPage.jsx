import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Message from "../components/Message";
import { useAuth } from "../context/AuthContext";
import api, { API_URL } from "../services/api";

const ServiceDetailsPage = () => {
  const [service, setService] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [booking, setBooking] = useState({ bookingDate: "", bookingTime: "", address: "", specialInstructions: "" });
  const [review, setReview] = useState({ rating: 5, comment: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      const [serviceResponse, reviewResponse] = await Promise.all([api.get(`/services/${id}`), api.get("/reviews", { params: { service: id } })]);
      setService(serviceResponse.data.data);
      setReviews(reviewResponse.data.data);
    } catch { setError("Service not found"); }
  };
  useEffect(() => { loadData(); }, [id]);

  const handleBookingChange = (event) => setBooking({ ...booking, [event.target.name]: event.target.value });
  const handleReviewChange = (event) => setReview({ ...review, [event.target.name]: event.target.value });
  const handleBooking = async (event) => {
    event.preventDefault();
    if (!user) return navigate("/login");
    try {
      const response = await api.post("/bookings", { ...booking, service: id });
      setMessage(response.data.message);
      setBooking({ bookingDate: "", bookingTime: "", address: "", specialInstructions: "" });
    } catch (requestError) { setError(requestError.response?.data?.message || "Booking failed"); }
  };
  const handleReview = async (event) => {
    event.preventDefault();
    if (!user) return navigate("/login");
    try {
      const response = await api.post("/reviews", { ...review, service: id });
      setMessage(response.data.message);
      setReview({ rating: 5, comment: "" });
      loadData();
    } catch (requestError) { setError(requestError.response?.data?.message || "Review failed"); }
  };

  if (!service) return <main className="page container"><Message message={error} type="error" /><div className="page-state">Loading...</div></main>;
  return (
    <main className="page container">
      <Link to="/services" className="back-link">← Back to services</Link>
      <div className="details-grid">
        <section>
          <div className="detail-image">{service.image ? <img src={`${API_URL}${service.image}`} alt={service.title} /> : <span>SE</span>}</div>
          <p className="eyebrow">{service.category?.name}</p><h1>{service.title}</h1>
          <div className="detail-meta"><span>★ {service.rating || "New"}</span><span>By {service.providerName}</span></div>
          <p className="detail-description">{service.description}</p>
          <section className="reviews"><h2>Customer reviews</h2>{reviews.length ? reviews.map((item) => <article key={item._id}><strong>{item.user?.name}</strong><span>{"★".repeat(item.rating)}</span><p>{item.comment}</p></article>) : <p>No reviews yet. Be the first to share your experience.</p>}</section>
          <form className="inline-form" onSubmit={handleReview}><h3>Write a review</h3><select name="rating" value={review.rating} onChange={handleReviewChange}>{[5,4,3,2,1].map((number) => <option key={number} value={number}>{number} stars</option>)}</select><textarea name="comment" value={review.comment} onChange={handleReviewChange} placeholder="Share your experience" required /><button className="button">Add review</button></form>
        </section>
        <aside className="booking-card">
          <p>Service price</p><h2>₹{service.price}</h2><small>Final price may vary after inspection.</small>
          <Message message={message} /><Message message={error} type="error" />
          <form onSubmit={handleBooking}><label>Date<input type="date" name="bookingDate" value={booking.bookingDate} min={new Date().toISOString().split("T")[0]} onChange={handleBookingChange} required /></label><label>Time<input type="time" name="bookingTime" value={booking.bookingTime} onChange={handleBookingChange} required /></label><label>Service address<textarea name="address" value={booking.address} onChange={handleBookingChange} required /></label><label>Special instructions<textarea name="specialInstructions" value={booking.specialInstructions} onChange={handleBookingChange} /></label><button className="button button-full">Book this service</button></form>
        </aside>
      </div>
    </main>
  );
};
export default ServiceDetailsPage;

