import { Router } from 'express';
import fs from 'fs';
import multer from 'multer';
import { PredictionAPIClient } from '@azure/cognitiveservices-customvision-prediction';
import { ApiKeyCredentials } from '@azure/ms-rest-js';
import { config, CONFIDENCE_THRESHOLD } from '../config.js';

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, './uploads'),
  filename: (req, file, cb) => cb(null, file.originalname),
});
const upload = multer({ storage });

function createClient(key, endpoint) {
  const credentials = new ApiKeyCredentials({ inHeader: { 'Prediction-Key': key } });
  return new PredictionAPIClient(credentials, endpoint);
}

async function runPrediction(client, projectId, publishedModel, filePath, res) {
  const imageData = fs.readFileSync(filePath);
  const result = await client.classifyImage(projectId, publishedModel, imageData);
  const top = result.predictions[0];

  if (top.probability >= CONFIDENCE_THRESHOLD) {
    return res.status(200).json({
      success: true,
      vehicleType: top.tagName,
      confidence: top.probability,
      message: `Your vehicle has been identified as a ${top.tagName}`,
    });
  }

  return res.status(200).json({
    success: false,
    message: 'We were unable to identify the vehicle in the uploaded image',
  });
}

const typeClient = createClient(config.vehicleType.predictionKey, config.vehicleType.endpoint);
const modelClient = createClient(config.vehicleModel.predictionKey, config.vehicleModel.endpoint);

router.post('/predict-vehicle-type', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  try {
    await runPrediction(typeClient, config.vehicleType.projectId, config.vehicleType.publishedModel, req.file.path, res);
  } catch {
    res.status(500).json({ success: false, message: "Sorry we couldn't review your image, try again" });
  }
});

router.post('/predict-vehicle-model', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
  try {
    await runPrediction(modelClient, config.vehicleModel.projectId, config.vehicleModel.publishedModel, req.file.path, res);
  } catch {
    res.status(500).json({ success: false, message: "Sorry we couldn't review your image, try again" });
  }
});

export default router;
