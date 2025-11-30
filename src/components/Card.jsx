
export default function Card({ children }) {
    return (
        <div style={{ border: "1px solid gray", padding: "10px", borderRadius: "8px" }}>
            {children}
        </div>
    );
}

