import React, { useRef, useEffect, useState } from 'react';
import { WorldPoint, screenToWorld, worldToScreen, distanceInFeet } from '../utils/coords';
import { EXPORT_DPI } from '../settings';

interface CanvasProps {
  viewport: {
    zoom: number;
    pan: { x: number; y: number };
  };
  onViewportChange: (viewport: { zoom: number; pan: { x: number; y: number } }) => void;
  selectedTool: string;
  isDrawing: boolean;
  onDrawingChange: (isDrawing: boolean) => void;
  currentPath: WorldPoint[];
  onPathChange: (path: WorldPoint[]) => void;
  floorPlanData: any;
}

export function Canvas({
  viewport,
  onViewportChange,
  selectedTool,
  isDrawing,
  onDrawingChange,
  currentPath,
  onPathChange,
  floorPlanData
}: CanvasProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [lastPanPoint, setLastPanPoint] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!svgRef.current) return;

    const rect = svgRef.current.getBoundingClientRect();
    const screenPoint = {
      xPx: e.clientX - rect.left,
      yPx: e.clientY - rect.top
    };

    if (e.button === 1 || (e.button === 0 && e.ctrlKey)) {
      // Middle mouse or Ctrl+left click for panning
      setIsPanning(true);
      setLastPanPoint(screenPoint);
    } else if (selectedTool !== 'select' && selectedTool !== 'pan') {
      // Start drawing
      const worldPoint = screenToWorld(screenPoint, EXPORT_DPI, viewport.zoom, viewport.pan);
      onPathChange([worldPoint]);
      onDrawingChange(true);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!svgRef.current) return;

    const rect = svgRef.current.getBoundingClientRect();
    const screenPoint = {
      xPx: e.clientX - rect.left,
      yPx: e.clientY - rect.top
    };

    if (isPanning) {
      const deltaX = screenPoint.xPx - lastPanPoint.xPx;
      const deltaY = screenPoint.yPx - lastPanPoint.yPx;
      
      onViewportChange({
        zoom: viewport.zoom,
        pan: {
          x: viewport.pan.x + deltaX,
          y: viewport.pan.y + deltaY
        }
      });
      
      setLastPanPoint(screenPoint);
    } else if (isDrawing && currentPath.length > 0) {
      const worldPoint = screenToWorld(screenPoint, EXPORT_DPI, viewport.zoom, viewport.pan);
      onPathChange([...currentPath, worldPoint]);
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (isPanning) {
      setIsPanning(false);
    } else if (isDrawing) {
      onDrawingChange(false);
      onPathChange([]);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = Math.max(0.1, Math.min(5, viewport.zoom * zoomFactor));
    
    onViewportChange({
      zoom: newZoom,
      pan: viewport.pan
    });
  };

  const renderGrid = () => {
    const gridSize = 10; // 10 feet
    const lines = [];
    
    // Calculate visible grid bounds
    const startX = Math.floor(-viewport.pan.x / (viewport.zoom * 31.37)) * gridSize;
    const endX = Math.ceil((800 - viewport.pan.x) / (viewport.zoom * 31.37)) * gridSize;
    const startY = Math.floor(-viewport.pan.y / (viewport.zoom * 31.37)) * gridSize;
    const endY = Math.ceil((600 - viewport.pan.y) / (viewport.zoom * 31.37)) * gridSize;

    for (let x = startX; x <= endX; x += gridSize) {
      const screenPoint = worldToScreen({ xFt: x, yFt: 0 }, EXPORT_DPI, viewport.zoom, viewport.pan);
      lines.push(
        <line
          key={`v-${x}`}
          x1={screenPoint.xPx}
          y1={0}
          x2={screenPoint.xPx}
          y2={600}
          stroke="#E8F4FD"
          strokeWidth={1}
        />
      );
    }

    for (let y = startY; y <= endY; y += gridSize) {
      const screenPoint = worldToScreen({ xFt: 0, yFt: y }, EXPORT_DPI, viewport.zoom, viewport.pan);
      lines.push(
        <line
          key={`h-${y}`}
          x1={0}
          y1={screenPoint.yPx}
          x2={800}
          y2={screenPoint.yPx}
          stroke="#E8F4FD"
          strokeWidth={1}
        />
      );
    }

    return lines;
  };

  const renderCurrentPath = () => {
    if (currentPath.length < 2) return null;

    const pathData = currentPath.map((point, index) => {
      const screenPoint = worldToScreen(point, EXPORT_DPI, viewport.zoom, viewport.pan);
      return `${index === 0 ? 'M' : 'L'} ${screenPoint.xPx} ${screenPoint.yPx}`;
    }).join(' ');

    return (
      <path
        d={pathData}
        stroke="#3498DB"
        strokeWidth={2}
        fill="none"
        strokeDasharray="5,5"
      />
    );
  };

  const renderFloorPlanElements = () => {
    if (!floorPlanData) return null;

    const elements = [];

    // Render property boundary
    if (floorPlanData.propertyBoundary) {
      const boundary = floorPlanData.propertyBoundary;
      if (boundary.type === 'rectangle') {
        const start = worldToScreen(boundary.start, EXPORT_DPI, viewport.zoom, viewport.pan);
        const end = worldToScreen(boundary.end, EXPORT_DPI, viewport.zoom, viewport.pan);
        
        elements.push(
          <rect
            key="property-boundary"
            x={Math.min(start.xPx, end.xPx)}
            y={Math.min(start.yPx, end.yPx)}
            width={Math.abs(end.xPx - start.xPx)}
            height={Math.abs(end.yPx - start.yPx)}
            stroke="#4A90E2"
            strokeWidth={3}
            fill="none"
          />
        );
      }
    }

    // Render building
    if (floorPlanData.building) {
      const building = floorPlanData.building;
      if (building.type === 'rectangle') {
        const start = worldToScreen(building.start, EXPORT_DPI, viewport.zoom, viewport.pan);
        const end = worldToScreen(building.end, EXPORT_DPI, viewport.zoom, viewport.pan);
        
        elements.push(
          <rect
            key="building"
            x={Math.min(start.xPx, end.xPx)}
            y={Math.min(start.yPx, end.yPx)}
            width={Math.abs(end.xPx - start.xPx)}
            height={Math.abs(end.yPx - start.yPx)}
            stroke="#E74C3C"
            strokeWidth={3}
            fill="rgba(231, 76, 60, 0.1)"
          />
        );
      }
    }

    return elements;
  };

  return (
    <div className="w-full h-full bg-gray-50 relative overflow-hidden">
      <svg
        ref={svgRef}
        className="w-full h-full cursor-crosshair"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Grid */}
        {renderGrid()}
        
        {/* Floor plan elements */}
        {renderFloorPlanElements()}
        
        {/* Current drawing path */}
        {renderCurrentPath()}
      </svg>
      
      {/* Zoom controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2">
        <button
          className="bg-white rounded-lg shadow-lg p-2 hover:bg-gray-50"
          onClick={() => onViewportChange({ zoom: viewport.zoom * 1.2, pan: viewport.pan })}
        >
          +
        </button>
        <button
          className="bg-white rounded-lg shadow-lg p-2 hover:bg-gray-50"
          onClick={() => onViewportChange({ zoom: viewport.zoom * 0.8, pan: viewport.pan })}
        >
          -
        </button>
        <button
          className="bg-white rounded-lg shadow-lg p-2 hover:bg-gray-50 text-xs"
          onClick={() => onViewportChange({ zoom: 1, pan: { x: 0, y: 0 } })}
        >
          Reset
        </button>
      </div>
      
      {/* Status bar */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg px-3 py-2 text-sm text-gray-600">
        Zoom: {Math.round(viewport.zoom * 100)}% | 
        Pan: ({Math.round(viewport.pan.x)}, {Math.round(viewport.pan.y)})
      </div>
    </div>
  );
}