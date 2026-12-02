import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { VagasProvider } from './viewmodels/VagasContext.jsx';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <VagasProvider>
        <App />
      </VagasProvider>
    </BrowserRouter>
  </React.StrictMode>
);
