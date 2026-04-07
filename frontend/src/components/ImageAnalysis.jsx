import { useState } from 'react';
import styles from './ImageAnalysis.module.css';

const API_URL = import.meta.env.VITE_API_URL;

const VEHICLE_TYPES = ['Hatchback', 'Sedan', 'SUV', 'Van', 'Ute'];

const ImageAnalysis = ({ endpoint, title, showManualSelect = false }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleAnalyseImage = async () => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', selectedImage);
      const response = await fetch(`${API_URL}${endpoint}`, { method: 'POST', body: formData });
      setResult(await response.json());
    } catch {
      setResult({ success: false, message: 'Something went wrong' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h3 className="model-type">Prototype for Vehicle {title}</h3>
      <h1 className={styles.title}>Upload a photo of your vehicle</h1>

      {!result && (
        <>
          <input
            type="file"
            className={styles.inputField}
            onChange={(e) => setSelectedImage(e.target.files[0])}
          />
          <button
            disabled={!selectedImage}
            onClick={handleAnalyseImage}
            className={styles.findVehicleBtn}
          >
            {isLoading ? 'Analysing...' : 'Find my vehicle type'}
          </button>
        </>
      )}

      {result?.success && (
        <>
          <h1 className={styles.resultsTitle}>We've identified your vehicle</h1>
          <p className={styles.vehicleResultText}>
            Your vehicle has been identified as a{' '}
            <br />
            <span className={styles.vehicleTypeHighlight}>{result.vehicleType}</span>
          </p>
          <p className={styles.confidenceText}>Confidence: {(result.confidence * 100).toFixed(1)}%</p>
          <p className={styles.isThisCorrect}>Is this correct?</p>
          <div className={styles.buttonGroup}>
            <button className={styles.yesNoBtn} onClick={() => setShowDropdown(false)}>Yes</button>
            <button className={styles.yesNoBtn} onClick={() => setShowDropdown(true)}>No</button>
          </div>
        </>
      )}

      {result && !result.success && (
        <div>
          <p>{result.message}</p>
          {showManualSelect ? (
            <button className={styles.selectManually} onClick={() => setShowDropdown(true)}>
              Select manually
            </button>
          ) : (
            <p className={styles.messageText}>
              Please upload a clearer image or enter your vehicle details manually in the quote form.
            </p>
          )}
        </div>
      )}

      {showDropdown && showManualSelect && (
        <select className={styles.selectDropdown} defaultValue="">
          <option value="" disabled>Select your vehicle type</option>
          {VEHICLE_TYPES.map((type) => (
            <option key={type} value={type.toLowerCase()}>{type}</option>
          ))}
        </select>
      )}
    </div>
  );
};

export default ImageAnalysis;
