import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginShowcasePanel from "../components/login/LoginShowcasePanel";
import LoginHeader from "../components/login/LoginHeader";
import LoginForm from "../components/login/LoginForm";

const LoginPage = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleSwitchMode = (signUpMode) => {
    setIsSignUp(signUpMode);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.trim() || form.password.length < 6) {
      setError("Enter a valid email and a password with at least 6 characters.");
      return;
    }

    if (isSignUp && !form.name.trim()) {
      setError("Please enter your full name to create an account.");
      return;
    }

    if (onLoginSuccess) {
      onLoginSuccess({
        name: form.name || form.email.split("@")[0],
        email: form.email,
      });
    }

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#F7FAF8] text-emerald-950 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl rounded-[2.5rem] bg-white border border-emerald-950/10 overflow-hidden shadow-[0_24px_60px_rgba(4,36,27,0.08)] grid grid-cols-1 lg:grid-cols-12">
        <LoginShowcasePanel />

        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <LoginHeader isSignUp={isSignUp} onSwitchMode={handleSwitchMode} />
            <LoginForm
              isSignUp={isSignUp}
              form={form}
              error={error}
              onChange={handleChange}
              onSubmit={handleSubmit}
            />
          </div>

          <p className="mt-8 pt-5 border-t border-emerald-950/10 text-center text-xs text-emerald-950/55">
            {isSignUp ? "Already have an account?" : "New to Prasnthi Inn?"}{" "}
            <button
              type="button"
              onClick={() => handleSwitchMode(!isSignUp)}
              className="font-bold text-emerald-800 hover:text-emerald-600 cursor-pointer"
            >
              {isSignUp ? "Sign in here" : "Create an account"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;