import { useState } from "react";
import useConversation from "../statemanage/useConversation.js";
import axios from "../api/axios.js";

const useSendMessage = () => {
  const [loading, setLoading] = useState(false);
  const { setMessage, selectedConversation } = useConversation();

  const sendMessages = async (message) => {
    if (!message.trim() || !selectedConversation?._id) return;
    setLoading(true);
    try {
      const res = await axios.post(
        `/api/message/send/${selectedConversation._id}`,
        { message }
      );
      setMessage((prev) => [...prev, res.data]);
    } catch (error) {
      console.log("Error in send messages", error);
    } finally {
      setLoading(false);
    }
  };

  return { loading, sendMessages };
};

export default useSendMessage;
