import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Eye,
  EyeOff,
  Gauge,
  Github,
  KeyRound,
  LockKeyhole,
  Mail,
  MousePointer2,
  Network,
  RefreshCw,
  Workflow,
  Zap,
} from "lucide-react";
import { alertService } from "@/services/alert";
import { User } from "@/models/User";
import { setLoggedInUser } from "@/stores/user-store";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — Drowable Sync" },
      { name: "description", content: "Access your Drowable Sync creative workspace." },
      { property: "og:title", content: "Sign in — Drowable Sync" },
      { property: "og:description", content: "Access your Drowable Sync creative workspace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    if (!email || !password) {
      setNotice("Enter your email address and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const loggedInUser = await User.login(email, password);
      setLoggedInUser(loggedInUser);

      if (formData.has("remember")) {
        localStorage.setItem("drowable.rememberedEmail", email);
      } else {
        localStorage.removeItem("drowable.rememberedEmail");
      }

      alertService.success("Signed in successfully.");
      await navigate({ to: "/projects" });
    } catch (error) {
      const description =
        error instanceof Error ? error.message : "Please check your connection and try again.";
      setNotice(`Unable to sign in. ${description}`);
      alertService.error("Unable to sign in.", { description });
    } finally {
      setIsSubmitting(false);
    }
  }

  function showPreviewNotice(message: string) {
    alertService.info(message);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-drowable-surface text-drowable-on-surface selection:bg-drowable-primary-container selection:text-drowable-on-primary-container">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-drowable-secondary-container/20 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 size-80 rounded-full bg-drowable-tertiary-container/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-1/4 size-80 rounded-full bg-drowable-primary-container/20 blur-[100px]"
      />

      <div className="relative grid min-h-screen grid-cols-1 lg:grid-cols-[7fr_5fr]">
        <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden border-r border-drowable-outline-variant bg-drowable-surface-container-lowest p-8 lg:flex xl:p-12">
          <div className="relative z-10 flex items-center justify-between">
            <Brand />
            <div className="inline-flex items-center gap-2 rounded-full border border-drowable-outline-variant bg-drowable-surface-container-high px-3 py-1.5 font-mono text-[11px] text-drowable-on-surface-variant">
              <span className="size-2 animate-pulse rounded-full bg-drowable-tertiary" />
              v2.4.0 Studio Live
            </div>
          </div>

          <div className="relative z-10 mx-auto my-auto w-full max-w-xl py-10">
            <div className="overflow-hidden rounded-2xl border border-drowable-outline-variant bg-drowable-surface-container-low/90 p-5 shadow-2xl shadow-black/30 backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between border-b border-drowable-outline-variant pb-3">
                <div className="flex items-center gap-2 font-mono text-[11px] text-drowable-on-surface-variant">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-drowable-surface-variant" />
                    <span className="size-2.5 rounded-full bg-drowable-surface-variant" />
                    <span className="size-2.5 rounded-full bg-drowable-surface-variant" />
                  </span>
                  <span className="ml-1">vectors / brand-identity-aurora.drw</span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-drowable-tertiary">
                  <RefreshCw aria-hidden="true" className="size-3.5" />
                  Synced (0.4ms)
                </span>
              </div>

              <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-xl border border-drowable-outline-variant/60 bg-drowable-surface-container-lowest [background-image:radial-gradient(circle,rgba(70,69,84,0.4)_1px,transparent_1px)] [background-size:16px_16px]">
                <div className="relative flex h-32 w-48 flex-col justify-between rounded-xl border border-drowable-primary/40 bg-gradient-to-tr from-drowable-secondary-container via-drowable-primary-container/40 to-drowable-tertiary-container/30 p-3 shadow-lg">
                  <div className="flex items-start justify-between">
                    <span className="rounded border border-drowable-outline-variant bg-drowable-surface-container-lowest/80 px-1.5 py-0.5 font-mono text-[10px]">
                      Node #402
                    </span>
                    <Network aria-hidden="true" className="size-4 text-drowable-primary" />
                  </div>
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span>HSL: 240, 84%, 72%</span>
                    <span className="text-drowable-tertiary">100% Mesh</span>
                  </div>
                </div>

                <div className="absolute left-[22%] top-12 flex flex-col items-start">
                  <MousePointer2
                    aria-hidden="true"
                    className="size-4 fill-drowable-tertiary text-drowable-tertiary"
                  />
                  <span className="mt-1 whitespace-nowrap rounded bg-drowable-tertiary px-2 py-0.5 font-mono text-[10px] text-drowable-on-tertiary shadow-md">
                    <strong>Elena</strong> is tweaking gradient...
                  </span>
                </div>
                <div className="absolute bottom-8 right-[18%] flex flex-col items-start">
                  <MousePointer2
                    aria-hidden="true"
                    className="size-4 fill-drowable-secondary text-drowable-secondary"
                  />
                  <span className="mt-1 whitespace-nowrap rounded bg-drowable-secondary-container px-2 py-0.5 font-mono text-[10px] text-drowable-on-secondary shadow-md">
                    <strong>Mateo</strong>: Approved bezier paths
                  </span>
                </div>

                <div className="absolute bottom-2 left-2 flex items-center gap-2 rounded border border-drowable-outline-variant bg-drowable-surface-container-high/90 px-2.5 py-1 font-mono text-[10px] text-drowable-on-surface-variant backdrop-blur">
                  <span>Zoom 120%</span>
                  <span className="text-drowable-outline-variant">|</span>
                  <span>X: 1420 Y: -840</span>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-3 border-t border-drowable-outline-variant pt-4">
                <blockquote className="text-lg font-medium italic leading-relaxed">
                  “Drowable Sync cut our studio review cycles by 70%.”
                </blockquote>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid size-10 place-items-center rounded-full border border-drowable-outline-variant bg-gradient-to-br from-drowable-indigo-500 to-drowable-purple-700 text-sm font-semibold text-white">
                      EV
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-semibold">
                        Elena Vance
                        <BadgeCheck
                          aria-label="Verified"
                          className="size-4 fill-drowable-tertiary text-drowable-surface"
                        />
                      </div>
                      <span className="text-xs text-drowable-on-surface-variant">
                        Design Director at StudioPulse
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] text-drowable-on-surface-variant">
                    <Gauge aria-hidden="true" className="size-4 text-drowable-primary" />
                    Zero Latency
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <StatCard icon={Activity} value="10k+" label="Creative Teams" />
              <StatCard icon={Zap} value="99.9%" label="Real-time Uptime" />
            </div>
          </div>

          <footer className="relative z-10 flex items-center justify-between border-t border-drowable-outline-variant pt-4 font-mono text-[10px] text-drowable-on-surface-variant">
            <span>© 2025 Drowable Systems Inc.</span>
            <div className="flex items-center gap-3">
              <span>Infrastructure</span>
              <span aria-hidden="true">•</span>
              <span>Security Enclave</span>
            </div>
          </footer>
        </section>

        <section className="flex min-h-screen flex-col justify-between px-5 py-6 sm:px-10 lg:px-12 xl:px-16">
          <header className="flex items-center justify-between border-b border-drowable-outline-variant pb-4 lg:border-0 lg:pb-0">
            <Link to="/" className="inline-flex items-center gap-2.5 lg:hidden">
              <BrandMark />
              <span className="font-semibold tracking-tight">Drowable Sync</span>
            </Link>
            <span className="ml-auto font-mono text-[11px] text-drowable-on-surface-variant lg:hidden">
              Studio SSO
            </span>
          </header>

          <div className="mx-auto my-auto w-full max-w-sm py-10">
            <div className="mb-7">
              <div className="mb-5 flex size-11 items-center justify-center rounded-xl border border-drowable-outline-variant bg-drowable-surface-container-high text-drowable-primary">
                <LockKeyhole aria-hidden="true" className="size-5" />
              </div>
              <h1 className="text-3xl font-semibold tracking-tight">Welcome back to your studio</h1>
              <p className="mt-2 text-sm leading-6 text-drowable-on-surface-variant">
                Access your distributed team canvas and active assets.
              </p>
            </div>

            <div className="mb-5 flex flex-col gap-3">
              <button
                className="inline-flex h-10 w-full items-center justify-center gap-2.5 rounded-lg border border-drowable-outline-variant bg-drowable-surface-container-low px-4 text-sm transition hover:bg-drowable-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-drowable-primary active:scale-[0.99]"
                onClick={() =>
                  showPreviewNotice(
                    "Social sign-in is not connected in this preview. Use the email form to explore.",
                  )
                }
                type="button"
              >
                <GoogleMark />
                Continue with Google
              </button>
              <button
                className="inline-flex h-10 w-full items-center justify-center gap-2.5 rounded-lg border border-drowable-outline-variant bg-drowable-surface-container-low px-4 text-sm transition hover:bg-drowable-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-drowable-primary active:scale-[0.99]"
                onClick={() =>
                  showPreviewNotice(
                    "Social sign-in is not connected in this preview. Use the email form to explore.",
                  )
                }
                type="button"
              >
                <Github aria-hidden="true" className="size-4" />
                Continue with GitHub
              </button>
            </div>

            <div className="relative my-6 flex items-center justify-center">
              <div className="w-full border-t border-drowable-outline-variant" />
              <span className="absolute bg-drowable-surface px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-drowable-on-surface-variant">
                or continue with email
              </span>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {notice ? (
                <p
                  className="rounded-lg border border-drowable-error/30 bg-drowable-error-container/20 px-3 py-2 text-sm text-drowable-error"
                  role="alert"
                >
                  {notice}
                </p>
              ) : null}

              <div className="space-y-1.5">
                <label className="text-sm font-medium" htmlFor="login-email">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-drowable-outline"
                  />
                  <input
                    autoComplete="email"
                    className="h-10 w-full rounded-lg border border-drowable-outline-variant bg-drowable-surface-container-low pl-10 pr-3 text-sm outline-none transition placeholder:text-drowable-outline focus:border-drowable-primary focus:ring-2 focus:ring-drowable-primary/20"
                    id="login-email"
                    name="email"
                    placeholder="developer@studiopulse.io"
                    required
                    type="email"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium" htmlFor="login-password">
                    Password
                  </label>
                  <button
                    className="text-sm font-medium text-drowable-primary transition-colors hover:text-drowable-primary-fixed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-drowable-primary"
                    onClick={() =>
                      showPreviewNotice("Password reset is not connected in this preview.")
                    }
                    type="button"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <KeyRound
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-drowable-outline"
                  />
                  <input
                    autoComplete="current-password"
                    className="h-10 w-full rounded-lg border border-drowable-outline-variant bg-drowable-surface-container-low py-2 pl-10 pr-11 text-sm outline-none transition placeholder:text-drowable-outline focus:border-drowable-primary focus:ring-2 focus:ring-drowable-primary/20"
                    id="login-password"
                    name="password"
                    placeholder="••••••••••••"
                    required
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-md text-drowable-on-surface-variant transition-colors hover:bg-drowable-surface-container-high hover:text-drowable-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-drowable-primary"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" className="size-4" />
                    ) : (
                      <Eye aria-hidden="true" className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 pt-1 text-sm text-drowable-on-surface-variant">
                <input
                  className="size-3.5 cursor-pointer rounded border-drowable-outline-variant bg-drowable-surface-container-low text-drowable-primary focus:ring-drowable-primary"
                  name="remember"
                  type="checkbox"
                />
                <span>Remember this workstation for 30 days</span>
              </label>

              <button
                className="group mt-2 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-drowable-primary-container px-4 text-sm font-semibold text-drowable-on-primary-container shadow-sm transition hover:bg-drowable-primary-container/90 hover:shadow-[0_0_16px_-2px_rgba(128,131,255,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-drowable-primary focus-visible:ring-offset-2 focus-visible:ring-offset-drowable-surface active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? "Signing in..." : "Sign In to Workspace"}
                {!isSubmitting ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                  />
                ) : null}
              </button>
            </form>

            <div className="mt-7 text-center text-sm text-drowable-on-surface-variant">
              New to Drowable Sync?{" "}
              <Link
                className="ml-1 font-medium text-drowable-primary transition-colors hover:text-drowable-primary-fixed"
                to="/signup"
              >
                Create free account
              </Link>
            </div>
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-drowable-outline-variant pt-4 font-mono text-[10px] text-drowable-on-surface-variant">
            <span>Protected by Hardware Cryptography</span>
            <div className="flex items-center gap-3">
              <PreviewFooterLink
                label="Privacy"
                onClick={() => showPreviewNotice("This page is not available in the preview.")}
              />
              <span aria-hidden="true">•</span>
              <PreviewFooterLink
                label="Terms of Service"
                onClick={() => showPreviewNotice("This page is not available in the preview.")}
              />
              <span aria-hidden="true">•</span>
              <PreviewFooterLink
                label="System Status"
                onClick={() => showPreviewNotice("This page is not available in the preview.")}
              />
            </div>
          </footer>
        </section>
      </div>
    </main>
  );
}

