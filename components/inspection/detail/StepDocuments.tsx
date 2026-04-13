import { FileText, Upload } from "lucide-react";

interface Document {
  id: string;
  name: string;
  type: "directive" | "report" | "other";
  uploadedAt: string;
  url: string;
}

const TYPE_LABELS: Record<Document["type"], string> = {
  directive: "Удирдамж",
  report: "Тайлан",
  other: "Бусад",
};

interface StepDocumentsProps {
  documents: Document[];
  onUpload: () => void;
}

export default function StepDocuments({ documents, onUpload }: StepDocumentsProps) {
  return (
    <div>
      <div className="flex justify-end mb-4">
        <button
          onClick={onUpload}
          className="inline-flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
        >
          <Upload className="w-4 h-4" />
          Файл хавсаргах
        </button>
      </div>
      {documents.length === 0 ? (
        <p className="py-12 text-center text-sm text-gray-500">Хавсаргасан файл байхгүй</p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {documents.map((doc) => (
            <li key={doc.id} className="flex items-center gap-3 py-3">
              <FileText className="w-5 h-5 text-gray-400 shrink-0" />
              <div className="flex-1 min-w-0">
                <a
                  href={doc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-blue-600 hover:underline truncate block"
                >
                  {doc.name}
                </a>
                <span className="text-xs text-gray-400">{TYPE_LABELS[doc.type]}</span>
              </div>
              <span className="text-xs text-gray-400 shrink-0">{doc.uploadedAt}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
