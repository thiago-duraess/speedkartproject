import React from 'react';
import { Info, X } from 'lucide-react';
import { Modal } from './ui/Modal';
import { motion } from 'framer-motion';

interface WelcomeModalProps {
  onClose: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ onClose }) => {
  return (
    <Modal isOpen={true} onClose={onClose} title="Bem-vindo ao Speed Kart Indoor!" size="xl">
      <div className="space-y-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="space-y-4 text-gray-700 dark:text-gray-300"
        >
          <p className="text-base md:text-lg">
            Seja muito bem-vindo ao SISTEMA DE RESERVAS da Speed Kart Indoor! Aqui você pode agendar seu horário assim evitando filas de espera para ter uma mistura de diversão e adrenalina que você precisa!
          </p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg"
          >
            <h3 className="font-semibold text-lg mb-2 text-blue-900 dark:text-blue-100">Como funciona:</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Os horários disponíveis são exibidos em <span className="text-emerald-600 dark:text-emerald-400 font-medium">verde</span></li>
              <li>Os horários já reservados aparecem em <span className="text-red-600 dark:text-red-400 font-medium">vermelho</span></li>
              <li>Clique em um horário disponível para fazer sua reserva</li>
              <li>Preencha as informações do formulário</li>
              <li className="text-red-600 dark:text-red-400 font-medium">Atente-se a todas as informações durante o formulário</li>
              <li className="font-medium">Todas as reservas <span className="text-red-600 dark:text-red-400">obrigatoriamente</span> deverão chegar com <span className="text-blue-600 dark:text-blue-400">20 MINUTOS</span> de antecedência para o início de todos os processos preparativos!</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-lg"
          >
            <h3 className="font-semibold text-lg mb-2 text-yellow-900 dark:text-yellow-100">Horário de Funcionamento:</h3>
            <ul className="space-y-2">
              <li>Segunda a Sexta: <strong>15:00</strong> às <strong>21:30</strong></li>
              <li>Sábado: <strong>14:00</strong> às <strong>22:00</strong></li>
              <li>Domingo: <strong>14:00</strong> às <strong>20:00</strong></li>
            </ul>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">Sessões com intervalos de 30 minutos</p>
          </motion.div>
        </motion.div>

        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          onClick={onClose}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
        >
          Entendi, vamos começar!
        </motion.button>
      </div>
    </Modal>
  );
};