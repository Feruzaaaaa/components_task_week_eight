import { useState } from "react";

export default function CourseDetails() {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <h2>Web Development Course</h2>

            <button onClick={() => setOpen(!open)}>
                {open ? "Hide details" : "Show details"}
            </button>

            {open && (
                <p>This course teaches HTML, CSS, JavaScript and React.</p>
            )}
        </div>
    );
}
