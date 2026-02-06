// Category list page

import categories from "../data/categories";

export default function CategoryList({ onSelect, active }) {
    return (
        <div className="mb-3">
            <strong className="me-2">Filter by category:</strong>

            <button
                className={`btn btn-sm me-2 ${active === "" ? "btn-dark" : "btn-outline-dark"
                    }`}
                onClick={() => onSelect("")}
            >
                All
            </button>

            {categories.map(cat => (
                <button
                    key={cat}
                    className={`btn btn-sm me-2 ${active === cat ? "btn-primary" : "btn-outline-primary"
                        }`}
                    onClick={() => onSelect(cat)}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}


