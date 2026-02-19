
import {useState} from 'react'
import styles from './ImageAnalysis.module.css'


const ImageAnalysisType = () => {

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

const handleReset = () => {
    setSelectedImage(null);
    setResult('');
    setIsLoading(false);
    setShowDropdown(false);
};


  return (
    <div className={styles.container}>
      <h3 className="model-type">Prototype for Vehicle Type</h3>
      <h1 className={styles.title}>Upload a photo of your vehicle</h1>
      
      {/* Upload and loading */}
      {!result && (
        <>
        <input type="file"
        className={styles.inputField}
        onChange={(e) => {
        console.log('File selected:', e.target.files[0]);
        setSelectedImage(e.target.files[0]);
        }}/>

      {/* when a file has NOT been uploaded this button will be greyed out */}
      <button disabled={!selectedImage} 
      onClick={handleAnalyseImage}
      className={styles.findVehicleBtn}>
        {/* Find my vehicle type */}
        {isLoading ? 'Analysing...' : `Find my vehicle type`}
        </button> 
        </>
      )}


      {/* Successful return */}
     {result && result.success && (
      <>
        <h1 className={styles.resultsTitle}>We've identified your vehicle</h1>
        <p className={styles.vehicleResultText}>
            Your vehicle has been identified as a{" "}
            <br/>
            <span className={styles.vehicleTypeHighlight}>{result.vehicleType}</span></p>
        <p className={styles.confidenceText}>Confidence: {(result.confidence * 100).toFixed(1)}%</p>
        <p className={styles.isThisCorrect}>Is this correct?</p>
        <div className={styles.buttonGroup}>
            <button className={styles.yesNoBtn} onClick={() => setShowDropdown(false)}>Yes</button>
            <button className={styles.yesNoBtn} onClick={() => setShowDropdown(true)}>No</button>
        </div>
        </>)}

        {/* low probablity return */}
        {result && !result.success && (
            <div>
                <p>{result.message}</p>
                <button className={styles.selectManually} onClick={() => setShowDropdown(true)}>Select manually</button>
            </div>
        )}
        
        {/* This dropdown will show when the probbality is low (unsuccessful) or image unable to be predicted */}
        {showDropdown && (
            <select className={styles.selectDropdown} onChange={(e) => console.log('Selected:', e.target.value)}>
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

export default ImageAnalysisType
