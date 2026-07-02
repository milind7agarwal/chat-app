import { useState, useRef } from "react";
import { TbLogout2 } from "react-icons/tb";
import { HiOutlineCamera } from "react-icons/hi2";
import axios from "../../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthProvider";
import { getAvatarUrl } from "../../utils/avatar";

function Logout() {
  const [loading, setLoading] = useState(false);
  const [authUser, setAuthUser] = useAuth();
  const [showProfile, setShowProfile] = useState(false);
  const fileInputRef = useRef(null);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await axios.post("/api/user/logout");
      localStorage.removeItem("ChatApp");
      setAuthUser(null);
      toast.success("Logged out successfully");
      window.location.href = "/login";
    } catch (error) {
      console.log("Error in Logout", error);
      toast.error("Error in logging out");
    } finally {
      setLoading(false);
    }
  };

  const handleProfilePicChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profilePic", file);

    try {
      const res = await axios.put("/api/user/profile", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const updated = { ...authUser, user: res.data.user };
      localStorage.setItem("ChatApp", JSON.stringify(updated));
      setAuthUser(updated);
      toast.success("Profile picture updated!");
    } catch {
      toast.error("Failed to update profile picture");
    }
  };

  return (
    <div className="w-14 shrink-0 bg-[#0a0f1a] border-r border-white/5 flex flex-col items-center py-4 gap-4">
      <button
        type="button"
        onClick={() => setShowProfile(!showProfile)}
        className="relative group"
        title="Profile"
      >
        <img
          src={getAvatarUrl(authUser?.user)}
          alt="Your profile"
          className="w-9 h-9 rounded-full object-cover ring-2 ring-indigo-500/30"
        />
      </button>

      {showProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowProfile(false)}>
          <div
            className="bg-[#1a1d2e] border border-white/10 rounded-2xl p-6 w-80 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="relative group"
              >
                <img
                  src={getAvatarUrl(authUser?.user)}
                  alt="Profile"
                  className="w-24 h-24 rounded-full object-cover ring-2 ring-indigo-500/50"
                />
                <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <HiOutlineCamera className="text-white text-2xl" />
                </div>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleProfilePicChange}
              />
              <h3 className="font-bold text-lg">{authUser?.user?.fullname}</h3>
              <p className="text-sm text-gray-400">{authUser?.user?.email}</p>
              <p className="text-xs text-gray-500">Click photo to change</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1" />

      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        title="Logout"
        className="p-2 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
      >
        <TbLogout2 className="text-2xl" />
      </button>
    </div>
  );
}

export default Logout;
