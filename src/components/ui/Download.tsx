import { Download } from "lucide-react";
import Link from "next/link";

export default function ResumeDownload() {
  return (
    <div className="flex justify-center mt-10">
      <Link
        href="/resume2025.pdf"
        download="resume2025.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2 transition-all duration-300"
      >
        <Download size={20} />
        Download my Resume
      </Link>
    </div>
  );
}
