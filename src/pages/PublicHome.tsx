import React, { useState, useRef, useEffect } from 'react';
import { TimeSlotComponent } from '../components/TimeSlot';
import { ReservationForm } from '../components/ReservationForm';
import { WelcomeModal } from '../components/WelcomeModal';
import { PriceTable } from '../components/PriceTable';
import { Header } from '../components/Header';
import { PublicCalendar } from '../components/calendar/PublicCalendar';
import { Instagram, Phone, Info, CreditCard, Lock } from 'lucide-react';
import { useReservations } from '../contexts/ReservationContext';
import { generateTimeSlots } from '../utils/timeUtils';
import { useNavigate } from 'react-router-dom';

export const PublicHome: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [showPrices, setShowPrices] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const priceTableRef = useRef<HTMLDivElement>(null);
  const { timeSlots, setTimeSlots, reservations } = useReservations();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const newTimeSlots = generateTimeSlots(selectedDate).map((time) => {
      const isBooked = reservations.some(
        (res) => 
          res.time === time && 
          res.date === selectedDate.toISOString().split('T')[0] &&
          res.status === 'active'
      );
      
      return {
        time,
        isBooked,
      };
    });
    
    setTimeSlots(newTimeSlots);
  }, [selectedDate, reservations, setTimeSlots]);

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handlePriceClick = () => {
    setShowPrices(!showPrices);
    if (!showPrices && priceTableRef.current) {
      setTimeout(() => {
        priceTableRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {showWelcome && <WelcomeModal onClose={() => setShowWelcome(false)} />}
      
      <Header
        isScrolled={isScrolled}
        showWelcome={showWelcome}
        showPrices={showPrices}
        setShowWelcome={setShowWelcome}
        handlePriceClick={handlePriceClick}
      />

      <main className="max-w-7xl mx-auto px-4 py-8 mt-[180px] md:mt-[240px]">
        <div className="bg-white p-4 md:p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="lg:w-1/3">
              <div className="flex gap-3 mb-4 md:hidden">
                <button
                  onClick={() => setShowWelcome(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
                >
                  <Info className="w-4 h-4" />
                  Info
                </button>
                <button
                  onClick={handlePriceClick}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
                >
                  <CreditCard className="w-4 h-4" />
                  {showPrices ? 'Ocultar' : 'Preços'}
                </button>
              </div>
              <PublicCalendar
                selectedDate={selectedDate}
                onDateSelect={setSelectedDate}
                reservations={reservations}
              />
            </div>

            <div className="lg:w-2/3">
              <h2 className="text-xl md:text-2xl font-semibold mb-6">Horários Disponíveis</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {timeSlots.map((slot) => (
                  <TimeSlotComponent
                    key={slot.time}
                    time={slot.time}
                    isBooked={slot.isBooked}
                    onSelect={handleTimeSelect}
                  />
                ))}
              </div>
            </div>
          </div>

          <div ref={priceTableRef}>
            <PriceTable isOpen={showPrices} />
          </div>
        </div>

        {selectedTime && (
          <ReservationForm
            selectedTime={selectedTime}
            selectedDate={selectedDate}
            onCancel={() => setSelectedTime(null)}
            timeSlots={timeSlots}
          />
        )}
      </main>

      <footer className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col items-center space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full max-w-2xl">
              <div className="flex items-center justify-center space-x-3 bg-white/10 rounded-lg p-4 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                <Instagram className="w-6 h-6 md:w-8 md:h-8 text-white" />
                <a
                  href="https://www.instagram.com/speedkartblumenau"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base md:text-lg font-semibold text-white hover:text-blue-200 transition-colors"
                >
                  @speedkartblumenau
                </a>
              </div>
              
              <div className="flex items-center justify-center space-x-3 bg-white/10 rounded-lg p-4 backdrop-blur-sm hover:bg-white/20 transition-all duration-300">
                <Phone className="w-6 h-6 md:w-8 md:h-8 text-white" />
                <a
                  href="tel:+5549991654414"
                  className="text-base md:text-lg font-semibold text-white hover:text-blue-200 transition-colors"
                >
                  (49) 9 9165-4414
                </a>
              </div>
            </div>
            
            <div className="w-full max-w-4xl border-t border-white/20 pt-6 mt-6">
              <div className="flex flex-col items-center gap-4">
                <p className="text-center text-white/80 text-xs md:text-sm">
                  © 2024 SPEED KART INDOOR - BLUMENAU. Todos os direitos reservados.
                </p>
                <button
                  onClick={() => navigate('/admin')}
                  className="flex items-center gap-2 px-3 py-1.5 text-xs text-white/60 hover:text-white/80 transition-colors rounded-full"
                >
                  <Lock className="w-3 h-3" />
                  <span>Área Administrativa</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};