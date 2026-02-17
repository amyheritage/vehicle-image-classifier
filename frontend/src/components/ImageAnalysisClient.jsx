import React, { use } from 'react'
import {useState} from 'react'

const ImageAnalysis = () => {

const [selectedImage, setSelectedImage] = useState(null);
const [result, setResult] = useState('');
const [isLoading, setIsLoading] = useState (false);
const [showDropdown, setShowDropdown] = useState (false);

// Function to handle API to Azure
const handleAnalyseImage =async () => {
  setIsLoading(true);
  try {
    const formData = new FormData(); 
    formData.append('image', selectedImage);

    // Calls to the backend to fetch the API POST to Azure
    const response = await fetch ('http://localhost:4000/predict-vehicle-type', {
      method: 'POST',
      body: formData
  });

  const data = await response.json();
  setResult(data);
  setIsLoading(false);
  } catch (error) {
    console.error(`Error:`, error);
    setIsLoading(false);
    setResult({success: false, message: `Something went wrong`})
  };
}



  return (
    <div>
      <h1>Upload a photo of your vehicle</h1>
      
      {/* Upload and loading */}
      {!result && (
        <>
        <input type="file"
        className="input-field"
        onChange={(e) => {
        console.log('File selected:', e.target.files[0]);
        setSelectedImage(e.target.files[0]);
        }}/>

      {/* when a file has NOT been uploaded this button will be greyed out */}
      <button disabled={!selectedImage} 
      onClick={handleAnalyseImage}
      className="find-vehicle-btn">
        {/* Find my vehicle type */}
        {isLoading ? 'Analysing...' : `Find my vehicle type`}
        </button> 
        </>
      )}


      {/* Successful return */}
      {result && result.success && (
        <div>
                <h1 className="results-title">We've identified your vehicle</h1>
                <p className="vehicle-result-text">Your vehicle has been identified as a {result.vehicleType}</p>
                <p className="confidence-text">Confidence: {(result.confidence * 100).toFixed(1)}%</p>
                <p className="is-this-correct">Is this correct?</p>
                <button className="yes-no-btn" onClick={() => setShowDropdown(false)}>Yes</button>
                <button className="yes-no-btn" onClick={() => setShowDropdown(true)}>No</button>
            </div>
        )}

        {/* low probablity return */}
        {result && !result.success && (
            <div>
                <p>{result.message}</p>
                <button onClick={() => setShowDropdown(true)}>Select manually</button>
            </div>
        )}
        
        {/* This dropdown will show when the probbality is low (unsuccessful) or image unable to be predicted */}
        {showDropdown && (
            <select onChange={(e) => console.log('Selected:', e.target.value)}>
                <option value="">Select your vehicle type</option>
                <option value="hatchback">Hatchback</option>
                <option value="sedan">Sedan</option>
                <option value="suv">SUV</option>
                <option value="van">Van</option>
                <option value="ute">Ute</option>
            </select>
        )}
    </div>
  )
}

export default ImageAnalysis
