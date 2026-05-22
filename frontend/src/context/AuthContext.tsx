import React, { createContext, useState, useEffect } from 'react';

interface User {
    token:string;
}

interface AuthContextType {
    user: User | null;
    setUser: (user: User | null) => void;
    logout: () => void;
    loading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({children}: {children: React.ReactNode}) => {
    const [user, setUser] = useState<User | null> (null);
    const [loading, setLoading] = useState(true);

    useEffect (() => {
        const token = localStorage.getItem('token');
        if (token) {
            setUser({ token }); // Donde se guarda el nombre del usuario
        }
        setLoading(false);
    }, []);

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, setUser, logout, loading}}>
            {children}
        </AuthContext.Provider>
    );
};
