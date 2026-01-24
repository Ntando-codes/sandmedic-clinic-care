import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { format, startOfDay, endOfDay } from "date-fns";

export interface DashboardStats {
  totalPatients: number;
  todaysAppointments: number;
  pendingConfirmations: number;
  completedToday: number;
}

export interface TodayAppointment {
  id: string;
  appointment_time: string;
  service_name: string;
  department: string;
  status: string;
  patient: {
    first_name: string;
    last_name: string;
  } | null;
}

export function useDashboardStats() {
  const today = format(new Date(), "yyyy-MM-dd");

  return useQuery({
    queryKey: ["dashboard-stats", today],
    queryFn: async (): Promise<DashboardStats> => {
      // Get total patients count
      const { count: totalPatients, error: patientsError } = await supabase
        .from("patients")
        .select("*", { count: "exact", head: true })
        .eq("is_archived", false);

      if (patientsError) throw patientsError;

      // Get today's appointments count
      const { count: todaysAppointments, error: todayError } = await supabase
        .from("appointments")
        .select("*", { count: "exact", head: true })
        .eq("appointment_date", today);

      if (todayError) throw todayError;

      // Get pending confirmations count
      const { count: pendingConfirmations, error: pendingError } = await supabase
        .from("appointments")
        .select("*", { count: "exact", head: true })
        .in("status", ["booked", "pending_confirmation"]);

      if (pendingError) throw pendingError;

      // Get completed today count
      const { count: completedToday, error: completedError } = await supabase
        .from("appointments")
        .select("*", { count: "exact", head: true })
        .eq("appointment_date", today)
        .eq("status", "completed");

      if (completedError) throw completedError;

      return {
        totalPatients: totalPatients || 0,
        todaysAppointments: todaysAppointments || 0,
        pendingConfirmations: pendingConfirmations || 0,
        completedToday: completedToday || 0,
      };
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  });
}

export function useTodaysAppointments() {
  const today = format(new Date(), "yyyy-MM-dd");

  return useQuery({
    queryKey: ["todays-appointments", today],
    queryFn: async (): Promise<TodayAppointment[]> => {
      const { data, error } = await supabase
        .from("appointments")
        .select(`
          id,
          appointment_time,
          service_name,
          department,
          status,
          patients (
            first_name,
            last_name
          )
        `)
        .eq("appointment_date", today)
        .order("appointment_time", { ascending: true })
        .limit(10);

      if (error) throw error;

      return (data || []).map((apt) => ({
        id: apt.id,
        appointment_time: apt.appointment_time,
        service_name: apt.service_name,
        department: apt.department,
        status: apt.status || "booked",
        patient: apt.patients as { first_name: string; last_name: string } | null,
      }));
    },
    refetchInterval: 30000,
  });
}

export function usePendingAppointments() {
  return useQuery({
    queryKey: ["pending-appointments"],
    queryFn: async (): Promise<TodayAppointment[]> => {
      const { data, error } = await supabase
        .from("appointments")
        .select(`
          id,
          appointment_time,
          service_name,
          department,
          status,
          patients (
            first_name,
            last_name
          )
        `)
        .in("status", ["booked", "pending_confirmation"])
        .order("appointment_date", { ascending: true })
        .order("appointment_time", { ascending: true })
        .limit(10);

      if (error) throw error;

      return (data || []).map((apt) => ({
        id: apt.id,
        appointment_time: apt.appointment_time,
        service_name: apt.service_name,
        department: apt.department,
        status: apt.status || "booked",
        patient: apt.patients as { first_name: string; last_name: string } | null,
      }));
    },
    refetchInterval: 30000,
  });
}
