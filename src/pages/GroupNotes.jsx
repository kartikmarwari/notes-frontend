// src/pages/GroupNotes.jsx
import { useEffect, useState } from "react";
import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";
import ChatBox from "../components/ChatBox";
import { apiGet, apiPost, apiDelete } from "../api";

export default function GroupNotes({ groupCode, user, onBack, onGroupUpdated }) {
  const [group, setGroup] = useState(null);
  const [notes, setNotes] = useState([]);
  const [links, setLinks] = useState([]);

  const loadGroup = async () => {
    const res = await apiGet(`/groups/${groupCode}/detail`);
    if (res.group) {
      setGroup(res.group);
      setNotes(res.notes || []);
      setLinks(res.links || []);
    } else alert(res.error || "Could not load group");
  };

  useEffect(() => {
    loadGroup();
  }, [groupCode]);

  const onAdded = async () => {
    await loadGroup();
    if (onGroupUpdated) onGroupUpdated();
  };

  const deleteNote = async (noteId) => {
    const res = await apiDelete(`/groups/${groupCode}/notes/${noteId}`, {});
    if (res.success) {
      setNotes(n => n.filter(x => x._id !== noteId));
      if (onGroupUpdated) onGroupUpdated();
    } else alert(res.error || "Delete failed");
  };

  const deleteLink = async (linkId) => {
    const res = await apiDelete(`/groups/${groupCode}/links/${linkId}`, {});
    if (res.success) {
      setLinks(l => l.filter(x => x._id !== linkId));
      if (onGroupUpdated) onGroupUpdated();
    } else alert(res.error || "Delete failed");
  };

  const removeMember = async (memberId) => {
    const res = await apiPost(`/groups/${groupCode}/remove-member`, { user_id: user.id, member_id: memberId });
    if (res.success) loadGroup(); else alert(res.error || "Remove failed");
  };

  const deleteGroup = async () => {
    if (!confirm("Delete this group? This cannot be undone.")) return;
    const res = await apiDelete(`/groups/${groupCode}`, { user_id: user.id });
    if (res.success) {
      if (onGroupUpdated) onGroupUpdated();
      onBack();
    } else alert(res.error || "Delete failed");
  };

  if (!group) return <div className="p-6">Loading group...</div>;

  return (
    <div className="p-6">
      <button onClick={onBack} className="mb-4 px-3 py-1 bg-gray-300 rounded">⬅ Back</button>

      <h1 className="text-2xl font-bold">{group.name} <span className="text-sm text-gray-500">({group.code})</span></h1>
      <p className="mb-4">{group.description}</p>

      <NoteForm groupCode={group.code} onAdded={onAdded} />

      <NoteList notes={notes.concat(links)} onDeleteNote={deleteNote} />

      <div className="mt-6 p-4 border rounded">
        <h3 className="font-semibold">Members</h3>
        {group.members.map(m => (
          <div key={m.id} className="flex justify-between items-center py-2">
            <div>{m.username}{String(m.id) === String(group.ownerId) && " (Owner)"}</div>
            {String(group.ownerId) === String(user.id) && String(m.id) !== String(user.id) && (
              <button onClick={() => removeMember(m.id)} className="px-2 py-1 bg-red-500 text-white rounded">Remove</button>
            )}
          </div>
        ))}
        {String(group.ownerId) === String(user.id) && (
          <div className="mt-3">
            <button onClick={deleteGroup} className="bg-red-600 text-white px-3 py-1 rounded">Delete Group</button>
          </div>
        )}
      </div>

      <ChatBox groupCode={group.code} user={user} />
    </div>
  );
}
