import React, { useState } from 'react';
import { Canvas } from './Canvas';
import { Toolbar } from './Toolbar';
import { PropertyBoundaryStep } from './steps/PropertyBoundaryStep';
import { BuildingStep } from './steps/BuildingStep';
import { PathwaysStep } from './steps/PathwaysStep';
import { WallsStep } from './steps/WallsStep';
import { WorldPoint } from '../utils/coords';

interface FloorPlanWizardProps {
  currentStep: number;
  onStepChange: (step: number) => void;
  floorPlanData: any;
  onFloorPlanChange: (data: any) => void;
}

export function FloorPlanWizard({ 
  currentStep, 
  onStepChange, 
  floorPlanData, 
  onFloorPlanChange 
}: FloorPlanWizardProps) {
  const [viewport, setViewport] = useState({
    zoom: 1,
    pan: { x: 0, y: 0 }
  });

  const [selectedTool, setSelectedTool] = useState<string>('select');
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPath, setCurrentPath] = useState<WorldPoint[]>([]);

  const handleStepComplete = (stepData: any) => {
    const newFloorPlanData = {
      ...floorPlanData,
      [stepData.type]: stepData.data
    };
    onFloorPlanChange(newFloorPlanData);
    
    if (currentStep < 4) {
      onStepChange(currentStep + 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PropertyBoundaryStep
            onComplete={handleStepComplete}
            viewport={viewport}
            onViewportChange={setViewport}
          />
        );
      case 2:
        return (
          <BuildingStep
            onComplete={handleStepComplete}
            viewport={viewport}
            onViewportChange={setViewport}
            propertyBoundary={floorPlanData?.propertyBoundary}
          />
        );
      case 3:
        return (
          <PathwaysStep
            onComplete={handleStepComplete}
            viewport={viewport}
            onViewportChange={setViewport}
            propertyBoundary={floorPlanData?.propertyBoundary}
            building={floorPlanData?.building}
          />
        );
      case 4:
        return (
          <WallsStep
            onComplete={handleStepComplete}
            viewport={viewport}
            onViewportChange={setViewport}
            propertyBoundary={floorPlanData?.propertyBoundary}
            building={floorPlanData?.building}
            pathways={floorPlanData?.pathways}
          />
        );
      default:
        return <div>Unknown step</div>;
    }
  };

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col">
        <Toolbar
          currentStep={currentStep}
          selectedTool={selectedTool}
          onToolSelect={setSelectedTool}
          onStepChange={onStepChange}
        />
        
        <div className="flex-1 relative">
          <Canvas
            viewport={viewport}
            onViewportChange={setViewport}
            selectedTool={selectedTool}
            isDrawing={isDrawing}
            onDrawingChange={setIsDrawing}
            currentPath={currentPath}
            onPathChange={setCurrentPath}
            floorPlanData={floorPlanData}
          />
        </div>
      </div>
      
      <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
        {renderStep()}
      </div>
    </div>
  );
}