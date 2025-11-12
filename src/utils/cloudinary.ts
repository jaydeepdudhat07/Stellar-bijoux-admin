export const uploadToCloudinary = async (file: File): Promise<{ url: string; publicId: string }> => {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  // Validate Cloudinary configuration
  if (!cloudName || cloudName === 'your_cloudinary_cloud_name') {
    throw new Error('Cloudinary cloud name is not configured. Please update NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME in your .env file');
  }

  if (!uploadPreset || uploadPreset === 'your_cloudinary_upload_preset') {
    throw new Error('Cloudinary upload preset is not configured. Please update NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET in your .env file');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', uploadPreset);

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    const responseData = await response.json();

    if (!response.ok) {
      // Cloudinary error format
      const errorMessage = responseData.error?.message || responseData.message || `Upload failed: ${response.status} ${response.statusText}`;
      console.error('Cloudinary upload error:', {
        status: response.status,
        statusText: response.statusText,
        error: responseData.error,
        fullResponse: responseData
      });
      throw new Error(errorMessage);
    }

    return {
      url: responseData.secure_url,
      publicId: responseData.public_id,
    };
  } catch (error: any) {
    // If it's already our error, re-throw it
    if (error.message && error.message.includes('Cloudinary')) {
      throw error;
    }
    // Otherwise, wrap it
    throw new Error(`Cloudinary upload failed: ${error.message || 'Unknown error'}`);
  }
};

export const uploadMultipleImages = async (files: File[]): Promise<{ url: string; publicId: string }[]> => {
  const uploadPromises = files.map((file) => uploadToCloudinary(file));
  return Promise.all(uploadPromises);
};

