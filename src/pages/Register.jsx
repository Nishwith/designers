import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { User, Mail, Lock, Loader2, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { signUp } from "../services/authService";
import GoogleSignInButton from "../components/GoogleSignInButton";
import SEO from "../components/SEO";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.password) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      const data = await signUp(formData.email, formData.password, {
        full_name: formData.fullName,
      });

      if (data?.user && !data?.session) {
        toast.success(
          "Success! Please check your email to verify your account before logging in.",
          { duration: 6000 }
        );
        navigate("/login");
      } else {
        toast.success("Account created successfully!");
        navigate("/onboarding");
      }
    } catch (error) {
      toast.error(error.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 -mt-16 md:-mt-20 pt-16 md:pt-20">
      <SEO
        canonical="https://designers.vishwakarmans.com"
        description="Join Vishwakarmans to showcase your interior and commercial design portfolio. Connect with high-value clients, grow your firm, and manage your business."
        keywords="join Vishwakarmans, interior designer jobs, list design business, interior design lead generation, Vishwakarmans partner"
        title="Become a Designer | Vishwakarmans Partner Network"
      />
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)]">
        {/* White form card with inner scroll fallback */}
        <div className="w-full max-w-md bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8 space-y-3 sm:space-y-4 animate-slide-up">
          <div className="flex justify-center mb-2">
            <img src="/logo.png" alt="Vishwakarmans Logo" className="h-10 sm:h-12 w-auto object-contain" />
          </div>
          <div className="space-y-1 text-center mb-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight font-heading">
              Create Partner Account
            </h2>
            <p className="text-gray-500 font-sans font-light text-sm">
              Enter your details to start your designer onboarding
            </p>
          </div>

          <div className="space-y-3">
            <GoogleSignInButton label="Sign up with Google" />
            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-gray-100"></div>
              <span className="flex-shrink mx-4 text-gray-500 text-xs font-bold uppercase tracking-wider">or register with email</span>
              <div className="flex-grow border-t border-gray-100"></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            <div className="space-y-3">
              {/* Full Name */}
              <div className="group relative border-b border-gray-100 focus-within:border-brand-accent transition-all duration-500 py-1.5">
                <label htmlFor="fullName" className="text-xs font-bold text-gray-500 tracking-widest uppercase block mb-1">Full Name</label>
                <div className="flex items-center">
                  <User className="h-5 w-5 text-gray-300 group-focus-within:text-brand-accent transition-colors duration-500 mr-3" />
                  <input type="text" id="fullName" name="fullName" autoComplete="name" value={formData.fullName} onChange={handleChange}
                    className="block w-full py-1.5 bg-transparent text-gray-900 placeholder-gray-300 text-base font-sans border-none outline-none focus:ring-0"
                    placeholder="John Doe" required />
                </div>
              </div>

              {/* Email */}
              <div className="group relative border-b border-gray-100 focus-within:border-brand-accent transition-all duration-500 py-1.5">
                <label htmlFor="email" className="text-xs font-bold text-gray-500 tracking-widest uppercase block mb-1">Email Address</label>
                <div className="flex items-center">
                  <Mail className="h-5 w-5 text-gray-300 group-focus-within:text-brand-accent transition-colors duration-500 mr-3" />
                  <input type="email" id="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange}
                    className="block w-full py-1.5 bg-transparent text-gray-900 placeholder-gray-300 text-base font-sans border-none outline-none focus:ring-0"
                    placeholder="name@example.com" required />
                </div>
              </div>

              {/* Password */}
              <div className="group relative border-b border-gray-100 focus-within:border-brand-accent transition-all duration-500 py-1.5">
                <label htmlFor="password" className="text-xs font-bold text-gray-500 tracking-widest uppercase block mb-1">Password</label>
                <div className="flex items-center">
                  <Lock className="h-5 w-5 text-gray-300 group-focus-within:text-brand-accent transition-colors duration-500 mr-3" />
                  <input type={showPassword ? "text" : "password"} id="password" name="password" autoComplete="new-password" value={formData.password} onChange={handleChange}
                    className="block w-full py-1.5 bg-transparent text-gray-900 placeholder-gray-300 text-base font-sans border-none outline-none focus:ring-0"
                    placeholder="••••••••" required />
                  <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}
                    className="inline-grid min-h-8 min-w-8 place-items-center text-gray-500 hover:text-gray-900 transition-colors ml-2 cursor-pointer">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <button disabled={loading}
                className="group relative w-full py-3 bg-gray-900 hover:bg-brand-accent text-white font-bold rounded-2xl transition-all duration-500 flex items-center justify-center gap-3 cursor-pointer shadow-xl shadow-slate-900/5 hover:shadow-brand-accent/25 hover:-translate-y-0.5 disabled:opacity-75">
                {loading ? <Loader2 className="animate-spin h-5 w-5" /> : "Create Account"}
              </button>
            </div>

            <div className="text-center text-xs sm:text-sm text-gray-500">
              Already have an account?{" "}
              <Link to="/login" className="text-orange-700 font-bold hover:underline transition-colors">
                Log in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
