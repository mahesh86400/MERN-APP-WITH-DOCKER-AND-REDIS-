import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AuthBrandPanel from "@/components/AuthBrandPanel";
import { USER_API_URL } from "@/lib/api";

const Register = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

const handleRegister = async (event) => {
  event.preventDefault();
  setError("");
  setLoading(true);

  try {
    const response = await fetch(`${USER_API_URL}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          password,
        }),
      });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.message || "Registration failed");
    }

    navigate("/login");
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
};

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-violet-100 via-background to-rose-100 px-4 py-10 text-foreground sm:px-6 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-violet-950">
      <div className="absolute -left-24 -top-24 size-72 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/10" />
      <div className="absolute -bottom-24 -right-24 size-80 rounded-full bg-rose-400/20 blur-3xl dark:bg-fuchsia-500/10" />

      <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl items-center gap-12 md:grid-cols-[1fr_440px]">
        <AuthBrandPanel />

        <section className="w-full max-w-md justify-self-center rounded-3xl border border-white/70 bg-white/80 p-6 shadow-2xl shadow-violet-500/10 backdrop-blur-xl transition-all duration-300 hover:shadow-violet-500/20 dark:border-white/15 dark:bg-slate-900/80 sm:p-8">
        <Link className="text-sm font-medium text-muted-foreground hover:text-foreground" to="/">
          ← Back to home
        </Link>

        <h1 className="text-3xl font-semibold tracking-tight">Create account</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Enter your details to create a new account.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleRegister}>
          <div>
            <label
              className="mb-2 block text-sm font-medium"
              htmlFor="fullName"
            >
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="Enter your full name"
              autoComplete="name"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-all focus:border-ring focus:ring-3 focus:ring-ring/20 dark:border-white/30"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-all focus:border-ring focus:ring-3 focus:ring-ring/20 dark:border-white/30"
              required
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium"
              htmlFor="password"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a password"
              autoComplete="new-password"
              className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition-all focus:border-ring focus:ring-3 focus:ring-ring/20 dark:border-white/30"
              required
            />
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <Button className="w-full" size="lg" type="submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            className="font-medium text-primary hover:underline"
            to="/login"
          >
            Sign in
          </Link>
        </p>
        </section>
      </div>
    </main>
  );
};

export default Register;
