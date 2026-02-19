
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import multer from 'multer';
import util from 'util'
import fs from 'fs'; //fs = filesystem, Node.js module helps to interac with files on your computer
import {PredictionAPIClient} from '@azure/cognitiveservices-customvision-prediction';
import { ApiKeyCredentials } from '@azure/ms-rest-js';

dotenv.config();

// Enable express and run middleware
const app = express();
app.use(cors()); //unblocks cors policy (ran into this for Mission 0)
app.use(express.json())
app.use(`./uploads`, express.static('uploads')); //where images are uploaded 
//^^^ Only good for this mission - IRL could upload to cloud folder but only images with 90% confidence, 
// then images would be reviewed by developers, once approved added to training model to assist with accuracy)


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, `./uploads`);
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    }
});

const upload = multer({storage});

// retrieve environment variables

//Vehicle TYPE recognition
const predictionKey = process.env["VISION_PREDICTION_KEY"];
const predictionResourceId = process.env["VISION_PREDICTION_RESOURCE_ID"];
const predictionEndpoint = process.env["VISION_PREDICTION_ENDPOINT"];
const publishIterationName = process.env["PUBLISHED_MODEL_NAME"];
const projectID = process.env["PROJECT_ID"];
const setTimeoutPromise = util.promisify(setTimeout);

// Vehicle MODEL recognition
const projectID_V2 = process.env["PROJECT_ID_V2"];
const publishIterationName_V2 = process.env["PUBLISHED_MODEL_NAME_V2"];
const predictionKey_V2 = process.env["VISION_V2_KEY"];
const predictionResourceId_V2 = process.env["VISION_V2_RESOURCE_ID"];
const predictionEndpoint_V2 = process.env["VISION_V2_ENDPOINT"];

//TYPE - Enable the use of PredictionAPIClient to be used anywhere throughout the file
const credentials = new ApiKeyCredentials({ inHeader: { 'Prediction-Key': predictionKey } });
const predictionClient = new PredictionAPIClient(credentials, predictionEndpoint);

//MODEL - Enable the use of PredictionAPIClient to be used anywhere throughout the file
const credentials_V2 = new ApiKeyCredentials({ inHeader: { 'Prediction-Key': predictionKey_V2 } });
const predictionClient_V2 = new PredictionAPIClient(credentials_V2, predictionEndpoint_V2);

//⓵ 
// ++++++This is the the vehicle type custom vision model+++++
// multer - image being sent to Azure

//(/predict-vehicle-type) is the what will come after the localhost4000
app.post(`/predict-vehicle-type`, upload.single('image'), async (req, res) => {
console.log('Photo uploaded')

if (!req.file) {
    return res.status(400).json({success: false, message: 'No file uploaded'})} //https://http.cat/status/400

else {
    try {
        //try and call the API, pbj work
        const imageData = fs.readFileSync(req.file.path) //this pulls the image saved in uploads and sends it to the API
        const result = await predictionClient.classifyImage(projectID, publishIterationName,imageData);
        const predictions = result.predictions;
        const topPredictions = predictions[0]; //At first I was going to sort the predictions but Azure gives back the highest first, so no need
        
        //If the API call works let's do this - breakdown and figure out the prediction and probability
        if (topPredictions.probability >= 0.8) {
        return res.status(200).json({
            success: true,
            vehicleType: topPredictions.tagName,
            confidence: topPredictions.probability,
            message: `Your vehicle has been identified as a ${topPredictions.tagName}`})

            //otherwise/else let the user know the probablity was not high enough to provide an answer
        } else {
            return res.status(200).json({ 
                success: false, 
                message: `We were unable to identify the vehicle in the uploaded image, please try again`
            })
        }; //still returns as OK just that we weren't confident in identifying the vehicle type https://http.cat/status/200

        //though if the 'try' doesn't work at all (server error) let's throw an error
    } catch (error) {
        //if this fails handle the error please sir - https://http.cat/status/500
        return res.status(500).json ({success: false, message: `Sorry we couldn't review your image, try again`},
            console.log(error))
        }
    }
});


//⓶
// +++++this is the vehicle model type custom vsiion model++++++
app.post(`/predict-vehicle-model`, upload.single('image'), async (req, res) => {
console.log('Photo uploaded')

if (!req.file) {
    return res.status(400).json({success: false, message: 'No file uploaded'})} //https://http.cat/status/400

else {
    try {
        //try and call the API, pbj work
        const imageData = fs.readFileSync(req.file.path) //this pulls the image saved in uploads and sends it to the API
        const result = await predictionClient_V2.classifyImage(projectID_V2, publishIterationName_V2,imageData);
        const predictions = result.predictions;
        const topPredictions = predictions[0]; //At first I was going to sort the predictions but Azure gives back the highest first, so no need
        
        //If the API call works let's do this - breakdown and figure out the prediction and probability
        if (topPredictions.probability >= 0.8) {
        return res.status(200).json({
            success: true,
            vehicleType: topPredictions.tagName,
            confidence: topPredictions.probability,
            message: `Your vehicle has been identified as a ${topPredictions.tagName}`})

            //otherwise/else let the user know the probablity was not high enough to provide an answer
        } else {
            return res.status(200).json({ 
                success: false, 
                message: `We were unable to identify the vehicle in the uploaded image, please try again`
            })
        }; //still returns as OK just that we weren't confident in identifying the vehicle type https://http.cat/status/200

        //though if the 'try' doesn't work at all (server error) let's throw an error
    } catch (error) {
        //if this fails handle the error please sir - https://http.cat/status/500
        return res.status(500).json ({success: false, message: `Sorry we couldn't review your image, try again`},
            console.log(error))
        }
    }
});

const port = process.env.PORT
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
});