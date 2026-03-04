import { createContext, useContext, useState, useEffect } from "react";
import { registerUser, loginUser, getUserById, checkUsername as apiCheckUsername } from "../utils/authApi.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (id) {
      getUserById(id).then(setUser).finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const register = async (userData) => {
    const newUser = await registerUser({
      ...userData,
      createdAt: new Date().toISOString(),
      avatar: "https://via.placeholder.com/150",
    });
    localStorage.setItem("userId", newUser.id);
    setUser(newUser);
  };

  const login = async ({ email, password }) => {
    const existingUser = await loginUser(email);
    if (!existingUser) throw new Error("User not found");
    if (existingUser.password !== password) throw new Error("Incorrect password");

    localStorage.setItem("userId", existingUser.id);
    setUser(existingUser);
  };

  const logout = () => {
    localStorage.removeItem("userId");
    setUser(null);
  };

  const isAuthenticated = () => !!user;

  const fetchCurrentUser = async () => {
    if (!user) return null;
    const updatedUser = await getUserById(user.id);
    setUser(updatedUser);
  };

  const checkUsername = async (username) => {
    return await apiCheckUsername(username); 
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, register, logout, isAuthenticated, fetchCurrentUser, checkUsername }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);