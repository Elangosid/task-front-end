import { useForm } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../features/authSlice";
import type { LoginFormInputs } from "../../types/loginTypes";
import type { AppDispatch } from "../../Store";
import toast from "react-hot-toast";
import { fetchUserProfile } from "../../features/userSlice";
import { useRoleNavigation } from "../useRoleNavigation";

export default function Login() {
  const dispatch = useDispatch<AppDispatch>();
  const { status, error } = useSelector((state: any) => state.auth);
  const { user } = useSelector((state: any) => state.profile);
  useRoleNavigation(user?.role)

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormInputs>();
  const onSubmit: SubmitHandler<LoginFormInputs> = async (data) => {
    const res = await dispatch(loginUser(data));
    if (loginUser.fulfilled.match(res)) {
      toast.success("Login successful!");
      await dispatch(fetchUserProfile())
    } else {
      toast.error(error || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-purple-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md flex flex-col gap-6 border border-gray-200"
      >
        <h2 className="text-3xl font-extrabold text-gray-800 text-center">Welcome Back</h2>
        <p className="text-center text-gray-500 text-sm">Login to your account</p>

        <div className="flex flex-col gap-1">
          <label className="text-gray-700 font-medium">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            {...register("email", { required: "Email is required" })}
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
          />
          {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-gray-700 font-medium">Password</label>
          <input
            type="password"
            placeholder="Your password"
            {...register("password", { required: "Password is required" })}
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
          />
          {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
        </div>

        <button
          type="submit"
          className="bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition flex justify-center items-center"
        >
          {status === "loading" ? "Logging in..." : "Login"}
        </button>

        <div className="text-center mt-2">
          <p className="text-gray-500 text-sm">
            Don’t have an account?
            <a href="/signup" className="text-purple-600 font-medium hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
