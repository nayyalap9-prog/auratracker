import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  Calendar,
  Check,
  Copy,
  DollarSign,
  Info,
  LogOut,
  Moon,
  Palette,
  Settings,
  Shield,
  Sun,
  User,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

type Currency = "USD" | "EUR" | "GBP" | "JPY" | "CAD" | "AUD" | "CHF" | "INR";
type DateFormat = "MM/DD/YYYY" | "DD/MM/YYYY" | "YYYY-MM-DD";

interface Preferences {
  currency: Currency;
  dateFormat: DateFormat;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const CURRENCIES: { value: Currency; label: string; symbol: string }[] = [
  { value: "USD", label: "US Dollar", symbol: "$" },
  { value: "EUR", label: "Euro", symbol: "€" },
  { value: "GBP", label: "British Pound", symbol: "£" },
  { value: "JPY", label: "Japanese Yen", symbol: "¥" },
  { value: "CAD", label: "Canadian Dollar", symbol: "CA$" },
  { value: "AUD", label: "Australian Dollar", symbol: "A$" },
  { value: "CHF", label: "Swiss Franc", symbol: "CHF" },
  { value: "INR", label: "Indian Rupee", symbol: "₹" },
];

const DATE_FORMATS: { value: DateFormat; label: string; example: string }[] = [
  { value: "MM/DD/YYYY", label: "MM/DD/YYYY", example: "12/31/2025" },
  { value: "DD/MM/YYYY", label: "DD/MM/YYYY", example: "31/12/2025" },
  { value: "YYYY-MM-DD", label: "YYYY-MM-DD", example: "2025-12-31" },
];

const MEMBER_SINCE = "April 2026";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function loadPreferences(): Preferences {
  try {
    const raw = localStorage.getItem("auratracker-preferences");
    if (raw) return JSON.parse(raw) as Preferences;
  } catch {
    // ignore
  }
  return { currency: "USD", dateFormat: "MM/DD/YYYY" };
}

function savePreferences(prefs: Preferences) {
  localStorage.setItem("auratracker-preferences", JSON.stringify(prefs));
}

function getTheme(): boolean {
  const saved = localStorage.getItem("auratracker-theme");
  if (saved) return saved === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

// ─── Section header ───────────────────────────────────────────────────────────

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <CardHeader className="pb-4">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15">
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <div>
          <CardTitle className="text-base font-display">{title}</CardTitle>
          <CardDescription className="text-xs mt-0.5">
            {description}
          </CardDescription>
        </div>
      </div>
    </CardHeader>
  );
}

// ─── Read-only field ──────────────────────────────────────────────────────────

