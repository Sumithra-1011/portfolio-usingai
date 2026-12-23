import React from 'react';
import { createRoot } from 'react-dom/client';
import 'animate.css/source/_vars.css';
import 'animate.css/source/_base.css';
import 'animate.css/source/back_entrances/backInUp.css';
import 'animate.css/source/fading_entrances/fadeInUpBig.css';
import App from './App.jsx';
import './styles/index.css';
import './styles/Effects.css';
import './styles/ScrollAnimations.css';
import './styles/Effects.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
