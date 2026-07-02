export const getAvatarUrl = (user) => {
  if (user?.profilePic) return user.profilePic;
  const name = user?.fullname || user?.name || "User";
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366f1&color=fff&size=128`;
};
