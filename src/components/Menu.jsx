export default function Menu({ links }) {
    return (
        <nav>
            <ul style={{ display: "flex", gap: "20px", listStyle: "none" }}>
                {links.map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </ul>
        </nav>
    );
}
