import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ReservationProvider } from './contexts/ReservationContext';
import { NotificationProvider } from './components/notifications/NotificationProvider';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ReservationProvider>
          <NotificationProvider>
            <App />
          </NotificationProvider>
        </ReservationProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);