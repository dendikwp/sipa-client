import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { decryptAes } from "src/utils/crypto-aes";

interface PublicRouteProps {
  children: ReactNode;
}

export function PublicRoute({ children }: PublicRouteProps) {
  const tokenRefresh = localStorage.getItem("_refreshToken");
  const decryptedTokenRefresh = decryptAes(tokenRefresh);

  if (decryptedTokenRefresh) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
}