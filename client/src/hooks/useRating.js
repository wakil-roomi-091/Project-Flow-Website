import { useState, useEffect } from "react";
import api from "../utils/api";

export const useRating = (projectId) => {
  const [canRate, setCanRate] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const checkCanRate = async () => {
      const token = localStorage.getItem("token");
      if (!token || !projectId) {
        if (isMounted) setLoading(false);
        return;
      }

      try {
        const response = await api.get(`/ratings/can-rate/${projectId}`);
        if (response.data.success && isMounted) {
          setCanRate(response.data.canRate);
          setProjectName(response.data.projectName || "");
        }
      } catch {
        if (isMounted) {
          setCanRate(false);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    checkCanRate();

    return () => {
      isMounted = false;
    };
  }, [projectId]);

  return { canRate, projectName, loading };
};
