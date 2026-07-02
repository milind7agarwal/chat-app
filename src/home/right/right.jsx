import { useEffect } from "react";
import Chatuser from "./Chatuser";
import Messages from "./Messages";
import Typesend from "./Typesend";
import useConversation from "../../statemanage/useConversation.js";
import { useAuth } from "../../context/AuthProvider.jsx";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

function Right() {
  const { selectedConversation } = useConversation();

  return (
    <div className="flex-1 flex flex-col bg-[#0f172a] h-full min-w-0">
      {!selectedConversation ? (
        <NoChatSelected />
      ) : (
        <>
          <Chatuser />
          <Messages />
          <Typesend />
        </>
      )}
    </div>
  );
}

export default Right;

const NoChatSelected = () => {
  const [authUser] = useAuth();

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
      <div className="w-20 h-20 rounded-2xl bg-indigo-600/10 flex items-center justify-center mb-6">
        <HiOutlineChatBubbleLeftRight className="text-4xl text-indigo-400" />
      </div>
      <h2 className="text-2xl font-bold mb-2">
        Welcome, {authUser?.user?.fullname}!
      </h2>
      <p className="text-gray-400 max-w-md">
        Select a user from the sidebar or search by name or email to start a conversation.
      </p>
    </div>
  );
};
