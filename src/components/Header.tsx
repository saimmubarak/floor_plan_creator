import React from 'react';
import { WIZARD_COLORS } from '../utils/colors';

interface HeaderProps {
  currentStep: number;
}

const steps = [
  { number: 1, title: 'Property Boundary', description: 'Define your property size' },
  { number: 2, title: 'Building', description: 'Add your house structure' },
  { number: 3, title: 'Pathways', description: 'Draw walkways and driveways' },
  { number: 4, title: 'Walls', description: 'Add boundary walls' }
];

export function Header({ currentStep }: HeaderProps) {
  return (
    <header className="bg-white shadow-lg border-b border-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Floor Plan Wizard</h1>
            <p className="text-sm text-gray-600">Create professional floor plans step by step</p>
          </div>
          
          <div className="flex items-center space-x-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  currentStep === step.number
                    ? 'bg-blue-100 text-blue-800'
                    : currentStep > step.number
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
                    currentStep === step.number
                      ? 'bg-blue-600 text-white'
                      : currentStep > step.number
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {step.number}
                </div>
                <div className="hidden md:block">
                  <div className="text-sm font-medium">{step.title}</div>
                  <div className="text-xs opacity-75">{step.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}