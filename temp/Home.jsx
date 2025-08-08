import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState('');

  // Handle the change event for the dropdown
  const handleDropdownChange = (event) => {
    const value = event.target.value;
    setSelectedOption(value); // Update the state with the selected option

    // Navigate to the corresponding route based on the selected value
    if (value) {
      // Using kebab-case for routes for consistency and readability in URLs
      navigate(`/${value}`);
    }
  };

  // Placeholder function for signing out
  const handleSignOut = () => {
    console.log('User signed out. Implement actual sign-out logic here.');
    // In a real application, you would typically clear user session data (e.g., tokens)
    // and then redirect to a login or landing page.
    navigate('/Login_page'); // Navigate to a hypothetical login page
  };

  return (
    // Main container for the page, styled with a background gradient and centering
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex flex-col items-center justify-center p-4">
      {/* Header section with the title and sign-out button */}
      <header className="w-full max-w-4xl flex justify-between items-center py-4 px-6 bg-white rounded-lg shadow-lg mb-8">
        {/* Page title */}
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">Welcome</h1>
        {/* Sign Out button */}
        <button
          onClick={handleSignOut}
          className="px-6 py-2 bg-red-500 text-white font-semibold rounded-full shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-75 transition duration-300 ease-in-out"
        >
          Sign Out
        </button>
      </header>

      {/* Main content area containing the dropdown */}
      <main className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md flex flex-col items-center space-y-6">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Choose an Option</h2>
        <div className="relative w-full">
          {/* Dropdown (select element) */}
          <select
            value={selectedOption}
            onChange={handleDropdownChange}
            className="block appearance-none w-full bg-gray-50 border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:bg-white focus:border-blue-500 transition duration-300 ease-in-out cursor-pointer shadow-sm"
          >
            <option value="" disabled>Select a summary type...</option> {/* Default disabled option */}
            <option value="Audio_Summary">Audio Summary</option>
            <option value="Document_summary">Document Summary</option>
            <option value="Image_analysis">Image Analysis</option>
          </select>
          {/* Visual indicator for the dropdown arrow */}
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
