import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import './App.css';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success fixed-top">
      <div className="container-fluid">
        {/* Brand */}
        <Link className="navbar-brand" to="/">Kisan Mitra</Link>

        {/* Toggle button for mobile */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible content */}
        <div className="collapse navbar-collapse" id="navbarNav">
          
          {/* Search bar */}
          <form className="d-flex ms-auto me-3">
            <input className="form-control me-2" type="search" placeholder="Search" />
            <button className="btn btn-warning" type="submit">Search</button>
          </form>

          {/* Menu items */}
          <ul className="navbar-nav me-auto">
            <li className="nav-item "><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/service">Services</Link></li>
          </ul>

          {/* Login button */}
          <Link to="/login" className="btn btn-outline-light ms-5 me-5">Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;