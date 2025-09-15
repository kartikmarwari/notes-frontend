// src/pages/Dashboard.jsx
import { useState } from "react";

export default function Dashboard({ user, groups, onJoinGroup, onCreateGroup, onLogout, onOpenGroup }) {
  const [groupCode, setGroupCode] = useState("");
  const [groupName, setGroupName] = useState("");
  const [groupDesc, setGroupDesc] = useState("");
  const [createdCode, setCreatedCode] = useState(null);

  const handleCreate = async () => {
    if (!groupName.trim()) return alert("Enter group name");
    const newId = await onCreateGroup({ name: groupName, description: groupDesc });
    if (newId) {
      setCreatedCode(newId);
      setGroupName("");
      setGroupDesc("");
    }
  };

  const handleJoin = async () => {
    if (!groupCode.trim()) return alert("Enter group code");
    const ok = await onJoinGroup(groupCode.trim().toUpperCase());
    if (ok) setGroupCode("");
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Welcome, {user.username}</h1>
        <button onClick={onLogout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="p-4 border rounded">
          <h3>Create Group</h3>
          <input placeholder="Group name" value={groupName} onChange={e=>setGroupName(e.target.value)} className="w-full p-2 border my-2" />
          <textarea placeholder="Description" value={groupDesc} onChange={e=>setGroupDesc(e.target.value)} className="w-full p-2 border my-2" />
          <button onClick={handleCreate} className="px-4 py-2 bg-green-600 text-white rounded">Create</button>

          {createdCode && <div className="mt-3 p-2 bg-green-100">Group created. Code: <strong>{createdCode}</strong></div>}
        </div>

        <div className="p-4 border rounded">
          <h3>Join Group</h3>
          <input placeholder="Group code" value={groupCode} onChange={e=>setGroupCode(e.target.value)} className="w-full p-2 border my-2" />
          <button onClick={handleJoin} className="px-4 py-2 bg-blue-600 text-white rounded">Join</button>
        </div>
      </div>

      <div>
        <h2 className="text-xl mb-3">Your Groups</h2>
        <div className="grid grid-cols-3 gap-4">
          {groups.map(g => (
            <div key={g.code} className="p-4 border rounded">
              <div className="font-semibold">{g.name}</div>
              <div className="text-sm">Code: {g.code}</div>
              <button onClick={()=>onOpenGroup(g.code)} className="mt-3 bg-indigo-600 text-white px-3 py-1 rounded">Open Group</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
