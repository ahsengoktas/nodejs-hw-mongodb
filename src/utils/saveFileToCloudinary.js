import fs from 'node:fs/promises';
import { v2 as cloudinary } from 'cloudinary';

import { CLOUDINARY } from '../constants/index.js';
import { getEnvVar } from './getEnvVar.js';

export const saveFileToCloudinary = async (file) => {
  try {
    cloudinary.config({
      secure: true,
      cloud_name: getEnvVar(CLOUDINARY.CLOUD_NAME),
      api_key: getEnvVar(CLOUDINARY.API_KEY),
      api_secret: getEnvVar(CLOUDINARY.API_SECRET),
    });

    const response = await cloudinary.uploader.upload(file.path);
    return response.secure_url;
  } finally {
    await fs.unlink(file.path);
  }
};
