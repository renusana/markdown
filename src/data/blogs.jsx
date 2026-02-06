// To store the data blogs

import reactimg from "../assets/images/reactimg.jpg";
import jsimg from "../assets/images/jsimg.jpg";
import webimg from "../assets/images/webimg.jpg";

const blogs = [
    {
        slug: "react-markdown",
        title: "React Markdown Blog",
        excerpt: "Using Markdown in React applications",
        category: "React",
        tags: ["react", "frontend", "markdown"],
        image: reactimg,
        content: "# React Markdown\nThis is **markdown** content in React."
    },
    {
        slug: "javascript-basics",
        title: "JavaScript Basics",
        excerpt: "Learn core JavaScript fundamentals",
        category: "JavaScript",
        tags: ["javascript", "frontend"],
        image: jsimg,
        content: "# JavaScript Basics\nJavaScript is the language of the web."
    },
    {
        slug: "web-development-guide",
        title: "Web Development Guide",
        excerpt: "Complete guide to frontend and backend",
        category: "Web",
        tags: ["Frontend, Backend"],
        image: webimg,
        content: "# Web Development\nFrontend + Backend + Database"
    }
];

export default blogs;

