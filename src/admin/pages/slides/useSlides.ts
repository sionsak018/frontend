import { useState, useEffect } from "react";
import api from "../../../api/axios";
import toast from "react-hot-toast";

export interface Slide {
  id: number;
  title: string;
  title_km?: string;
  subtitle: string;
  subtitle_km?: string;
  image: string;
  link: string;
  order: number;
  is_active: boolean;
}

export default function useSlides() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSlides = async () => {
    setLoading(true);
    try {
      const res = await api.get("/admin/slides");
      setSlides(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch slides");
    } finally {
      setLoading(false);
    }
  };

  const createSlide = async (data: Partial<Slide>) => {
    try {
      await api.post("/admin/slides", data);
      toast.success("Slide created successfully");
      fetchSlides();
      return true;
    } catch (error) {
      console.error(error);
      toast.error("Failed to create slide");
      return false;
    }
  };

  const updateSlide = async (id: number, data: Partial<Slide>) => {
    try {
      await api.put(`/admin/slides/${id}`, data);
      toast.success("Slide updated successfully");
      fetchSlides();
      return true;
    } catch (error) {
      console.error(error);
      toast.error("Failed to update slide");
      return false;
    }
  };

  const deleteSlide = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this slide?")) return;
    try {
      await api.delete(`/admin/slides/${id}`);
      toast.success("Slide deleted successfully");
      fetchSlides();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete slide");
    }
  };

  useEffect(() => {
    fetchSlides();
  }, []);

  return { slides, loading, createSlide, updateSlide, deleteSlide, refresh: fetchSlides };
}
