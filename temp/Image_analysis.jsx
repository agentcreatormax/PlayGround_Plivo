import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faImage } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import '../styles/ImageAnalysis.css';

const Image_analysis = () => { // Renamed from StopWatch to Image_analysis for clarity
  const navigate = useNavigate();
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleBack = () => {
    navigate('/');
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file)); // Create a URL for image preview
    } else {
      setImageFile(null);
      setPreviewUrl(null);
      alert('Please select an image file (e.g., JPG, PNG, GIF).');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (imageFile) {
      console.log('Image file to analyze:', imageFile.name);
      // Implement image analysis logic here (e.g., send to backend)
      alert(`Simulating analysis for image: ${imageFile.name}`);
    } else {
      alert('Please upload an image file for analysis.');
    }
    // Clear inputs after submission
    setImageFile(null);
    setPreviewUrl(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200 flex flex-col items-center justify-center p-4">
      <header className="w-full max-w-4xl flex justify-start items-center py-4 px-6 bg-white rounded-lg shadow-lg mb-8">
        <button
          onClick={handleBack}
          className="mr-4 p-3 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 transition duration-300"
          aria-label="Go back"
        >
          <FontAwesomeIcon icon={faArrowLeft} className="text-xl" />
        </button>
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">Image Analysis</h1>
      </header>

      <main className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md flex flex-col items-center space-y-6">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">Upload Image for Analysis</h2>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <div>
            <label htmlFor="image-upload" className="block text-gray-700 text-sm font-bold mb-2">
              Upload Image:
            </label>
            <input
              type="file"
              id="image-upload"
              accept="image/*" // Accept any image file type
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-yellow-50 file:text-yellow-700 hover:file:bg-yellow-100 transition duration-200"
            />
            {previewUrl && (
              <div className="mt-4 border-2 border-gray-300 rounded-lg overflow-hidden flex justify-center items-center">
                <img
                  src={previewUrl}
                  alt="Image Preview"
                  className="max-w-full h-auto max-h-64 object-contain"
                />
              </div>
            )}
            {!previewUrl && imageFile && (
              <p className="mt-2 text-sm text-gray-600">Selected file: {imageFile.name}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-75 transition duration-300"
          >
            Analyze Image
          </button>
        </form>
      </main>
    </div>
  );
};

export default Image_analysis;
