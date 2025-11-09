export default function ScanOverlay() {
  return (
    <div className="relative w-full h-96 bg-gray-900 flex items-center justify-center rounded-lg shadow-lg">
      <div className="border-4 border-purple-500 rounded-lg w-64 h-40 animate-pulse" />
      <p className="absolute bottom-4 text-gray-300">Poziționează factura în cadru</p>
    </div>
  );
}
