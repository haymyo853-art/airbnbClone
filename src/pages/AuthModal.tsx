import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";

export type AuthMode = "login" | "register";
export type AuthProvider = "credentials" | "google" | "apple";

export interface AuthSubmitPayload {
  mode: AuthMode;
  provider: AuthProvider;
  name?: string;
  email?: string;
  password?: string;
}

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthMode;
  onClose: () => void;
  onAuthSuccess?: (payload: AuthSubmitPayload) => void;
  onSubmitAuth?: (payload: AuthSubmitPayload) => Promise<void> | void;
}

const AuthModal = ({
  isOpen,
  initialMode = "login",
  onClose,
  onAuthSuccess,
  onSubmitAuth,
}: AuthModalProps) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setMode(initialMode);
    setError(null);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, initialMode, onClose]);

  if (!isOpen) return null;

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError(null);
  };

  const runAuth = async (payload: AuthSubmitPayload) => {
    setError(null);

    if (payload.provider !== "credentials") {
      setError(`${payload.provider} sign-in is not available yet.`);
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmitAuth?.(payload);
      setName("");
      setEmail("");
      setPassword("");
      onClose();
      onAuthSuccess?.(payload);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (mode === "register" && !trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (!trimmedEmail) {
      setError("Please enter your email.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    await runAuth({
      mode,
      provider: "credentials",
      ...(mode === "register" ? { name: trimmedName } : {}),
      email: trimmedEmail,
      password,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-[420px] overflow-y-auto rounded-3xl bg-white px-6 py-7 shadow-[0_24px_60px_rgba(0,0,0,0.18)] sm:px-8 sm:py-8"
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900"
        >
          <X className="h-4 w-4" />
        </button>

        <h2
          id="auth-modal-title"
          className="text-center text-lg font-bold text-gray-900 sm:text-xl"
        >
          {mode === "login" ? "Log in" : "Create an account"}
        </h2>

        <div className="mt-4 grid grid-cols-2 rounded-xl bg-gray-100 p-1 text-xs font-semibold sm:text-sm">
          <button
            type="button"
            onClick={() => switchMode("login")}
            className={`cursor-pointer rounded-lg py-1.5 ${
              mode === "login" ? "bg-white text-gray-900 shadow-xs" : "text-gray-500"
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => switchMode("register")}
            className={`cursor-pointer rounded-lg py-1.5 ${
              mode === "register" ? "bg-white text-gray-900 shadow-xs" : "text-gray-500"
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleFormSubmit} className="mt-5 space-y-3">
          {mode === "register" && (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              autoComplete="name"
              disabled={isSubmitting}
              className="h-11 w-full rounded-xl bg-gray-50 px-3.5 text-sm text-gray-900 ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-2 focus:ring-gray-900 focus:outline-none disabled:opacity-60"
            />
          )}

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="email"
            disabled={isSubmitting}
            className="h-11 w-full rounded-xl bg-gray-50 px-3.5 text-sm text-gray-900 ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-2 focus:ring-gray-900 focus:outline-none disabled:opacity-60"
          />

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            autoComplete={mode === "login" ? "current-password" : "new-password"}
            disabled={isSubmitting}
            className="h-11 w-full rounded-xl bg-gray-50 px-3.5 text-sm text-gray-900 ring-1 ring-inset ring-gray-200 focus:bg-white focus:ring-2 focus:ring-gray-900 focus:outline-none disabled:opacity-60"
          />

          {error && <p className="text-xs font-medium text-[#E61E4D]">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-1 h-11 w-full cursor-pointer rounded-xl bg-[#E61E4D] text-sm font-semibold text-white hover:bg-[#D70466] disabled:opacity-60"
          >
            {isSubmitting
              ? mode === "login"
                ? "Logging in..."
                : "Creating account..."
              : mode === "login"
              ? "Log in"
              : "Register"}
          </button>
        </form>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => runAuth({ mode, provider: "google" })}
            className="h-10 cursor-pointer rounded-xl bg-white text-xs font-semibold text-gray-700 ring-1 ring-inset ring-gray-200 hover:bg-gray-50 disabled:opacity-60"
          >
            Google
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => runAuth({ mode, provider: "apple" })}
            className="h-10 cursor-pointer rounded-xl bg-white text-xs font-semibold text-gray-700 ring-1 ring-inset ring-gray-200 hover:bg-gray-50 disabled:opacity-60"
          >
            Apple
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;