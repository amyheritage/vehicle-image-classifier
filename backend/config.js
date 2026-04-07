import dotenv from 'dotenv';
dotenv.config();

export const CONFIDENCE_THRESHOLD = 0.8;

export const config = {
  port: process.env.PORT || 4000,

  vehicleType: {
    predictionKey: process.env.VISION_PREDICTION_KEY,
    endpoint: process.env.VISION_PREDICTION_ENDPOINT,
    projectId: process.env.PROJECT_ID,
    publishedModel: process.env.PUBLISHED_MODEL_NAME,
  },

  vehicleModel: {
    predictionKey: process.env.VISION_V2_KEY,
    endpoint: process.env.VISION_V2_ENDPOINT,
    projectId: process.env.PROJECT_ID_V2,
    publishedModel: process.env.PUBLISHED_MODEL_NAME_V2,
  },
};
