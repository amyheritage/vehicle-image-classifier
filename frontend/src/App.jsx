import ImageAnalysis from './components/ImageAnalysis';
import './App.css';

function App() {
  return (
    <div>
      <ImageAnalysis endpoint="/predict-vehicle-type" title="Type" showManualSelect />
      <ImageAnalysis endpoint="/predict-vehicle-model" title="Model" />
    </div>
  );
}

export default App;
