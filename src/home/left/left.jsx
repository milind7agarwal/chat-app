import Search from "./search.jsx";
import Users from "./users.jsx";
import { useAuth } from "../../context/AuthProvider";
import UserAvatar from "../../components/UserAvatar";

function Left() {
  const [authUser] = useAuth();

  return (
    <div className="w-full md:w-[340px] lg:w-[380px] shrink-0 flex flex-col bg-[#111827] border-r border-white/5 h-full">
      <div className="px-5 py-4 border-b border-white/5">
        <div className="flex items-center gap-3">
          <UserAvatar user={authUser?.user} size="md" />
          <div className="min-w-0">
            <h1 className="font-bold text-lg truncate">{authUser?.user?.fullname}</h1>
            <p className="text-xs text-gray-400 truncate">{authUser?.user?.email}</p>
          </div>
        </div>
      </div>
      <Search />
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <Users />
      </div>
    </div>
  );
}

export default Left;
