import { create } from "zustand";
import { toast } from "react-toastify";
import { supabase } from "./supabaseClient";

export const useStudentStore = create((set) => ({
  students: [],

  user: null,
  // --- AUTHENTICATION ACTIONS ---
  signUp: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      set({ user: data.user });
      toast.success("Sign up successful!");
    } catch (err) {
      toast.error(err.message || "Sign up failed. Please try again.");
    }
  },

  signIn: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      set({ user: data.user });
      toast.success("Signed in successfully!");
    } catch (err) {
      toast.error(err.message || "Sign in failed...");
    }
  },

  SignOut: async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      set({ user: null });
      toast.success("Signed out successfully!");
    } catch (err) {
      toast.error(err.message || "Sign out failed...");
    }
  },

  getRecords: async () => {
    try {
      const { data, error } = await supabase.from("students").select("*");
      if (error) throw error;
      set({ students: data });
    } catch (err) {
      toast.error(err.message || "Action failed...");
    }
  },

  deleteRecord: async (id) => {
    try {
      const { error } = await supabase.from("students").delete().eq("id", id);
      if (error) throw error;
      set((state) => ({
        students: state.students.filter((student) => student.id !== id),
      }));
      toast.success("Record deleted successfully!");
    } catch (err) {
      toast.error(err.message || "Action failed...");
    }
  },

  addRecord: async (newStudent) => {
    try {
      const { data, error } = await supabase.from("students").insert([newStudent]).select();
      if (error) throw error;
      set((store) => ({
        students: [...store.students, data[0]],
      }));
      toast.success("Record added successfully!");
    } catch (err) {
      toast.error(err.message || "Action failed...");
    }
  },

  updateRecord: async (id, updatedStudent) => {
    try {
      const { data, error } = await supabase
        .from("students")
        .update(updatedStudent)
        .eq("id", id)
        .select();
      if (error) throw error;
      set((store) => ({
        students: store.students.map((student) =>
          String(student.id) === String(id) ? data[0] : student
        ),
      }));
      toast.success("Record updated successfully!");
    } catch (err) {
      toast.error(err.message || "Action failed...");
    }
  },
}));