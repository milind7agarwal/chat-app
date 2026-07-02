function Message({ message }) {
  const authUser = JSON.parse(localStorage.getItem("ChatApp"));
  const itsMe = String(message.senderId) === String(authUser?.user?._id);

  const createdAt = new Date(message.createdAt);
  const formattedTime = createdAt.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`flex mb-3 ${itsMe ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[75%] sm:max-w-[60%] ${itsMe ? "items-end" : "items-start"} flex flex-col`}>
        <div
          className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
            itsMe
              ? "bg-indigo-600 text-white rounded-br-md"
              : "bg-white/10 text-gray-100 rounded-bl-md"
          }`}
        >
          {message.message}
        </div>
        <span className="text-[10px] text-gray-500 mt-1 px-1">{formattedTime}</span>
      </div>
    </div>
  );
}

export default Message;
