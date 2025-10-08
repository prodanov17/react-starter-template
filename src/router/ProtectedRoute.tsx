import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { UserRole } from '@/types';
import { ROUTE_PATHS } from '@/constants/routes';
import type { JSX } from 'react';

interface ProtectedRouteProps {
    children: JSX.Element;
    allowedRoles: UserRole[];
}

export const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
    const { isAuthenticated, user } = useAuth();
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to={ROUTE_PATHS.LOGIN} state={{ from: location }} replace />;
    }

    const hasRequiredRole = user && allowedRoles.includes(user.role);

    if (!hasRequiredRole) {
        return <Navigate to={ROUTE_PATHS.UNAUTHORIZED} replace />;
    }

    return children;
};
