import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faFileUpload, faLink } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import '../styles/DocumentAnalysis.css';

const Document_summary = () => { // Renamed from Timer to Document_summary for clarity
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState('');
  const [selectedInputType, setSelectedInputType] = useState('file'); // 'file' or 'url'

  const handleBack = () => {
    navigate('/');
  };

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setUrl(''); // Clear URL if file is selected
  };

  const handleUrlChange = (event) => {
    setUrl(event.target.value);
    setFile(null); // Clear file if URL is entered
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedInputType === 'file' && file) {
      console.log('PDF File to upload:', file.name);
      // Implement file upload logic here (e.g., send to backend)
      alert(`Simulating upload for file: ${file.name}`);
    } else if (selectedInputType === 'url' && url) {
      console.log('URL to process:', url);
      // Implement URL processing logic here (e.g., send to backend)
      alert(`Simulating processing for URL: ${url}`);
    } else {
      alert('Please upload a PDF file or enter a URL.');
    }
    // Clear inputs after submission
    setFile(null);
    setUrl('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-indigo-200 flex flex-col items-center justify-center p-4">
      <header className="w-full max-w-4xl flex justify-start items-center py-4 px-6 bg-white rounded-lg shadow-lg mb-8">
        <button
          onClick={handleBack}
          className="mr-4 p-3 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition duration-300"
          aria-label="Go back"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="text-xl" />
        </button>
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">Document Summary</h1>
      </header>

      <main className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md flex flex-col items-center space-y-6">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Summarize Document</h2>

        <div className="flex space-x-4 mb-4">
          <button
            className={`px-4 py-2 rounded-full font-semibold transition duration-300 ${selectedInputType === 'file' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            onClick={() => setSelectedInputType('file')}
          >
            <FontAwesomeIcon icon={faFileUpload} className="mr-2" /> Upload File
          </button>
          <button
            className={`px-4 py-2 rounded-full font-semibold transition duration-300 ${selectedInputType === 'url' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            onClick={() => setSelectedInputType('url')}
          >
            <FontAwesomeIcon icon={faLink} className="mr-2" /> Use URL
          </button>
        </div>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          {selectedInputType === 'file' ? (
            <div>
              <label htmlFor="pdf-upload" className="block text-gray-700 text-sm font-bold mb-2">
                Upload PDF File:
              </label>
              <input
                type="file"
                id="pdf-upload"
                accept=".pdf"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition duration-200"
              />
              {file && <p className="mt-2 text-sm text-gray-600">Selected file: {file.name}</p>}
            </div>
          ) : (
            <div>
              <label htmlFor="document-url" className="block text-gray-700 text-sm font-bold mb-2">
                Enter Document URL:
              </label>
              <input
                type="url"
                id="document-url"
                placeholder="e.g., https://example.com/document.pdf"
                value={url}
                onChange={handleUrlChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75 transition duration-300"
          >
            Get Summary
          </button>
        </form>
      </main>
    </div>
  );
};

export default Document_summary;
