import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "@/lib/api";
import { GraduationCap, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

const LoginPage = () => {
  const [role, setRole] = useState<"junior" | "senior">("junior");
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
      await authApi.login({ email, password });
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left - Form */}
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
          <h1 className="text-3xl font-bold text-foreground">Welcome back</h1>
          <p className="mt-2 text-muted-foreground">Sign in to continue your mentorship journey</p>

          <div className="mt-6">
            <label className="text-sm font-medium text-foreground">I am a</label>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {(["junior", "senior"] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`rounded-xl border-2 px-4 py-3 text-center transition-colors ${
                    role === r
                      ? "border-primary bg-accent"
                      : "border-border bg-card hover:border-muted-foreground/30"
                  }`}
                >
                  <div className="font-semibold text-foreground capitalize">{r}</div>
                  <div className="text-xs text-muted-foreground">
                    {r === "junior" ? "Looking for guidance" : "Ready to mentor"}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-sm font-medium text-foreground">Email address</label>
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
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">Password</label>
                <button className="text-sm text-primary hover:underline" type="button">Forgot password?</button>
              </div>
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && <div className="text-red-600 text-sm text-center">{error}</div>}
            <Button className="mt-2 w-full gap-2" size="lg" type="submit" disabled={loading}>
              {loading ? "Signing In..." : <>Sign In <ArrowRight className="h-4 w-4" /></>}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/signup" className="font-medium text-primary hover:underline">Sign up for free</Link>
          </p>
        </motion.div>
      </div>

      {/* Right - Brand */}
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
    </div>
  );
};

export default LoginPage;
