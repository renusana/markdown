// Navigation Bar

import { NavLink, Link } from "react-router-dom";
import cmslogo from "../assets/images/cmslogo.jpg"; 
import "./Navbar.css";

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
            <div className="container">
                {/* Brand Logo */}
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img
                        src={cmslogo}
                        alt="Logo"
                        className="brand-logo me-2"
                    />
                    Markdown Blog
                </Link>

                {/* Hamburger Button */}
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

                {/* Nav Links */}
                <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                    <ul className="navbar-nav align-items-center gap-3">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/home">
                                Home
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/blogs">
                                Blogs
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/about">
                                About
                            </NavLink>
                        </li>
                         <li className="nav-item">
                            <NavLink className="nav-link" to="/subscribe">
                                Subscribe
                            </NavLink>
                        </li>

                        {/* Contact Icon */}
                        <li className="nav-item">
                            <NavLink className="nav-link icon-link" to="/contact">
                                <i className="bi bi-headset"></i>
                            </NavLink>
                        </li>

                        {/* Login Icon */}
                        <li className="nav-item">
                            <NavLink className="nav-link icon-link" to="/login">
                                <i className="bi bi-person-circle"></i>
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
