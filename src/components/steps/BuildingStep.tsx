import React, { useState } from 'react';
import { BUILDING_PRESETS } from '../../settings';
import { WorldPoint } from '../../utils/coords';

interface BuildingStepProps {
  onComplete: (data: { type: string; data: any }) => void;
  viewport: {
    zoom: number;
    pan: { x: number; y: number };
  };
  onViewportChange: (viewport: { zoom: number; pan: { x: number; y: number } }) => void;
  propertyBoundary?: any;
}

export function BuildingStep({ onComplete, viewport, onViewportChange, propertyBoundary }: BuildingStepProps) {
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [customSize, setCustomSize] = useState({ width: 30, height: 20 });
  const [isDrawingCustom, setIsDrawingCustom] = useState(false);

  const handlePresetSelect = (presetKey: string) => {
    setSelectedPreset(presetKey);
    const preset = BUILDING_PRESETS[presetKey as keyof typeof BUILDING_PRESETS];
    
    // Position building within property boundary
    let startX = 10;
    let startY = 10;
    
    if (propertyBoundary) {
      const propStart = propertyBoundary.start;
      const propWidth = propertyBoundary.width;
      const propHeight = propertyBoundary.height;
      
      // Center building within property with some margin
      const margin = 5; // 5 feet margin
      startX = propStart.xFt + margin;
      startY = propStart.yFt + margin;
      
      // Ensure building fits within property
      if (preset.width > propWidth - margin * 2) {
        startX = propStart.xFt + (propWidth - preset.width) / 2;
      }
      if (preset.height > propHeight - margin * 2) {
        startY = propStart.yFt + (propHeight - preset.height) / 2;
      }
    }
    
    const buildingData = {
      type: 'rectangle',
      start: { xFt: startX, yFt: startY },
      end: { xFt: startX + preset.width, yFt: startY + preset.height },
      width: preset.width,
      height: preset.height,
      preset: presetKey
    };
    
    onComplete({ type: 'building', data: buildingData });
  };

  const handleCustomSizeChange = (field: 'width' | 'height', value: number) => {
    setCustomSize(prev => ({ ...prev, [field]: value }));
  };

  const handleCustomDraw = () => {
    setIsDrawingCustom(true);
    // The drawing will be handled by the Canvas component
  };

  const handleCustomComplete = (start: WorldPoint, end: WorldPoint) => {
    const width = Math.abs(end.xFt - start.xFt);
    const height = Math.abs(end.yFt - start.yFt);
    
    const buildingData = {
      type: 'rectangle',
      start: { xFt: Math.min(start.xFt, end.xFt), yFt: Math.min(start.yFt, end.yFt) },
      end: { xFt: Math.max(start.xFt, end.xFt), yFt: Math.max(start.yFt, end.yFt) },
      width,
      height,
      preset: 'custom'
    };
    
    onComplete({ type: 'building', data: buildingData });
    setIsDrawingCustom(false);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Step 2: Building</h2>
        <p className="text-gray-600 text-sm">
          Add your house or building structure. Choose from common shapes or draw a custom building.
        </p>
      </div>

      <div className="space-y-6">
        {/* Preset Options */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Choose Building Shape</h3>
          <div className="grid grid-cols-1 gap-3">
            {Object.entries(BUILDING_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                onClick={() => handlePresetSelect(key)}
                className={`p-4 rounded-lg border-2 text-left transition-colors ${
                  selectedPreset === key
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium text-gray-800">{preset.label}</div>
                <div className="text-sm text-gray-600">
                  {preset.width}ft × {preset.height}ft
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Size Option */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Custom Building Size</h3>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Width (feet)
                </label>
                <input
                  type="number"
                  value={customSize.width}
                  onChange={(e) => handleCustomSizeChange('width', Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  min="1"
                  max="100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Height (feet)
                </label>
                <input
                  type="number"
                  value={customSize.height}
                  onChange={(e) => handleCustomSizeChange('height', Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  min="1"
                  max="100"
                />
              </div>
            </div>
            
            <button
              onClick={() => {
                let startX = 10;
                let startY = 10;
                
                if (propertyBoundary) {
                  const propStart = propertyBoundary.start;
                  const propWidth = propertyBoundary.width;
                  const propHeight = propertyBoundary.height;
                  
                  const margin = 5;
                  startX = propStart.xFt + margin;
                  startY = propStart.yFt + margin;
                  
                  if (customSize.width > propWidth - margin * 2) {
                    startX = propStart.xFt + (propWidth - customSize.width) / 2;
                  }
                  if (customSize.height > propHeight - margin * 2) {
                    startY = propStart.yFt + (propHeight - customSize.height) / 2;
                  }
                }
                
                const buildingData = {
                  type: 'rectangle',
                  start: { xFt: startX, yFt: startY },
                  end: { xFt: startX + customSize.width, yFt: startY + customSize.height },
                  width: customSize.width,
                  height: customSize.height,
                  preset: 'custom'
                };
                
                onComplete({ type: 'building', data: buildingData });
              }}
              className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Create {customSize.width}ft × {customSize.height}ft Building
            </button>
          </div>
        </div>

        {/* Free Draw Option */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Draw Custom Building</h3>
          <p className="text-sm text-gray-600 mb-3">
            Click and drag on the canvas to draw your building shape.
          </p>
          <button
            onClick={handleCustomDraw}
            className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Start Drawing
          </button>
        </div>

        {/* Building Features */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Building Features</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm text-gray-600">Building outline (red)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-200 rounded"></div>
              <span className="text-sm text-gray-600">Building area (light red fill)</span>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h4 className="font-medium text-red-800 mb-2">Instructions</h4>
          <ul className="text-sm text-red-700 space-y-1">
            <li>• Choose a preset building shape for common house types</li>
            <li>• Enter custom dimensions for specific building sizes</li>
            <li>• Use the draw tool to create irregular building shapes</li>
            <li>• The building will be positioned within your property boundary</li>
            <li>• Building will be shown in red with a light red fill</li>
          </ul>
        </div>
      </div>
    </div>
  );
}