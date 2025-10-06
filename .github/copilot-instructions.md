# AI Agent Instructions for BMI Calculator Project

## Project Overview
This is a React TypeScript application that provides various health-related calculators including BMI, LFT, and MET calculations. The project uses Material-UI (MUI) for component styling and layout.

## Key Architecture Points

### Component Structure
- Main calculator components are in `src/components/`:
  - `BMICalculator.tsx`: Core BMI calculation logic and UI
  - `LFTCalculator.tsx`: Liver Function Test calculator
  - `METCalculator.tsx`: Metabolic Equivalent Task calculator
- Each calculator follows a tab-based interface pattern using MUI's `Tabs` and `TabPanel` components
- State management uses React's `useState` hooks with structured form data objects

### Tech Stack & Patterns
- TypeScript for type safety
- Material-UI v7 for UI components and styling
- React 19.x with functional components and hooks
- Jest and React Testing Library for testing

## Development Workflow

### Getting Started
```bash
npm install    # Install dependencies
npm start     # Start dev server at http://localhost:3000
npm test      # Run tests
npm run build # Create production build
```

### Common Patterns

#### Form Handling
Forms use a centralized state object pattern:
```typescript
const [formData, setFormData] = useState({
  age: '',
  weight: '',
  height: '',
  // ... other fields
});

const handleInputChange = (field: string, value: string) => {
  setFormData(prev => ({
    ...prev,
    [field]: value,
  }));
};
```

#### Alert Management
User feedback uses MUI's Alert component with severity levels:
```typescript
const [showAlert, setShowAlert] = useState(false);
const [alertMessage, setAlertMessage] = useState('');
const [alertSeverity, setAlertSeverity] = useState<'success' | 'error'>('success');
```

## Key Files & Integration Points
- `src/App.tsx`: Main app container and routing
- `src/components/*.tsx`: Individual calculator components
- `package.json`: NPM scripts and dependencies
- `tsconfig.json`: TypeScript configuration

## Testing
- Tests use React Testing Library and Jest
- Focus on component rendering and user interactions
- Run tests in watch mode with `npm test`

## Common Gotchas
- Height input in BMI calculator expects centimeters, converts to meters internally
- All numeric inputs should be validated before calculations
- Form state resets should clear both input values and calculation results