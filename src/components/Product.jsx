
import React from 'react';
import productSani from '../assets/images/product_sani.jpg';
import productMoti from '../assets/images/product_moti.jpg';
import productOrange from '../assets/images/product_orange.jpg';
import productYellow from '../assets/images/product_yellow.jpg';
import productGreen from '../assets/images/product_green.jpg';
import productWhite from '../assets/images/product_white.jpg';
import productRed from '../assets/images/product_red.jpg';
import productCatEye from '../assets/images/product_cat_eye.jpg';
import productRedCoral from '../assets/images/product_red_coral.jpg';

const products = [
  {
    id: 1,
    title: "Blue Sapphire",
    titleHindi: "नीलम",
    image: productSani,
    description: [
      "Ruled by Saturn, the planet of Justice (Shani Dev).",
      "Best suited for Taurus and Libra Ascendant.",
      "Worn on Saturday in the Middle Finger.",
      "Regulates Third Eye, Crown & Throat Chakras.",
      "Boosts financial growth, intuition & clarity.",
      "Controls Air element in astrology."
    ]
  },
  {
    id: 2,
    title: "Pearl",
    titleHindi: "मोती",
    image: productMoti,
    description: [
      "The gemstone is ruled by the Moon.",
      "Best suited for Scorpio Lagna as Moon is their Yogkaraka.",
      "Connects you to your feminine side and enhances the SHAKTI within.",
      "Helps with psychic abilities by enhancing intuition; symbolizes purity, wisdom, wealth, and integrity.",
      "Worn on the Little finger.",
      "A gift from mother earth that supports emotional well-being, improves relationships, and brings understanding."
    ]
  },
  {
    id: 3,
    title: "Hessonite",
    titleHindi: "गोमेद",
    image: productOrange,
    description: [
      "Helps see through illusions of Rahu; brings clarity & discernment.",
      "Good for grounding and balancing body–mind energies.",
      "Helps with sleep disorders and Rahu uncertainties.",
      "Supports meditation calmness, prosperity, knowledge, pleasures & salvation.",
      "To be worn in the Middle finger."
    ]
  },
  {
    id: 4,
    title: "Yellow Sapphire",
    titleHindi: "पुखराज",
    image: productYellow,
    description: [
      "Jupiter is associated with wisdom & higher knowledge.",
      "Known to enhance prosperity and clarity of thought.",
      "Best for Pisces & Sagittarius ascendants.",
      "Usually worn on the Index Finger, on Thursday.",
      "Brings positivity, opportunities and stability."
    ]
  },
  {
    id: 5,
    title: "Emerald",
    titleHindi: "पन्ना",
    image: productGreen,
    description: [
      "The stone is ruled by Mercury",
      "Ideal for Gemini and Virgo Ascendants.",
      "Worn in the Pinky finger.",
      "Helps create fortune and make profit, retains and multiplies wealth.",
      "It facilitates the free exchange of love amongst family members and promotes harmony and peace in marital life by reducing impediments to communication, understanding, and happiness.",
      "Emerald is a health stone due to its incredible healing properties. A powerful protector in Vedic Astrology."
    ]
  },
  {
    id: 6,
    title: "Opal",
    titleHindi: "ओपल",
    image: productWhite,
    description: [
      "Enhances intuitive power and psychic abilities.",
      "Helps balance emotions, reduce stress, and promote a calm, centered state of mind.",
      "Worn in the Index Finger.",
      "Stimulates creativity and originality; ideal for artists and writers.",
      "Improves mutual understanding between a couple.",
      "Increases love and harmony.",
      "Offers radiating confidence.",
      "Provides creative guidance."

    ]
  },
  {
    id: 7,
    title: "Ruby",
    titleHindi: "माणिक",
    image: productRed,
    description: [
      "Ideal for Aries Ascendants.",
      "Ruby is also known as the “Ratna Raj” and is ruled by the Sun.",
      "Worn in the Ring Finger.",
      "The Sun symbolizes energy, strength, and overall health in Vedic astrology; an original manik ratna benefits the body by enhancing blood circulation and improving eyesight.",
      "Surya is believed to make one confident and determined, heighten recognition in society, and build a sense of responsibility in handling finances.",
      "The ruby stone benefits the wearer with courage, self-confidence, and good relationships, bringing name, fame, health, and luck."
    ]
  },
  {
    id: 8,
    title: "Cat's Eye",
    titleHindi: "लहसुनिया",
    image: productCatEye,
    description: [
      "Cat's Eye is associated with Ketu, which represents detachment, spiritual evolution, and transcendence—the source of spiritual awakening and enlightenment.",
      "In Vedic astrology, Cat's Eye is considered a powerful, protective stone that aligns energies for spiritual growth.",
      "Helps with grounding and balancing the energies of the body and mind.",
      "Stimulates the Crown Chakra, associated with enlightenment and spiritual connection.",
      "Brings happiness, peace, and balance; wards off evil and protects the wearer from negative energies.",
      "To be worn on the Middle Finger."
    ]
  },
  {
    id: 9,
    title: "Red Coral",
    titleHindi: "मूंगा",
    image: productRedCoral,
    description: [
      "Ruled by Mangal, the Senapati.",
      "Best for the ascendant signs Cancer and Leo.",
      "A coral ring made in gold or copper metal is recommended to be worn in the Ring finger for fetching good luck, power, position, and prosperity.",
      "The stone is believed to protect the wearer from negative energies, evil forces, accidents, and ill will.",
      "It is also said to help with mental distress and anxiety.",
      "It also eases conflict in your marriage by balancing Manglik Dosha.",
      "Boosts confidence and stimulates the creative force in you.",
      "Helps in execution of the ideas and plans that you make."
    ]
  }
];

const Product = () => {
  const handleBuyNow = (product) => {
    // Get first few lines of description (first 2-3 lines)
    const shortDescription = product.description.slice(0, 3).join(' ');
    
    // Create the message with product details
    const message = `Hello, I'm interested in buying the product *${product.title}* (${product.titleHindi}). Please provide more details.

Description: ${shortDescription}`;

    // WhatsApp API URL
    const whatsappUrl = `https://api.whatsapp.com/send?phone=917859806283&text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
          Our Products
        </h1>
        <div className="w-20 h-1 bg-gray-800 mx-auto mt-4"></div>
      </div>

      {/* Products Grid */}
      <div className="max-w-6xl text-start mx-auto space-y-16">
        {products.map((product, index) => (
          <div 
            key={product.id}
            className={`flex flex-col ${
              index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
            } gap-8 lg:gap-12 items-start`}
          >
          {/* Image Container */}
          <div className="w-full lg:w-2/5 overflow-hidden rounded-lg group">
              <div className="bg-gray-50 p-4 shadow-sm h-full transition-all duration-500 hover:shadow-xl">
                <div className="overflow-hidden rounded h-64 relative">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:rotate-2"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
            </div>

            {/* Content Container */}
            <div className="w-full lg:w-3/5 space-y-4">
              {/* Title */}
              <div className="space-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  {product.title} ({product.titleHindi})
                </h2>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <ul className="space-y-2">
                  {product.description.map((item, i) => (
                    <li 
                      key={i} 
                      className="flex items-start gap-3"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-800 flex-shrink-0"></span>
                      <span className="text-gray-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <button 
                onClick={() => handleBuyNow(product)}
                className="bg-black text-white font-semibold py-3 px-8 rounded hover:bg-gray-800 transition-colors duration-200 mt-4 cursor-pointer relative z-10"
                type="button"
              >
                Buy Now!!
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;