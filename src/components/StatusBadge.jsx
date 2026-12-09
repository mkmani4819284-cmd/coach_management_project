export default function StatusBadge({ status }) {
  const cls = status === "APPROVED" ? "approved" : status === "REJECTED" ? "rejected" : "pending";
  return <span className={`status ${cls}`}>{status}</span>;
}