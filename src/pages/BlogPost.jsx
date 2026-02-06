// Blog post page

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { parseMarkdown } from "../utils/markdownParser";
import { loadMarkdown } from "../utils/loadMarkdown";

export default function BlogPost() {
    const { slug } = useParams();
    const [post, setPost] = useState(null);

    useEffect(() => {
        loadMarkdown(slug)
            .then(setPost)
            .catch(err =>
                setPost({
                    frontmatter: { title: "Error" },
                    content: err.message
                })
            );
    }, [slug]);

    if (!post) return <p className="container mt-4">Loading...</p>;

    return (
        <div className="container mt-4">
            <h1>{post.frontmatter.title}</h1>

            <p className="text-muted">
                {post.frontmatter.category} • {post.frontmatter.date}
            </p>

            <hr />

            <div
                dangerouslySetInnerHTML={{
                    __html: parseMarkdown(post.content)
                }}
            />
        </div>
    );
}
