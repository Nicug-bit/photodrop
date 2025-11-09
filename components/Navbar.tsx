export default function Navbar() {
  return (
    <nav className="bg-[#1e1b4b] px-4 py-3 flex justify-between items-center sm:hidden">
      <h1 className="text-lg font-bold text-white">PhotoDrop</h1>
      <div className="space-x-2 text-sm">
        <a href="/dashboard" className="text-gray-300 hover:text-white">📊</a>
        <a href="/upload" className="text-gray-300 hover:text-white">📤</a>
        <a href="/history" className="text-gray-300 hover:text-white">📁</a>
        <a href="/scan" className="text-gray-300 hover:text-white">📷</a>
      </div>
    </nav>
  );
}
