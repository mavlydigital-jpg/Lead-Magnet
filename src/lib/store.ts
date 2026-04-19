// In-memory store (swap for a DB like Supabase in production)
export const plans = new Map<string, { form: any; plan: any }>();
