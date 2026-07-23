import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Message from "../components/Message";
import api from "../services/api";

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadBookings = async () => {
    try { const response = await api.get("/bookings/my-bookings"); setBookings(response.data.data); }
    catch (requestError) { setError(requestError.response?.data?.message || "Could not load bookings"); }
  };
  useEffect(() => { loadBookings(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;
    try { const response = await api.put(`/bookings/${id}/cancel`); setMessage(response.data.message); loadBookings(); }
    catch (requestError) { setError(requestError.response?.data?.message || "Could not cancel booking"); }
  };

  return <main className="page container"><div className="page-title"><p className="eyebrow">Your schedule</p><h1>My bookings</h1><p>Keep track of every service appointment.</p></div><Message message={message} /><Message message={error} type="error" />{bookings.length ? <div className="booking-list">{bookings.map((booking) => <article className="booking-item" key={booking._id}><div><span className={`status ${booking.status.toLowerCase()}`}>{booking.status}</span><h3>{booking.service?.title || "Deleted service"}</h3><p>{new Date(booking.bookingDate).toLocaleDateString()} at {booking.bookingTime}</p><small>{booking.address}</small></div><div><strong>₹{booking.service?.price}</strong>{["Pending","Confirmed"].includes(booking.status) && <button className="text-button danger" onClick={() => handleCancel(booking._id)}>Cancel booking</button>}</div></article>)}</div> : <div className="empty-state"><h2>No bookings yet</h2><p>Your booked services will appear here.</p><Link to="/services" className="button">Explore services</Link></div>}</main>;
};
export default MyBookingsPage;

