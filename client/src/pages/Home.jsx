import {
  ArrowRight,
  Check,
  CheckCircle2,
  ListTodo,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PublicNavbar from "@/components/PublicNavbar";

// Information displayed in the feature cards below the hero section.
const features = [
  {
    icon: ListTodo,
    title: "Organize your tasks",
    description: "Create and manage todos in a clean, simple workspace.",
  },
  {
    icon: CheckCircle2,
    title: "Stay on track",
    description: "Update and complete tasks as your plans change.",
  },
  {
    icon: ShieldCheck,
    title: "Your account, secured",
    description: "Sign in to keep your personal todo list available.",
  },
];

// The large heading and the two main action buttons.
const HeroSection = () => {
  return (
    <section className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 min-[500px]:grid-cols-[1fr_0.85fr] min-[500px]:py-20 lg:py-24">
      <div className="relative z-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/60 bg-violet-100/80 px-4 py-2 text-sm font-medium text-violet-700 shadow-sm dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-200">
          <Sparkles className="size-4" />
          Simple task management
        </span>

        <h1 className="mt-7 max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
          Plan less.
          <span className="block bg-gradient-to-r from-violet-600 via-fuchsia-500 to-rose-500 bg-clip-text text-transparent dark:from-violet-300 dark:via-fuchsia-300 dark:to-rose-300">
            Finish more.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
          A focused todo workspace that helps you capture tasks, stay on track,
          and finish what matters without the clutter.
        </p>

        <div className="mt-9 flex flex-col gap-3 min-[500px]:flex-row">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-xl px-6 shadow-lg shadow-violet-500/20"
          >
            <Link to="/register">
              Create an account
              <ArrowRight />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-xl px-6"
          >
            <Link to="/login">Sign in</Link>
          </Button>
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <Check className="size-4 text-violet-500" />
            Fast and focused
          </span>
          <span className="flex items-center gap-2">
            <Check className="size-4 text-violet-500" />
            Secure account
          </span>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-lg">
        <div className="absolute -inset-8 rounded-full bg-violet-500/20 blur-3xl dark:bg-violet-500/10" />

        <div className="relative rotate-1 rounded-3xl border border-white/60 bg-white/80 p-5 shadow-2xl shadow-violet-500/15 backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/75">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Today
              </p>
              <h2 className="mt-1 text-xl font-semibold">My focus list</h2>
            </div>
            <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-500/20 dark:text-violet-200">
              3 tasks
            </span>
          </div>

          <div className="space-y-3">
            {[
              ["Finish project page", true],
              ["Review tomorrow's plan", false],
              ["Organize task list", false],
            ].map(([text, completed]) => (
              <div
                key={text}
                className="flex items-center gap-3 rounded-2xl border border-border bg-background/80 p-4 shadow-sm"
              >
                <span
                  className={`flex size-6 items-center justify-center rounded-full border ${
                    completed
                      ? "border-violet-500 bg-violet-500 text-white"
                      : "border-border"
                  }`}
                >
                  {completed && <Check className="size-3.5" />}
                </span>
                <p
                  className={`text-sm ${
                    completed
                      ? "text-muted-foreground line-through"
                      : "font-medium"
                  }`}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-500 p-4 text-white">
            <p className="text-xs font-medium text-white/75">Daily progress</p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/25">
              <div className="h-full w-1/3 rounded-full bg-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// One card in the feature section.
const FeatureCard = (props) => {
  const { icon: Icon, title, description } = props;

  return (
    <article className="rounded-2xl border border-border bg-card/80 p-6 text-left shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl dark:border-white/20">
      <Icon className="size-6 text-primary" />

      <h2 className="mt-4 text-lg font-semibold">{title}</h2>

      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </article>
  );
};

// The three feature cards displayed under the hero.
const FeaturesSection = () => {
  return (
    <section className="mx-auto grid max-w-6xl gap-5 px-6 pb-20 sm:grid-cols-3">
      {features.map((feature) => (
        <FeatureCard
          key={feature.title}
          icon={feature.icon}
          title={feature.title}
          description={feature.description}
        />
      ))}
    </section>
  );
};

const Home = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-violet-50 via-background to-rose-50 text-foreground transition-colors duration-300 dark:bg-gradient-to-br dark:from-slate-950 dark:via-slate-900 dark:to-violet-950">
      <PublicNavbar />

      <main>
        <HeroSection />
        <FeaturesSection />
      </main>
    </div>
  );
};

export default Home;
