import { useState } from "react";
import { IoSend } from "react-icons/io5";
import useSendMessage from "../../context/useSendMessage.js";

function Typesend() {
  const [message, setMessage] = useState("");
  const { loading, sendMessages } = useSendMessage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    await sendMessages(message);
    setMessage("");
  };

  return (
    <form onSubmit={handleSubmit} className="px-4 py-3 border-t border-white/5 bg-[#111827]/80 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500/50 transition-colors placeholder:text-gray-500"
        />
        <button
          type="submit"
          disabled={loading || !message.trim()}
          className="btn btn-circle bg-indigo-600 hover:bg-indigo-500 border-none text-white disabled:opacity-40"
        >
          <IoSend className="text-lg" />
        </button>
      </div>
    </form>
  );
}

export default Typesend;
