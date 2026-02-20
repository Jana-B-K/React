import type React from "react";
import { useAuth } from "../context/AuthContext.tsx";
import { Navigate } from "react-router";

export default function ProtectedRoutes ({children}: {children: React.ReactNode}){
    const {isAuthenticated} = useAuth();

    if(!isAuthenticated) {
        return <Navigate to="/login" replace />
    }
    return <>{children}</>

}