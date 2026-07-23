import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import api from "../services/api";

const HomePage = () => {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const [serviceResponse, categoryResponse] = await Promise.all([api.get("/services"), api.get("/categories")]);
        setServices(serviceResponse.data.data.slice(0, 3));
        setCategories(categoryResponse.data.data.slice(0, 6));
      } catch { setServices([]); }
    };
    loadData();
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate(`/services?search=${encodeURIComponent(search)}`);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Reliable help. Right when you need it.</p>
            <h1>Your home, cared for by <em>trusted hands.</em></h1>
            <p className="hero-copy">Book experienced local professionals for cleaning, repairs, beauty, and more—all in a few simple clicks.</p>
            <form className="search-box" onSubmit={handleSubmit}>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="What service do you need?" />
              <button className="button">Find a service</button>
            </form>
            <div className="trust-row"><span>✓ Verified professionals</span><span>✓ Clear pricing</span><span>✓ Easy booking</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-shape">SE</div>
            <div className="floating-card"><span>★</span><div><strong>4.8 average rating</strong><small>From happy customers</small></div></div>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading"><div><p className="eyebrow">Browse by category</p><h2>Help for every corner of your home</h2></div><Link to="/services">View all services →</Link></div>
        <div className="category-grid">
          {categories.map((category, index) => <Link key={category._id} to={`/services?category=${category._id}`} className="category-card"><span>{["✦","◉","⌁","✿","◇","▰"][index]}</span><strong>{category.name}</strong><small>Explore services</small></Link>)}
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow">Popular right now</p><h2>Services your neighbours love</h2></div></div>
          <div className="service-grid">{services.map((service) => <ServiceCard key={service._id} service={service} />)}</div>
        </div>
      </section>
      <section className="steps container">
        <p className="eyebrow">Simple from start to finish</p><h2>Book in three easy steps</h2>
        <div className="steps-grid"><div><b>01</b><h3>Choose a service</h3><p>Browse and compare the help you need.</p></div><div><b>02</b><h3>Pick your time</h3><p>Select a date and time that works for you.</p></div><div><b>03</b><h3>Relax</h3><p>Your trusted professional arrives as scheduled.</p></div></div>
      </section>
    </>
  );
};
export default HomePage;

