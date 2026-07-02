import User from "./user.jsx";
import useGetAllUsers from "../../context/useGetAllUsers";
import Loading from "../../components/Loading";

function Users() {
  const [allUsers, loading] = useGetAllUsers();

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <Loading />
      </div>
    );
  }

  return (
    <div>
      <p className="px-5 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
        All Users ({allUsers.length})
      </p>
      {allUsers.length === 0 ? (
        <p className="text-center text-gray-500 text-sm py-8 px-4">
          No other users yet. Share the app with friends!
        </p>
      ) : (
        allUsers.map((user) => <User key={user._id} user={user} />)
      )}
    </div>
  );
}

export default Users;
