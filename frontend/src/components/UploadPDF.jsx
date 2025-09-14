import { useState } from "react";

export default function UploadPDF() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setStatus(data.status);
    } catch (err) {
      setStatus("Upload failed!");
    }
  };

  return (
    <div className="p-4 border rounded-xl shadow">
      <h2 className="font-bold text-lg mb-2">Upload PDF</h2>
      <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} />
      <button
        onClick={handleUpload}
        className="ml-2 px-4 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
      >
        Upload
      </button>
      <p className="mt-2 text-sm text-gray-600">{status}</p>
    </div>
  );
}
