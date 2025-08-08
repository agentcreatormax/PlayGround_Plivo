import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// FirebaseProvider and useFirebase imports are removed as per your request
// import { FirebaseProvider, useFirebase } from './context/FirebaseContext';

import Home from './components/pages/Home';
import LoginPage from './components/pages/Login_page';
import AudioSummary from './components/pages/Audio_Summary';
import DocumentSummary from './components/pages/Document_summary';
import ImageAnalysis from './components/pages/Image_analysis';
import NoPage from './components/pages/Audio_Summary'; // Using Audio_Summary as a placeholder for NoPage, adjust if you have a dedicated NoPage.jsx


// Import the CSS files for your pages
// Make sure these paths are correct relative to App.js
import './components/styles/Login.css';
import './components/styles/Home.css';
import './components/styles/AudioSummary.css';
import './components/styles/DocumentAnalysis.css'; // Corrected import to match DocumentSummary.css file name
import './components/styles/ImageAnalysis.css';


// AuthWrapper is simplified as authentication logic is currently set aside
const AuthWrapper = ({ children }) => {
  // All Firebase-related authentication and redirection logic is removed/commented out here
  // const { user, loading } = useFirebase();
  // const navigate = useNavigate();

  // if (loading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center bg-gray-100">
  //       <p className="text-xl text-gray-700">Loading authentication...</p>
  //     </div>
  //   );
  // }

  // if (!user && window.location.pathname !== '/Login_page') {
  //   navigate('/Login_page');
  //   return null;
  // }

  // Simply renders children, making the routing straightforward
  return children;
};


function App() {
  return (
    <Router>
      {/* FirebaseProvider wrap is removed as per your request */}
      {/* <FirebaseProvider> */}
        <AuthWrapper>
          <Routes>
            {/* The root path "/" will now directly render the Home component by default */}
            <Route path="/" element={<Home />} />
            <Route path="/Login_page" element={<LoginPage />} />
            <Route path="/Audio_Summary" element={<AudioSummary />} />
            <Route path="/Document_summary" element={<DocumentSummary />} />
            <Route path="/Image_analysis" element={<ImageAnalysis />} />
            <Route path="*" element={<NoPage />} /> {/* Catch-all route for unmatched paths */}
          </Routes>
        </AuthWrapper>
      {/* </FirebaseProvider> */}
    </Router>
  );
}

export default App;
