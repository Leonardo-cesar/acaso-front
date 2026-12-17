export type Gender = "m" | "f" | "o";

export type Profile = {
  id: number;
  name: string;
  age: number | null;
  gender: Gender | null;
  bio: string | null;
};

export type Me = Profile & {
  email: string;
  birthdate: string;
  seeking_gender: Gender | null;
  seeking_age_min: number;
  seeking_age_max: number;
  searching: boolean;
  is_admin: boolean;
};

export type MessageType = "text" | "image" | "audio";

export type Message = {
  id: number;
  conversation_id: number;
  sender_id: number;
  type: MessageType;
  body: string;
  read: boolean;
  created_at: string;
};

export type Conversation = {
  id: number;
  other: Profile;
  last_message: Message | null;
  unread: number;
  favorite: boolean;
  show_media: boolean;
  created_at: string;
};

export type Filters = {
  gender: Gender | null;
  age_min: number;
  age_max: number;
};

export const GENDER_LABEL: Record<Gender, string> = {
  m: "Homem",
  f: "Mulher",
  o: "Outro",
};

/** Texto curto de uma mensagem para a lista de conversas. */
export function preview(message: Message): string {
  if (message.type === "image") return "Foto";
  if (message.type === "audio") return "Áudio";
  return message.body;
}
