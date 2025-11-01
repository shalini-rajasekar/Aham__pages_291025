import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import AhamLogo from '../../img/Aham_logo.png';
import { 
  PhoneIcon, 
  MapPinIcon, 
  StarIcon,
  MagnifyingGlassIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';

import { getPhoneLink, scrollToSection } from '../../utils/helpers';
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";


const Header = ({ currentLanguage, onLanguageChange, onCreditScoreClick }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeNestedDropdown, setActiveNestedDropdown] = useState(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
// Navigation structure with nested menus
const navigationItems = [
  { 
    key: 'loans', 
    label: 'Loans', 
    hasDropdown: true,
    submenu: [
      {
        label: 'Home Loans',
        hasNested: true,
        nested: [
          { label: 'Home Construction Loan', href: '/home-construction-loan' },
          { label: 'Purchase of a Plot & Construction (Composite Loan)', href: '/purchase-plot-construction-loan' },
          { label: 'Home Loans – NRI Salaried', href: '/nri-home-loan' },
        ]
      },
      {
        label: 'Home Purchase Loan',
        hasNested: true,
        nested: [
          { label: 'Purchase of a new property', href: '/new-property-loan' },
          { label: 'Purchase of an under-construction property', href: '/under-construction-loan' },
          { label: 'Purchase of an existing property (Resale)', href: '/resale-property-loan' },
          { label: 'Refinance', href: '/refinance-loan' },
        ]
      },
      { label: 'Home Renovation Loan', href: '/home-renovation-loan' },
      { label: 'Home Extension Loan', href: '/home-extension-loan' },
      { label: 'Balance Transfer Loan', href: '/balance-transfer-loan' },
      { label: 'Top-up Loan', href: '/top-up-loan' }
    ]
  },

  { key: 'pmay', label: 'PMAY 2.0', href: '/pmay2' },

  { key: 'mortgageLoans', label: 'Mortgage Loans', href: '/home-construction-loan' },

  { key: 'emiCalculator', label: 'EMI Calculator', href: '/emi-calculator' },

  { key: 'partnerUs', label: 'Partner Us', href: '/partner-with-us' },

  { key: 'careers', label: 'Careers', href: '/career' },
 { key: 'blog', label: 'blog', href: '/blog' },
  {
    key: 'about',
    label: t('header.navigation.aboutUs'),
    hasDropdown: true,
    submenu: [
      { key: 'aboutUs', label: 'About The Company', href: '/about' },
      { key: 'managementTeam', label: 'Management Team', href: '/management-team' },
      { key: 'directors', label: 'Directors', href: '/directors' },
    ],
  },
];


  const handleNavClick = (href) => {
    if (href.startsWith('#')) {
      const sectionId = href.substring(1);
      scrollToSection(sectionId);
    } else if (href.startsWith('/')) {
      // Handle internal page navigation
      navigate(href);
    }
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setActiveNestedDropdown(null);
  };

  const toggleDropdown = (key) => {
    setActiveDropdown(activeDropdown === key ? null : key);
    setActiveNestedDropdown(null);
  };

  const toggleNestedDropdown = (label) => {
    setActiveNestedDropdown(activeNestedDropdown === label ? null : label);
  };

  return (
    <>
      {/* Top Banner */}
      {/* <div className="bg-primary-600 text-white py-2 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-8 text-sm">
            <motion.a
              href={getPhoneLink()}
              className="flex items-center space-x-2 hover:text-primary-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <PhoneIcon className="h-4 w-4" />
              <span>{t('header.call')}</span>
            </motion.a>
            
            <span className="hidden md:block text-primary-200">|</span>
            
            <motion.button
              className="flex items-center space-x-2 hover:text-primary-200 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <MapPinIcon className="h-4 w-4" />
              <span>{t('header.branchLocator')}</span>
            </motion.button>
            
            <span className="hidden md:block text-primary-200">|</span>
            
            <motion.button
              onClick={onCreditScoreClick}
              className="flex items-center space-x-2 bg-yellow-500 text-primary-900 px-3 py-1 rounded-full text-xs font-semibold hover:bg-yellow-400 transition-colors animate-pulse-slow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <StarIcon className="h-4 w-4" />
              <span>{t('header.creditScore')}</span>
            </motion.button>
          </div>
        </div>
        
       
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12 animate-float"></div>
        </div>
      </div> */}

      {/* Main Header */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-soft' 
            : 'bg-white'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
                       <Link to="/">
  <motion.div
    className="flex-shrink-0"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <img
      src={AhamLogo}
      alt="Aham Housing Finance Logo"
      className="w-32 h-auto"
      style={{ objectFit: 'contain' }}
    />
  </motion.div>
</Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              {navigationItems.map((item) => (
                <div key={item.key} className="relative">
                  {item.hasDropdown ? (
                    <>
                      <motion.button
                        onClick={() => toggleDropdown(item.key)}
                        onMouseEnter={() => setActiveDropdown(item.key)}
                        className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 font-medium transition-colors relative group py-2"
                        whileHover={{ y: -2 }}
                      >
                        <span>{item.label}</span>
                        <ChevronDownIcon className={`h-4 w-4 transition-transform duration-300 ${activeDropdown === item.key ? 'rotate-180' : ''}`} />
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
                      </motion.button>

                      <AnimatePresence>
                        {activeDropdown === item.key && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            onMouseLeave={() => {
                              setActiveDropdown(null);
                              setActiveNestedDropdown(null);
                            }}
                            className="absolute left-0 mt-2 w-72 bg-white rounded-lg shadow-large border z-50"
                          >
                            <div className="py-2">
                              {item.submenu.map((subItem, index) => (
                                <div key={index} className="relative">
                                  {subItem.hasNested ? (
                                    <>
                                      <button
                                        onMouseEnter={() => setActiveNestedDropdown(subItem.label)}
                                        className="flex items-center justify-between w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                                      >
                                        <span className="font-medium">{subItem.label}</span>
                                        <ChevronDownIcon className="h-4 w-4 -rotate-90" />
                                      </button>

                                      {activeNestedDropdown === subItem.label && (
                                        <motion.div
                                          initial={{ opacity: 0, x: -10 }}
                                          animate={{ opacity: 1, x: 0 }}
                                          transition={{ duration: 0.2 }}
                                          className="absolute left-full top-0 ml-1 w-80 bg-white rounded-lg shadow-large border"
                                        >
                                          <div className="py-2">
                                            {subItem.nested.map((nestedItem, nestedIndex) => (
                                              <button
                                                key={nestedIndex}
                                                onClick={() => handleNavClick(nestedItem.href)}
                                                className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                                              >
                                                {nestedItem.label}
                                              </button>
                                            ))}
                                          </div>
                                        </motion.div>
                                      )}
                                    </>
                                  ) : (
                                    <button
                                      onClick={() => handleNavClick(subItem.href)}
                                      className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                                    >
                                      {subItem.label}
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <motion.button
                      onClick={() => handleNavClick(item.href)}
                      className="text-gray-700 hover:text-primary-600 font-medium transition-colors relative group"
                      whileHover={{ y: -2 }}
                    >
                      {item.label}
                      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
                    </motion.button>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <motion.button
                className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <MagnifyingGlassIcon className="h-5 w-5" />
              </motion.button>
 
              {/* Language Toggle */}
              <div className="relative">
                <motion.button
                  onClick={() => setActiveDropdown(activeDropdown === 'language' ? null : 'language')}
                  className="flex items-center space-x-1 px-3 py-2 rounded-lg text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <GlobeAltIcon className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    {currentLanguage === 'en' ? 'EN' : 'தமிழ்'}
                  </span>
                  <ChevronDownIcon className="h-4 w-4" />
                </motion.button>

                <AnimatePresence>
                  {activeDropdown === 'language' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 py-2 w-32 bg-white rounded-lg shadow-medium border"
                    >
                      <button
                        onClick={() => {
                          onLanguageChange('en');
                          setActiveDropdown(null);
                        }}
                        className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                          currentLanguage === 'en' ? 'text-primary-600 bg-primary-50' : 'text-gray-700'
                        }`}
                      >
                        English
                      </button>
                      {/* தமிழ் Link (no data fetch) */}
                      <a
                        href="#" // 🔗 change this to your Tamil page URL
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        onClick={() => setActiveDropdown(null)}
                      >
                        தமிழ்
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Customer Login */}
        <Link to="/customer-360-eligibility-calculator">
  <motion.button
    className="hidden md:flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <UserIcon className="h-4 w-4" />
    <span>{t('header.customerLogin')}</span>
  </motion.button>
</Link>


              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-gray-600 hover:text-primary-600 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isMobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-200 max-h-[80vh] overflow-y-auto"
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                {navigationItems.map((item) => (
                  <div key={item.key}>
                    {item.hasDropdown ? (
                      <div>
                        <button
                          onClick={() => toggleDropdown(item.key)}
                          className="flex items-center justify-between w-full py-3 px-4 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg transition-colors font-medium"
                        >
                          <span>{item.label}</span>
                          <ChevronDownIcon className={`h-4 w-4 transition-transform duration-300 ${activeDropdown === item.key ? 'rotate-180' : ''}`} />
                        </button>
                        
                        <AnimatePresence>
                          {activeDropdown === item.key && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="pl-4 space-y-1 mt-1"
                            >
                              {item.submenu.map((subItem, index) => (
                                <div key={index}>
                                  {subItem.hasNested ? (
                                    <>
                                      <button
                                        onClick={() => toggleNestedDropdown(subItem.label)}
                                        className="flex items-center justify-between w-full py-2 px-4 text-sm text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg transition-colors font-medium"
                                      >
                                        <span>{subItem.label}</span>
                                        <ChevronDownIcon className={`h-3 w-3 transition-transform duration-300 ${activeNestedDropdown === subItem.label ? 'rotate-180' : ''}`} />
                                      </button>
                                      
                                      <AnimatePresence>
                                        {activeNestedDropdown === subItem.label && (
                                          <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="pl-4 space-y-1 mt-1"
                                          >
                                            {subItem.nested.map((nestedItem, nestedIndex) => (
                                              <button
                                                key={nestedIndex}
                                                onClick={() => handleNavClick(nestedItem.href)}
                                                className="block w-full text-left py-2 px-4 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded-lg transition-colors"
                                              >
                                                {nestedItem.label}
                                              </button>
                                            ))}
                                          </motion.div>
                                        )}
                                      </AnimatePresence>
                                    </>
                                  ) : (
                                    <button
                                      onClick={() => handleNavClick(subItem.href)}
                                      className="block w-full text-left py-2 px-4 text-sm text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded-lg transition-colors"
                                    >
                                      {subItem.label}
                                    </button>
                                  )}
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <motion.button
                        onClick={() => handleNavClick(item.href)}
                        className="block w-full text-left py-3 px-4 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg transition-colors font-medium"
                        whileHover={{ x: 10 }}
                      >
                        {item.label}
                      </motion.button>
                    )}
                  </div>
                ))}
                
                <motion.button
                  className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-3 rounded-lg font-medium transition-colors w-full justify-center mt-4"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <UserIcon className="h-4 w-4" />
                  <span>{t('header.customerLogin')}</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Header;