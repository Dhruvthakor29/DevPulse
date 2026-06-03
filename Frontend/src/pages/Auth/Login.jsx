import React ,{useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../Layout/AuthLayout";
import toast from "react-hot-toast";


import axios from "axios";
const Login = () => {

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);


  const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    if (res.data.success) {
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success("Login successful");
      navigate("/dashboard");
    }
  } catch (err) {
    toast.error(err.response?.data?.message || "Login failed");
  }
};

  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        {/* Header */}
        <div className=" text-center">
          <h1 className="mt-2 text-4xl font-bold text-text-primary">
            Sign In
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Access your account and continue your journey.
          </p>
        </div>

        {/* Form */}
        <div className="bg--color-card  p-8 shadow-lg">
          <form className="space-y-5">
            {/* Email */}
            <div>
              <label className="block mb-2 text-sm font-medium text--color-text-secondary">
                Email Address
              </label>

              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-color-surface border border-color-border px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 text-sm font-medium text-text-secondary">
                Password
              </label>

              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl bg-surface border border-border px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
              />
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-text-secondary">
                <input
                  type="checkbox"
                  className="accent-primary"
                />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="text-primary hover:opacity-80"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
                onClick={handleLogin}
              className="w-full rounded-xl bg-primary py-3 font-semibold text-white transition hover:opacity-90"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="h-px flex-1 bg-border"></div>
            <span className="px-4 text-sm text-text-muted">
              OR
            </span>
            <div className="h-px flex-1 bg-border"></div>
          </div>

          {/* Google Login */}
          <button
            type="button"
            className="w-full rounded-xl border border-border bg-surface py-3 text-text-primary transition hover:bg-surface-hover"
          >
            Continue with Google
          </button>
        </div>

       
        <p className="mt-6 text-center text-sm text-text-secondary">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-primary"
          >
            Create Account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default Login;