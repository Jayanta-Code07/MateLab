

import { useState, useEffect, createContext, useContext } from "react";
import { toast } from "react-toastify"

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated]=useState(false);

    async function refreshUser() {
    console.log("1. refreshUser started");
    setLoading(true);

    try {
        console.log("2. Sending authentication request");

        const response = await fetch("http://localhost:8080/signup/user-auth", {
            credentials: "include",
        });

        console.log("3. Response received:", response.status);

        const result = await response.json();

        console.log("4. Response parsed:", result);

        if (!response.ok) {
            setUser(null);
            setIsAuthenticated(false);
            return;
        }

        setUser(result.user);
        setIsAuthenticated(result.isAuthenticated);

    } catch (err) {
        console.error("Authentication Error:", err);
        setUser(null);
        setIsAuthenticated(false);

    } finally {
        console.log("5. Finally executed");
        setLoading(false);
    }
}

    useEffect(() => {
        refreshUser();
    }, [])

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                loading,
                isAuthenticated,
                setIsAuthenticated,
                setUser,
                refreshUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    )

}

export function useAuth() {
  return useContext(AuthContext);
}