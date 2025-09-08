// 1. Import statements
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // React Router components
import Home from '../src/components/Hero';   // Import Home component

// 2. Functional component declaration
function App() {
  // 3. JSX return statement
  return (
    <Router> 
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}

// 4. Export component for use in other files
export default App;