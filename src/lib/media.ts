const MAX_SIDE = 1600;
export const MAX_BYTES = 5 * 1024 * 1024;

/**
 * Reduz a foto antes de enviar e regrava como JPEG.
 * Além de ficar leve, isso remove os metadados (como a localização de onde a foto foi tirada).
 */
export async function prepareImage(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Não foi possível preparar a foto.");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  if (!blob) throw new Error("Não foi possível preparar a foto.");

  return new File([blob], "foto.jpg", { type: "image/jpeg" });
}

/** Extensão do arquivo de áudio conforme o formato que o navegador gravou. */
export function audioFileName(mime: string): string {
  if (mime.includes("mp4")) return "audio.m4a";
  if (mime.includes("ogg")) return "audio.ogg";
  return "audio.webm";
}
