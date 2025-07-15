export async function decodeQrCode(formData: FormData) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/read-qr-code/`,
      {
        method: 'POST',
        body: formData,
      },
    );

    const data = await response.json();

    if (!response.ok) {
      const error = data[0]?.symbol[0]?.error || 'Failed to decode QR code.';
      throw new Error(error);
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    if (error instanceof Error) {
      throw new Error(`Connection error: ${error.message}`);
    }
    throw new Error('An unknown error occurred during QR code decoding.');
  }
}
