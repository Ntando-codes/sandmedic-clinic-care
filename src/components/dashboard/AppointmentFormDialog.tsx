import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Loader2, CalendarIcon } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import type { Database } from "@/integrations/supabase/types";

type DepartmentType = Database["public"]["Enums"]["department_type"];

interface AppointmentFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AppointmentFormDialog({ open, onOpenChange }: AppointmentFormDialogProps) {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    patient_id: "",
    service_id: "",
    appointment_date: new Date(),
    appointment_time: "09:00",
    notes: "",
  });

  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentType | "">("");

  // Fetch patients
  const { data: patients } = useQuery({
    queryKey: ["patients-select"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("patients")
        .select("id, first_name, last_name, phone")
        .eq("is_archived", false)
        .order("first_name");
      if (error) throw error;
      return data;
    },
  });

  // Fetch services filtered by department
  const { data: services } = useQuery({
    queryKey: ["services-select", selectedDepartment],
    queryFn: async () => {
      let query = supabase
        .from("services")
        .select("id, name, department, duration_minutes, price")
        .eq("is_active", true)
        .order("name");

      if (selectedDepartment) {
        query = query.eq("department", selectedDepartment);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });

  // Fetch existing appointments for the selected date to check availability
  const { data: existingAppointments } = useQuery({
    queryKey: ["appointments-check", format(formData.appointment_date, "yyyy-MM-dd")],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("appointments")
        .select("appointment_time")
        .eq("appointment_date", format(formData.appointment_date, "yyyy-MM-dd"))
        .neq("status", "cancelled");
      if (error) throw error;
      return data;
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const selectedService = services?.find((s) => s.id === data.service_id);
      if (!selectedService) throw new Error("Service not found");

      const { error } = await supabase.from("appointments").insert({
        patient_id: data.patient_id,
        appointment_date: format(data.appointment_date, "yyyy-MM-dd"),
        appointment_time: data.appointment_time,
        service_name: selectedService.name,
        department: selectedService.department,
        notes: data.notes || null,
        status: "booked",
      });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      toast({ title: "Appointment scheduled" });
      onOpenChange(false);
      resetForm();
    },
    onError: (error) => {
      toast({
        title: "Error scheduling appointment",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setFormData({
      patient_id: "",
      service_id: "",
      appointment_date: new Date(),
      appointment_time: "09:00",
      notes: "",
    });
    setSelectedDepartment("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.patient_id || !formData.service_id || !formData.appointment_time) {
      toast({
        title: "Please fill required fields",
        variant: "destructive",
      });
      return;
    }

    mutation.mutate(formData);
  };

  // Generate time slots
  const generateTimeSlots = () => {
    const slots = [];
    const bookedTimes = new Set(existingAppointments?.map((a) => a.appointment_time.slice(0, 5)));

    for (let hour = 8; hour < 18; hour++) {
      for (let min = 0; min < 60; min += 30) {
        const time = `${hour.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`;
        slots.push({
          value: time,
          label: time,
          booked: bookedTimes.has(time),
        });
      }
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>New Appointment</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Selection */}
          <div className="space-y-2">
            <Label>Patient *</Label>
            <Select
              value={formData.patient_id}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, patient_id: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select patient" />
              </SelectTrigger>
              <SelectContent>
                {patients?.map((patient) => (
                  <SelectItem key={patient.id} value={patient.id}>
                    {patient.first_name} {patient.last_name} ({patient.phone})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Department Selection */}
          <div className="space-y-2">
            <Label>Department</Label>
            <Select
              value={selectedDepartment}
              onValueChange={(value) => {
                setSelectedDepartment(value as DepartmentType);
                setFormData((prev) => ({ ...prev, service_id: "" }));
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Filter by department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">General</SelectItem>
                <SelectItem value="skincare">Skincare</SelectItem>
                <SelectItem value="iv_drip">IV Drip</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Service Selection */}
          <div className="space-y-2">
            <Label>Service *</Label>
            <Select
              value={formData.service_id}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, service_id: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select service" />
              </SelectTrigger>
              <SelectContent>
                {services?.map((service) => (
                  <SelectItem key={service.id} value={service.id}>
                    {service.name} ({service.duration_minutes} min - R{service.price})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date Selection */}
          <div className="space-y-2">
            <Label>Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !formData.appointment_date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formData.appointment_date
                    ? format(formData.appointment_date, "PPP")
                    : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={formData.appointment_date}
                  onSelect={(date) =>
                    date && setFormData((prev) => ({ ...prev, appointment_date: date }))
                  }
                  disabled={(date) => date < new Date()}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time Selection */}
          <div className="space-y-2">
            <Label>Time *</Label>
            <Select
              value={formData.appointment_time}
              onValueChange={(value) => setFormData((prev) => ({ ...prev, appointment_time: value }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((slot) => (
                  <SelectItem
                    key={slot.value}
                    value={slot.value}
                    disabled={slot.booked}
                    className={slot.booked ? "text-muted-foreground" : ""}
                  >
                    {slot.label} {slot.booked && "(Booked)"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label>Notes</Label>
            <Textarea
              value={formData.notes}
              onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
              placeholder="Additional notes..."
              rows={2}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              Schedule Appointment
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
