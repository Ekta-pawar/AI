import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import User from './context/user.jsx'; // Corrected the path
import App from './App.jsx'; // Uncommented the import

const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <User>
      <App />
    </User>
  </StrictMode>
);

