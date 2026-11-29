export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      appointments: {
        Row: {
          appointment_date: string
          appointment_time: string
          arrived_at: string | null
          completed_at: string | null
          confirmation_sent_at: string | null
          confirmed_at: string | null
          created_at: string | null
          department: Database["public"]["Enums"]["department_type"]
          id: string
          notes: string | null
          patient_id: string
          service_name: string
          status: Database["public"]["Enums"]["appointment_status"] | null
          updated_at: string | null
        }
        Insert: {
          appointment_date: string
          appointment_time: string
          arrived_at?: string | null
          completed_at?: string | null
          confirmation_sent_at?: string | null
          confirmed_at?: string | null
          created_at?: string | null
          department: Database["public"]["Enums"]["department_type"]
          id?: string
          notes?: string | null
          patient_id: string
          service_name: string
          status?: Database["public"]["Enums"]["appointment_status"] | null
          updated_at?: string | null
        }
        Update: {
          appointment_date?: string
          appointment_time?: string
          arrived_at?: string | null
          completed_at?: string | null
          confirmation_sent_at?: string | null
          confirmed_at?: string | null
          created_at?: string | null
          department?: Database["public"]["Enums"]["department_type"]
          id?: string
          notes?: string | null
          patient_id?: string
          service_name?: string
          status?: Database["public"]["Enums"]["appointment_status"] | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string | null
          details: Json | null
          id: string
          ip_address: string | null
          record_id: string | null
          table_name: string
          timestamp: string
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: string | null
          record_id?: string | null
          table_name: string
          timestamp?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: string | null
          record_id?: string | null
          table_name?: string
          timestamp?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      availability_slots: {
        Row: {
          day_of_week: number
          department: Database["public"]["Enums"]["department_type"]
          end_time: string
          id: string
          is_active: boolean | null
          max_appointments: number | null
          start_time: string
        }
        Insert: {
          day_of_week: number
          department: Database["public"]["Enums"]["department_type"]
          end_time: string
          id?: string
          is_active?: boolean | null
          max_appointments?: number | null
          start_time: string
        }
        Update: {
          day_of_week?: number
          department?: Database["public"]["Enums"]["department_type"]
          end_time?: string
          id?: string
          is_active?: boolean | null
          max_appointments?: number | null
          start_time?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          appointment_id: string | null
          id: string
          is_read: boolean | null
          message_content: string
          message_direction: string
          message_type: string | null
          patient_id: string
          sent_at: string | null
        }
        Insert: {
          appointment_id?: string | null
          id?: string
          is_read?: boolean | null
          message_content: string
          message_direction: string
          message_type?: string | null
          patient_id: string
          sent_at?: string | null
        }
        Update: {
          appointment_id?: string | null
          id?: string
          is_read?: boolean | null
          message_content?: string
          message_direction?: string
          message_type?: string | null
          patient_id?: string
          sent_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversations_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          created_at: string | null
          file_name: string
          file_type: string
          file_url: string
          id: string
          patient_id: string
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string | null
          file_name: string
          file_type: string
          file_url: string
          id?: string
          patient_id: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string | null
          file_name?: string
          file_type?: string
          file_url?: string
          id?: string
          patient_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "patients"
            referencedColumns: ["id"]
          },
        ]
      }
      monthly_statistics: {
        Row: {
          cancellations: number | null
          completed_appointments: number | null
          created_at: string | null
          id: string
          month: string
          new_patients: number | null
          no_shows: number | null
          total_appointments: number | null
          updated_at: string | null
        }
        Insert: {
          cancellations?: number | null
          completed_appointments?: number | null
          created_at?: string | null
          id?: string
          month: string
          new_patients?: number | null
          no_shows?: number | null
          total_appointments?: number | null
          updated_at?: string | null
        }
        Update: {
          cancellations?: number | null
          completed_appointments?: number | null
          created_at?: string | null
          id?: string
          month?: string
          new_patients?: number | null
          no_shows?: number | null
          total_appointments?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      patients: {
        Row: {
          account_holder_email: string | null
          account_holder_employer: string | null
          account_holder_home_address: string | null
          account_holder_home_code: string | null
          account_holder_id: string | null
          account_holder_name: string | null
          account_holder_phone: string | null
          account_holder_postal_address: string | null
          account_holder_postal_code: string | null
          account_holder_tel_business: string | null
          account_holder_tel_home: string | null
          account_holder_title: string | null
          account_holder_work_address: string | null
          account_holder_work_code: string | null
          account_number: string | null
          address: string | null
          allergies: string[] | null
          chronic_conditions: string[] | null
          created_at: string | null
          date_of_birth: string | null
          email: string | null
          emergency_contact_address: string | null
          emergency_contact_code: string | null
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          emergency_contact_relationship: string | null
          emergency_contact_tel_business: string | null
          emergency_contact_tel_home: string | null
          family_members: Json | null
          first_name: string
          gender: string | null
          home_language: string | null
          id: string
          id_number: string | null
          is_archived: boolean | null
          last_name: string
          marital_status: string | null
          medical_aid_cell: string | null
          medical_aid_member_id: string | null
          medical_aid_member_name: string | null
          medical_aid_name: string | null
          medical_aid_number: string | null
          medical_aid_plan: string | null
          medical_aid_tel_business: string | null
          medical_aid_tel_home: string | null
          notes: string | null
          occupation: string | null
          phone: string
          referred_by_name: string | null
          referred_by_tel: string | null
          tel_business: string | null
          tel_home: string | null
          title: string | null
          updated_at: string | null
        }
        Insert: {
          account_holder_email?: string | null
          account_holder_employer?: string | null
          account_holder_home_address?: string | null
          account_holder_home_code?: string | null
          account_holder_id?: string | null
          account_holder_name?: string | null
          account_holder_phone?: string | null
          account_holder_postal_address?: string | null
          account_holder_postal_code?: string | null
          account_holder_tel_business?: string | null
          account_holder_tel_home?: string | null
          account_holder_title?: string | null
          account_holder_work_address?: string | null
          account_holder_work_code?: string | null
          account_number?: string | null
          address?: string | null
          allergies?: string[] | null
          chronic_conditions?: string[] | null
          created_at?: string | null
          date_of_birth?: string | null
          email?: string | null
          emergency_contact_address?: string | null
          emergency_contact_code?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          emergency_contact_tel_business?: string | null
          emergency_contact_tel_home?: string | null
          family_members?: Json | null
          first_name: string
          gender?: string | null
          home_language?: string | null
          id?: string
          id_number?: string | null
          is_archived?: boolean | null
          last_name: string
          marital_status?: string | null
          medical_aid_cell?: string | null
          medical_aid_member_id?: string | null
          medical_aid_member_name?: string | null
          medical_aid_name?: string | null
          medical_aid_number?: string | null
          medical_aid_plan?: string | null
          medical_aid_tel_business?: string | null
          medical_aid_tel_home?: string | null
          notes?: string | null
          occupation?: string | null
          phone: string
          referred_by_name?: string | null
          referred_by_tel?: string | null
          tel_business?: string | null
          tel_home?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Update: {
          account_holder_email?: string | null
          account_holder_employer?: string | null
          account_holder_home_address?: string | null
          account_holder_home_code?: string | null
          account_holder_id?: string | null
          account_holder_name?: string | null
          account_holder_phone?: string | null
          account_holder_postal_address?: string | null
          account_holder_postal_code?: string | null
          account_holder_tel_business?: string | null
          account_holder_tel_home?: string | null
          account_holder_title?: string | null
          account_holder_work_address?: string | null
          account_holder_work_code?: string | null
          account_number?: string | null
          address?: string | null
          allergies?: string[] | null
          chronic_conditions?: string[] | null
          created_at?: string | null
          date_of_birth?: string | null
          email?: string | null
          emergency_contact_address?: string | null
          emergency_contact_code?: string | null
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          emergency_contact_relationship?: string | null
          emergency_contact_tel_business?: string | null
          emergency_contact_tel_home?: string | null
          family_members?: Json | null
          first_name?: string
          gender?: string | null
          home_language?: string | null
          id?: string
          id_number?: string | null
          is_archived?: boolean | null
          last_name?: string
          marital_status?: string | null
          medical_aid_cell?: string | null
          medical_aid_member_id?: string | null
          medical_aid_member_name?: string | null
          medical_aid_name?: string | null
          medical_aid_number?: string | null
          medical_aid_plan?: string | null
          medical_aid_tel_business?: string | null
          medical_aid_tel_home?: string | null
          notes?: string | null
          occupation?: string | null
          phone?: string
          referred_by_name?: string | null
          referred_by_tel?: string | null
          tel_business?: string | null
          tel_home?: string | null
          title?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string
          full_name: string
          id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email: string
          full_name: string
          id?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string
          full_name?: string
          id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          created_at: string | null
          endpoint: string
          id: string
          identifier: string
          request_count: number
          window_start: string
        }
        Insert: {
          created_at?: string | null
          endpoint: string
          id?: string
          identifier: string
          request_count?: number
          window_start?: string
        }
        Update: {
          created_at?: string | null
          endpoint?: string
          id?: string
          identifier?: string
          request_count?: number
          window_start?: string
        }
        Relationships: []
      }
      services: {
        Row: {
          created_at: string | null
          department: Database["public"]["Enums"]["department_type"]
          description: string | null
          duration_minutes: number | null
          id: string
          is_active: boolean | null
          name: string
          price: number
        }
        Insert: {
          created_at?: string | null
          department: Database["public"]["Enums"]["department_type"]
          description?: string | null
          duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          name: string
          price: number
        }
        Update: {
          created_at?: string | null
          department?: Database["public"]["Enums"]["department_type"]
          description?: string | null
          duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          name?: string
          price?: number
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          id: string
          key: string
          updated_at: string | null
          updated_by: string | null
          value: Json
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string | null
          updated_by?: string | null
          value: Json
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string | null
          updated_by?: string | null
          value?: Json
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      cleanup_rate_limits: { Args: never; Returns: undefined }
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      log_audit_event: {
        Args: {
          _action: string
          _details?: Json
          _ip_address?: string
          _record_id?: string
          _table_name: string
          _user_id: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role: "receptionist" | "developer"
      appointment_status:
        | "booked"
        | "pending_confirmation"
        | "confirmed"
        | "arrived"
        | "completed"
        | "no_show"
        | "cancelled"
      department_type: "general" | "skincare" | "iv_drip"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["receptionist", "developer"],
      appointment_status: [
        "booked",
        "pending_confirmation",
        "confirmed",
        "arrived",
        "completed",
        "no_show",
        "cancelled",
      ],
      department_type: ["general", "skincare", "iv_drip"],
    },
  },
} as const
