// Preview page

import { useState } from "react";
import { parseMarkdown } from "../utils/markdownParser";

export default function Preview() {
    const [text, setText] = useState("");

    return (
        <div className="container mt-4">
            <textarea
                className="form-control"
                rows="6"
                onChange={e => setText(e.target.value)}
            />
            <hr />
            <div dangerouslySetInnerHTML={{ __html: parseMarkdown(text) }} />
        </div>
    );
}
