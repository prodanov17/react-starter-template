import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { LoginPage } from '@/pages/LoginPage';
import { AdminPage } from '@/pages/AdminPage';
import { ProviderPage } from '@/pages/ProviderPage';
import { CustomerPage } from '@/pages/CustomerPage';
import { UnauthorizedPage } from '@/pages/UnauthorizedPage';
import { ProtectedRoute } from './ProtectedRoute';
import { ROUTE_PATHS, PROTECTED_ROUTES_CONFIG } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';

interface AppRouterProps {
    layout: React.ComponentType;
}

const AppRouter = ({ layout: Layout }: AppRouterProps) => {
    const { isAuthenticated } = useAuth();

    const router = createBrowserRouter([
        {
            path: ROUTE_PATHS.LOGIN,
            element: !isAuthenticated ? <LoginPage /> : <Navigate to="/" replace />,
        },
        {
            path: ROUTE_PATHS.UNAUTHORIZED,
            element: <UnauthorizedPage />,
        },
        {
            path: '/',
            element: <Layout />,
            children: [
                {
                    index: true,
                    element: <Navigate to={ROUTE_PATHS.CUSTOMER} replace /> // Default redirect
                },
                {
                    path: ROUTE_PATHS.ADMIN,
                    element: (
                        <ProtectedRoute allowedRoles={PROTECTED_ROUTES_CONFIG[ROUTE_PATHS.ADMIN]}>
                            <AdminPage />
                        </ProtectedRoute>
                    ),
                },
                {
                    path: ROUTE_PATHS.PROVIDER,
                    element: (
                        <ProtectedRoute allowedRoles={PROTECTED_ROUTES_CONFIG[ROUTE_PATHS.PROVIDER]}>
                            <ProviderPage />
                        </ProtectedRoute>
                    ),
                },
                {
                    path: ROUTE_PATHS.CUSTOMER,
                    element: (
                        <ProtectedRoute allowedRoles={PROTECTED_ROUTES_CONFIG[ROUTE_PATHS.CUSTOMER]}>
                            <CustomerPage />
                        </ProtectedRoute>
                    ),
                },
            ],
        },
        // Catch-all route
        {
            path: '*',
            element: <Navigate to="/" replace />,
        }
    ]);

    return <RouterProvider router={router} />;
};

export default AppRouter;
