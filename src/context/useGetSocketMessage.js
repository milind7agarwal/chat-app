import { useEffect } from "react";
import { useSocketContext } from "./SocketContext";
import useConversation from "../statemanage/useConversation.js";
import sound from "../assets/notification.mp3";

const useGetSocketMessage = () => {
  const { socket } = useSocketContext();
  const { setMessage, selectedConversation } = useConversation();

  useEffect(() => {
    if (!socket) return;

    const handler = (newMessage) => {
      const activeUserId = selectedConversation?._id;
      if (
        activeUserId &&
        String(newMessage.senderId) !== String(activeUserId) &&
        String(newMessage.receiverId) !== String(activeUserId)
      ) {
        return;
      }

      const notification = new Audio(sound);
      notification.play().catch(() => {});

      setMessage((prev) => [...prev, newMessage]);
    };

    socket.on("newMessage", handler);
    return () => socket.off("newMessage", handler);
  }, [socket, setMessage, selectedConversation?._id]);
};

export default useGetSocketMessage;
