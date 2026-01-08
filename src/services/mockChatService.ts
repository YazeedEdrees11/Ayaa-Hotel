// Mock chat service for offline functionality
// Provides intelligent responses based on common hotel inquiries

interface MockResponse {
  keywords: string[];
  response: string;
}

const mockResponses: MockResponse[] = [
  {
    keywords: ['book', 'reservation', 'reserve', 'room', 'suite'],
    response: "I'd be delighted to help you with your reservation! At Ayass Hotel, we offer luxurious rooms and suites with stunning views. Our rooms feature premium amenities, complimentary Wi-Fi, and 24/7 room service. Would you like to know about our available room types or current special offers?"
  },
  {
    keywords: ['price', 'cost', 'rate', 'how much'],
    response: "Our room rates vary based on the season and room type. Standard rooms start from $150 per night, while our premium suites range from $300-$500 per night. We also offer special packages for extended stays and seasonal promotions. Would you like detailed pricing for specific dates?"
  },
  {
    keywords: ['amenities', 'facilities', 'services', 'features'],
    response: "Ayass Hotel offers world-class amenities including: a rooftop infinity pool, state-of-the-art fitness center, full-service spa, fine dining restaurant, 24/7 concierge service, complimentary airport shuttle, business center, and valet parking. All rooms include premium bedding, smart TVs, and luxury bath products. What specific amenity interests you?"
  },
  {
    keywords: ['restaurant', 'dining', 'food', 'breakfast', 'lunch', 'dinner'],
    response: "Our award-winning restaurant serves exquisite international cuisine with a focus on local flavors. We offer breakfast buffet (6:00 AM - 11:00 AM), à la carte lunch (12:00 PM - 3:00 PM), and fine dining dinner service (6:00 PM - 11:00 PM). Room service is available 24/7. We also accommodate dietary restrictions and preferences."
  },
  {
    keywords: ['spa', 'massage', 'wellness', 'relax'],
    response: "Our luxury spa offers a tranquil escape with a full menu of treatments including Swedish massage, deep tissue therapy, aromatherapy, facials, and body treatments. We also feature a sauna, steam room, and relaxation lounge. Spa hours are 9:00 AM - 9:00 PM daily. Would you like to schedule a treatment?"
  },
  {
    keywords: ['pool', 'swimming', 'gym', 'fitness'],
    response: "Our rooftop infinity pool offers breathtaking city views and is open from 6:00 AM to 10:00 PM. The fitness center is equipped with state-of-the-art cardio and strength training equipment, available 24/7 for guests. We also offer complimentary yoga classes every morning at 7:00 AM."
  },
  {
    keywords: ['location', 'address', 'where', 'directions'],
    response: "Ayass Hotel is conveniently located in the heart of the city, just 15 minutes from the international airport. We're within walking distance of major shopping districts, cultural attractions, and business centers. Our complimentary shuttle service can take you to key destinations. Would you like specific directions?"
  },
  {
    keywords: ['check in', 'check out', 'checkin', 'checkout', 'arrival', 'departure'],
    response: "Check-in time is 3:00 PM and check-out is 12:00 PM. Early check-in and late check-out are available upon request, subject to availability. We offer express check-in/out services and can store your luggage if needed. Our 24/7 front desk is always ready to assist you."
  },
  {
    keywords: ['wifi', 'internet', 'connection'],
    response: "Complimentary high-speed Wi-Fi is available throughout the hotel, including all guest rooms, public areas, and our business center. We also offer premium bandwidth for business travelers who need extra speed for video conferencing."
  },
  {
    keywords: ['parking', 'car', 'vehicle'],
    response: "We offer both valet parking ($25/day) and self-parking ($15/day) options. Our secure parking garage has 24/7 surveillance and electric vehicle charging stations. Complimentary parking is included with our premium suite bookings."
  },
  {
    keywords: ['pet', 'dog', 'cat', 'animal'],
    response: "Yes, Ayass Hotel is pet-friendly! We welcome dogs and cats up to 50 lbs with a one-time pet fee of $75. We provide pet beds, bowls, and treats. Please inform us in advance so we can prepare a pet-friendly room for you."
  },
  {
    keywords: ['event', 'wedding', 'conference', 'meeting', 'banquet'],
    response: "Our elegant event spaces can accommodate everything from intimate gatherings to grand celebrations for up to 500 guests. We offer full event planning services, state-of-the-art AV equipment, customizable catering menus, and dedicated event coordinators. Would you like to discuss your specific event needs?"
  },
  {
    keywords: ['cancel', 'cancellation', 'refund', 'policy'],
    response: "Our standard cancellation policy allows free cancellation up to 48 hours before your scheduled arrival. Cancellations made within 48 hours are subject to a one-night charge. Special rates and packages may have different policies. Would you like to review the specific terms for your booking?"
  },
  {
    keywords: ['airport', 'shuttle', 'transfer', 'transportation'],
    response: "We provide complimentary airport shuttle service running every hour from 6:00 AM to 11:00 PM. For arrivals outside these hours, we can arrange private car service at competitive rates. Please provide your flight details at least 24 hours in advance for pickup coordination."
  },
  {
    keywords: ['hello', 'hi', 'hey', 'greetings'],
    response: "Welcome to Ayass Hotel! I'm your AI concierge, here to assist you 24/7. Whether you're looking to make a reservation, learn about our amenities, or have any questions about your stay, I'm here to help. How may I assist you today?"
  },
  {
    keywords: ['thank', 'thanks'],
    response: "You're very welcome! It's my pleasure to assist you. If you have any other questions about Ayass Hotel or need help with anything else, please don't hesitate to ask. We look forward to welcoming you!"
  }
];

const defaultResponse = "Thank you for your inquiry! I'm here to help you with information about Ayass Hotel. You can ask me about room reservations, amenities, dining options, spa services, event spaces, or any other aspect of your stay. How may I assist you today?";

export const getMockResponse = async (message: string): Promise<string> => {
  // Simulate network delay for realistic feel
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));

  const lowerMessage = message.toLowerCase();
  
  // Find matching response based on keywords
  for (const mockResponse of mockResponses) {
    if (mockResponse.keywords.some(keyword => lowerMessage.includes(keyword))) {
      return mockResponse.response;
    }
  }

  // Return default response if no keywords match
  return defaultResponse;
};
