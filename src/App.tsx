import React, { useState } from 'react';
import { FloorPlanWizard } from './components/FloorPlanWizard';
import { Header } from './components/Header';
import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [floorPlanData, setFloorPlanData] = useState(null);

  return (
    <div className="app">
      <Header currentStep={currentStep} />
      <main className="main-content">
        <FloorPlanWizard 
          currentStep={currentStep}
          onStepChange={setCurrentStep}
          floorPlanData={floorPlanData}
          onFloorPlanChange={setFloorPlanData}
        />
      </main>
    </div>
  );
}

export default App;