import React, { useState } from 'react';
import { PATHWAY_THICKNESS, DRIVEWAY_WIDTHS } from '../../settings';
import { WorldPoint } from '../../utils/coords';

interface PathwaysStepProps {
  onComplete: (data: { type: string; data: any }) => void;
  viewport: {
    zoom: number;
    pan: { x: number; y: number };
  };
  onViewportChange: (viewport: { zoom: number; pan: { x: number; y: number } }) => void;
  propertyBoundary?: any;
  building?: any;
}

export function PathwaysStep({ onComplete, viewport, onViewportChange, propertyBoundary, building }: PathwaysStepProps) {
  const [selectedTool, setSelectedTool] = useState<'pathway' | 'driveway'>('pathway');
  const [pathwayThickness, setPathwayThickness] = useState<keyof typeof PATHWAY_THICKNESS>('medium');
  const [drivewayWidth, setDrivewayWidth] = useState<keyof typeof DRIVEWAY_WIDTHS>('standard');
  const [isDrawing, setIsDrawing] = useState(false);
  const [pathways, setPathways] = useState<any[]>([]);
  const [driveways, setDriveways] = useState<any[]>([]);

  const handleStartDrawing = () => {
    setIsDrawing(true);
  };

  const handlePathwayComplete = (points: WorldPoint[]) => {
    if (points.length < 2) return;

    const newPathway = {
      id: Date.now(),
      type: 'pathway',
      points,
      thickness: PATHWAY_THICKNESS[pathwayThickness],
      thicknessType: pathwayThickness
    };

    setPathways(prev => [...prev, newPathway]);
    setIsDrawing(false);
  };

  const handleDrivewayComplete = (points: WorldPoint[]) => {
    if (points.length < 2) return;

    const newDriveway = {
      id: Date.now(),
      type: 'driveway',
      points,
      width: DRIVEWAY_WIDTHS[drivewayWidth],
      widthType: drivewayWidth
    };

    setDriveways(prev => [...prev, newDriveway]);
    setIsDrawing(false);
  };

  const handleComplete = () => {
    onComplete({ 
      type: 'pathways', 
      data: { pathways, driveways } 
    });
  };

  const handleRemovePathway = (id: number) => {
    setPathways(prev => prev.filter(p => p.id !== id));
  };

  const handleRemoveDriveway = (id: number) => {
    setDriveways(prev => prev.filter(d => d.id !== id));
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Step 3: Pathways & Driveways</h2>
        <p className="text-gray-600 text-sm">
          Draw walkways and driveways to connect different areas of your property.
        </p>
      </div>

      <div className="space-y-6">
        {/* Tool Selection */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Drawing Tool</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setSelectedTool('pathway')}
              className={`p-3 rounded-lg border-2 text-center transition-colors ${
                selectedTool === 'pathway'
                  ? 'border-gray-500 bg-gray-100'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium text-gray-800">Pathway</div>
              <div className="text-sm text-gray-600">Walkways & paths</div>
            </button>
            <button
              onClick={() => setSelectedTool('driveway')}
              className={`p-3 rounded-lg border-2 text-center transition-colors ${
                selectedTool === 'driveway'
                  ? 'border-gray-500 bg-gray-100'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-medium text-gray-800">Driveway</div>
              <div className="text-sm text-gray-600">Vehicle access</div>
            </button>
          </div>
        </div>

        {/* Pathway Settings */}
        {selectedTool === 'pathway' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Pathway Thickness</h3>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(PATHWAY_THICKNESS).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setPathwayThickness(key as keyof typeof PATHWAY_THICKNESS)}
                  className={`p-3 rounded-lg border-2 text-center transition-colors ${
                    pathwayThickness === key
                      ? 'border-gray-500 bg-gray-100'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium text-gray-800 capitalize">{key}</div>
                  <div className="text-sm text-gray-600">{value}ft</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Driveway Settings */}
        {selectedTool === 'driveway' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Driveway Width</h3>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(DRIVEWAY_WIDTHS).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setDrivewayWidth(key as keyof typeof DRIVEWAY_WIDTHS)}
                  className={`p-3 rounded-lg border-2 text-center transition-colors ${
                    drivewayWidth === key
                      ? 'border-gray-500 bg-gray-100'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium text-gray-800 capitalize">{key}</div>
                  <div className="text-sm text-gray-600">{value}ft</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Drawing Controls */}
        <div>
          <button
            onClick={handleStartDrawing}
            disabled={isDrawing}
            className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
              isDrawing
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {isDrawing ? 'Drawing...' : `Start Drawing ${selectedTool === 'pathway' ? 'Pathway' : 'Driveway'}`}
          </button>
        </div>

        {/* Current Items */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Current Items</h3>
          
          {/* Pathways */}
          {pathways.length > 0 && (
            <div className="mb-4">
              <h4 className="font-medium text-gray-600 mb-2">Pathways ({pathways.length})</h4>
              <div className="space-y-2">
                {pathways.map((pathway) => (
                  <div key={pathway.id} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                    <div className="text-sm text-gray-700">
                      {pathway.thicknessType} pathway ({pathway.thickness}ft)
                    </div>
                    <button
                      onClick={() => handleRemovePathway(pathway.id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Driveways */}
          {driveways.length > 0 && (
            <div className="mb-4">
              <h4 className="font-medium text-gray-600 mb-2">Driveways ({driveways.length})</h4>
              <div className="space-y-2">
                {driveways.map((driveway) => (
                  <div key={driveway.id} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                    <div className="text-sm text-gray-700">
                      {driveway.widthType} driveway ({driveway.width}ft)
                    </div>
                    <button
                      onClick={() => handleRemoveDriveway(driveway.id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {pathways.length === 0 && driveways.length === 0 && (
            <div className="text-sm text-gray-500 text-center py-4">
              No pathways or driveways drawn yet
            </div>
          )}
        </div>

        {/* Visual Guide */}
        <div>
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Visual Guide</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-2 bg-gray-400 rounded"></div>
              <span className="text-sm text-gray-600">Pathway (grey)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-3 bg-gray-600 rounded"></div>
              <span className="text-sm text-gray-600">Driveway (dark grey)</span>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-800 mb-2">Instructions</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Select pathway or driveway tool</li>
            <li>• Choose the appropriate thickness/width</li>
            <li>• Click and drag to draw on the canvas</li>
            <li>• Pathways are shown in grey</li>
            <li>• Driveways are shown in dark grey</li>
            <li>• You can draw multiple pathways and driveways</li>
          </ul>
        </div>

        {/* Complete Button */}
        <button
          onClick={handleComplete}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Complete Pathways & Driveways
        </button>
      </div>
    </div>
  );
}