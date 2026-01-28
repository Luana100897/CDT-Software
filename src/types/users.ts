export type User = {
  id: number;
  name?: string | null;
  email?: string | null;
  phone?: string | null;

  address?: {
    city?: string | null;
  } | null;

  company?: {
    name?: string | null; 
  } | null;
};
