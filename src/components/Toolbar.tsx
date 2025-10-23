import React from 'react';
import { WIZARD_COLORS } from '../utils/colors';

interface ToolbarProps {
  currentStep: number;
  selectedTool: string;
  onToolSelect: (tool: string) => void;
  onStepChange: (step: number) => void;
}

const tools = [
  { id: 'select', name: 'Select', icon: '↖' },
  { id: 'pan', name: 'Pan', icon: '✋' },
  { id: 'draw', name: 'Draw', icon: '✏️' },
  { id: 'measure', name: 'Measure', icon: '📏' }
];

export function Toolbar({ currentStep, selectedTool, onToolSelect, onStepChange }: ToolbarProps) {
  const canGoBack = currentStep > 1;
  const canGoForward = currentStep < 4;

  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Tools:</span>
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => onToolSelect(tool.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedTool === tool.id
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                title={tool.name}
              >
                <span className="mr-1">{tool.icon}</span>
                {tool.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => onStepChange(currentStep - 1)}
            disabled={!canGoBack}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              canGoBack
                ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                : 'bg-gray-50 text-gray-400 cursor-not-allowed'
            }`}
          >
            ← Previous
          </button>
          
          <button
            onClick={() => onStepChange(currentStep + 1)}
            disabled={!canGoForward}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              canGoForward
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-50 text-gray-400 cursor-not-allowed'
            }`}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}