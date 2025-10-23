# Floor Plan Wizard

A React-based web application that allows non-technical users to create professional floor plans through a step-by-step wizard interface. The application generates floor plans that are compatible with AI models for plant symbol placement.

## Features

### 🏠 Step-by-Step Wizard Interface
- **Step 1: Property Boundary** - Define property size with presets or custom dimensions
- **Step 2: Building** - Add house structures with common shapes or custom designs
- **Step 3: Pathways & Driveways** - Draw walkways and vehicle access routes
- **Step 4: Boundary Walls** - Create property boundary walls

### 🎨 User-Friendly Visual Interface
- Intuitive drawing tools with visual feedback
- Real-time measurements in feet
- Grid system for precise placement
- Pan and zoom functionality
- Visual skins to make technical elements user-friendly

### 🔧 Technical Features
- SVG-based vector drawing for crisp output
- Precise coordinate system in feet
- DPI-aware export for different resolutions
- Backend-compatible color scheme for AI models
- Real-time coordinate conversion utilities

## Technical Specifications

### Coordinate System
- All geometry stored in world units (feet)
- Automatic conversion between feet, millimeters, and pixels
- Support for multiple DPI settings (96, 150, 300, 600 DPI)
- A2 paper size support (420mm × 594mm)

### Color Scheme
- **Backend AI Colors:**
  - Buildings: Brick red (#B22222)
  - Property boundary: Blue (#0A57FF)
  - Walls: Purple (#800080)
  - Pathways: Grey (#808080)

- **User Interface Colors:**
  - Property: Friendly blue (#4A90E2)
  - Building: Friendly red (#E74C3C)
  - Walls: Friendly purple (#9B59B6)
  - Pathways: Friendly grey (#95A5A6)

### Export Specifications
- Stroke width: 0.25mm for backend compatibility
- SVG format for vector graphics
- PNG export at 300 DPI by default
- Maintains precise measurements for AI model processing

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd floorplan-wizard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
src/
├── components/
│   ├── Canvas.tsx              # Main drawing canvas
│   ├── FloorPlanWizard.tsx     # Wizard orchestrator
│   ├── Header.tsx              # Step indicator header
│   ├── Toolbar.tsx             # Drawing tools
│   └── steps/
│       ├── PropertyBoundaryStep.tsx
│       ├── BuildingStep.tsx
│       ├── PathwaysStep.tsx
│       └── WallsStep.tsx
├── utils/
│   ├── coords.ts               # Coordinate conversion utilities
│   ├── colors.ts               # Color constants
│   └── exporter.ts             # Export functionality
├── settings.ts                 # Application settings
├── App.tsx                     # Main app component
└── main.tsx                    # Entry point
```

## Usage

### Creating a Floor Plan

1. **Property Boundary**: Choose from preset sizes (1 Kanal, 10 Marla, 5 Marla) or enter custom dimensions
2. **Building**: Select a building shape or draw custom structures
3. **Pathways**: Draw walkways with different thickness options (narrow, medium, wide)
4. **Driveways**: Create vehicle access routes with various widths
5. **Walls**: Add boundary walls with different thickness options

### Drawing Tools

- **Select**: Select and modify existing elements
- **Pan**: Move around the canvas (Ctrl+click or middle mouse)
- **Draw**: Create new elements by clicking and dragging
- **Measure**: Get real-time measurements

### Export Options

The application generates two versions:
- **User Version**: Visual representation with friendly colors and skins
- **Backend Version**: AI-compatible format with precise technical specifications

## Customization

### Adding New Property Presets

Edit `src/settings.ts` to add new property size presets:

```typescript
export const PROPERTY_PRESETS = {
  'custom_size': { width: 40, height: 60, label: 'Custom Size' },
  // ... existing presets
} as const;
```

### Modifying Export Settings

Update export parameters in `src/settings.ts`:

```typescript
export const EXPORT_DPI = 300; // Change DPI for different resolutions
export const BACKEND_LINE_MM = 0.25; // Adjust line thickness
```

## AI Model Integration

The exported floor plans are designed to work with:
- **Plant Symbol AI**: Places plant symbols on the floor plan
- **YOLO Model**: Detects and categorizes plant symbols
- **CSV Output**: Provides symbol locations and categories

The application ensures precise coordinate mapping between the visual interface and the exported technical format.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or support, please open an issue in the repository.