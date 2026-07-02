import Left from "./home/left/left.jsx";
import Right from "./home/right/right.jsx";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { useAuth } from "./context/AuthProvider";
import { Toaster } from "react-hot-toast";
import Logout from "./home/left1/Logout";
import { Navigate, Route, Routes } from "react-router-dom";
import useConversation from "./statemanage/useConversation";

function ChatLayout() {
  const { selectedConversation } = useConversation();

  return (
    <div className="flex h-screen overflow-hidden bg-[#0f172a] text-gray-100">
      <Logout />
      <div
        className={`${
          selectedConversation ? "hidden md:flex" : "flex"
        } flex-col shrink-0`}
      >
        <Left />
      </div>
      <div
        className={`${
          selectedConversation ? "flex" : "hidden md:flex"
        } flex-1 flex-col min-w-0`}
      >
        <Right />
      </div>
    </div>
  );
}

function App() {
  const [authUser] = useAuth();

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={authUser ? <ChatLayout /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={authUser ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/signup"
          element={authUser ? <Navigate to="/" /> : <Signup />}
        />
      </Routes>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#1a1d2e",
            color: "#e2e8f0",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        }}
      />
    </>
  );
}

export default App;
