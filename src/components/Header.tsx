import React from 'react';
import { MapPin, Flag } from 'lucide-react';

interface HeaderProps {
  isScrolled: boolean;
  showWelcome: boolean;
  showPrices: boolean;
  setShowWelcome: (show: boolean) => void;
  handlePriceClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isScrolled,
  showWelcome,
  showPrices,
  setShowWelcome,
  handlePriceClick,
}) => {
  return (
    <header className={`fixed w-full top-0 z-40 transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className={`flex items-center justify-between transition-all duration-700 ease-in-out ${
          isScrolled ? 'h-16' : 'h-[140px] md:h-[240px]'
        }`}>
          <div className={`flex md:items-center gap-2 md:gap-6 transition-all duration-700 ease-in-out ${
            isScrolled 
              ? 'w-full md:w-auto transform translate-x-1/2 md:translate-x-0' 
              : 'w-auto transform translate-x-0'
          }`}>
            <div className={`transition-all duration-700 ease-in-out transform ${
              isScrolled 
                ? 'h-12 w-12 md:h-12 md:w-12 scale-150 md:scale-100' 
                : 'h-16 w-16 md:h-32 md:w-32 scale-100'
            }`}>
              <img
                src="/LOGO.png"
                alt="Speed Kart Indoor Logo"
                className="h-full w-full object-contain transition-all duration-700 ease-in-out"
              />
            </div>
            <div className={`flex flex-col transition-all duration-700 ease-in-out ${
              isScrolled ? 'hidden md:flex md:-translate-x-4' : 'flex'
            }`}>
              <div className="flex items-center gap-1 md:gap-2">
                <Flag className="w-4 h-4 md:w-8 md:h-8 text-blue-600" />
                <h1 className="text-sm md:text-4xl font-bold text-gray-900 whitespace-nowrap">
                  SPEED KART INDOOR
                </h1>
              </div>
              <div className={`transition-all duration-700 ease-in-out overflow-hidden ${
                isScrolled ? 'h-0 opacity-0' : 'h-auto opacity-100'
              }`}>
                <h2 className="text-xs md:text-2xl text-blue-600 font-semibold md:ml-10 whitespace-nowrap">
                  BLUMENAU - SHOPPING PARK EUROPEU
                </h2>
                <p className="text-[10px] md:text-lg text-gray-600 md:ml-10 mt-0.5 md:mt-1 whitespace-nowrap">
                  Estacionamento SUBSOLO - Entrada
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-3">
            <button
              onClick={() => setShowWelcome(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Informações
            </button>
            <button
              onClick={handlePriceClick}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              {showPrices ? 'Ocultar Preços' : 'Ver Preços'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};