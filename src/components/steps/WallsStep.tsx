import React, { useState } from 'react';
import { WorldPoint } from '../../utils/coords';

interface WallsStepProps {
  onComplete: (data: { type: string; data: any }) => void;
  viewport: {
    zoom: number;
    pan: { x: number; y: number };
  };
  onViewportChange: (viewport: { zoom: number; pan: { x: number; y: number } }) => void;
  propertyBoundary?: any;
  building?: any;
  pathways?: any;
}

export function WallsStep({ onComplete, viewport, onViewportChange, propertyBoundary, building, pathways }: WallsStepProps) {
  const [isDrawing, setIsDrawing] = useState(false);
  const [walls, setWalls] = useState<any[]>([]);
  const [wallThickness, setWallThickness] = useState(0.5); // 6 inches default

  const handleStartDrawing = () => {
    setIsDrawing(true);
  };

  const handleWallComplete = (points: WorldPoint[]) => {
    if (points.length < 2) return;

    const newWall = {
      id: Date.now(),
      type: 'wall',
      points,
      thickness: wallThickness
    };

    setWalls(prev => [...prev, newWall]);
    setIsDrawing(false);
  };

  const handleComplete = () => {
    onComplete({ 
      type: 'walls', 
      data: { walls } 
    });
  };

  const handleRemoveWall = (id: number) => {
    setWalls(prev => prev.filter(w => w.id !== id));
  };

  const handleThicknessChange = (thickness: number) => {
    setWallThickness(thickness);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Step 4: Boundary Walls</h2>
        <p className="text-gray-600 text-sm">
          Draw boundary walls around your property. These will be shown in purple for the AI model.
        </p>
      </div>

      <div className="space-y-6">
        {/* Wall Thickness */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Wall Thickness</h3>
          <div className="grid grid-cols-3 gap-2">
            {[
              { value: 0.25, label: '3 inches', desc: 'Thin' },
              { value: 0.5, label: '6 inches', desc: 'Standard' },
              { value: 0.75, label: '9 inches', desc: 'Thick' }
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => handleThicknessChange(option.value)}
                className={`p-3 rounded-lg border-2 text-center transition-colors ${
                  wallThickness === option.value
                    ? 'border-purple-500 bg-purple-100'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium text-gray-800">{option.label}</div>
                <div className="text-sm text-gray-600">{option.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Drawing Controls */}
        <div>
          <button
            onClick={handleStartDrawing}
            disabled={isDrawing}
            className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
              isDrawing
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                : 'bg-purple-600 text-white hover:bg-purple-700'
            }`}
          >
            {isDrawing ? 'Drawing Wall...' : 'Start Drawing Wall'}
          </button>
        </div>

        {/* Current Walls */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Current Walls</h3>
          
          {walls.length > 0 ? (
            <div className="space-y-2">
              {walls.map((wall) => (
                <div key={wall.id} className="flex items-center justify-between bg-purple-50 p-2 rounded">
                  <div className="text-sm text-gray-700">
                    Wall ({wall.thickness}ft thick)
                  </div>
                  <button
                    onClick={() => handleRemoveWall(wall.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-gray-500 text-center py-4">
              No walls drawn yet
            </div>
          )}
        </div>

        {/* Visual Guide */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Visual Guide</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-1 bg-purple-500 rounded"></div>
              <span className="text-sm text-gray-600">Boundary wall (purple)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-2 bg-purple-300 rounded"></div>
              <span className="text-sm text-gray-600">Wall thickness preview</span>
            </div>
          </div>
        </div>

        {/* Wall Placement Tips */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-medium text-purple-800 mb-2">Wall Placement Tips</h4>
          <ul className="text-sm text-purple-700 space-y-1">
            <li>• Draw walls along the property boundary</li>
            <li>• Connect wall segments to form a complete boundary</li>
            <li>• Leave gaps for gates and entrances</li>
            <li>• Consider the wall thickness when planning</li>
            <li>• Walls will be shown in purple for the AI model</li>
          </ul>
        </div>

        {/* Instructions */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-800 mb-2">Instructions</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Select the wall thickness you want</li>
            <li>• Click and drag to draw wall segments</li>
            <li>• Draw multiple segments to create a complete boundary</li>
            <li>• Walls are shown in purple</li>
            <li>• You can remove walls by clicking the remove button</li>
          </ul>
        </div>

        {/* Complete Button */}
        <button
          onClick={handleComplete}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Complete Walls
        </button>
      </div>
    </div>
  );
}