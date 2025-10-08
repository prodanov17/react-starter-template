import { createContext, useState, useEffect, type ReactNode } from 'react';
import type { UserDto, AuthDto } from '@/types';
import { authRepository } from '@/api/repositories/authRepository';

export interface LoginCredentials {
    email: string;
    password: string;
}

interface AuthContextType {
    user: UserDto | null;
    isAuthenticated: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<UserDto | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const storedAuth = localStorage.getItem('auth');
        if (storedAuth) {
            try {
                const authData = JSON.parse(storedAuth);
                setUser(authData.user);
            } catch (error) {
                console.error("Failed to parse auth data from localStorage", error);
                localStorage.removeItem('auth');
            }
        }
        setIsLoading(false);
    }, []);

    const login = async (credentials: LoginCredentials) => {
        try {
            const data: AuthDto = await authRepository.login(credentials);
            const authStorage = {
                accessToken: data.access_token,
                refreshToken: data.refresh_token,
                user: data.user,
            };
            localStorage.setItem('auth', JSON.stringify(authStorage));
            setUser(data.user);
        } catch (error) {
            console.error('Login failed', error);
            // Re-throw the error to be handled by the form
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('auth');
        setUser(null);
        window.location.href = '/login';
    };

    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout, isLoading }}>
            {!isLoading && children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