function ReadOnlyField({
  label,
  value,
  mono = false,
  action,
}: {
  label: string;
  value: string;
  mono?: boolean;
  action?: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
        {label}
      </Label>
      <div className="flex items-center gap-2">
        <div
          className={cn(
            "flex-1 min-w-0 rounded-md bg-muted/60 border border-border px-3 py-2 text-sm text-foreground",
            mono && "font-mono text-xs",
          )}
        >
          <span className="truncate block">{value}</span>
        </div>
        {action}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function SettingsPage() {
  const { principalText, logout } = useAuth();

  const [prefs, setPrefs] = useState<Preferences>(loadPreferences);
  const [isDark, setIsDark] = useState(getTheme);
  const [copied, setCopied] = useState(false);

  // Keep theme state in sync if toggled elsewhere
  useEffect(() => {
    const onStorage = () => setIsDark(getTheme());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Persist preference changes immediately
  function updatePrefs(partial: Partial<Preferences>) {
    const next = { ...prefs, ...partial };
    setPrefs(next);
    savePreferences(next);
    toast.success("Preference saved", { duration: 2000 });
  }

  function toggleTheme(dark: boolean) {
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("auratracker-theme", dark ? "dark" : "light");
    toast.success(`Switched to ${dark ? "dark" : "light"} mode`, {
      duration: 2000,
    });
  }

  function copyPrincipal() {
    if (!principalText) return;
    navigator.clipboard.writeText(principalText).then(() => {
      setCopied(true);
      toast.success("Principal copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const shortPrincipal = principalText
    ? `${principalText.slice(0, 10)}...${principalText.slice(-6)}`
    : "—";

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <div className="min-h-screen bg-background" data-ocid="settings.page">
      {/* Page header */}
      <div className="border-b border-border bg-card/60 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/20">
            <Settings className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display font-bold text-xl text-foreground">
              Settings
            </h1>
            <p className="text-xs text-muted-foreground">
              Manage your account and preferences
            </p>
          </div>
        </div>
      </div>

      <motion.div
        className="max-w-2xl mx-auto px-4 py-8 space-y-5"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* ── Account ─────────────────────────────────────────────────────── */}
        <motion.div variants={itemVariants}>
          <Card
            className="border-border bg-card"
            data-ocid="settings.account.card"
          >
            <SectionHeading
              icon={User}
              title="Account"
              description="Your Internet Identity information"
            />
            <CardContent className="space-y-4">
              <ReadOnlyField
                label="Principal ID"
                value={shortPrincipal}
                mono
                action={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0"
                    onClick={copyPrincipal}
                    aria-label="Copy principal"
                    data-ocid="settings.account.copy_principal_button"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                    )}
                  </Button>
                }
              />
              <ReadOnlyField label="Member Since" value={MEMBER_SINCE} />
              <ReadOnlyField label="Authentication" value="Internet Identity" />
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Preferences ─────────────────────────────────────────────────── */}
        <motion.div variants={itemVariants}>
          <Card
            className="border-border bg-card"
            data-ocid="settings.preferences.card"
          >
            <SectionHeading
              icon={DollarSign}
              title="Preferences"
              description="Localisation and display settings"
            />
            <CardContent className="space-y-5">
              <div className="space-y-1.5">
                <Label
                  htmlFor="currency-select"
                  className="text-xs text-muted-foreground uppercase tracking-wide font-medium"
                >
                  Currency
                </Label>
                <Select
                  value={prefs.currency}
                  onValueChange={(v) =>
                    updatePrefs({ currency: v as Currency })
                  }
                >
                  <SelectTrigger
                    id="currency-select"
                    className="w-full"
                    data-ocid="settings.preferences.currency_select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CURRENCIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-xs text-muted-foreground w-6">
                            {c.symbol}
                          </span>
                          <span>{c.label}</span>
                          <Badge variant="outline" className="text-xs ml-auto">
                            {c.value}
                          </Badge>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="date-format-select"
                  className="text-xs text-muted-foreground uppercase tracking-wide font-medium"
                >
                  Date Format
                </Label>
                <Select
                  value={prefs.dateFormat}
                  onValueChange={(v) =>
                    updatePrefs({ dateFormat: v as DateFormat })
                  }
                >
                  <SelectTrigger
                    id="date-format-select"
                    className="w-full"
                    data-ocid="settings.preferences.date_format_select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DATE_FORMATS.map((f) => (
                      <SelectItem key={f.value} value={f.value}>
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-xs">{f.label}</span>
                          <span className="text-muted-foreground text-xs">
                            e.g. {f.example}
                          </span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Appearance ──────────────────────────────────────────────────── */}
        <motion.div variants={itemVariants}>
          <Card
            className="border-border bg-card"
            data-ocid="settings.appearance.card"
          >
            <SectionHeading
              icon={Palette}
              title="Appearance"
              description="Control the visual theme of AuraTracker"
            />
            <CardContent>
              <div className="flex items-center justify-between rounded-lg bg-muted/40 border border-border px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-background border border-border">
                    {isDark ? (
                      <Moon className="h-4 w-4 text-primary" />
                    ) : (
                      <Sun className="h-4 w-4 text-accent" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {isDark ? "Dark Mode" : "Light Mode"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {isDark
                        ? "Easy on the eyes in low light"
                        : "Bright and clear for daytime use"}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={isDark}
                  onCheckedChange={toggleTheme}
                  aria-label="Toggle dark mode"
                  data-ocid="settings.appearance.dark_mode_switch"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── About ───────────────────────────────────────────────────────── */}
        <motion.div variants={itemVariants}>
          <Card
            className="border-border bg-card"
            data-ocid="settings.about.card"
          >
            <SectionHeading
              icon={Info}
              title="About"
              description="AuraTracker application information"
            />
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 rounded-lg bg-muted/40 border border-border px-4 py-3">
                {/* Mini logo mark */}
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 shrink-0">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-foreground">
                      <span className="text-primary">Aura</span>Tracker
                    </span>
                    <Badge variant="secondary" className="text-xs font-mono">
                      v1.0.0
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                    A premium expense tracker with smart budgeting, real-time
                    insights, and beautiful analytics — built to help you take
                    control of your finances with clarity and confidence.
                  </p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    icon: Shield,
                    label: "Platform",
                    value: "Internet Computer",
                  },
                  { icon: Calendar, label: "Released", value: "April 2026" },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="rounded-md bg-muted/30 border border-border px-3 py-2.5"
                  >
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Icon className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
                        {label}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-foreground">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Danger Zone ─────────────────────────────────────────────────── */}
        <motion.div variants={itemVariants}>
          <Card
            className="border-destructive/40 bg-card"
            data-ocid="settings.danger.card"
          >
            <SectionHeading
              icon={AlertTriangle}
              title="Danger Zone"
              description="Irreversible actions — proceed with caution"
            />
            <CardContent>
              <div className="flex items-center justify-between rounded-lg bg-destructive/8 border border-destructive/30 px-4 py-3">
                <div className="min-w-0 mr-4">
                  <p className="text-sm font-medium text-foreground">
                    Sign Out
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    End your current session and return to the login screen.
                  </p>
                </div>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="destructive"
                      size="sm"
                      className="shrink-0"
                      data-ocid="settings.danger.sign_out_button"
                    >
                      <LogOut className="h-3.5 w-3.5 mr-1.5" />
                      Sign Out
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent data-ocid="settings.danger.sign_out_dialog">
                    <AlertDialogHeader>
                      <AlertDialogTitle className="font-display">
                        Sign out of AuraTracker?
                      </AlertDialogTitle>
                      <AlertDialogDescription>
                        You will be redirected to the login screen. Your data is
                        safely stored on the Internet Computer and will be
                        available when you sign back in.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel data-ocid="settings.danger.sign_out_cancel_button">
                        Cancel
                      </AlertDialogCancel>
                      <AlertDialogAction
                        onClick={logout}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        data-ocid="settings.danger.sign_out_confirm_button"
                      >
                        Sign Out
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
