import { useAuthStore } from '../stores/authStore';

export const useAuth = () => {
    const { user, isAuthenticated, login, logout } = useAuthStore();

    const hasRole = (role) => {
        return user?.role === role;
    };

    const hasAnyRole = (roles) => {
        return roles.includes(user?.role);
    };

    return {
        user,
        isAuthenticated,
        login,
        logout,
        hasRole,
        hasAnyRole,
    };
};
