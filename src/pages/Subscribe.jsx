// Subscribe page

import { useState } from "react";
import subscribebg from "../assets/images/subscribebg.avif";
import "./Subscribe.css";

export default function SubscribeModal() {
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Subscribed successfully! 🎉🎉🎉");
        setEmail("");
    };

    return (
        <>
            <div
                className="py-5 text-white text-center position-relative"
                style={{
                    backgroundImage: `url(${subscribebg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: "350px",
                }}
            >
                {/* Dark overlay */}
                <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
                ></div>

                {/* Content */}
                <div className="container position-relative">
                    <h1 className="fw-bold mb-3 mt-5 text-info">
                        Stay Updated With Our Blogs
                    </h1>

                    <p className="fs-5 mb-4">
                        Subscribe to get the latest articles, tutorials, and updates.
                    </p>
                </div>
            </div>
            {/* Trigger Button */}
            <div className="d-flex justify-content-center mt-5">
                <button
                    className="btn btn-warning rounded-4 px-5 py-2 subscribe-btn"
                    data-bs-toggle="modal"
                    data-bs-target="#subscribeModal"
                >
                    📩 Subscribe
                </button>
            </div>


            {/* Modal */}
            <div
                className="modal fade"
                id="subscribeModal"
                tabIndex="-1"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content border-0 shadow">
                        <div className="modal-header bg-primary text-white">
                            <h5 className="modal-title">Subscribe to Newsletter</h5>
                            <button
                                type="button"
                                className="btn-close btn-close-white"
                                data-bs-dismiss="modal"
                            ></button>
                        </div>

                        <div className="modal-body">
                            <p className="text-muted">
                                Get latest blogs and tech updates straight to your inbox.
                            </p>

                            <form onSubmit={handleSubmit}>
                                <div className="input-group mb-3">
                                    <span className="input-group-text bg-light">
                                        <i className="bi bi-envelope-fill"></i>
                                    </span>

                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <button className="btn btn-primary w-100">
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
