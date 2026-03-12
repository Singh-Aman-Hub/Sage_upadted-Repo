import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { GraduationCap, Mail, Lock, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

import { authApi } from "@/lib/api";

const SignupPage = () => {
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await userApi.register({ name, email, password, role: role === "college" ? "SENIOR" : "JUNIOR" });
      navigate("/login");
    } catch (err: any) {
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left - Brand */}
      <div className="hidden flex-1 items-center justify-center bg-accent lg:flex">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10">
            <GraduationCap className="h-12 w-12 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">SeniorAge</h2>
          <h3 className="mt-2 text-xl font-bold text-foreground">Platform To Find Your Perfect College Match</h3>
          <hr className="my-6 border-t border-border" />
          <p className="mx-auto mt-3 max-w-sm text-muted-foreground">
            Sign up to connect with seniors, explore options, and continue your journey.
          </p>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 md:px-16 lg:px-24">
        <Link to="/" className="mb-10 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">
            Senior<span className="text-primary">Age</span>
          </span>
        </Link>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground">Create an Account</h1>
          <p className="mt-2 text-muted-foreground">
            Already have an account? <Link to="/login" className="text-primary hover:underline">Sign In</Link>
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-foreground">Full Name</label>
              <div className="relative mt-1.5">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Your name here"
                  className="pl-10"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Email</label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="you@example.com"
                  className="pl-10"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Password</label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pl-10 pr-10"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">I am a</label>
              <select
                className="mt-1.5 w-full rounded-md border border-border bg-card px-3 py-2 text-sm text-foreground"
                value={role}
                onChange={e => setRole(e.target.value)}
                required
              >
                <option value="">Select the student type</option>
                <option value="school">School Student</option>
                <option value="college">College Student</option>
              </select>
              <p className="mt-1 text-xs text-red-600">* Choose "School Student" below to avail the services</p>
            </div>
            {error && <div className="text-red-600 text-sm text-center">{error}</div>}
            <Button className="mt-2 w-full gap-2" size="lg" type="submit" disabled={loading}>
              {loading ? "Signing Up..." : <>Sign Up <ArrowRight className="h-4 w-4" /></>}
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default SignupPage;
