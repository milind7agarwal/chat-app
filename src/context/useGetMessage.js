import { useEffect, useState } from "react";
import useConversation from "../statemanage/useConversation.js";
import axios from "../api/axios.js";

const useGetMessage = () => {
  const [loading, setLoading] = useState(false);
  const { messages, setMessage, selectedConversation } = useConversation();

  useEffect(() => {
    const getMessages = async () => {
      if (!selectedConversation?._id) {
        setMessage([]);
        return;
      }
      setLoading(true);
      try {
        const res = await axios.get(
          `/api/message/get/${selectedConversation._id}`
        );
        setMessage(res.data);
      } catch (error) {
        console.log("Error in getting messages", error);
      } finally {
        setLoading(false);
      }
    };
    getMessages();
  }, [selectedConversation?._id, setMessage]);

  return { loading, messages };
};

export default useGetMessage;
