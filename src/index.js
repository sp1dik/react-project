import React from 'react';
import './styles/index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './Redux/store';
import  { ThemeProvider } from './themeContext';



const rootElement = document.getElementById('root');
if (!rootElement) {
    throw new Error('Root element not found');
}


    createRoot(rootElement).render(
        <React.StrictMode>
            <BrowserRouter>
            <Provider store={store}>
            <ThemeProvider>
                <App  />
                </ThemeProvider>
            </Provider>
            </BrowserRouter>
        
        </React.StrictMode>
    );



