import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useReservations } from '../contexts/ReservationContext';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { ReservationsList } from './reservations/ReservationsList';
import { MonthlyMetrics } from './reservations/MonthlyMetrics';

export const AdminDashboard: React.FC = () => {
  const { logout } = useAuth();
  const { reservations } = useReservations();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            SPEED KART INDOOR - Painel Administrativo
          </h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sair
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <MonthlyMetrics reservations={reservations} />
          <ReservationsList reservations={reservations} />
        </div>
      </main>
    </div>
  );
};