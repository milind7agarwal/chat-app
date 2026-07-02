import { getAvatarUrl } from "../utils/avatar";

function UserAvatar({ user, size = "md", online = false }) {
  const sizeClasses = {
    sm: "w-10 h-10",
    md: "w-12 h-12",
    lg: "w-14 h-14",
  };

  return (
    <div className={`avatar ${online ? "online" : ""}`}>
      <div className={`${sizeClasses[size] || sizeClasses.md} rounded-full ring-2 ring-indigo-500/30`}>
        <img
          src={getAvatarUrl(user)}
          alt={user?.fullname || "User"}
          className="object-cover"
        />
      </div>
    </div>
  );
}

export default UserAvatar;
