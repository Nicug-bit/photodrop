export default function Sidebar() {
  return (
    <aside className="hidden sm:block bg-[#1e1b4b] w-64 p-6 h-screen text-white">
      <ul className="space-y-6 text-lg">
        <li><a href="/dashboard" className="hover:text-purple-400">📊 Dashboard</a></li>
        <li><a href="/upload" className="hover:text-purple-400">📤 Upload OCR</a></li>
        <li><a href="/history" className="hover:text-purple-400">📁 Istoric</a></li>
        <li><a href="/scan" className="hover:text-purple-400">📷 Scanare live</a></li>
      </ul>
    </aside>
  );
}
