import { ReactNode, useEffect } from "react";
import useAuth from "src/hooks/use-auth";
import { decryptAes } from "src/utils/crypto-aes";

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { signOut } = useAuth();

  const tokenRefresh = localStorage.getItem("_refreshToken")
  const decryptedTokenRefresh = decryptAes(tokenRefresh);

  if (!decryptedTokenRefresh) {
    signOut();
    return null;
  }

  return <>{children}</>;
}
