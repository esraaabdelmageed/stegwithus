/**
 * LSB Steganography Utility
 * Hides a secret image's most significant bits in a cover image's least significant bits.
 */

export async function hideImage(coverFile: File, secretFile: File): Promise<string> {
  const coverImg = await loadImage(coverFile);
  const secretImg = await loadImage(secretFile);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  
  canvas.width = coverImg.width;
  canvas.height = coverImg.height;

  // Draw cover image
  ctx.drawImage(coverImg, 0, 0);
  const coverData = ctx.getImageData(0, 0, canvas.width, canvas.height);

  // Create temporary canvas for secret image to resize it to cover image dimensions
  const secretCanvas = document.createElement('canvas');
  const secretCtx = secretCanvas.getContext('2d', { willReadFrequently: true })!;
  secretCanvas.width = canvas.width;
  secretCanvas.height = canvas.height;
  secretCtx.drawImage(secretImg, 0, 0, canvas.width, canvas.height);
  const secretData = secretCtx.getImageData(0, 0, canvas.width, canvas.height);

  const data = coverData.data;
  const secret = secretData.data;

  // LSB Hiding: Use 4 bits for cover and 4 bits for secret
  for (let i = 0; i < data.length; i += 4) {
    // Red
    data[i] = (data[i] & 0xF0) | (secret[i] >> 4);
    // Green
    data[i + 1] = (data[i + 1] & 0xF0) | (secret[i + 1] >> 4);
    // Blue
    data[i + 2] = (data[i + 2] & 0xF0) | (secret[i + 2] >> 4);
    // Alpha - keep cover alpha
  }

  ctx.putImageData(coverData, 0, 0);
  return canvas.toDataURL('image/png');
}

export async function recoverImage(stegoFile: File): Promise<string> {
  const stegoImg = await loadImage(stegoFile);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  
  canvas.width = stegoImg.width;
  canvas.height = stegoImg.height;

  ctx.drawImage(stegoImg, 0, 0);
  const stegoData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = stegoData.data;

  // Extraction: Shift the 4 LSBs to MSBs
  for (let i = 0; i < data.length; i += 4) {
    data[i] = (data[i] & 0x0F) << 4;
    data[i + 1] = (data[i + 1] & 0x0F) << 4;
    data[i + 2] = (data[i + 2] & 0x0F) << 4;
    data[i + 3] = 255; // Reset alpha to fully opaque
  }

  ctx.putImageData(stegoData, 0, 0);
  return canvas.toDataURL('image/png');
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
