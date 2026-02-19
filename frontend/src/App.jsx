import { useState } from 'react'
import ImageAnalysisType from './components/ImageAnalysisType'
import ImageAnalysisModel from './components/ImageAnalysisModel'
import './App.css'

function App() {


  return (
    <>
      <div>
        <ImageAnalysisType/>
        <br/>
        <ImageAnalysisModel/>
     </div>
    </>
  )
}

export default App
