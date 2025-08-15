import { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";

export const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    // baca dari localStorage
    return localStorage.getItem("isAuthenticated") === "true";
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      const auth = !!data.session;
      setIsAuthenticated(auth);
      localStorage.setItem("isAuthenticated", auth);
      setLoading(false);
    };

    checkSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const auth = !!session;
      setIsAuthenticated(auth);
      localStorage.setItem("isAuthenticated", auth);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return { isAuthenticated, loading };
};
