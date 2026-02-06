// Blog list page

import blogs from "../data/blogs";
import BlogCard from "../components/BlogCard";

export default function BlogList() {
    return (
        <div className="container mt-4">
            <h2 className="mb-4">Blogs</h2>

            {/* Row wrapper is REQUIRED */}
            <div className="row">
                {blogs.map(blog => (
                    <BlogCard key={blog.slug} blog={blog} />
                ))}
            </div>
        </div>
    );
}
