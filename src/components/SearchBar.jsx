// Search bar page

export default function SearchBar({ onSearch }) {
    return (
        <input
            className="form-control mb-3"
            placeholder="Search blogs..."
            onChange={(e) => onSearch(e.target.value)}
        />
    );
}
