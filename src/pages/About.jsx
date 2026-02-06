// about page

import aboutbanner from "../assets/images/aboutbanner.avif";
import cmsimg from "../assets/images/cmsimg.avif";

export default function About() {
    return (
        <>
            {/* Banner Image Section */}
            <div
                className="w-100"
                style={{
                    height: "60vh",
                    backgroundImage: `url(${aboutbanner})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            />
            {/* Image Left, Text Right */}
            <div className="container mt-5">
                <div className="row align-items-center">
                    <div className="col-md-6 mb-3 mb-md-0">
                        <img
                            src={cmsimg}
                            alt="About Blog"
                            className="img-fluid rounded"
                        />
                    </div>
                    <div className="col-md-6">
                        <h3 className="mb-3">How It Works</h3>
                        <p>
                            This blog system reads markdown files directly and converts them
                            into dynamic blog pages using React components. It ensures fast
                            loading and easy updates.
                        </p>
                        <p>
                            Developers can easily manage content without using a traditional
                            database or admin panel. By simply editing markdown files, new
                            blogs can be published instantly.
                        </p>
                        <p>
                            This approach improves performance, reduces complexity, and makes
                            the project ideal for personal blogs, portfolios, and technical
                            documentation websites.
                        </p>
                    </div>
                </div>
            </div>

            {/* Paragraph Content */}
            <div className="container mt-5 text-center">
                <h3 className="mb-3">Project Vision</h3>
                <p>
                    The main goal of this project is to provide a lightweight and scalable
                    blogging platform for developers. By combining React and Markdown, it
                    allows content creation without the complexity of traditional CMS tools.
                </p>
                <p>
                    This project encourages clean code, modular components, and reusable
                    layouts, making it easy to maintain and extend in the future.
                </p>
                <p>
                    It is designed to help beginners understand real-world React concepts
                    while also offering flexibility for experienced developers to customize
                    and enhance the system.
                </p>
            </div>

        </>
    );
}
