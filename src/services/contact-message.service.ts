import { createClient } from "@/lib/supabase/client";
import type { ContactMessage } from "@/types/contact-message";

const supabase = createClient();

export async function getContactMessages(): Promise<ContactMessage[]> {
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return (data ?? []) as ContactMessage[];
}

export async function updateContactMessageStatus(
  id: string,
  isRead: boolean
): Promise<void> {
  const { error } = await supabase
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id);

  if (error) throw new Error(error.message);
}

export async function deleteContactMessage(id: string): Promise<void> {
  const { error } = await supabase
    .from("contact_messages")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
}