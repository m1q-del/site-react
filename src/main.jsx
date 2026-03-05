import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './header/headerCss/header.css';
import HeaderSite from './header/header'; 
import './header/headerCss/reg.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeaderSite />
  </StrictMode>
);
