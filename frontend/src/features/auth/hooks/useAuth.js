import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context.jsx";
import { login, register, logout, getMe } from "../services/auth.api.js";

export const useAuth = () => {
  const context = useContext(AuthContext);
  const { user, loading, setUser, setLoading } = context;

  const handleLogin = async ({ email, password }) => {
    setLoading(true);
    try {
      const data = await login({ email, password });
      if (data) {
        setUser(data.user);
        return true
      }
    } catch (error) {
      console.log("Error in handleLogin function: ", error);
      return false
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async ({ username, email, password }) => {
    setLoading(true);
    try {
      const data = await register({ username, email, password });
      if (data) {
        setUser(data.user);
        return true
      }
    } catch (error) {
      console.log("Error in handleRegister fucntion: ", error);
      return false
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
      setUser(null);
    } catch (error) {
      console.log("Error in handleLogout function: ", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGetMe = async () => {
    setLoading(true);
    try {
      const data = await getMe();
      if (data) {
        setUser(data.user);
      }
    } catch (error) {
      console.log("Error in handleGetMe function: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleGetMe()
  }, []);

  return {
    user,
    loading,
    handleLogin,
    handleRegister,
    handleLogout,
    handleGetMe,
  };
};
