// Blog card page

import { Link } from "react-router-dom";
import { highlight } from "../utils/highlight";

export default function BlogCard({ blog, query }) {
    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
                <img
                    src={blog.image}
                    className="card-img-top"
                    style={{ height: "350px", objectFit: "contain" }}
                    alt={blog.title}
                />

                <div className="card-body">
                    {/* Category */}
                    <span className="badge bg-secondary mb-2">
                        {blog.category}
                    </span>

                    {/* TAGS */}
                    <div className="mb-2">
                        {blog.tags.map(tag => (
                            <span
                                key={tag}
                                className="badge bg-light text-dark me-1"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Title */}
                    <h5
                        dangerouslySetInnerHTML={{
                            __html: highlight(blog.title, query)
                        }}
                    />

                    {/* Excerpt */}
                    <p
                        dangerouslySetInnerHTML={{
                            __html: highlight(blog.excerpt, query)
                        }}
                    />

                    <Link
                        to={`/blogs/${blog.slug}`}
                        className="btn btn-primary btn-sm"
                    >
                        Read More
                    </Link>
                </div>
            </div>
        </div>
    );
}
