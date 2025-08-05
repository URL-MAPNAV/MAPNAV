import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MapPage from './pages/MapPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/map" element={<MapPage />} />
        <Route path="*" element={<div className="p-4 text-xl">404 Page Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;
