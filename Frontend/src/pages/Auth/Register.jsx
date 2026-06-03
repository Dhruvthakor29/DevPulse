import React, { useState } from "react";
import { Link , useNavigate} from "react-router-dom";
import AuthLayout from "../../Layout/AuthLayout";
import toast from "react-hot-toast";


import axios from "axios";

const Register = () => {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!fullName || !email || !password) {
        setError("Please fill in all fields");
        toast.error("Please fill in all fields");
        setLoading(false);
        return;
      }

      if (password.length < 6) {
        setError("Password must be at least 6 characters");
        toast.error("Password must be at least 6 characters");
        setLoading(false);
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        { fullName, email, password }
      );

      if (res.data.success) {
        toast.success("OTP sent! Check your email to verify your account.");
        setShowOtp(true);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
      toast.error("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    setError("");
    setLoading(true);

    try {
      if (!otp) {
        setError("Please enter the OTP");
        toast.error("Please enter the OTP");
        setLoading(false);
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        {
          email,
          otp,
          type: "signup",
        }
      );

      if (res.data.success) {
        localStorage.setItem(
          "token",
          res.data.session.access_token
        );

        toast.success("Account created successfully");
        navigate("/login");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "OTP verification failed. Please try again."
      );
      toast.error("OTP verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/resend-otp",
        { email, type: "signup" }
      );

      if (res.data.success) {
        toast.success("OTP resent! Check your email.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to resend OTP. Please try again."
      );
      toast.error("Failed to resend OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };



  return (
    <AuthLayout>
      {!showOtp ? (<div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center ">
          <h1 className="mt-2 text-4xl font-bold text-text-primary">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Join DevPulse and start your journey today.
          </p>
        </div>

        {/* Form */}
        <div className=" p-8 shadow-lg rounded-3xl ">
          <form className="space-y-5" onSubmit={handleRegister}>
            {/* Error Message */}
            {/* {error && (
              <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )} */}

            {/* Full Name */}
            <div>
              <label className="block mb-2 text-sm font-medium text-text-secondary">
                Full Name
              </label>

              <input
                type="text"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl bg-surface border border-border px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 text-sm font-medium text-text-secondary">
                Email Address
              </label>

              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-surface border border-border px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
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




            {/* Terms */}
            <label className="flex items-start gap-2 text-sm text-text-secondary">
              <input
                type="checkbox"
                className="accent-primary mt-1"
              />
              <span>
                I agree to the{" "}
                <Link
                  to="/terms"
                  className="text-primary hover:opacity-80"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  className="text-primary hover:opacity-80"
                >
                  Privacy Policy
                </Link>
              </span>
            </label>

            {/* Register Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-primary py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>


          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="h-px flex-1 bg-border"></div>
            <span className="px-4 text-sm text-text-muted">OR</span>
            <div className="h-px flex-1 bg-border"></div>
          </div>

          {/* Google */}
          <button
            type="button"
            className="w-full rounded-xl border border-border bg-surface py-3 text-text-primary transition hover:bg-surface-hover"
            
          >
            Continue with Google
          </button>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-text-secondary">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-primary"
          >
            Sign In
          </Link>
        </p>
      </div>) : (
        <div className="w-full max-w-md space-y-4">
          <h3 className="text-center text-lg font-semibold text-text-primary">
            Verify Your Email
          </h3>

          <p className="text-center text-sm text-text-secondary">
            We've sent a verification code to <strong>{email}</strong>. Check your inbox (and spam folder).
          </p>

          {/* Error Message */}
          {error && (
            <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full rounded-xl bg-surface border border-border px-4 py-3 text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none"
          />

          <button
            onClick={handleVerifyOtp}
            disabled={loading}
            className="w-full rounded-xl bg-primary py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>

          <button
            onClick={handleResendOtp}
            disabled={loading}
            className="w-full rounded-xl border border-border bg-surface py-3 text-sm text-text-secondary transition hover:bg-surface-hover disabled:opacity-50"
          >
            Didn't receive the code? Resend OTP
          </button>

          <button
            onClick={() => { setShowOtp(false); setError(""); }}
            className="w-full text-center text-sm text-text-muted hover:text-text-secondary transition"
          >
            ← Back to registration
          </button>
        </div>
      )}



    </AuthLayout>
  );
};

export default Register;