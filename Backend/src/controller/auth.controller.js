import { supabase } from "../config/supabase.js";

export const register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!email || !password || !fullName) {
      return res.status(400).json({
        success: false,
        message: "Full name, email, and password are required",
      });
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      console.error("Registration error:", error.message);
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    // Check if user already exists (Supabase returns a user with
    // identities: [] when the email is already registered)
    if (data?.user?.identities?.length === 0) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Registration successful. OTP sent to your email for verification.",
      user: data.user,
    });
  } catch (err) {
    console.error("Register catch error:", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const sendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: false,
      },
    });

    if (error) {
      console.error("Send OTP error:", error.message);
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    console.error("Send OTP catch error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const verifyOTP = async (req, res) => {
  try {
    const { email, otp, type } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    // Use the provided type, default to "signup" for registration flow
    const otpType = type || "signup";

    const { data, error } =
      await supabase.auth.verifyOtp({
        email,
        token: otp,
        type: otpType,
      });

    if (error) {
      console.error("Verify OTP error:", error.message);
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
      session: data.session,
      user: data.user,
    });
  } catch (err) {
    console.error("Verify OTP catch error:", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      console.error("Login error:", error.message);
      return res.status(401).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(200).json({
      success: true,
      accessToken: data.session.access_token,
      refreshToken: data.session.refresh_token,
      user: data.user,
    });
  } catch (err) {
    console.error("Login catch error:", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

export const resendOTP = async (req, res) => {
  try {
    const { email, type } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const resendType = type || "signup";

    const { error } = await supabase.auth.resend({
      type: resendType,
      email,
    });

    if (error) {
      console.error("Resend OTP error:", error.message);
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(200).json({
      success: true,
      message: "OTP resent successfully",
    });
  } catch (err) {
    console.error("Resend OTP catch error:", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};