import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

import { 
  PhoneIcon,
  ChatBubbleBottomCenterTextIcon,
  DocumentTextIcon,
  ClipboardDocumentCheckIcon,
  CalculatorIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

import { getPhoneLink, getWhatsAppLink } from '../../utils/helpers';

const FloatingActions = ({ onEnquiryClick, onEMIClick, onScorecardClick }) => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);

  // Show/hide based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsVisible(scrollPosition > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sticky action items (always visible)
  const stickyActionItems = [
    {
      id: 'call',
      icon: PhoneIcon,
      label: t('floatingActions.call'),
      color: 'bg-green-500 hover:bg-green-600',
    },
    {
      id: 'whatsapp',
      icon: ChatBubbleBottomCenterTextIcon,
      label: t('floatingActions.whatsapp'),
      color: 'bg-green-600 hover:bg-green-700',
    },
    {
      id: 'enquiry',
      icon: DocumentTextIcon,
      label: t('floatingActions.enquiry'),
      color: 'bg-primary-600 hover:bg-primary-700',
    },
  ];

  const containerVariants = {
    hidden: { 
      opacity: 0, 
      x: 100,
      transition: { 
        staggerChildren: 0.1,
        staggerDirection: -1
      }
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      x: 50,
      scale: 0
    },
    visible: { 
      opacity: 1, 
      x: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 500,
        damping: 25
      }
    }
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={containerVariants}
        className="fixed right-4 top-1/2 -translate-y-1/2 z-40 space-y-3"
      >
        {/* Sticky Action Items (always visible) */}
        {stickyActionItems.map((item, index) => (
          <motion.button
            key={item.id}
            className={`relative ${item.color} text-white p-3 rounded-full shadow-medium transition-all duration-300 group block`}
            whileHover={{ scale: 1.1, x: -5 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <item.icon className="h-5 w-5" />
            
            {/* Tooltip */}
            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
              <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-lg whitespace-nowrap">
                {item.label}
                <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-gray-900"></div>
              </div>
            </div>
            
            {/* Hover glow effect */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 bg-white"></div>
          </motion.button>
        ))}
      </motion.div>
    </AnimatePresence>
  );
};

export default FloatingActions;