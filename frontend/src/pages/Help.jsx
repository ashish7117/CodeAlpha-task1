import React, { useState } from 'react';

const Help = () => {
  const [activeCategory, setActiveCategory] = useState('general');

  const faqData = {
    general: [
      {
        question: "How do I create an account?",
        answer: "You can create an account by clicking the 'Register' button in the top navigation bar. Fill in your details and follow the verification process."
      },
      {
        question: "How do I reset my password?",
        answer: "Click on 'Login' and then 'Forgot Password' link. Enter your email address and follow the instructions sent to your email."
      },
      {
        question: "How can I contact customer support?",
        answer: "You can contact us through our Contact page, email us at support@ecommerce.com, or call us at (555) 123-4567."
      }
    ],
    orders: [
      {
        question: "How do I track my order?",
        answer: "Log into your account and go to the 'Orders' section. Click on your order to see detailed tracking information."
      },
      {
        question: "Can I cancel my order?",
        answer: "Orders can be cancelled within 1 hour of placement. Contact customer support immediately if you need to cancel an order."
      },
      {
        question: "How long does shipping take?",
        answer: "Standard shipping takes 3-5 business days. Express shipping takes 1-2 business days. International shipping takes 7-14 business days."
      }
    ],
    returns: [
      {
        question: "What is your return policy?",
        answer: "We offer a 30-day return policy for most items. Items must be unused and in original packaging. Some items are non-returnable."
      },
      {
        question: "How do I return an item?",
        answer: "Go to your Orders page, select the order, and click 'Return Item'. Follow the instructions to print a return label and ship the item back."
      },
      {
        question: "When will I get my refund?",
        answer: "Refunds are processed within 3-5 business days after we receive your return. The money will be credited back to your original payment method."
      }
    ],
    payment: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Apple Pay."
      },
      {
        question: "Is my payment information secure?",
        answer: "Yes, we use industry-standard SSL encryption to protect your payment information. We never store your full credit card details."
      },
      {
        question: "Do you offer payment plans?",
        answer: "Yes, we offer buy now, pay later options through our partner services for qualifying purchases over $100."
      }
    ]
  };

  const categories = [
    { id: 'general', name: 'General', icon: '🏠' },
    { id: 'orders', name: 'Orders & Shipping', icon: '📦' },
    { id: 'returns', name: 'Returns & Refunds', icon: '🔄' },
    { id: 'payment', name: 'Payment & Billing', icon: '💳' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
          <p className="text-xl text-gray-600">Find answers to common questions and get the support you need</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Category Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Categories</h2>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition duration-200 ${
                      activeCategory === category.id
                        ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-500'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <div className="bg-white shadow-lg rounded-lg p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                {categories.find(cat => cat.id === activeCategory)?.name} FAQ
              </h2>
              
              <div className="space-y-6">
                {faqData[activeCategory].map((faq, index) => (
                  <div key={index} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Support Section */}
            <div className="bg-white shadow-lg rounded-lg p-8 mt-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Still Need Help?</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Email Support</h3>
                  <p className="text-gray-600 mb-4">Get help via email</p>
                  <a href="mailto:support@ecommerce.com" className="text-blue-600 hover:text-blue-700 font-medium">
                    support@ecommerce.com
                  </a>
                </div>

                <div className="text-center">
                  <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Phone Support</h3>
                  <p className="text-gray-600 mb-4">Call us directly</p>
                  <a href="tel:+15551234567" className="text-green-600 hover:text-green-700 font-medium">
                    (555) 123-4567
                  </a>
                </div>

                <div className="text-center">
                  <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">Live Chat</h3>
                  <p className="text-gray-600 mb-4">Chat with our team</p>
                  <button className="text-purple-600 hover:text-purple-700 font-medium">
                    Start Chat
                  </button>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Business Hours</h3>
                <p className="text-gray-600">
                  Monday - Friday: 9AM - 6PM<br />
                  Saturday: 10AM - 4PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help; 