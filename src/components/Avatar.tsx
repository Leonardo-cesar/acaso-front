import type { Profile } from "@/lib/types";

/** Sem fotos no MVP: a inicial do apelido sobre uma cor derivada do id. */
export function Avatar({ profile, size = 44 }: { profile: Profile; size?: number }) {
  const hue = (profile.id * 47) % 360;

  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{ width: size, height: size, fontSize: size * 0.42, background: `hsl(${hue} 45% 42%)` }}
    >
      {profile.name.charAt(0).toUpperCase()}
    </span>
  );
}
