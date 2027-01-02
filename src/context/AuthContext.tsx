import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import AuthModal, {
  type AuthMode,
  type AuthSubmitPayload,
} from "../pages/AuthModal";
import { getStoredToken } from "../services/api";
import {
  getAuthErrorMessage,
  useLoginMutation,
  useLogoutMutation,
  useRegisterMutation,
} from "../services/auth/mutation";
import { meQueryOptions } from "../services/auth/queries";
import type { AuthUser } from "../services/auth/type";

export interface UiAuthUser {
  id: string | number;
  name: string;
  email: string;
}

const toUiUser = (user: AuthUser | null | undefined): UiAuthUser | null => {
  if (!user) return null;
  const resolvedName =
    user.name?.trim() || user.username?.trim() || user.email.split("@")[0];
  return {
    id: user.id,
    name: resolvedName,
    email: user.email,
  };
};

interface AuthContextValue {
  user: UiAuthUser | null;
  isAuthenticated: boolean;
  isCheckingAuth: boolean;
  openAuthModal: (options?: { mode?: AuthMode; onSuccess?: () => void }) => void;
  closeAuthModal: () => void;
  logout: () => Promise<void>;
  refreshUser: () => Promise<UiAuthUser | null>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const queryClient = useQueryClient();
  const meQuery = useQuery(meQueryOptions);
  const loginMutation = useLoginMutation();
  const registerMutation = useRegisterMutation();
  const logoutMutation = useLogoutMutation();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<AuthMode>("login");
  const [pendingSuccess, setPendingSuccess] = useState<(() => void) | null>(
    null
  );

  const user = toUiUser(meQuery.data);

  const refreshUser = useCallback(async () => {
    if (!getStoredToken()) {
      queryClient.setQueryData(meQueryOptions.queryKey, null);
      return null;
    }
    const result = await meQuery.refetch();
    return toUiUser(result.data);
  }, [meQuery, queryClient]);

  const openAuthModal = useCallback(
    (options?: { mode?: AuthMode; onSuccess?: () => void }) => {
      setModalMode(options?.mode ?? "login");
      setPendingSuccess(() => options?.onSuccess ?? null);
      setModalOpen(true);
    },
    []
  );

  const closeAuthModal = useCallback(() => {
    setModalOpen(false);
    setPendingSuccess(null);
  }, []);

  const logout = useCallback(async () => {
    await logoutMutation.mutateAsync();
    setModalOpen(false);
    setPendingSuccess(null);
  }, [logoutMutation]);

  const handleSubmitAuth = async (payload: AuthSubmitPayload) => {
    const email = (payload.email ?? "").trim();
    const password = payload.password ?? "";

    try {
      const result =
        payload.mode === "register"
          ? await registerMutation.mutateAsync({
              username: (payload.name ?? "").trim(),
              email,
              password,
            })
          : await loginMutation.mutateAsync({
              email,
              password,
            });

      if (!result.user && getStoredToken()) {
        await meQuery.refetch();
      }
    } catch (error) {
      throw new Error(getAuthErrorMessage(error, "Authentication failed"));
    }
  };

  const handleAuthSuccess = () => {
    const callback = pendingSuccess;
    setPendingSuccess(null);
    callback?.();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isCheckingAuth: meQuery.isLoading,
        openAuthModal,
        closeAuthModal,
        logout,
        refreshUser,
      }}
    >
      {children}
      <AuthModal
        isOpen={modalOpen}
        initialMode={modalMode}
        onClose={closeAuthModal}
        onSubmitAuth={handleSubmitAuth}
        onAuthSuccess={handleAuthSuccess}
      />
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
};