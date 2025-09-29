import React from 'react';

const Returns = () => {
  const returnSteps = [
    {
      step: 1,
      title: "Initiate Return",
      description: "Go to your Orders page and select the item you want to return. Click 'Return Item' and select your reason.",
      icon: "📦"
    },
    {
      step: 2,
      title: "Print Return Label",
      description: "We'll provide you with a prepaid return shipping label. Print it and attach it to your package.",
      icon: "🏷️"
    },
    {
      step: 3,
      title: "Ship Your Return",
      description: "Drop off your package at any authorized shipping location. Keep your tracking number for reference.",
      icon: "🚚"
    },
    {
      step: 4,
      title: "Refund Processed",
      description: "Once we receive and inspect your return, we'll process your refund within 3-5 business days.",
      icon: "💰"
    }
  ];

  const returnReasons = [
    "Item doesn't fit",
    "Not as described",
    "Defective item",
    "Wrong item received",
    "Changed my mind",
    "Better price elsewhere",
    "Other"
  ];

  const nonReturnableItems = [
    "Personal care items (for hygiene reasons)",
    "Underwear and swimwear",
    "Custom or personalized items",
    "Digital downloads",
    "Gift cards",
    "Sale items marked as final sale",
    "Items that have been used, damaged, or altered"
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Returns & Refunds</h1>
          <p className="text-xl text-gray-600">Learn about our return policy and how to return items</p>
        </div>

        {/* Return Policy Overview */}
        <div className="bg-white shadow-lg rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">Return Policy</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="text-3xl mb-4">📅</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">30-Day Returns</h3>
              <p className="text-gray-600">Most items can be returned within 30 days of delivery</p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-3xl mb-4">🚚</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Free Returns</h3>
              <p className="text-gray-600">Free return shipping on most items</p>
            </div>
            
            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <div className="text-3xl mb-4">💰</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Quick Refunds</h3>
              <p className="text-gray-600">Refunds processed within 3-5 business days</p>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Notes</h3>
            <ul className="text-yellow-700 space-y-1">
              <li>• Items must be unused and in original packaging</li>
              <li>• Original tags and labels must be attached</li>
              <li>• Some items are non-returnable (see list below)</li>
              <li>• Returns must be initiated within 30 days of delivery</li>
            </ul>
          </div>
        </div>

        {/* Return Process */}
        <div className="bg-white shadow-lg rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">How to Return an Item</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {returnSteps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{step.icon}</span>
                </div>
                <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center mx-auto mb-4 text-sm font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Return Reasons */}
        <div className="bg-white shadow-lg rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Common Return Reasons</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {returnReasons.map((reason, index) => (
              <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-700">{reason}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Non-Returnable Items */}
        <div className="bg-white shadow-lg rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Non-Returnable Items</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Items that cannot be returned:</h3>
              <ul className="space-y-2">
                {nonReturnableItems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-red-800 mb-4">Exceptions</h3>
              <p className="text-red-700 text-sm">
                If you receive a defective item or wrong item, please contact customer service immediately. 
                We'll work with you to resolve the issue quickly.
              </p>
            </div>
          </div>
        </div>

        {/* Refund Information */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white shadow-lg rounded-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Refund Information</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Processing Time</h3>
                <p className="text-gray-600">Refunds are typically processed within 3-5 business days after we receive your return.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Refund Method</h3>
                <p className="text-gray-600">Refunds are issued to your original payment method (credit card, PayPal, etc.).</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Shipping Costs</h3>
                <p className="text-gray-600">Return shipping is free for most items. You'll only be charged if the item is damaged or used.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Partial Refunds</h3>
                <p className="text-gray-600">If you return part of an order, you'll receive a partial refund for the returned items only.</p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Exchange Information</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Size Exchanges</h3>
                <p className="text-gray-600">For size exchanges, return the original item and place a new order for the correct size.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Color Exchanges</h3>
                <p className="text-gray-600">For color exchanges, return the original item and place a new order for the desired color.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Defective Items</h3>
                <p className="text-gray-600">For defective items, contact customer service for a replacement or refund.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Wrong Items</h3>
                <p className="text-gray-600">If you receive the wrong item, contact customer service immediately for assistance.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-blue-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Need Help with Returns?</h2>
          <p className="text-gray-600 mb-6">
            If you have questions about returns or need assistance with your return, our customer service 
            team is here to help.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Email Support</h3>
              <a href="mailto:returns@ecommerce.com" className="text-blue-600 hover:text-blue-700 font-medium">
                returns@ecommerce.com
              </a>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Phone Support</h3>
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
              <button className="text-purple-600 hover:text-purple-700 font-medium">
                Start Chat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Returns; 