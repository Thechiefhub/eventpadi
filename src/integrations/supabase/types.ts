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
      attendees: {
        Row: {
          admits: number
          certificate_sent_at: string | null
          certificate_url: string | null
          check_in_notes: string | null
          checked_in: boolean
          checked_in_at: string | null
          checked_in_by: string | null
          created_at: string
          email: string | null
          event_id: string
          id: string
          name: string
          phone: string | null
          role: string | null
          seat_number: string | null
          ticket_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admits?: number
          certificate_sent_at?: string | null
          certificate_url?: string | null
          check_in_notes?: string | null
          checked_in?: boolean
          checked_in_at?: string | null
          checked_in_by?: string | null
          created_at?: string
          email?: string | null
          event_id: string
          id?: string
          name: string
          phone?: string | null
          role?: string | null
          seat_number?: string | null
          ticket_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          admits?: number
          certificate_sent_at?: string | null
          certificate_url?: string | null
          check_in_notes?: string | null
          checked_in?: boolean
          checked_in_at?: string | null
          checked_in_by?: string | null
          created_at?: string
          email?: string | null
          event_id?: string
          id?: string
          name?: string
          phone?: string | null
          role?: string | null
          seat_number?: string | null
          ticket_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendees_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      badge_share_log: {
        Row: {
          attempts: number
          attendee_id: string
          channel: string
          created_at: string
          error: string | null
          event_id: string
          id: string
          last_attempt_at: string | null
          recipient: string | null
          status: string
          subject: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          attendee_id: string
          channel?: string
          created_at?: string
          error?: string | null
          event_id: string
          id?: string
          last_attempt_at?: string | null
          recipient?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          attempts?: number
          attendee_id?: string
          channel?: string
          created_at?: string
          error?: string | null
          event_id?: string
          id?: string
          last_attempt_at?: string | null
          recipient?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      check_in_note_audits: {
        Row: {
          action: string
          attendee_id: string
          changed_by: string
          changed_by_name: string | null
          created_at: string
          event_id: string
          id: string
          new_note: string | null
          previous_note: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          attendee_id: string
          changed_by: string
          changed_by_name?: string | null
          created_at?: string
          event_id: string
          id?: string
          new_note?: string | null
          previous_note?: string | null
        }
        Update: {
          action?: string
          attendee_id?: string
          changed_by?: string
          changed_by_name?: string | null
          created_at?: string
          event_id?: string
          id?: string
          new_note?: string | null
          previous_note?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "check_in_note_audits_attendee_id_fkey"
            columns: ["attendee_id"]
            isOneToOne: false
            referencedRelation: "attendees"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_items: {
        Row: {
          category: string
          created_at: string
          due_date: string | null
          event_id: string
          id: string
          is_completed: boolean
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          due_date?: string | null
          event_id: string
          id?: string
          is_completed?: boolean
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          due_date?: string | null
          event_id?: string
          id?: string
          is_completed?: boolean
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_items_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      content_posts: {
        Row: {
          content: string | null
          created_at: string
          event_id: string
          id: string
          phase: string | null
          platform: string | null
          scheduled_date: string | null
          status: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          event_id: string
          id?: string
          phase?: string | null
          platform?: string | null
          scheduled_date?: string | null
          status?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string | null
          created_at?: string
          event_id?: string
          id?: string
          phase?: string | null
          platform?: string | null
          scheduled_date?: string | null
          status?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_posts_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_registration_page_contacts: {
        Row: {
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          id: string
          page_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          page_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          page_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_registration_page_contacts_page_id_fkey"
            columns: ["page_id"]
            isOneToOne: true
            referencedRelation: "event_registration_pages"
            referencedColumns: ["id"]
          },
        ]
      }
      event_registration_pages: {
        Row: {
          capacity: number | null
          created_at: string
          currency: string | null
          description: string | null
          end_at: string | null
          event_id: string
          flyer_url: string | null
          general_enabled: boolean
          general_price: number | null
          id: string
          is_paid: boolean
          is_published: boolean
          location: string | null
          slug: string
          start_at: string | null
          title: string
          updated_at: string
          user_id: string
          venue_address: string | null
          vip_enabled: boolean
          vip_price: number | null
          vvip_enabled: boolean
          vvip_price: number | null
        }
        ComputedFields: never
        Insert: {
          capacity?: number | null
          created_at?: string
          currency?: string | null
          description?: string | null
          end_at?: string | null
          event_id: string
          flyer_url?: string | null
          general_enabled?: boolean
          general_price?: number | null
          id?: string
          is_paid?: boolean
          is_published?: boolean
          location?: string | null
          slug: string
          start_at?: string | null
          title: string
          updated_at?: string
          user_id: string
          venue_address?: string | null
          vip_enabled?: boolean
          vip_price?: number | null
          vvip_enabled?: boolean
          vvip_price?: number | null
        }
        Update: {
          capacity?: number | null
          created_at?: string
          currency?: string | null
          description?: string | null
          end_at?: string | null
          event_id?: string
          flyer_url?: string | null
          general_enabled?: boolean
          general_price?: number | null
          id?: string
          is_paid?: boolean
          is_published?: boolean
          location?: string | null
          slug?: string
          start_at?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          venue_address?: string | null
          vip_enabled?: boolean
          vip_price?: number | null
          vvip_enabled?: boolean
          vvip_price?: number | null
        }
        Relationships: []
      }
      event_registrations: {
        Row: {
          admits: number
          amount: number | null
          attendee_id: string | null
          created_at: string
          email: string | null
          event_id: string
          id: string
          name: string
          notes: string | null
          payment_status: string
          phone: string | null
          registration_page_id: string
          ticket_tier: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admits?: number
          amount?: number | null
          attendee_id?: string | null
          created_at?: string
          email?: string | null
          event_id: string
          id?: string
          name: string
          notes?: string | null
          payment_status?: string
          phone?: string | null
          registration_page_id: string
          ticket_tier?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admits?: number
          amount?: number | null
          attendee_id?: string | null
          created_at?: string
          email?: string | null
          event_id?: string
          id?: string
          name?: string
          notes?: string | null
          payment_status?: string
          phone?: string | null
          registration_page_id?: string
          ticket_tier?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      event_team_members: {
        Row: {
          created_at: string
          event_id: string
          id: string
          invitation_token: string | null
          invited_by: string
          invited_email: string
          role: string
          status: string
          token_expires_at: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          invitation_token?: string | null
          invited_by: string
          invited_email: string
          role?: string
          status?: string
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          invitation_token?: string | null
          invited_by?: string
          invited_email?: string
          role?: string
          status?: string
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_team_members_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          city: string | null
          country: string | null
          created_at: string
          event_date: string | null
          event_type: string | null
          id: string
          name: string
          organizer_logo_url: string | null
          progress: number | null
          tagline: string | null
          theme_statement: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          created_at?: string
          event_date?: string | null
          event_type?: string | null
          id?: string
          name: string
          organizer_logo_url?: string | null
          progress?: number | null
          tagline?: string | null
          theme_statement?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string | null
          country?: string | null
          created_at?: string
          event_date?: string | null
          event_type?: string | null
          id?: string
          name?: string
          organizer_logo_url?: string | null
          progress?: number | null
          tagline?: string | null
          theme_statement?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      shortlisted_names: {
        Row: {
          category: string | null
          chosen: boolean | null
          created_at: string
          event_id: string | null
          generation_context: Json | null
          id: string
          name: string
          rating: number | null
          rationale: string | null
          tagline: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          chosen?: boolean | null
          created_at?: string
          event_id?: string | null
          generation_context?: Json | null
          id?: string
          name: string
          rating?: number | null
          rationale?: string | null
          tagline?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string | null
          chosen?: boolean | null
          created_at?: string
          event_id?: string | null
          generation_context?: Json | null
          id?: string
          name?: string
          rating?: number | null
          rationale?: string | null
          tagline?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shortlisted_names_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      spark_narratives: {
        Row: {
          created_at: string
          event_id: string | null
          event_name: string
          generation_context: Json | null
          id: string
          narrative: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id?: string | null
          event_name: string
          generation_context?: Json | null
          id?: string
          narrative: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_id?: string | null
          event_name?: string
          generation_context?: Json | null
          id?: string
          narrative?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "spark_narratives_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      spark_social_posts: {
        Row: {
          content: string
          created_at: string
          custom_instruction: string | null
          event_id: string | null
          event_name: string
          id: string
          platform: string
          post_type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          custom_instruction?: string | null
          event_id?: string | null
          event_name: string
          id?: string
          platform?: string
          post_type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          custom_instruction?: string | null
          event_id?: string | null
          event_name?: string
          id?: string
          platform?: string
          post_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "spark_social_posts_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsor_contacts: {
        Row: {
          contacted_at: string | null
          created_at: string
          event_id: string
          follow_up_date: string | null
          id: string
          pitch_letter: string | null
          sponsor_name: string
          status: string | null
          tier: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contacted_at?: string | null
          created_at?: string
          event_id: string
          follow_up_date?: string | null
          id?: string
          pitch_letter?: string | null
          sponsor_name: string
          status?: string | null
          tier?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          contacted_at?: string | null
          created_at?: string
          event_id?: string
          follow_up_date?: string | null
          id?: string
          pitch_letter?: string | null
          sponsor_name?: string
          status?: string | null
          tier?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sponsor_contacts_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsors: {
        Row: {
          added_by: string | null
          contact_info: string | null
          country: string
          created_at: string
          id: string
          industry: string
          is_custom: boolean | null
          logo_url: string | null
          name: string
          past_sponsorships: string | null
          sponsor_type: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          contact_info?: string | null
          country: string
          created_at?: string
          id?: string
          industry: string
          is_custom?: boolean | null
          logo_url?: string | null
          name: string
          past_sponsorships?: string | null
          sponsor_type?: string | null
          website?: string | null
        }
        Update: {
          added_by?: string | null
          contact_info?: string | null
          country?: string
          created_at?: string
          id?: string
          industry?: string
          is_custom?: boolean | null
          logo_url?: string | null
          name?: string
          past_sponsorships?: string | null
          sponsor_type?: string | null
          website?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
