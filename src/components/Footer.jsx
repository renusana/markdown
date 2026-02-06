// footer page

import cmslogo from "../assets/images/cmslogo.jpg";

export default function Footer() {
    return (
        <footer className="text-white pt-5 mt-5" style={{ backgroundColor: "#1e293b" }}>
            <div className="container">
                <div className="row">

                    {/* Brand */}
                    <div className="col-md-4 mb-4 text-center text-md-start">
                        <div className="d-flex align-items-center justify-content-center justify-content-md-start mb-3">
                            <img
                                src={cmslogo}
                                alt="Markdown Blog"
                                width="50"
                                height="50"
                                className="rounded-circle me-2"
                            />
                            <h5 className="mb-0">Markdown Blog</h5>
                        </div>
                        <p>
                            A modern platform to write, preview, and publish blogs
                            using Markdown.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="col-md-4 mb-4 text-center text-md-start">
                        <h5 className="mb-3 text-info">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><a href="/home" className="text-white text-decoration-none">Home</a></li>
                            <li><a href="/blogs" className="text-white text-decoration-none">Blogs</a></li>
                            <li><a href="/about" className="text-white text-decoration-none">About</a></li>
                            <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div className="col-md-4 mb-4 text-center text-md-start">
                        <h5 className="mb-3 text-info">Connect</h5>
                        <p className="mb-2">support@markdownblog.com</p>
                        <div className="d-flex gap-3 justify-content-center justify-content-md-start">
                            <i className="bi bi-facebook fs-5"></i>
                            <i className="bi bi-twitter fs-5"></i>
                            <i className="bi bi-github fs-5"></i>
                        </div>
                    </div>

                </div>
            </div>

            <div className="text-center border-top border-secondary py-3 mt-3">
                © 2026 <strong>Markdown Blog</strong>. All Rights Reserved.
            </div>
        </footer>
    );
}
