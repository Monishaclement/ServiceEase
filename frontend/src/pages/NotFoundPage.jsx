import { Link } from "react-router-dom";
const NotFoundPage = () => <main className="page container"><div className="empty-state"><p className="eyebrow">404</p><h1>That page is not here</h1><p>Let’s get you back to a place that is.</p><Link to="/" className="button">Return home</Link></div></main>;
export default NotFoundPage;

