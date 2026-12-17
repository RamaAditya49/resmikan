import React from 'react';
import { createRoot } from 'react-dom/client';
import './huruf.css';
import { acara } from './acara.js';
import Konsol from './Konsol.jsx';
import LayarLed from './LayarLed.jsx';

createRoot(document.getElementById('akar')).render(acara.layarLed ? <LayarLed /> : <Konsol />);
