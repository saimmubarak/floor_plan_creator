import React, { useState } from 'react';
import { PROPERTY_PRESETS } from '../../settings';
import { WorldPoint } from '../../utils/coords';

interface PropertyBoundaryStepProps {
  onComplete: (data: { type: string; data: any }) => void;
  viewport: {
    zoom: number;
    pan: { x: number; y: number };
  };
  onViewportChange: (viewport: { zoom: number; pan: { x: number; y: number } }) => void;
}

export function PropertyBoundaryStep({ onComplete, viewport, onViewportChange }: PropertyBoundaryStepProps) {
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [customSize, setCustomSize] = useState({ width: 50, height: 50 });
  const [isDrawingCustom, setIsDrawingCustom] = useState(false);

  const handlePresetSelect = (presetKey: string) => {
    setSelectedPreset(presetKey);
    const preset = PROPERTY_PRESETS[presetKey as keyof typeof PROPERTY_PRESETS];
    
    // Center the property on the canvas
    const centerX = 25; // Center of A2 width in feet
    const centerY = 25; // Center of A2 height in feet
    const startX = centerX - preset.width / 2;
    const startY = centerY - preset.height / 2;
    
    const propertyData = {
      type: 'rectangle',
      start: { xFt: startX, yFt: startY },
      end: { xFt: startX + preset.width, yFt: startY + preset.height },
      width: preset.width,
      height: preset.height,
      preset: presetKey
    };
    
    onComplete({ type: 'propertyBoundary', data: propertyData });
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
    
    const propertyData = {
      type: 'rectangle',
      start: { xFt: Math.min(start.xFt, end.xFt), yFt: Math.min(start.yFt, end.yFt) },
      end: { xFt: Math.max(start.xFt, end.xFt), yFt: Math.max(start.yFt, end.yFt) },
      width,
      height,
      preset: 'custom'
    };
    
    onComplete({ type: 'propertyBoundary', data: propertyData });
    setIsDrawingCustom(false);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Step 1: Property Boundary</h2>
        <p className="text-gray-600 text-sm">
          Define the size and shape of your property. You can choose from common sizes or draw a custom boundary.
        </p>
      </div>

      <div className="space-y-6">
        {/* Preset Options */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Choose Property Size</h3>
          <div className="grid grid-cols-1 gap-3">
            {Object.entries(PROPERTY_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                onClick={() => handlePresetSelect(key)}
                className={`p-4 rounded-lg border-2 text-left transition-colors ${
                  selectedPreset === key
                    ? 'border-blue-500 bg-blue-50'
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
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Custom Size</h3>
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="1"
                  max="200"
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="1"
                  max="200"
                />
              </div>
            </div>
            
            <button
              onClick={() => {
                const centerX = 25;
                const centerY = 25;
                const startX = centerX - customSize.width / 2;
                const startY = centerY - customSize.height / 2;
                
                const propertyData = {
                  type: 'rectangle',
                  start: { xFt: startX, yFt: startY },
                  end: { xFt: startX + customSize.width, yFt: startY + customSize.height },
                  width: customSize.width,
                  height: customSize.height,
                  preset: 'custom'
                };
                
                onComplete({ type: 'propertyBoundary', data: propertyData });
              }}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create {customSize.width}ft × {customSize.height}ft Property
            </button>
          </div>
        </div>

        {/* Free Draw Option */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Draw Custom Shape</h3>
          <p className="text-sm text-gray-600 mb-3">
            Click and drag on the canvas to draw your property boundary.
          </p>
          <button
            onClick={handleCustomDraw}
            className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Start Drawing
          </button>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-800 mb-2">Instructions</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Choose a preset size for common property types</li>
            <li>• Enter custom dimensions for specific sizes</li>
            <li>• Use the draw tool to create irregular shapes</li>
            <li>• The property boundary will be shown in blue</li>
          </ul>
        </div>
      </div>
    </div>
  );
}