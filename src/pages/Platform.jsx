// Platform page

import blogbg from "../assets/images/blogbg.png";
import { useNavigate } from "react-router-dom";

const Platform = () => {
    const navigate = useNavigate();
    return (
        <div
            className="vh-100 d-flex align-items-center justify-content-center text-white"
            style={{
                backgroundImage: `
          linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
          url(${blogbg})
        `,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="p-5 text-center">
                <h1 className="display-4 fw-bold text-info">
                    Blog Website with Markdown CMS
                </h1>
                <p className="lead mt-3 fw-semibold text-warning">
                    Create, manage, and publish blogs using Markdown content.
                </p>
                {/* Get Started Button */}
                <button
                    className="btn btn-outline-light btn-lg mt-4 px-5"
                    onClick={() => navigate("/home")}
                >
                    Get Started
                </button>
            </div>
        </div>
    );
};

export default Platform;
