// src/components/NoteForm.jsx
import { useState } from "react";
import { apiPost } from "../api";

export default function NoteForm({ groupCode, onAdded }) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [file, setFile] = useState(null);
  const [link, setLink] = useState("");

  const uploadFile = async (e) => {
    e.preventDefault();
    if (!file) return alert("Select a file");
    const form = new FormData();
    form.append("title", title);
    form.append("details", details);
    form.append("file", file);
    const res = await apiPost(`/groups/${groupCode}/notes/upload`, form, true);
    if (res.success) {
      setTitle(""); setDetails(""); setFile(null);
      if (onAdded) onAdded();
    } else alert(res.error || "Upload failed");
  };

  const addLink = async (e) => {
    e.preventDefault();
    if (!link.trim()) return alert("Enter a URL");
    const res = await apiPost(`/groups/${groupCode}/links`, { url: link.trim(), title });
    if (res.success) {
      setLink(""); setTitle("");
      if (onAdded) onAdded();
    } else alert(res.error || "Add link failed");
  };

  return (
    <div className="p-4 border rounded mb-4">
      <h3 className="font-semibold mb-2">Upload / Share</h3>

      <form onSubmit={uploadFile} className="mb-3">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title (optional)" className="w-full p-2 border mb-2" />
        <textarea value={details} onChange={e=>setDetails(e.target.value)} placeholder="Details" className="w-full p-2 border mb-2" />
        <input type="file" onChange={e=>setFile(e.target.files[0])} className="mb-2" />
        <button type="submit" className="px-3 py-1 bg-indigo-600 text-white rounded">Upload</button>
      </form>

      <div>
        <h4 className="mb-1">Share Link</h4>
        <input value={link} onChange={e=>setLink(e.target.value)} placeholder="https://..." className="w-full p-2 border mb-2" />
        <button onClick={addLink} className="px-3 py-1 bg-green-600 text-white rounded">Share Link</button>
      </div>
    </div>
  );
}
