// src/components/ChatBox.jsx
import { useEffect, useState } from "react";
import { apiGet, apiPost } from "../api";

export default function ChatBox({ groupCode, user }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const load = async () => {
    const res = await apiGet(`/groups/${groupCode}/chat`);
    if (res.chat) setMessages(res.chat);
  };

  useEffect(() => {
    load();
    const iv = setInterval(load, 3000); // poll every 3s
    return () => clearInterval(iv);
  }, [groupCode]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const res = await apiPost(`/groups/${groupCode}/chat`, { user_id: user.id, message: text.trim() });
    if (res.success) {
      setText("");
      load();
    } else alert(res.error || "Send failed");
  };

  return (
    <div className="p-3 border rounded mt-4">
      <h3 className="font-semibold">Group Chat</h3>
      <div className="h-48 overflow-auto border p-2 my-2">
        {messages.map(m => (
          <div key={m._id} className="mb-2">
            <div className="text-xs text-gray-600">{m.username} • {new Date(m.createdAt).toLocaleString()}</div>
            <div>{m.message}</div>
          </div>
        ))}
      </div>
      <form onSubmit={send} className="flex gap-2">
        <input value={text} onChange={e=>setText(e.target.value)} className="flex-1 p-2 border" placeholder="Type message..." />
        <button className="px-3 py-1 bg-blue-600 text-white rounded">Send</button>
      </form>
    </div>
  );
}
