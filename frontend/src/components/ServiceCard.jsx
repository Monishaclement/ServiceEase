import { Link } from "react-router-dom";
import { API_URL } from "../services/api";

const ServiceCard = ({ service }) => (
  <article className="service-card">
    <div className="service-image">
      {service.image ? <img src={`${API_URL}${service.image}`} alt={service.title} /> : <span>SE</span>}
      <span className="rating">★ {service.rating || "New"}</span>
    </div>
    <div className="service-card-content">
      <p className="eyebrow">{service.category?.name || "Local service"}</p>
      <h3>{service.title}</h3>
      <p>{service.description.slice(0, 90)}{service.description.length > 90 ? "…" : ""}</p>
      <div className="card-footer">
        <strong>₹{service.price}</strong>
        <Link to={`/services/${service._id}`}>View details →</Link>
      </div>
    </div>
  </article>
);
export default ServiceCard;

