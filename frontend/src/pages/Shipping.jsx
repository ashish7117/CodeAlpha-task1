import React from 'react';

const Shipping = () => {
  const shippingMethods = [
    {
      name: "Standard Shipping",
      price: "$5.99",
      time: "3-5 business days",
      description: "Our most popular shipping option for domestic orders.",
      features: ["Free on orders over $50", "Tracking included", "Signature required for orders over $200"]
    },
    {
      name: "Express Shipping",
      price: "$12.99",
      time: "1-2 business days",
      description: "Fast delivery for when you need your items quickly.",
      features: ["Priority handling", "Tracking included", "Signature required"]
    },
    {
      name: "Overnight Shipping",
      price: "$24.99",
      time: "Next business day",
      description: "Ultra-fast delivery for urgent orders.",
      features: ["Priority handling", "Real-time tracking", "Signature required", "Available for most locations"]
    }
  ];

  const internationalShipping = [
    {
      region: "Canada",
      price: "$15.99",
      time: "5-7 business days",
      description: "Standard international shipping to Canada."
    },
    {
      region: "Mexico",
      price: "$18.99",
      time: "7-10 business days",
      description: "Standard international shipping to Mexico."
    },
    {
      region: "Europe",
      price: "$25.99",
      time: "10-14 business days",
      description: "Standard international shipping to European countries."
    },
    {
      region: "Asia",
      price: "$29.99",
      time: "12-18 business days",
      description: "Standard international shipping to Asian countries."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shipping Information</h1>
          <p className="text-xl text-gray-600">Learn about our shipping options, costs, and delivery times</p>
        </div>

        {/* Domestic Shipping */}
        <div className="bg-white shadow-lg rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">Domestic Shipping</h2>
          <p className="text-gray-600 mb-8">
            We offer multiple shipping options to meet your needs. All orders are processed within 24 hours 
            of placement (excluding weekends and holidays).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shippingMethods.map((method, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition duration-200">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{method.name}</h3>
                <div className="text-2xl font-bold text-blue-600 mb-2">{method.price}</div>
                <div className="text-sm text-gray-500 mb-4">{method.time}</div>
                <p className="text-gray-600 mb-4">{method.description}</p>
                <ul className="space-y-2">
                  {method.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* International Shipping */}
        <div className="bg-white shadow-lg rounded-lg p-8 mb-8">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">International Shipping</h2>
          <p className="text-gray-600 mb-8">
            We ship to most countries worldwide. International shipping costs and delivery times vary by location.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-800">Region</th>
                  <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-800">Cost</th>
                  <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-800">Delivery Time</th>
                  <th className="text-left p-4 border-b border-gray-200 font-semibold text-gray-800">Description</th>
                </tr>
              </thead>
              <tbody>
                {internationalShipping.map((shipping, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="p-4 border-b border-gray-200 font-medium text-gray-800">{shipping.region}</td>
                    <td className="p-4 border-b border-gray-200 text-blue-600 font-semibold">{shipping.price}</td>
                    <td className="p-4 border-b border-gray-200 text-gray-600">{shipping.time}</td>
                    <td className="p-4 border-b border-gray-200 text-gray-600">{shipping.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Shipping Policies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white shadow-lg rounded-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Shipping Policies</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Order Processing</h3>
                <p className="text-gray-600">
                  Orders are typically processed within 24 hours of placement. Orders placed after 2 PM EST 
                  will be processed the next business day.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Tracking</h3>
                <p className="text-gray-600">
                  All orders include tracking information. You'll receive an email with tracking details 
                  once your order ships.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Signature Required</h3>
                <p className="text-gray-600">
                  Orders over $200 require a signature upon delivery for security purposes.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Holiday Shipping</h3>
                <p className="text-gray-600">
                  Shipping times may be extended during holidays. Please allow extra time for delivery 
                  during peak seasons.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Shipping Restrictions</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Prohibited Items</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Hazardous materials</li>
                  <li>• Perishable items</li>
                  <li>• Live animals</li>
                  <li>• Illegal substances</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Size & Weight Limits</h3>
                <p className="text-gray-600">
                  Maximum package weight: 70 lbs<br />
                  Maximum package dimensions: 108 inches (length + girth)
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">International Restrictions</h3>
                <p className="text-gray-600">
                  Some items may be restricted in certain countries. We'll notify you if your order 
                  contains restricted items.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Customs & Duties</h3>
                <p className="text-gray-600">
                  International customers are responsible for any customs duties or taxes. These are 
                  not included in shipping costs.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-blue-50 rounded-lg p-8 mt-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Questions About Shipping?</h2>
          <p className="text-gray-600 mb-4">
            If you have questions about shipping or need assistance with your order, our customer service 
            team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="/contact" 
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition duration-200 text-center font-medium"
            >
              Contact Us
            </a>
            <a 
              href="/help" 
              className="bg-gray-600 text-white px-6 py-3 rounded-md hover:bg-gray-700 transition duration-200 text-center font-medium"
            >
              Help Center
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shipping; 