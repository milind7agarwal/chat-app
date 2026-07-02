import useConversation from "../../statemanage/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import UserAvatar from "../../components/UserAvatar.jsx";
import { IoArrowBack } from "react-icons/io5";

function Chatuser() {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const { onlineUsers } = useSocketContext();
  const isOnline = onlineUsers.includes(String(selectedConversation?._id));

  return (
    <div className="flex items-center gap-4 px-4 md:px-6 py-4 bg-white/5 border-b border-white/5 backdrop-blur-sm">
      <button
        type="button"
        onClick={() => setSelectedConversation(null)}
        className="md:hidden p-1.5 rounded-lg hover:bg-white/10 transition-colors"
      >
        <IoArrowBack className="text-xl" />
      </button>
      <UserAvatar user={selectedConversation} size="lg" online={isOnline} />
      <div>
        <h1 className="text-lg font-semibold">{selectedConversation?.fullname}</h1>
        <span
          className={`text-xs font-medium ${
            isOnline ? "text-emerald-400" : "text-gray-400"
          }`}
        >
          {isOnline ? "Online" : "Offline"}
        </span>
      </div>
    </div>
  );
}

export default Chatuser;
