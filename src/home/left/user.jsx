import useConversation from "../../statemanage/useConversation.js";
import { useSocketContext } from "../../context/SocketContext.jsx";
import UserAvatar from "../../components/UserAvatar.jsx";

function User({ user }) {
  const { selectedConversation, setSelectedConversation } = useConversation();
  const isSelected = selectedConversation?._id === user._id;
  const { onlineUsers } = useSocketContext();
  const isOnline = onlineUsers.includes(String(user._id));

  return (
    <button
      type="button"
      className={`w-full flex items-center gap-3 px-4 py-3 transition-all duration-200 text-left ${
        isSelected
          ? "bg-indigo-600/20 border-l-2 border-indigo-500"
          : "hover:bg-white/5 border-l-2 border-transparent"
      }`}
      onClick={() => setSelectedConversation(user)}
    >
      <UserAvatar user={user} online={isOnline} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-semibold text-sm truncate">{user.fullname}</h2>
          <span
            className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full shrink-0 ${
              isOnline
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-gray-500/20 text-gray-400"
            }`}
          >
            {isOnline ? "Online" : "Offline"}
          </span>
        </div>
        <p className="text-xs text-gray-400 truncate mt-0.5">{user.email}</p>
      </div>
    </button>
  );
}

export default User;
