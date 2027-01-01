const MAX_SIDE = 1600;

/** Phone photos are far larger than we show, and can be in formats other devices can't open. */
export async function shrinkPhoto(file: File): Promise<Blob> {
  const photo = await createImageBitmap(file).catch(() => null);
  if (!photo) throw new Error("We couldn't open that photo. Try a JPEG or PNG.");

  const scale = Math.min(1, MAX_SIDE / Math.max(photo.width, photo.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(photo.width * scale);
  canvas.height = Math.round(photo.height * scale);
  const context = canvas.getContext("2d")!;
  // JPEG has no transparency, so see-through areas would turn black.
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(photo, 0, 0, canvas.width, canvas.height);
  photo.close();

  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error("We couldn't save that photo.")),
      "image/jpeg",
      0.85,
    ),
  );
}
