// Search page

import { useState } from "react";
import blogs from "../data/blogs";
import BlogCard from "../components/BlogCard";
import SearchBar from "../components/SearchBar";
import CategoryList from "../components/CategoryList";
import { searchFilter } from "../utils/searchFilter";

export default function Search() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");
    const [page, setPage] = useState(0);   // pagination state

    const filtered = searchFilter(blogs, query, category);

    // PAGINATION LOGIC
    const PER_PAGE = 6;
    const start = page * PER_PAGE;
    const paginated = filtered.slice(start, start + PER_PAGE);

    return (
        <div className="container mt-4">
            <SearchBar onSearch={setQuery} />
            <CategoryList onSelect={setCategory} />

            <div className="row mt-3">
                {paginated.map(blog => (
                    <BlogCard
                        key={blog.slug}
                        blog={blog}
                        query={query}
                    />
                ))}
            </div>

            {/* Pagination buttons */}
            <div className="d-flex justify-content-center gap-2 mt-4">
                <button
                    className="btn btn-outline-secondary"
                    disabled={page === 0}
                    onClick={() => setPage(page - 1)}
                >
                    Prev
                </button>

                <button
                    className="btn btn-outline-secondary"
                    disabled={start + PER_PAGE >= filtered.length}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </button>
            </div>
        </div>
    );
}
