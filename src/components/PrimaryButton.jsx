export default function PrimaryButton({ label, type = "primary" }) {
    return <button className={`btn ${type}`}>{label}</button>;
}
