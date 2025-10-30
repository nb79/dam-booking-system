import React, { useState } from 'react';

interface FAQ {
  question: string;
  answer: string;
  category: 'booking' | 'safety' | 'pricing' | 'general';
}

export const FAQsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs: FAQ[] = [
    // Booking FAQs
    {
      question: 'How far in advance can I book a dam location?',
      answer: 'You can book up to 6 months in advance. We recommend booking early, especially for weekends and holidays, as popular locations fill up quickly.',
      category: 'booking'
    },
    {
      question: 'Can I cancel or reschedule my booking?',
      answer: 'Yes! You can cancel up to 48 hours before your booking for a full refund. Rescheduling is free if done at least 24 hours in advance, subject to availability.',
      category: 'booking'
    },
    {
      question: 'What happens if weather conditions are poor?',
      answer: 'Safety is our priority. If conditions are deemed unsafe, we\'ll notify you and offer a full refund or free rescheduling to another date.',
      category: 'booking'
    },
    {
      question: 'How many people can I bring?',
      answer: 'This depends on the specific location and your boat capacity. Most locations accommodate groups of 4-12 people. Check the location details when booking.',
      category: 'booking'
    },
    
    // Safety FAQs
    {
      question: 'Are all locations safe for beginners?',
      answer: 'All our locations meet strict safety standards, but skill requirements vary. Each location is clearly marked with difficulty levels and recommended experience.',
      category: 'safety'
    },
    {
      question: 'Do you provide safety equipment?',
      answer: 'Basic safety equipment like life jackets are available at most locations. However, we recommend bringing your own gear for the best fit and comfort.',
      category: 'safety'
    },
    {
      question: 'Are there lifeguards or safety personnel on site?',
      answer: 'Safety personnel availability varies by location. Premium locations include on-site safety staff, while others require you to bring qualified supervision.',
      category: 'safety'
    },
    {
      question: 'What are the age restrictions?',
      answer: 'Age restrictions vary by activity and location. Generally, children under 16 must be supervised by an adult, and some locations have minimum age requirements.',
      category: 'safety'
    },
    
    // Pricing FAQs
    {
      question: 'What does the booking fee include?',
      answer: 'Your booking includes location access, basic facilities (restrooms, parking), and safety briefing. Additional services like equipment rental are extra.',
      category: 'pricing'
    },
    {
      question: 'Are there any hidden fees?',
      answer: 'No hidden fees! The price you see includes all mandatory costs. Optional extras like equipment rental or extended hours are clearly marked separately.',
      category: 'pricing'
    },
    {
      question: 'Do you offer group discounts?',
      answer: 'Yes! Groups of 8+ people receive a 15% discount, and groups of 15+ receive a 25% discount. Corporate and event bookings have special rates.',
      category: 'pricing'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and Apple Pay. Payment is processed securely at the time of booking.',
      category: 'pricing'
    },
    
    // General FAQs
    {
      question: 'Do I need to bring my own boat?',
      answer: 'Yes, you need your own watercraft. We provide the location and facilities, but boats, jet skis, or other watercraft are not included.',
      category: 'general'
    },
    {
      question: 'What facilities are available at the locations?',
      answer: 'Most locations include parking, restrooms, and picnic areas. Premium locations may have changing rooms, equipment storage, and food services.',
      category: 'general'
    },
    {
      question: 'Can I bring food and drinks?',
      answer: 'Yes! Most locations allow food and non-alcoholic beverages. Alcohol policies vary by location - check the specific location rules when booking.',
      category: 'general'
    },
    {
      question: 'How do I get to the locations?',
      answer: 'Detailed directions and GPS coordinates are provided in your booking confirmation. Most locations have dedicated parking and boat launch facilities.',
      category: 'general'
    }
  ];

  const categories = [
    { id: 'all', name: 'All FAQs', icon: '🔍' },
    { id: 'booking', name: 'Booking', icon: '📅' },
    { id: 'safety', name: 'Safety', icon: '🛡️' },
    { id: 'pricing', name: 'Pricing', icon: '💰' },
    { id: 'general', name: 'General', icon: '❓' }
  ];

  const filteredFAQs = activeCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-cyan-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Find answers to common questions about booking, safety, pricing, and more. 
            Can't find what you're looking for? Contact our support team.
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-blue-50 shadow-md'
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <svg
                    className={`w-6 h-6 text-blue-600 transform transition-transform duration-200 ${
                      openFAQ === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-6">
                    <div className="border-t pt-4">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-12">
            <div className="text-6xl mb-6">💬</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our friendly support team is here to help you with any questions 
              about bookings, locations, or water sports activities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors duration-200">
                Contact Support
              </button>
              <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors duration-200">
                Live Chat
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Quick Tips for First-Time Bookers
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Plan Ahead</h3>
              <p className="text-gray-600">
                Check weather forecasts and book early for popular weekend slots. 
                Consider weekday bookings for better availability.
              </p>
            </div>

            <div className="text-center bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Choose Wisely</h3>
              <p className="text-gray-600">
                Match the location difficulty to your skill level. Read reviews 
                and check facility amenities before booking.
              </p>
            </div>

            <div className="text-center bg-white p-6 rounded-xl shadow-md">
              <div className="text-4xl mb-4">🧰</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Come Prepared</h3>
              <p className="text-gray-600">
                Bring safety gear, sunscreen, snacks, and check if you need 
                any permits or licenses for your watercraft.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};