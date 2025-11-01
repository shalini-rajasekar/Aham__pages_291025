import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { 
  HomeIcon, 
  CurrencyRupeeIcon, 
  ClockIcon, 
  ShieldCheckIcon,
  DocumentTextIcon,
  ChartBarIcon,
  BanknotesIcon
} from '@heroicons/react/24/solid';

import { useTranslation } from 'react-i18next';

const HomeConstructionLoan = () => {
  const { i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language);
  const [activeTab, setActiveTab] = useState('common');
  const [activeFAQ, setActiveFAQ] = useState(null);

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    setCurrentLanguage(lang);
  };

  // Key Benefits Data
  const benefits = [
    {
      icon: BanknotesIcon,
      title: 'Loan up to ₹30 Lakhs',
      description: 'Get substantial funding for your dream home construction'
    },
    {
      icon: ClockIcon,
      title: 'Tenure up to 20 Years',
      description: 'Flexible repayment options that suit your financial planning'
    },
    {
      icon: ChartBarIcon,
      title: 'Disbursement Linked to Progress',
      description: 'Funds released based on construction milestones'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Competitive Interest Rates',
      description: 'Enjoy attractive rates designed for your benefit'
    },
    {
      icon: CurrencyRupeeIcon,
      title: 'No Prepayment Penalty',
      description: 'Pay off your loan early without any additional charges'
    },
    {
      icon: HomeIcon,
      title: 'Covers Renovation & Repair',
      description: 'Finance both new construction and home improvements'
    }
  ];

  // Eligibility Criteria
  const eligibility = [
    'Age: 21 to 65 years',
    'Indian Residents or NRIs',
    'Salaried, Self-Employed, or Business Professionals',
    'Stable income source',
    'Approved construction plan and building permit',
    'Clear land title',
    'Good credit history preferred but not mandatory'
  ];

  // Documents Required
  const documents = {
    common: [
      'Identity Proof (Aadhaar, PAN, Passport, Voter ID)',
      'Address Proof (Utility Bills, Aadhaar)',
      'Recent Passport-size Photographs',
      'Bank Statements (Last 6 months)'
    ],
    salaried: [
      'Last 3 Months Salary Slips',
      'Form 16 / IT Returns (Last 2 Years)',
      'Employment Letter / Appointment Letter',
      'Employee ID Card'
    ],
    selfEmployed: [
      'Business Registration Documents',
      'IT Returns / Audited Financials (Last 2-3 Years)',
      'GST Returns (if applicable)',
      'Business Address Proof',
      'Bank Statements of Business Account'
    ],
    nri: [
      'Valid Passport & Visa',
      'Overseas Address Proof',
      'NRE/NRO Bank Statements',
      'Employment Contract / Proof of Income Abroad',
      'Power of Attorney (if applicable)'
    ],
    property: [
      'Land Purchase Agreement / Sale Deed',
      'Title Deed & Encumbrance Certificate',
      'Approved Building Plan from Local Authority',
      'NOC from Society / Local Authority',
      'Construction Estimate / Cost Sheet',
      'Property Tax Receipts',
      'Land Survey Documents'
    ]
  };

  // FAQs
  const faqs = [
    {
      question: 'What is a Home Construction Loan?',
      answer: 'A Home Construction Loan helps you build a new house on a plot of land you already own. AHAM Housing Finance provides funds in stages as construction progresses, ensuring financial support throughout your building journey.'
    },
    {
      question: 'Do I need income proof to apply?',
      answer: 'At AHAM, we understand that not everyone has traditional income documents. While having ITR or salary slips helps expedite approval, we also consider alternative income verification methods to support your loan application.'
    },
    {
      question: 'How is the loan amount disbursed?',
      answer: 'The loan is disbursed in stages based on construction progress. Typically: 20% on completion of foundation, 35% on completion of lintel level, 25% on completion of roof, and 20% on final completion. Our team conducts site inspections before each disbursement.'
    },
    {
      question: 'What is the maximum loan tenure?',
      answer: 'AHAM offers flexible repayment tenures of up to 20 years, allowing you to choose a repayment schedule that aligns with your financial capabilities and future plans.'
    },
    {
      question: 'Can I prepay my loan without penalty?',
      answer: 'Yes! AHAM Housing Finance does not charge any prepayment penalty. You can pay off your loan partially or fully at any time without incurring additional costs, helping you save on interest.'
    },
    {
      question: 'What if I already own land?',
      answer: 'Perfect! Our Home Construction Loan is designed for individuals who own a plot or land and wish to construct a residential property on it. Just ensure you have clear land title and approved building plans.'
    },
    {
      question: 'Are NRIs eligible for this loan?',
      answer: 'Yes, NRIs are eligible to apply for Home Construction Loans from AHAM. You will need to provide documents such as passport, visa, overseas address proof, and NRE/NRO bank statements along with standard property documents.'
    },
    {
      question: 'How long does the approval process take?',
      answer: 'AHAM strives for quick and efficient processing. Once all documents are submitted, loan approval typically takes 7-10 working days. Our dedicated team works to minimize delays and keep you informed throughout the process.'
    },
    {
      question: 'Can I use the loan for renovation or extension?',
      answer: 'Yes! In addition to new construction, AHAM Home Construction Loans can also be used for significant home renovations, extensions, or repairs to your existing property, giving you flexibility in how you use the funds.'
    }
  ];

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">


      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: 'url(https://images.unsplash.com/photo-1672627170267-fca17bb54156?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxob21lJTIwY29uc3RydWN0aW9ufGVufDB8fHx8MTc2MTY1NzI3NXww&ixlib=rb-4.1.0&q=85)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-800/80 to-transparent"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Build Your Dream Home with AHAM Home Construction Loan
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              No salary slips or ITR? No problem. AHAM helps you build your home with easy construction financing.
            </p>
           <div className="flex flex-col sm:flex-row gap-4">

  <a href="https://demo.mbwhost.in/contact">
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-large"
    >
      Apply Now
    </motion.button>
  </a>

  <a href="https://demo.mbwhost.in/customer-360-eligibility-calculator">
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
    >
      Check Eligibility
    </motion.button>
  </a>

      </div>

          </motion.div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Home Construction Loan
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Building your dream home is a significant milestone, and AHAM Housing Finance is here to make it easier. Our <strong>Home Construction Loan</strong> is designed to provide financial assistance for constructing a new house on land you already own.
                </p>
                <p>
                  Whether you're planning a simple structure or a luxury villa, we offer flexible loan options tailored to your construction needs.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircleIcon className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                    <span><strong>No strict income proof requirements</strong> – We understand your unique financial situation</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircleIcon className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                    <span><strong>Flexible disbursement</strong> – Funds released in stages as construction progresses</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircleIcon className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                    <span><strong>Competitive interest rates</strong> – Affordable rates designed to suit your budget</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircleIcon className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                    <span><strong>Quick approval process</strong> – Fast-track processing to get you started sooner</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1556156653-e5a7c69cc263?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHxob21lJTIwY29uc3RydWN0aW9ufGVufDB8fHx8MTc2MTY1NzI3NXww&ixlib=rb-4.1.0&q=85"
                alt="Home Construction"
                className="rounded-2xl shadow-large w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Key Benefits & Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover why AHAM Home Construction Loan is the right choice for building your dream home
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-primary-600 hover:shadow-colored transition-all duration-300"
              >
                <div className="bg-primary-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  <benefit.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>

         <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.4 }}
  viewport={{ once: true }}
  className="text-center mt-12"
