
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import multer from 'multer';
import util from 'util'
import {PredictionAPIClient} from '@azure/cognitiveservices-customvision-prediction';
import { ApiKeyCredentials } from '@azure/ms-rest-js';

dotenv.config();

// Enable express and run middleware
const app = express();
app.use(cors()); //unblocks cors policy (ran into this for Mission 0)
app.use(express.json())
app.use(`/uploads`, express.static('uploads')); //where images are uploaded 
//^^^ Only good for this mission - IRL could upload to cloud folder but only images with 90% confidence, then images would be reviewed by developers, once approved added to training model to assist with accuracy)


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, `/uploads`);
    },
    filename: (req, file, cb) => {
        cb(null, file.originalName);
    }
});

const upload = multer({storage});

// retrieve environment variables
const predictionKey = process.env["VISION_PREDICTION_KEY"];
const predictionResourceId = process.env["VISION_PREDICTION_RESOURCE_ID"];
const predictionEndpoint = process.env["VISION_PREDICTION_ENDPOINT"];
const publishIterationName = process.env["PUBLISHED_MODEL_NAME"];
const projectID = process.env["PROJECT_ID"];
const setTimeoutPromise = util.promisify(setTimeout);

//Enable the use of PredictionAPIClient to be used anywhere throughout the file
const credentials = new ApiKeyCredentials({ inHeader: { 'Prediction-Key': predictionKey } });
const predictionClient = new PredictionAPIClient(credentials, predictionEndpoint);

//multer - image being sent to Azure
app.post(`/predict-vehicle-type`, upload.single('image'), (req, res) => {
console.log('Photo uploaed')

if (!req.file) {
    return res.status(400).json({success: false, message: 'No file uploaded'})}

// else 
});

const port = process.env.PORT

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
});