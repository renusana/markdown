import { useState } from "react";
import loginimg from "../assets/images/loginimg.avif";

export default function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            setError("Please enter email and password");
            return;
        }

        // Demo login success
        setSuccess(true);
        setError("");

        // Save email if remember me checked
        if (formData.remember) {
            localStorage.setItem("rememberEmail", formData.email);
        } else {
            localStorage.removeItem("rememberEmail");
        }

        // Clear password only
        setFormData({
            ...formData,
            password: "",
        });

        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <div className="container mt-5 py-5 rounded-4 shadow-sm bg-primary-subtle">
            <div className="row align-items-center p-5">

                {/* Left: Login Form */}
                <div className="col-md-6">
                    <h2 className="mb-4 text-center">Login</h2>

                    {success && (
                        <div className="alert alert-success">
                            Login successful ✅ 🎉
                        </div>
                    )}

                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Email with icon */}
                        <div className="input-group mb-3">
                            <span className="input-group-text bg-light">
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

                        {/* Password with show/hide using Bootstrap Icons */}
                        <div className="input-group mb-3">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                className="form-control"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <span
                                className="input-group-text"
                                style={{ cursor: "pointer" }}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}></i>
                            </span>
                        </div>


                        {/* Remember Me */}
                        <div className="form-check mb-3">
                            <input
                                type="checkbox"
                                name="remember"
                                className="form-check-input"
                                id="rememberMe"
                                checked={formData.remember}
                                onChange={handleChange}
                            />
                            <label className="form-check-label" htmlFor="rememberMe">
                                Remember me
                            </label>
                        </div>

                        <button className="btn btn-dark w-100">
                            Login
                        </button>
                    </form>
                </div>

                {/* Right: Image */}
                <div className="col-md-6 mt-4 mt-md-0 text-center">
                    <img
                        src={loginimg}
                        alt="Login"
                        className="img-fluid rounded-5"
                    />
                </div>

            </div>
        </div>
    );
}
