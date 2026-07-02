import axios from "../api/axios";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

function Login() {
  const [, setAuthUser] = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post("/api/user/login", {
        email: data.email,
        password: data.password,
      });
      if (response.data) {
        toast.success("Login successful");
        localStorage.setItem("ChatApp", JSON.stringify(response.data));
        setAuthUser(response.data);
      }
    } catch (error) {
      if (error.response) {
        toast.error("Error: " + error.response.data.error);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0f172a] px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 space-y-5 shadow-2xl"
      >
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600/20 mb-3">
            <HiOutlineChatBubbleLeftRight className="text-2xl text-indigo-400" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            ChatFlow
          </h1>
          <p className="text-gray-400 mt-1 text-sm">Sign in to continue</p>
        </div>

        <div>
          <input
            type="email"
            placeholder="Email address"
            className="input w-full bg-white/5 border-white/10 focus:border-indigo-500 rounded-xl"
            {...register("email", { required: true })}
          />
          {errors.email && (
            <span className="text-red-400 text-xs mt-1">This field is required</span>
          )}
        </div>

        <div>
          <input
            type="password"
            placeholder="Password"
            className="input w-full bg-white/5 border-white/10 focus:border-indigo-500 rounded-xl"
            {...register("password", { required: true })}
          />
          {errors.password && (
            <span className="text-red-400 text-xs mt-1">This field is required</span>
          )}
        </div>

        <button
          type="submit"
          className="btn w-full bg-indigo-600 hover:bg-indigo-500 border-none text-white rounded-xl"
        >
          Sign In
        </button>

        <p className="text-center text-sm text-gray-400">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