>
  <a href="/contact">
    <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-colored">
     Request a Quote
    </button>
  </a>
</motion.div>

        </div>
      </section>

      {/* Eligibility Criteria Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Eligibility Criteria
              </h2>
              <p className="text-xl text-gray-600">
                Check if you qualify for AHAM Home Construction Loan
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-large p-8 md:p-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {eligibility.map((criterion, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3"
                  >
                    <div className="bg-primary-100 rounded-full p-2 flex-shrink-0">
                      <CheckCircleIcon className="h-5 w-5 text-primary-600" />
                    </div>
                    <span className="text-gray-700 font-medium">{criterion}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Documents Required Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Documents Required
            </h2>
            <p className="text-xl text-gray-600">
              Keep these documents ready for a smooth application process
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
              {[
                { key: 'common', label: 'Common Documents' },
                { key: 'salaried', label: 'Salaried Applicants' },
                { key: 'selfEmployed', label: 'Self-Employed' },
                { key: 'nri', label: 'NRI Applicants' },
                { key: 'property', label: 'Property Related' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    activeTab === tab.key
                      ? 'bg-primary-600 text-white shadow-colored'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-50 rounded-2xl p-8 md:p-12"
            >
              <ul className="space-y-4">
                {documents[activeTab].map((doc, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-start space-x-3 bg-white p-4 rounded-lg"
                  >
                    <DocumentTextIcon className="h-6 w-6 text-primary-600 flex-shrink-0 mt-1" />
                    <span className="text-gray-700 font-medium">{doc}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interest Rates Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl font-bold mb-6">
              Affordable Home Construction Loan Interest Rates
            </h2>
            <p className="text-xl leading-relaxed mb-8 text-white/90">
              At AHAM Housing Finance, we believe in making home construction accessible to everyone. Our interest rates are designed to be competitive and transparent, ensuring you get the best value for your investment.
            </p>
            <p className="text-lg leading-relaxed mb-8 text-white/90">
              The exact interest rate depends on various factors including loan amount, tenure, your credit profile, and property location. Our team works closely with you to find the most suitable rate that fits your financial situation.
            </p>
            <p className="text-lg leading-relaxed mb-12 text-white/90">
              With AHAM, there are no hidden charges or surprise fees. We provide complete transparency throughout the loan process, from application to final disbursement. Our customer-friendly approach ensures you feel supported at every stage of building your dream home.
            </p>
           <motion.a
  href="https://demo.mbwhost.in/emi-calculator"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-large inline-block"
>
  Calculate EMI
</motion.a>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Find answers to common questions about Home Construction Loan
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="mb-4"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className={`w-full text-left p-6 rounded-xl transition-all duration-300 ${
                    activeFAQ === index
                      ? 'bg-primary-50 border-2 border-primary-600'
                      : 'bg-gray-50 border-2 border-transparent hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                    {activeFAQ === index ? (
                      <ChevronUpIcon className="h-6 w-6 text-primary-600 flex-shrink-0" />
                    ) : (
                      <ChevronDownIcon className="h-6 w-6 text-gray-400 flex-shrink-0" />
                    )}
                  </div>
                  {activeFAQ === index && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 text-gray-700 leading-relaxed"
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url(https://images.pexels.com/photos/209266/pexels-photo-209266.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }} />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center text-white"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Building Your Dream Home?
            </h2>
            <p className="text-xl mb-10 max-w-2xl mx-auto text-white/90">
              Take the first step towards constructing your perfect home with AHAM's hassle-free loan process
            </p>
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
  {/* <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-large"
  >
    Apply Now
  </motion.button> */}
<motion.a
href="https://demo.mbwhost.in/contact"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 shadow-large"
  >
   Talk to Our Loan Expert
  </motion.a>
  
  {/* <motion.a
    href="https://demo.mbwhost.in/contact"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 inline-block"
  >
    Talk to Our Loan Expert
  </motion.a> */}
</div>

          </motion.div>
        </div>
      </section>


    </div>
  );
};

export default HomeConstructionLoan;