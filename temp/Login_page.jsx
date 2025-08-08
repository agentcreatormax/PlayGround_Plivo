import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

const Login_page = () => {
  const [username, setUsername] = useState(''); // New state for username
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [isSignUpMode, setIsSignUpMode] = useState(false); // State to toggle between login/signup forms
  const navigate = useNavigate();

  // Function to toggle between login and sign-up forms
  const toggleMode = () => {
    setIsSignUpMode(prevMode => !prevMode);
    // Clear fields and messages when switching modes
    setUsername('');
    setEmail('');
    setPassword('');
    setError('');
    setMessage('');
  };

  // Handle user sign-up (now includes username)
  const handleSignUp = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!username || !email || !password) {
      setError('Please enter username, email, and password.');
      return;
    }
    if (password.length < 6) {
      setError('Password should be at least 6 characters.');
      return;
    }

    console.log('Attempting to sign up with:', { username, email, password });
    setMessage('Sign-up simulated! (No actual user created)');
    setUsername('');
    setEmail('');
    setPassword('');
  };

  // Handle user sign-in (allows username or email)
  const handleSignIn = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    // For simplicity, we'll assume the 'email' field can take either username or email
    if (!email || !password) {
      setError('Please enter your username/email and password.');
      return;
    }

    console.log('Attempting to sign in with:', { identifier: email, password }); // 'email' now acts as a generic identifier
    setMessage('Login simulated! Redirecting to home...');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-200 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          {isSignUpMode ? 'Sign Up' : 'Login'}
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <strong className="font-bold">Error!</strong>
            <span className="block sm:inline ml-2">{error}</span>
          </div>
        )}

        {message && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
            <strong className="font-bold">Success!</strong>
            <span className="block sm:inline ml-2">{message}</span>
          </div>
        )}

        <form className="space-y-4">
          {isSignUpMode && ( // Show username field only in sign-up mode
            <div>
              <label htmlFor="username" className="block text-gray-700 text-sm font-bold mb-2">
                Username
              </label>
              <input
                type="text"
                id="username"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-gray-700 text-sm font-bold mb-2">
              {isSignUpMode ? 'Email' : 'Username or Email'} {/* Label changes based on mode */}
            </label>
            <input
              type="text" // Changed to 'text' to accommodate username or email input
              id="email"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              placeholder={isSignUpMode ? 'Enter your email' : 'Enter your username or email'} // Placeholder changes
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            {isSignUpMode ? (
              <button
                type="submit"
                onClick={handleSignUp}
                className="flex-1 bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75 transition duration-300 shadow-md"
              >
                Sign Up
              </button>
            ) : (
              <button
                type="submit"
                onClick={handleSignIn}
                className="flex-1 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition duration-300 shadow-md"
              >
                Sign In
              </button>
            )}
          </div>
        </form>

        {/* Toggle mode button */}
        <p className="mt-6 text-center text-gray-600 text-sm">
          {isSignUpMode ? "Already have an account?" : "Don't have an account?"}{' '}
          <button onClick={toggleMode} className="text-blue-500 hover:text-blue-700 font-semibold focus:outline-none">
            {isSignUpMode ? 'Login here.' : 'Sign Up here.'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login_page;
