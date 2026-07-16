import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { QUERY_KEYS } from "@/constants/query-keys";
import { ROUTES } from "@/constants/routes";
import { authService } from "@/services";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setUser, clearUser, setAuthStatus } from "@/store/slices/authSlice";
import type { LoginPayload, RegisterPayload } from "@/services/auth.service";

export function useCurrentUser() {
  const dispatch = useAppDispatch();
  return useQuery({
    queryKey: QUERY_KEYS.auth.session,
    queryFn: async () => {
      dispatch(setAuthStatus("loading"));
      const user = await authService.getCurrentUser();
      if (user) {
        dispatch(setUser(user));
      } else {
        dispatch(setAuthStatus("unauthenticated"));
      }
      return user;
    },
  });
}

export function useAuthUser() {
  return useAppSelector((state) => state.auth.user);
}

export function useIsAuthenticated() {
  return useAppSelector((state) => Boolean(state.auth.user));
}

export function useLogin() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: LoginPayload) => authService.login(payload),
    onSuccess: (session) => {
      dispatch(setUser(session.user));
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.auth.session });
      toast.success(`Welcome back, ${session.user.firstName}!`);
      router.push(ROUTES.home);
    },
    onError: (error: Error) => {
      toast.error(error.message || "Unable to sign in. Please try again.");
    },
  });
}

export function useRegister() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: RegisterPayload) => authService.register(payload),
    onSuccess: (session) => {
      dispatch(setUser(session.user));
      toast.success("Account created successfully!");
      router.push(ROUTES.verifyEmail);
    },
    onError: (error: Error) => {
      toast.error(error.message || "Unable to create your account.");
    },
  });
}

export function useLogout() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      dispatch(clearUser());
      queryClient.clear();
      router.push(ROUTES.home);
    },
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (email: string) => authService.requestPasswordReset(email),
    onSuccess: (result) => toast.success(result.message),
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useResetPassword() {
  const router = useRouter();
  return useMutation({
    mutationFn: ({ token, password }: { token: string; password: string }) =>
      authService.resetPassword(token, password),
    onSuccess: (result) => {
      toast.success(result.message);
      router.push(ROUTES.login);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useSendOtp() {
  return useMutation({
    mutationFn: (destination: string) => authService.sendOtp(destination),
    onSuccess: (result) => toast.success(result.message),
  });
}

export function useVerifyOtp() {
  const router = useRouter();
  return useMutation({
    mutationFn: (code: string) => authService.verifyOtp(code),
    onSuccess: (result) => {
      toast.success(result.message);
      router.push(ROUTES.login);
    },
    onError: (error: Error) => toast.error(error.message),
  });
}

export function useVerifyEmailToken() {
  return useMutation({
    mutationFn: (token: string) => authService.verifyEmail(token),
    onSuccess: (result) => toast.success(result.message),
    onError: (error: Error) => toast.error(error.message),
  });
}
