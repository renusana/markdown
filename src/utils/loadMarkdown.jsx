
import matter from "gray-matter";

const markdownFiles = import.meta.glob("../markdown/*.md", {
    query: "?raw",
    import: "default"
});

export async function loadMarkdown(slug) {
    const filePath = `../markdown/${slug}.md`;

    if (!markdownFiles[filePath]) {
        throw new Error("Markdown file not found");
    }

    const rawMarkdown = await markdownFiles[filePath]();

    const { data, content } = matter(rawMarkdown);

    return {
        frontmatter: data,
        content
    };
}

