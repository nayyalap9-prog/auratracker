import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { BarChart3, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import { motion } from "motion/react";

const FEATURES = [
  {
    icon: TrendingUp,
    label: "Smart Analytics",
    desc: "Visual insights into your spending patterns",
  },
  {
    icon: ShieldCheck,
    label: "Budget Alerts",
    desc: "Real-time warnings before you overspend",
  },
  {
    icon: BarChart3,
    label: "Category Tracking",
    desc: "Detailed breakdown by expense category",
  },
];

export default function LoginPage() {
  const { login, isInitializing, isLoggingIn } = useAuth();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Background gradient */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, oklch(0.75 0.15 190 / 0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <Card
            className="border-border bg-card shadow-elevated p-8"
            data-ocid="login.card"
          >
            {/* Logo */}
            <div className="flex flex-col items-center mb-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 mb-4">
                <Zap className="h-7 w-7 text-primary" strokeWidth={2.5} />
              </div>
              <h1 className="font-display text-2xl font-bold text-foreground">
                <span className="text-primary">Aura</span>Tracker
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground text-center">
                Your intelligent expense companion.
                <br />
                Track, analyze, and take control.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3 mb-8">
              {FEATURES.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.4 }}
                    className="flex items-center gap-3 rounded-lg bg-muted/50 px-3.5 py-2.5"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 shrink-0">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {f.label}
                      </p>
                      <p className="text-xs text-muted-foreground">{f.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <Button
              onClick={login}
              disabled={isInitializing || isLoggingIn}
              className="w-full h-11 font-semibold text-sm"
              data-ocid="login.sign_in_button"
            >
              {isInitializing
                ? "Initializing…"
                : isLoggingIn
                  ? "Opening login…"
                  : "Sign in with Internet Identity"}
            </Button>

            <p className="mt-4 text-center text-xs text-muted-foreground">
              Secured by the Internet Computer protocol.
              <br />
              No email or password required.
            </p>
          </Card>
        </motion.div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </div>
  );
}
