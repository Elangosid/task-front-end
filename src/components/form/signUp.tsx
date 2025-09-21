import { useForm } from "react-hook-form";
import type { SubmitHandler } from 'react-hook-form';
import { signupUser } from "../../features/authSlice";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../Store";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

type Role = "SA" | "PM" | "TL";

interface SignupFormInputs {
    name: string;
    email: string;
    password: string;
    role: Role;
}

export default function Signup() {
    const dispatch = useDispatch<AppDispatch>();
    const { status, error } = useSelector((state: any) => state.auth);
    const navigate = useNavigate()
    const { register, handleSubmit, formState: { errors } } = useForm<SignupFormInputs>();

    const onSubmit: SubmitHandler<SignupFormInputs> = async (data) => {
        const res = await dispatch(signupUser(data));
        if (signupUser.fulfilled.match(res)) {
            toast.success("SignIn successful!");
            navigate('/')
        } else {
            toast.error(res.payload || error || "SignIn failed");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-100">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md flex flex-col gap-6 border border-gray-200"
            >
                <h2 className="text-3xl font-extrabold text-gray-800 text-center">Create Account</h2>
                <p className="text-center text-gray-500 text-sm">Signup your account</p>

                <div className="flex flex-col gap-1">
                    <label className="text-gray-700 font-medium">Name</label>
                    <input
                        type="text"
                        placeholder="Your Name"
                        {...register("name", { required: "Name is required" })}
                        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
                    />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-gray-700 font-medium">Email</label>
                    <input
                        type="email"
                        placeholder="you@example.com"
                        {...register("email", { required: "Email is required" })}
                        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-gray-700 font-medium">Password</label>
                    <input
                        type="password"
                        placeholder="Your Password"
                        {...register("password", { required: "Password is required" })}
                        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
                    />
                    {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-gray-700 font-medium">Role</label>
                    <select
                        {...register("role", { required: "Role is required" })}
                        className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
                        defaultValue=""
                    >
                        <option value="" disabled>Select Role</option>
                        <option value="SA">Super Admin</option>
                        <option value="PM">Project Manager</option>
                        <option value="TL">Team Lead</option>
                    </select>
                    {errors.role && <p className="text-red-500 text-sm">{errors.role.message}</p>}
                </div>

                <button
                    type="submit"
                    className="bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition flex justify-center items-center"
                >
                    {status === "loading" ? "Signing up..." : "Sign Up"}
                </button>

                {error && <p className="text-red-500 text-center text-sm">{error}</p>}

                <div className="text-center mt-2">
                    <p className="text-gray-500 text-sm">
                        Already have an account?{" "}
                        <a href="/" className="text-purple-600 font-medium hover:underline">
                            Login
                        </a>
                    </p>
                </div>
            </form>
        </div>
    );
}
