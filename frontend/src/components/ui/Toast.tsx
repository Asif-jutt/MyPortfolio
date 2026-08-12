import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToastStore } from '@/stores/useToastStore';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toast, dismissToast } = useToastStore();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-accent-emerald shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-accent-cyan shrink-0" />,
  };

  const borders = {
    success: 'border-accent-emerald/40',
    error: 'border-red-500/40',
    warning: 'border-amber-400/40',
    info: 'border-accent-cyan/40',
  };

  return (
    <AnimatePresence>
      <motion.div
        key={toast.id}
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-3 rounded-lg glass-3 border ${borders[toast.type]} shadow-xl max-w-md w-full mx-4`}
      >
        {icons[toast.type]}
        <span className="text-sm font-medium text-text-primary flex-1">{toast.message}</span>
        <button
          onClick={dismissToast}
          className="text-text-muted hover:text-text-primary transition-colors"
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};
