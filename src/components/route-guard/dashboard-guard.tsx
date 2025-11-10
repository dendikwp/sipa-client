import { ReactNode, useEffect } from "react";
import useAuth from "src/hooks/use-auth";
import { decryptAes } from "src/utils/crypto-aes";

interface ProtectedDashboardProps {
  children: ReactNode;
}

export function ProtectedDashboard({ children }: ProtectedDashboardProps) {
  const { signOut } = useAuth();

  const tokenRefresh = sessionStorage.getItem("_refreshToken")
  const decryptedTokenRefresh = decryptAes(tokenRefresh);

  if (!decryptedTokenRefresh) {
    signOut();
    return null;
  }

  return <>{children}</>;
}
