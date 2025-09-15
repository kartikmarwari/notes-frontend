// src/components/NoteList.jsx
import NoteItem from "./NoteItem";

export default function NoteList({ notes, onDeleteNote }) {
  return (
    <div>
      <h3 className="font-semibold mb-2">Files & Links</h3>
      {notes.length === 0 && <div className="text-sm text-gray-500">No items yet.</div>}
      {notes.map(n => (
        <NoteItem key={n._id} note={n} onDelete={() => onDeleteNote(n._id)} />
      ))}
    </div>
  );
}
