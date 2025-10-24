export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      campaigns: {
        Row: {
          id: string;
          title: string;
          description: string;
          image_url: string;
          goal_amount: number;
          current_amount: number;
          category: string;
          status: string;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          image_url: string;
          goal_amount: number;
          current_amount?: number;
          category: string;
          status?: string;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          image_url?: string;
          goal_amount?: number;
          current_amount?: number;
          category?: string;
          status?: string;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      donations: {
        Row: {
          id: string;
          campaign_id: string;
          donor_id: string | null;
          amount: number;
          donor_name: string | null;
          donor_email: string | null;
          message: string | null;
          payment_id: string | null;
          payment_status: string;
          is_anonymous: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          campaign_id: string;
          donor_id?: string | null;
          amount: number;
          donor_name?: string | null;
          donor_email?: string | null;
          message?: string | null;
          payment_id?: string | null;
          payment_status?: string;
          is_anonymous?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          campaign_id?: string;
          donor_id?: string | null;
          amount?: number;
          donor_name?: string | null;
          donor_email?: string | null;
          message?: string | null;
          payment_id?: string | null;
          payment_status?: string;
          is_anonymous?: boolean;
          created_at?: string;
        };
      };
    };
  };
}
