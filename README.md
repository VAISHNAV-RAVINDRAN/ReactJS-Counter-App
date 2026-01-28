# Counter Application

A modern React + TypeScript counter application with increment, decrement, and reset actions.

## Features

- **Increment**: Increases the counter value by 1
- **Decrement**: Decreases the counter value by 1
- **Reset**: Sets the counter value back to 0
- **TypeScript**: Full type safety with React hooks
- **Responsive Design**: Works on mobile and desktop devices
- **Modern UI**: Beautiful gradient background with smooth animations

## Project Structure

```
counter-app/
├── src/
│   ├── Counter.tsx       # Main counter component
│   ├── Counter.css       # Counter styling
│   ├── App.tsx           # App wrapper component
│   ├── App.css           # App styling
│   ├── index.tsx         # React root entry
│   └── index.css         # Global styles
├── public/
│   └── index.html        # HTML template
├── package.json          # Project dependencies
├── tsconfig.json         # TypeScript configuration
└── README.md            # This file
```

## Installation

1. Navigate to the project directory:
   ```bash
   cd counter-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

Start the development server:

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

## Building for Production

Create an optimized production build:

```bash
npm build
```

The build output will be in the `build/` directory.

## Technology Stack

- **React 18**: UI library
- **TypeScript**: Static typing
- **CSS3**: Styling with gradients and animations
- **React Scripts**: Build tooling

## Key Implementation Details

### Counter Component (`Counter.tsx`)

The main component uses React hooks:
- `useState<number>`: Manages the counter state with TypeScript typing
- Three handler functions: `increment()`, `decrement()`, and `reset()`
- Functional component with TypeScript generics

### State Management

```typescript
const [count, setCount] = useState<number>(0);
```

- Initial state is set to `0`
- All state updates are typed with TypeScript
- Each action updates the state appropriately

### Styling

- Modern gradient background (purple to violet)
- Interactive buttons with hover effects
- Responsive layout for mobile devices
- Smooth animations and transitions

## Author

Created as part of the React + TypeScript assessment.
