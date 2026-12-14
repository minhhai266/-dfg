import { Link } from "react-router-dom";

const Header = () => (
  <header>
    <Link className="header-brand" to="/">Employee System</Link>
    <nav aria-label="Main navigation">
      <Link to="/">Home Directory</Link>
      <Link className="create-link" to="/create">+ Create Employee</Link>
    </nav>
  </header>
);

export default Header;
