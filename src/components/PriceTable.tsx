import React from 'react';
import { Clock, Timer } from 'lucide-react';
import { TRACK_PRICES } from '../constants/prices';

interface PriceTableProps {
  isOpen: boolean;
}

export const PriceTable: React.FC<PriceTableProps> = ({ isOpen }) => {
  return (
    <div
      className={`overflow-hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-[500px] opacity-100 mt-6' : 'max-h-0 opacity-0'
      }`}
    >
      <div className="bg-white p-4 md:p-6 border border-gray-200 max-h-[80vh] overflow-y-auto">
        <div className="flex items-center gap-2 mb-6 sticky top-0 bg-white py-2">
          <Timer className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl md:text-2xl font-bold text-gray-900">Tabela de Preços - Por Pessoa</h3>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
          {TRACK_PRICES.map(({ duration, price }) => (
            <div
              key={duration}
              className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-100 hover:border-gray-200 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <span className="font-medium text-gray-800 text-base md:text-lg">{duration}</span>
                <span className="text-lg md:text-xl font-bold text-blue-600 min-w-[100px] text-right">{price}</span>
              </div>
            </div>
          ))}
        </div>
        
        <p className="mt-4 text-sm text-gray-600 text-center">
          * Preços sujeitos a alteração sem aviso prévio
        </p>
      </div>
    </div>
  );
};