import React, { useMemo, useState } from 'react';
import { format, startOfMonth, endOfMonth, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { DollarSign, TrendingUp, Calendar, Users, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { calculateReservationValue, formatCurrency } from '../../utils/priceUtils';
import type { Reservation } from '../../types/reservation';
import { motion, AnimatePresence } from 'framer-motion';

interface MonthlyMetricsProps {
  reservations: Reservation[];
}

export const MonthlyMetrics: React.FC<MonthlyMetricsProps> = ({ reservations }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [isExpanded, setIsExpanded] = useState(true);

  const metrics = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);

    const monthReservations = reservations.filter(res => {
      const date = parseISO(res.date);
      return date >= start && date <= end && res.status === 'active';
    });

    const totalValue = monthReservations.reduce((acc, res) => {
      return acc + calculateReservationValue(res);
    }, 0);

    const totalCustomers = monthReservations.reduce((acc, res) => acc + res.people, 0);
    const totalReservations = monthReservations.length;

    return {
      totalValue,
      totalCustomers,
      totalReservations,
      averageTicket: totalReservations > 0 ? totalValue / totalReservations : 0
    };
  }, [reservations, currentMonth]);

  const previousMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Métricas Mensais
            </h2>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <button
                    onClick={previousMonth}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-lg font-medium text-gray-700 dark:text-gray-300">
                    {format(currentMonth, "MMMM 'de' yyyy", { locale: ptBR })}
                  </span>
                  <button
                    onClick={nextMonth}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-green-50 dark:bg-green-900/30 p-6 rounded-lg"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
                    <h3 className="text-lg font-medium text-green-900 dark:text-green-100">
                      Faturamento Total
                    </h3>
                  </div>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                    {formatCurrency(metrics.totalValue)}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-blue-50 dark:bg-blue-900/30 p-6 rounded-lg"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    <h3 className="text-lg font-medium text-blue-900 dark:text-blue-100">
                      Total de Reservas
                    </h3>
                  </div>
                  <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                    {metrics.totalReservations}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-purple-50 dark:bg-purple-900/30 p-6 rounded-lg"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    <h3 className="text-lg font-medium text-purple-900 dark:text-purple-100">
                      Total de Clientes
                    </h3>
                  </div>
                  <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                    {metrics.totalCustomers}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-orange-50 dark:bg-orange-900/30 p-6 rounded-lg"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                    <h3 className="text-lg font-medium text-orange-900 dark:text-orange-100">
                      Ticket Médio
                    </h3>
                  </div>
                  <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">
                    {formatCurrency(metrics.averageTicket)}
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};