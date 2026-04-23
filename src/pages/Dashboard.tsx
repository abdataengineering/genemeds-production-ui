
export default function Dashboard() {
  const role = localStorage.getItem("role");
  return <div className="min-h-screen flex items-center justify-center">Dashboard 🚀 Role: {role}</div>;
}
