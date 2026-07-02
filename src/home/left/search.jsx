import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import useGetAllUsers from "../../context/useGetAllUsers";
import useConversation from "../../statemanage/useConversation";
import toast from "react-hot-toast";
import UserAvatar from "../../components/UserAvatar";

function Search() {
  const [search, setSearch] = useState("");
  const [allUsers] = useGetAllUsers();
  const { setSelectedConversation } = useConversation();

  const filteredUsers = search.trim()
    ? allUsers.filter(
        (user) =>
          user.fullname?.toLowerCase().includes(search.toLowerCase()) ||
          user.email?.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  const handleSelect = (user) => {
    setSelectedConversation(user);
    setSearch("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    if (filteredUsers.length > 0) {
      handleSelect(filteredUsers[0]);
    } else {
      toast.error("No user found");
    }
  };

  return (
    <div className="px-4 py-3 border-b border-white/5">
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 focus-within:border-indigo-500/50 transition-colors">
            <FaSearch className="text-gray-400 shrink-0" />
            <input
              type="text"
              className="grow outline-none bg-transparent text-sm placeholder:text-gray-500"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="btn btn-sm bg-indigo-600 hover:bg-indigo-500 border-none text-white rounded-xl px-4"
          >
            Search
          </button>
        </div>

        {search.trim() && filteredUsers.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1d2e] border border-white/10 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto">
            {filteredUsers.map((user) => (
              <button
                key={user._id}
                type="button"
                onClick={() => handleSelect(user)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left"
              >
                <UserAvatar user={user} size="sm" />
                <div className="min-w-0">
                  <p className="font-medium text-sm truncate">{user.fullname}</p>
                  <p className="text-xs text-gray-400 truncate">{user.email}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {search.trim() && filteredUsers.length === 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1d2e] border border-white/10 rounded-xl shadow-2xl z-50 px-4 py-3 text-sm text-gray-400 text-center">
            No users found
          </div>
        )}
      </form>
    </div>
  );
}

export default Search;
