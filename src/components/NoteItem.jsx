// src/components/NoteItem.jsx
import { API_BASE } from "../api";

export default function NoteItem({ note, onDelete }) {
  const fileUrl = note.fileUrl || (note.filename ? `${API_BASE}/uploads/${note.filename}` : null);

  return (
    <div className="p-3 border rounded mb-3">
      <div className="font-semibold">{note.title || (note.kind === "link" ? note.url : "File")}</div>
      <div className="text-sm mb-2">{note.details}</div>
      {note.kind === "link" && <a href={note.url} target="_blank" rel="noreferrer" className="text-blue-600 underline">{note.url}</a>}
      {fileUrl && <div><a href={fileUrl} target="_blank" rel="noreferrer" className="text-blue-600 underline">View file</a></div>}
      <div><button onClick={onDelete} className="mt-2 bg-red-500 text-white px-2 py-1 rounded">Delete</button></div>
    </div>
  );
}
