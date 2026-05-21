export type UserRole = "user" | "coach" | "club_owner" | "admin" | "super_admin" | string;

export type CurrentUser = {
  id: string;
  login: string;
  firstName: string;
  lastName: string;
  city: string;
  phone?: string;
  avatarUrl?: string | null;
  rating?: number;
  level?: string;
  ratingVerified?: boolean;
  roles: UserRole[];
  hasClubStaff?: boolean;
};
