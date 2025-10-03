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
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      articles: {
        Row: {
          article_type: string | null
          author: string
          background_history: string | null
          category: string | null
          content: string
          content_sections: Json | null
          created_at: string
          development_execution: string | null
          excerpt: string | null
          featured: boolean | null
          id: string
          image: string | null
          impact_results: string | null
          infobox_data: Json | null
          key_people_departments: Json | null
          published_date: string | null
          reception_recognition: string | null
          related_articles: string[] | null
          slug: string
          title: string
          updated_at: string
        }
        Insert: {
          article_type?: string | null
          author: string
          background_history?: string | null
          category?: string | null
          content: string
          content_sections?: Json | null
          created_at?: string
          development_execution?: string | null
          excerpt?: string | null
          featured?: boolean | null
          id?: string
          image?: string | null
          impact_results?: string | null
          infobox_data?: Json | null
          key_people_departments?: Json | null
          published_date?: string | null
          reception_recognition?: string | null
          related_articles?: string[] | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          article_type?: string | null
          author?: string
          background_history?: string | null
          category?: string | null
          content?: string
          content_sections?: Json | null
          created_at?: string
          development_execution?: string | null
          excerpt?: string | null
          featured?: boolean | null
          id?: string
          image?: string | null
          impact_results?: string | null
          infobox_data?: Json | null
          key_people_departments?: Json | null
          published_date?: string | null
          reception_recognition?: string | null
          related_articles?: string[] | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      departments: {
        Row: {
          collaboration_notes: string | null
          contact_details: string | null
          content_sections: Json | null
          created_at: string
          culture_participation: string | null
          description: string | null
          employee_count: number | null
          functions_responsibilities: string | null
          head: string | null
          history_description: string | null
          id: string
          key_functions: string[] | null
          location: string | null
          name: string
          parent_division: string | null
          projects_initiatives: Json | null
          recognition_achievements: string[] | null
          slug: string
          structure_description: string | null
          updated_at: string
          year_established: number | null
        }
        Insert: {
          collaboration_notes?: string | null
          contact_details?: string | null
          content_sections?: Json | null
          created_at?: string
          culture_participation?: string | null
          description?: string | null
          employee_count?: number | null
          functions_responsibilities?: string | null
          head?: string | null
          history_description?: string | null
          id?: string
          key_functions?: string[] | null
          location?: string | null
          name: string
          parent_division?: string | null
          projects_initiatives?: Json | null
          recognition_achievements?: string[] | null
          slug: string
          structure_description?: string | null
          updated_at?: string
          year_established?: number | null
        }
        Update: {
          collaboration_notes?: string | null
          contact_details?: string | null
          content_sections?: Json | null
          created_at?: string
          culture_participation?: string | null
          description?: string | null
          employee_count?: number | null
          functions_responsibilities?: string | null
          head?: string | null
          history_description?: string | null
          id?: string
          key_functions?: string[] | null
          location?: string | null
          name?: string
          parent_division?: string | null
          projects_initiatives?: Json | null
          recognition_achievements?: string[] | null
          slug?: string
          structure_description?: string | null
          updated_at?: string
          year_established?: number | null
        }
        Relationships: []
      }
      employees: {
        Row: {
          achievements: string[] | null
          bio: string | null
          birth_date: string | null
          birth_place: string | null
          board_memberships: string[] | null
          career_history: Json | null
          company_culture_mentions: string[] | null
          content_sections: Json | null
          created_at: string
          cross_references: Json | null
          department: string
          department_id: string | null
          education: string[] | null
          email: string
          external_links: Json | null
          id: string
          image: string | null
          location: string | null
          name: string
          nationality: string | null
          notable_projects: string[] | null
          other_professional_experience: Json | null
          personal_details: Json | null
          personal_interests: string | null
          phone: string | null
          positions_held: Json | null
          predecessor_id: string | null
          role: string
          skills_expertise: string[] | null
          slug: string
          specializations: string[] | null
          start_date: string | null
          successor_id: string | null
          updated_at: string
          website: string | null
          work_status: string | null
          years_active_end: number | null
          years_active_start: number | null
        }
        Insert: {
          achievements?: string[] | null
          bio?: string | null
          birth_date?: string | null
          birth_place?: string | null
          board_memberships?: string[] | null
          career_history?: Json | null
          company_culture_mentions?: string[] | null
          content_sections?: Json | null
          created_at?: string
          cross_references?: Json | null
          department: string
          department_id?: string | null
          education?: string[] | null
          email: string
          external_links?: Json | null
          id?: string
          image?: string | null
          location?: string | null
          name: string
          nationality?: string | null
          notable_projects?: string[] | null
          other_professional_experience?: Json | null
          personal_details?: Json | null
          personal_interests?: string | null
          phone?: string | null
          positions_held?: Json | null
          predecessor_id?: string | null
          role: string
          skills_expertise?: string[] | null
          slug: string
          specializations?: string[] | null
          start_date?: string | null
          successor_id?: string | null
          updated_at?: string
          website?: string | null
          work_status?: string | null
          years_active_end?: number | null
          years_active_start?: number | null
        }
        Update: {
          achievements?: string[] | null
          bio?: string | null
          birth_date?: string | null
          birth_place?: string | null
          board_memberships?: string[] | null
          career_history?: Json | null
          company_culture_mentions?: string[] | null
          content_sections?: Json | null
          created_at?: string
          cross_references?: Json | null
          department?: string
          department_id?: string | null
          education?: string[] | null
          email?: string
          external_links?: Json | null
          id?: string
          image?: string | null
          location?: string | null
          name?: string
          nationality?: string | null
          notable_projects?: string[] | null
          other_professional_experience?: Json | null
          personal_details?: Json | null
          personal_interests?: string | null
          phone?: string | null
          positions_held?: Json | null
          predecessor_id?: string | null
          role?: string
          skills_expertise?: string[] | null
          slug?: string
          specializations?: string[] | null
          start_date?: string | null
          successor_id?: string | null
          updated_at?: string
          website?: string | null
          work_status?: string | null
          years_active_end?: number | null
          years_active_start?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "employees_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_predecessor_id_fkey"
            columns: ["predecessor_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "employees_successor_id_fkey"
            columns: ["successor_id"]
            isOneToOne: false
            referencedRelation: "employees"
            referencedColumns: ["id"]
          },
        ]
      }
      entities: {
        Row: {
          address: string | null
          contact_email: string | null
          contact_phone: string | null
          content_sections: Json | null
          created_at: string
          description: string | null
          employee_count: number | null
          established_date: string | null
          head_person: string | null
          id: string
          location: string | null
          name: string
          parent_entity_id: string | null
          slug: string
          type: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          content_sections?: Json | null
          created_at?: string
          description?: string | null
          employee_count?: number | null
          established_date?: string | null
          head_person?: string | null
          id?: string
          location?: string | null
          name: string
          parent_entity_id?: string | null
          slug: string
          type?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          content_sections?: Json | null
          created_at?: string
          description?: string | null
          employee_count?: number | null
          established_date?: string | null
          head_person?: string | null
          id?: string
          location?: string | null
          name?: string
          parent_entity_id?: string | null
          slug?: string
          type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "entities_parent_entity_id_fkey"
            columns: ["parent_entity_id"]
            isOneToOne: false
            referencedRelation: "entities"
            referencedColumns: ["id"]
          },
        ]
      }
      leaders: {
        Row: {
          achievements: string[] | null
          bio: string | null
          birth_date: string | null
          birth_place: string | null
          career_history: Json | null
          created_at: string
          cross_references: Json | null
          education: string[] | null
          email: string | null
          external_links: Json | null
          id: string
          image: string | null
          name: string
          personal_details: Json | null
          phone: string | null
          positions_held: Json | null
          predecessor_id: string | null
          slug: string
          sort_order: number
          specializations: string[] | null
          successor_id: string | null
          title: string
          updated_at: string
          website: string | null
        }
        Insert: {
          achievements?: string[] | null
          bio?: string | null
          birth_date?: string | null
          birth_place?: string | null
          career_history?: Json | null
          created_at?: string
          cross_references?: Json | null
          education?: string[] | null
          email?: string | null
          external_links?: Json | null
          id?: string
          image?: string | null
          name: string
          personal_details?: Json | null
          phone?: string | null
          positions_held?: Json | null
          predecessor_id?: string | null
          slug: string
          sort_order?: number
          specializations?: string[] | null
          successor_id?: string | null
          title: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          achievements?: string[] | null
          bio?: string | null
          birth_date?: string | null
          birth_place?: string | null
          career_history?: Json | null
          created_at?: string
          cross_references?: Json | null
          education?: string[] | null
          email?: string | null
          external_links?: Json | null
          id?: string
          image?: string | null
          name?: string
          personal_details?: Json | null
          phone?: string | null
          positions_held?: Json | null
          predecessor_id?: string | null
          slug?: string
          sort_order?: number
          specializations?: string[] | null
          successor_id?: string | null
          title?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leaders_predecessor_id_fkey"
            columns: ["predecessor_id"]
            isOneToOne: false
            referencedRelation: "leaders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leaders_successor_id_fkey"
            columns: ["successor_id"]
            isOneToOne: false
            referencedRelation: "leaders"
            referencedColumns: ["id"]
          },
        ]
      }
      partners: {
        Row: {
          contact_email: string | null
          contact_phone: string | null
          content_sections: Json | null
          created_at: string
          description: string | null
          id: string
          logo: string | null
          name: string
          partnership_date: string | null
          partnership_type: string | null
          slug: string
          status: string | null
          type: string | null
          updated_at: string
          website: string | null
        }
        Insert: {
          contact_email?: string | null
          contact_phone?: string | null
          content_sections?: Json | null
          created_at?: string
          description?: string | null
          id?: string
          logo?: string | null
          name: string
          partnership_date?: string | null
          partnership_type?: string | null
          slug: string
          status?: string | null
          type?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          contact_email?: string | null
          contact_phone?: string | null
          content_sections?: Json | null
          created_at?: string
          description?: string | null
          id?: string
          logo?: string | null
          name?: string
          partnership_date?: string | null
          partnership_type?: string | null
          slug?: string
          status?: string | null
          type?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      pending_article_requests: {
        Row: {
          admin_notes: string | null
          article_type: string | null
          author: string
          background_history: string | null
          category: string | null
          content: string
          content_sections: Json | null
          created_at: string
          development_execution: string | null
          excerpt: string | null
          featured: boolean | null
          id: string
          impact_results: string | null
          infobox_data: Json | null
          key_people_departments: Json | null
          published_date: string | null
          reception_recognition: string | null
          related_articles: string[] | null
          requested_by_email: string | null
          slug: string
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          admin_notes?: string | null
          article_type?: string | null
          author: string
          background_history?: string | null
          category?: string | null
          content: string
          content_sections?: Json | null
          created_at?: string
          development_execution?: string | null
          excerpt?: string | null
          featured?: boolean | null
          id?: string
          impact_results?: string | null
          infobox_data?: Json | null
          key_people_departments?: Json | null
          published_date?: string | null
          reception_recognition?: string | null
          related_articles?: string[] | null
          requested_by_email?: string | null
          slug: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          article_type?: string | null
          author?: string
          background_history?: string | null
          category?: string | null
          content?: string
          content_sections?: Json | null
          created_at?: string
          development_execution?: string | null
          excerpt?: string | null
          featured?: boolean | null
          id?: string
          impact_results?: string | null
          infobox_data?: Json | null
          key_people_departments?: Json | null
          published_date?: string | null
          reception_recognition?: string | null
          related_articles?: string[] | null
          requested_by_email?: string | null
          slug?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      pending_employee_requests: {
        Row: {
          admin_notes: string | null
          bio: string | null
          birth_date: string | null
          birth_place: string | null
          board_memberships: string[] | null
          company_culture_mentions: string[] | null
          content_sections: Json | null
          created_at: string
          department: string
          department_id: string | null
          email: string
          id: string
          image: string | null
          location: string | null
          name: string
          nationality: string | null
          notable_projects: string[] | null
          other_professional_experience: Json | null
          personal_interests: string | null
          phone: string | null
          requested_by_email: string | null
          role: string
          skills_expertise: string[] | null
          slug: string
          start_date: string | null
          status: string
          updated_at: string
          website: string | null
          work_status: string | null
          years_active_end: number | null
          years_active_start: number | null
        }
        Insert: {
          admin_notes?: string | null
          bio?: string | null
          birth_date?: string | null
          birth_place?: string | null
          board_memberships?: string[] | null
          company_culture_mentions?: string[] | null
          content_sections?: Json | null
          created_at?: string
          department: string
          department_id?: string | null
          email: string
          id?: string
          image?: string | null
          location?: string | null
          name: string
          nationality?: string | null
          notable_projects?: string[] | null
          other_professional_experience?: Json | null
          personal_interests?: string | null
          phone?: string | null
          requested_by_email?: string | null
          role: string
          skills_expertise?: string[] | null
          slug: string
          start_date?: string | null
          status?: string
          updated_at?: string
          website?: string | null
          work_status?: string | null
          years_active_end?: number | null
          years_active_start?: number | null
        }
        Update: {
          admin_notes?: string | null
          bio?: string | null
          birth_date?: string | null
          birth_place?: string | null
          board_memberships?: string[] | null
          company_culture_mentions?: string[] | null
          content_sections?: Json | null
          created_at?: string
          department?: string
          department_id?: string | null
          email?: string
          id?: string
          image?: string | null
          location?: string | null
          name?: string
          nationality?: string | null
          notable_projects?: string[] | null
          other_professional_experience?: Json | null
          personal_interests?: string | null
          phone?: string | null
          requested_by_email?: string | null
          role?: string
          skills_expertise?: string[] | null
          slug?: string
          start_date?: string | null
          status?: string
          updated_at?: string
          website?: string | null
          work_status?: string | null
          years_active_end?: number | null
          years_active_start?: number | null
        }
        Relationships: []
      }
      pending_entities: {
        Row: {
          address: string | null
          admin_notes: string | null
          contact_email: string | null
          contact_phone: string | null
          content_sections: Json | null
          created_at: string
          description: string | null
          employee_count: number | null
          established_date: string | null
          head_person: string | null
          id: string
          location: string | null
          name: string
          parent_entity_id: string | null
          requested_by_email: string | null
          slug: string
          status: string
          type: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          admin_notes?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          content_sections?: Json | null
          created_at?: string
          description?: string | null
          employee_count?: number | null
          established_date?: string | null
          head_person?: string | null
          id?: string
          location?: string | null
          name: string
          parent_entity_id?: string | null
          requested_by_email?: string | null
          slug: string
          status?: string
          type?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          admin_notes?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          content_sections?: Json | null
          created_at?: string
          description?: string | null
          employee_count?: number | null
          established_date?: string | null
          head_person?: string | null
          id?: string
          location?: string | null
          name?: string
          parent_entity_id?: string | null
          requested_by_email?: string | null
          slug?: string
          status?: string
          type?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      pending_partners: {
        Row: {
          admin_notes: string | null
          contact_email: string | null
          contact_phone: string | null
          content_sections: Json | null
          created_at: string
          description: string | null
          id: string
          logo: string | null
          name: string
          partnership_date: string | null
          partnership_type: string | null
          requested_by_email: string | null
          slug: string
          status: string
          type: string | null
          updated_at: string
          website: string | null
        }
        Insert: {
          admin_notes?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          content_sections?: Json | null
          created_at?: string
          description?: string | null
          id?: string
          logo?: string | null
          name: string
          partnership_date?: string | null
          partnership_type?: string | null
          requested_by_email?: string | null
          slug: string
          status?: string
          type?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          admin_notes?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          content_sections?: Json | null
          created_at?: string
          description?: string | null
          id?: string
          logo?: string | null
          name?: string
          partnership_date?: string | null
          partnership_type?: string | null
          requested_by_email?: string | null
          slug?: string
          status?: string
          type?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      pending_projects: {
        Row: {
          admin_notes: string | null
          budget_range: string | null
          content_sections: Json | null
          created_at: string
          deliverables: string[] | null
          description: string | null
          end_date: string | null
          id: string
          objectives: string[] | null
          project_manager: string | null
          project_type: string | null
          related_entity_id: string | null
          related_partner_id: string | null
          request_status: string
          requested_by_email: string | null
          slug: string
          start_date: string | null
          status: string | null
          team_members: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          admin_notes?: string | null
          budget_range?: string | null
          content_sections?: Json | null
          created_at?: string
          deliverables?: string[] | null
          description?: string | null
          end_date?: string | null
          id?: string
          objectives?: string[] | null
          project_manager?: string | null
          project_type?: string | null
          related_entity_id?: string | null
          related_partner_id?: string | null
          request_status?: string
          requested_by_email?: string | null
          slug: string
          start_date?: string | null
          status?: string | null
          team_members?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          budget_range?: string | null
          content_sections?: Json | null
          created_at?: string
          deliverables?: string[] | null
          description?: string | null
          end_date?: string | null
          id?: string
          objectives?: string[] | null
          project_manager?: string | null
          project_type?: string | null
          related_entity_id?: string | null
          related_partner_id?: string | null
          request_status?: string
          requested_by_email?: string | null
          slug?: string
          start_date?: string | null
          status?: string | null
          team_members?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          id: string
          role: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          role?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          role?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      projects: {
        Row: {
          budget_range: string | null
          content_sections: Json | null
          created_at: string
          deliverables: string[] | null
          description: string | null
          end_date: string | null
          id: string
          objectives: string[] | null
          project_manager: string | null
          project_type: string | null
          related_entity_id: string | null
          related_partner_id: string | null
          slug: string
          start_date: string | null
          status: string | null
          team_members: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          budget_range?: string | null
          content_sections?: Json | null
          created_at?: string
          deliverables?: string[] | null
          description?: string | null
          end_date?: string | null
          id?: string
          objectives?: string[] | null
          project_manager?: string | null
          project_type?: string | null
          related_entity_id?: string | null
          related_partner_id?: string | null
          slug: string
          start_date?: string | null
          status?: string | null
          team_members?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          budget_range?: string | null
          content_sections?: Json | null
          created_at?: string
          deliverables?: string[] | null
          description?: string | null
          end_date?: string | null
          id?: string
          objectives?: string[] | null
          project_manager?: string | null
          project_type?: string | null
          related_entity_id?: string | null
          related_partner_id?: string | null
          slug?: string
          start_date?: string | null
          status?: string | null
          team_members?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_related_entity_id_fkey"
            columns: ["related_entity_id"]
            isOneToOne: false
            referencedRelation: "entities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_related_partner_id_fkey"
            columns: ["related_partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      user_registration_requests: {
        Row: {
          admin_notes: string | null
          email: string
          id: string
          name: string
          phone_number: string
          profile_picture: string | null
          requested_at: string
          reviewed_at: string | null
          reviewed_by_admin_id: string | null
          status: string | null
        }
        Insert: {
          admin_notes?: string | null
          email: string
          id?: string
          name: string
          phone_number: string
          profile_picture?: string | null
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by_admin_id?: string | null
          status?: string | null
        }
        Update: {
          admin_notes?: string | null
          email?: string
          id?: string
          name?: string
          phone_number?: string
          profile_picture?: string | null
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by_admin_id?: string | null
          status?: string | null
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
