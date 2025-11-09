type Props = {
  text: string;
};

export default function OCRPreview({ text }: Props) {
  return (
    <div className="bg-gray-900 p-4 rounded text-sm whitespace-pre-wrap shadow-lg">
      <h3 className="text-lg font-semibold mb-2 text-purple-300">Rezultat OCR:</h3>
      <p className="text-gray-200">{text}</p>
    </div>
  );
}

