import { CheckCircle2, ListTodo, ShieldCheck } from "lucide-react";

const AuthBrandPanel = () => {
  return (
    <aside className="hidden flex-col justify-between py-8 md:flex">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-600 dark:text-violet-300">
          Todo App
        </p>
        <h2 className="mt-5 max-w-lg text-5xl font-bold leading-tight tracking-tight">
          Turn your plans into finished work.
        </h2>
        <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
          Keep every task in one focused workspace and make progress one item
          at a time.
        </p>
      </div>

      <div className="space-y-4">
        {[
          [ListTodo, "Create and organize tasks"],
          [CheckCircle2, "Update and finish your work"],
          [ShieldCheck, "Keep your account protected"],
        ].map(([Icon, text]) => (
          <div
            key={text}
            className="flex items-center gap-3 rounded-2xl border border-white/50 bg-white/45 p-4 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
              <Icon className="size-5" />
            </span>
            <p className="font-medium">{text}</p>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default AuthBrandPanel;
