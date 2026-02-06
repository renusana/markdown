// Contact page

import { useState } from "react";
import contactimg from "../assets/images/contactimg.jpg";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Simple validation
        if (!formData.name || !formData.email || !formData.message) {
            alert("Please fill all fields");
            return;
        }

        // Simulate successful message send
        setSuccess(true);

        // Clear form
        setFormData({
            name: "",
            email: "",
            message: "",
        });

        // Hide success message after 3 seconds
        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <div className="container mt-5 py-5 rounded-4 shadow-sm bg-primary-subtle">
            <div className="row align-items-center p-5">

                {/* Left Image */}
                <div className="col-md-6 mb-4 mb-md-0">
                    <img
                        src={contactimg}
                        alt="Contact"
                        className="img-fluid rounded-4"
                        width="600"
                    />
                </div>

                {/* Right Form */}
                <div className="col-md-6">
                    <h2 className="mb-4 text-center">Contact Us</h2>

                    {success && (
                        <div className="alert alert-success">
                            Message sent successfully 🎉🎉🎉
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        {/* Name */}
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-person-fill"></i>
                            </span>
                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="Name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Email */}
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-envelope-fill"></i>
                            </span>
                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Message */}
                        <div className="input-group mb-3">
                            <span className="input-group-text">
                                <i className="bi bi-chat-dots-fill"></i>
                            </span>
                            <textarea
                                name="message"
                                className="form-control"
                                rows="4"
                                placeholder="Message"
                                value={formData.message}
                                onChange={handleChange}
                            />
                        </div>

                        <button className="btn btn-primary w-100">
                            Send Message
                        </button>

                    </form>

                </div>

            </div>
        </div>
    );
}

