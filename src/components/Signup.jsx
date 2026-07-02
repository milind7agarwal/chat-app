import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import axios from "../api/axios";
import { useAuth } from "../context/AuthProvider";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HiOutlineCamera } from "react-icons/hi2";
import { getAvatarUrl } from "../utils/avatar";

function Signup() {
  const [, setAuthUser] = useAuth();
  const [preview, setPreview] = useState(null);
  const [profilePic, setProfilePic] = useState(null);
  const fileInputRef = useRef(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password", "");

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePic(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    formData.append("fullname", data.fullname);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("confirmPassword", data.confirmPassword);
    if (profilePic) formData.append("profilePic", profilePic);

    try {
      const response = await axios.post("/api/user/signup", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data) {
        toast.success("Signup successful");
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
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            ChatFlow
          </h1>
          <p className="text-gray-400 mt-1 text-sm">Create your account</p>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="relative group"
          >
            <img
              src={preview || getAvatarUrl({ fullname: watch("fullname") || "User" })}
              alt="Profile preview"
              className="w-20 h-20 rounded-full object-cover ring-2 ring-indigo-500/50"
            />
            <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <HiOutlineCamera className="text-white text-xl" />
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </button>
        </div>

        <div>
          <input
            type="text"
            placeholder="Full name"
            className="input w-full bg-white/5 border-white/10 focus:border-indigo-500 rounded-xl"
            {...register("fullname", { required: true })}
          />
          {errors.fullname && (
            <span className="text-red-400 text-xs mt-1">This field is required</span>
          )}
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
            {...register("password", { required: true, minLength: 6 })}
          />
          {errors.password && (
            <span className="text-red-400 text-xs mt-1">Password must be at least 6 characters</span>
          )}
        </div>

        <div>
          <input
            type="password"
            placeholder="Confirm password"
            className="input w-full bg-white/5 border-white/10 focus:border-indigo-500 rounded-xl"
            {...register("confirmPassword", {
              required: true,
              validate: (v) => v === password || "Passwords do not match",
            })}
          />
          {errors.confirmPassword && (
            <span className="text-red-400 text-xs mt-1">
              {errors.confirmPassword.message || "This field is required"}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="btn w-full bg-indigo-600 hover:bg-indigo-500 border-none text-white rounded-xl"
        >
          Create Account
        </button>

        <p className="text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
