import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import '../styles/AudioSummary.css';

const Audio_Summary = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/'); // Navigate back to the home page
  };

  return (
    // Main container with Tailwind CSS for centering and background
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-teal-200 flex flex-col items-center justify-center p-4">
      {/* Header section with back button and title */}
      <header className="w-full max-w-4xl flex justify-start items-center py-4 px-6 bg-white rounded-lg shadow-lg mb-8">
        <button
          onClick={handleBack}
          className="mr-4 p-3 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition duration-300"
          aria-label="Go back"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="text-xl" />
        </button>
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">Audio Summary</h1>
      </header>

      {/* Main content area */}
      <main className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md flex flex-col items-center space-y-6">
        <p className="text-xl text-gray-700 text-center">
          This is where the Audio Summary feature would be.
        </p>
        <p className="text-md text-gray-500 text-center">
          (Audio input functionality has been removed as per your request.)
        </p>
        {/* You can add components here for displaying summaries or other relevant content */}
      </main>
    </div>
  );
};

export default Audio_Summary;
