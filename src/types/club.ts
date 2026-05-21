export type Club = {
  id: string;
  name: string;
  city: string;
  address: string;
  description?: string | null;
  coverImageUrl?: string | null;
  photoUrl?: string | null;
  courtsCount?: number;
  rating?: number;
  reviewsCount?: number;
  ownerId?: string | null;
  staff?: { id: string; role: string; user: { id: string; firstName: string; lastName: string; city: string; avatarUrl?: string | null } }[];
};
