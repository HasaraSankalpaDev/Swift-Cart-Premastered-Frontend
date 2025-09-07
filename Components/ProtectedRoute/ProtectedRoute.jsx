"use client";
import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppContext } from "@/app/Context/AppContext";

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user } = useContext(AppContext);
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user === null) return;

    if (!user || (adminOnly && user.uType !== "Admin")) {
      // Delay redirect by 2 seconds
      const timer = setTimeout(() => {
        window.location.href = "/404";
      }, 2000);

      return () => clearTimeout(timer);
    }

    setLoading(false);
  }, [user, router, adminOnly]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-medium">
        Checking access...
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
