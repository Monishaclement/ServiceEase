import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import api from "../services/api";

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const loadServices = async () => {
    try {
      setLoading(true);
      const response = await api.get("/services", { params: Object.fromEntries(searchParams) });
      setServices(response.data.data);
    } finally { setLoading(false); }
  };

  useEffect(() => { api.get("/categories").then((response) => setCategories(response.data.data)); }, []);
  useEffect(() => { loadServices(); }, [searchParams]);

  const handleSearch = (event) => {
    event.preventDefault();
    const values = Object.fromEntries(searchParams);
    if (search) values.search = search; else delete values.search;
    setSearchParams(values);
  };
  const handleFilter = (event) => {
    const values = Object.fromEntries(searchParams);
    if (event.target.value) values[event.target.name] = event.target.value; else delete values[event.target.name];
    setSearchParams(values);
  };

  return (
    <main className="page container">
      <div className="page-title"><p className="eyebrow">Local experts, ready to help</p><h1>Find your perfect service</h1><p>Simple pricing, trusted professionals, and convenient booking.</p></div>
      <div className="filters">
        <form onSubmit={handleSearch}><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search services..." /><button className="button">Search</button></form>
        <select name="category" value={searchParams.get("category") || ""} onChange={handleFilter}><option value="">All categories</option>{categories.map((item) => <option value={item._id} key={item._id}>{item.name}</option>)}</select>
        <select name="sort" value={searchParams.get("sort") || ""} onChange={handleFilter}><option value="">Newest first</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select>
      </div>
      {loading ? <div className="page-state">Loading services...</div> : services.length ? <div className="service-grid">{services.map((service) => <ServiceCard key={service._id} service={service} />)}</div> : <div className="empty-state"><h2>No services found</h2><p>Try a different search or category.</p></div>}
    </main>
  );
};
export default ServicesPage;

