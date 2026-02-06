// Home page

import homebg from "../assets/images/homebg.avif";

export default function Home() {
    return (
        <>
            {/* Hero Banner Section */}
            <section
                className="text-white text-center d-flex align-items-center vh-100 position-relative"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
            url(${homebg}) `,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="container position-relative z-1">
                    <h1 className="display-4 fw-bold">
                        Welcome to Markdown Blog
                    </h1>
                    <p className="lead mt-3">
                        Write, preview, and publish blogs using Markdown easily.
                    </p>
                    <button className="btn btn-info btn-lg mt-4 px-5">
                        Start Writing
                    </button>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="row text-center">
                        <div className="col-md-4 mb-4">
                            <i className="bi bi-pencil-square fs-1 text-primary"></i>
                            <h4 className="mt-3">Markdown Editor</h4>
                            <p>
                                Write blogs faster using simple Markdown syntax.
                            </p>
                        </div>

                        <div className="col-md-4 mb-4">
                            <i className="bi bi-eye fs-1 text-success"></i>
                            <h4 className="mt-3">Live Preview</h4>
                            <p>
                                Instantly preview your blog while typing.
                            </p>
                        </div>

                        <div className="col-md-4 mb-4">
                            <i className="bi bi-cloud-upload fs-1 text-danger"></i>
                            <h4 className="mt-3">Easy Publish</h4>
                            <p>
                                Publish and manage your blogs effortlessly.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call To Action Section */}
            <section className="py-5 bg-info text-white text-center">
                <div className="container">
                    <h2 className="fw-bold">
                        Ready to Share Your Knowledge?
                    </h2>
                    <p className="mt-3">
                        Join now and start blogging with Markdown.
                    </p>
                    <button className="btn btn-dark btn-lg mt-3">
                        Get Started
                    </button>
                </div>
            </section>

        </>
    );
}
