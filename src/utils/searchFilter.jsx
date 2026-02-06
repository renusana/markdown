// Search filter page

export function searchFilter(blogs, query, category, tag) {
    return blogs.filter(blog => {
        const q = query.toLowerCase();

        const matchesSearch =
            blog.title.toLowerCase().includes(q) ||
            blog.excerpt.toLowerCase().includes(q) ||
            blog.content.toLowerCase().includes(q);

        const matchesCategory =
            !category || blog.category === category;

        const matchesTag =
            !tag || blog.tags.includes(tag); 

        return matchesSearch && matchesCategory && matchesTag;
    });
}
