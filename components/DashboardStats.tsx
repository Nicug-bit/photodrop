export default function DashboardStats() {
  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
        <h4 className="text-white text-lg">Facturi procesate</h4>
        <p className="text-3xl font-bold text-green-400">2300+</p>
      </div>
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
        <h4 className="text-white text-lg">Rată succes OCR</h4>
        <p className="text-3xl font-bold text-yellow-400">83%</p>
      </div>
    </div>
  );
}
