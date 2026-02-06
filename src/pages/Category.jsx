// category page

import { useParams } from "react-router-dom";
import blogs from "../data/blogs";
import BlogCard from "../components/BlogCard";

export default function Category() {
    const { name } = useParams();
    const filtered = blogs.filter(b => b.category === name);

    return (
        <div className="container mt-4">
            <h2>{name} Blogs</h2>
            {filtered.map(blog => (
                <BlogCard key={blog.slug} blog={blog} />
            ))}
        </div>
    );
}