function Brand() {
  return (
    <Link to="/" className="inline-flex w-fit items-center gap-3 rounded-lg">
      <BrandMark />
      <span className="text-lg font-semibold tracking-tight">Drowable Sync</span>
    </Link>
  );
}

function BrandMark() {
  return (
    <span className="flex size-9 items-center justify-center rounded-xl bg-drowable-primary-container text-drowable-on-primary-container shadow-md">
      <Workflow aria-hidden="true" className="size-5" />
    </span>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof Activity;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-drowable-outline-variant bg-drowable-surface-container-low/60 p-4">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-drowable-outline-variant bg-drowable-surface-container-high text-drowable-primary">
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <div>
        <p className="text-lg font-bold leading-tight">{value}</p>
        <p className="mt-1 text-xs text-drowable-on-surface-variant">{label}</p>
      </div>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 24 24">
      <path
        d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.1 8.8 5 12 5z"
        fill="#EA4335"
      />
      <path
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5.1 3.7-8.8z"
        fill="#4285F4"
      />
      <path
        d="M5.3 14.7c-.2-.7-.4-1.5-.4-2.7s.2-2 .4-2.7L1.6 6.4C.6 8.3 0 10.4 0 12.7s.6 4.4 1.6 6.3l3.7-4.3z"
        fill="#FBBC05"
      />
      <path
        d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.2 0-5.8-2.1-6.7-5.3L1.6 16.4C3.5 20.3 7.4 23.5 12 23.5z"
        fill="#34A853"
      />
    </svg>
  );
}

function PreviewFooterLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      className="transition-colors hover:text-drowable-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-drowable-primary"
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}
