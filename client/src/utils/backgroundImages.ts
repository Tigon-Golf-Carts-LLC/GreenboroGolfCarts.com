// Greenboro Golf Carts - Professional Dealership Background Images  
// 8 new professional Greenboro golf cart dealership images for dynamic backgrounds

import image1 from "@assets/Greenboro Golf Carts - North Carolina_1763149285585.jpeg";
import image2 from "@assets/Greenboro Golf Carts - North Carolina 2_1763149285586.jpeg";
import image3 from "@assets/Greenboro Golf Carts - North Carolina 3_1763149285586.jpeg";
import image4 from "@assets/Greenboro Golf Carts - North Carolina 4_1763149285586.jpeg";
import image5 from "@assets/Greenboro Golf Carts - North Carolina 5_1763149285587.jpeg";
import image6 from "@assets/Greenboro Golf Carts - North Carolina 6_1763149285587.jpeg";
import image7 from "@assets/Greenboro Golf Carts - North Carolina 7_1763149285587.jpeg";
import image8 from "@assets/Greenboro Golf Carts - North Carolina 8_1763149285588.jpeg";

export const backgroundImages = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
];

// Page-specific background image assignments for consistency
export const pageBackgrounds = {
  home: image1,                    // Greenboro Golf Carts main dealership for homepage
  inventory: image2,               // Greenboro Golf Carts showroom display
  rentals: image3,                 // Greenboro Golf Carts service-focused view
  services: image4,                // Greenboro Golf Carts professional service area
  about: image5,                   // Greenboro Golf Carts welcoming interior
  contact: image6,                 // Greenboro Golf Carts customer service area
  showroom: image7,                // Greenboro Golf Carts premium showroom
  denago: image8,                  // Greenboro Golf Carts for Denago vehicles
  evolution: image1,               // Greenboro Golf Carts for Evolution vehicles
  vehicle: image2,                 // Greenboro Golf Carts individual vehicle display
  vehicleDetail: image3,           // Greenboro Golf Carts premium vehicle showcase
  counties: image4,                // Greenboro Golf Carts for county pages
  locations: image5,               // Greenboro Golf Carts for location pages
  "thank-you": image6,            // Greenboro Golf Carts thank you page
  "policy-corrections": image7,   // Greenboro Golf Carts policy pages
  "policy-delivery": image8,      // Greenboro Golf Carts delivery policy
  "policy-ethics": image1,        // Greenboro Golf Carts ethics policy
  "policy-feedback": image2,      // Greenboro Golf Carts feedback policy
  "policy-publishing": image3,    // Greenboro Golf Carts publishing policy
  "policy-rental": image4,        // Greenboro Golf Carts rental policy
  "policy-return": image5,        // Greenboro Golf Carts return policy
  "policy-staffing": image6,      // Greenboro Golf Carts staffing policy
  "policy-storage": image7,       // Greenboro Golf Carts storage policy
  "policy-terms": image8,         // Greenboro Golf Carts terms policy
  "policy-diversity": image1,     // Greenboro Golf Carts diversity policy
  default: image1,                 // Greenboro Golf Carts main dealership as fallback
};

// Function to get background image for a specific page
export const getPageBackground = (pageName: string): string => {
  // For location pages, use consistent random backgrounds
  if (pageName.startsWith('location-')) {
    return getConsistentRandomBackground(pageName);
  }
  // For vehicle pages, use consistent random backgrounds  
  if (pageName.startsWith('vehicle-') || pageName.includes('denago-') || pageName.includes('evolution-')) {
    return getConsistentRandomBackground(pageName);
  }
  return pageBackgrounds[pageName as keyof typeof pageBackgrounds] || pageBackgrounds.default;
};

// Function to get a random background image
export const getRandomBackground = (): string => {
  const randomIndex = Math.floor(Math.random() * backgroundImages.length);
  return backgroundImages[randomIndex];
};

// Function to get a consistent random background based on page identifier 
// This ensures the same location gets the same background across visits
export const getConsistentRandomBackground = (pageId: string): string => {
  // Simple hash function to convert string to number
  let hash = 0;
  for (let i = 0; i < pageId.length; i++) {
    const char = pageId.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  const index = Math.abs(hash) % backgroundImages.length;
  return backgroundImages[index];
};

// Function to get hero background style with overlay for readability
export const getHeroBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.75), rgba(14, 46, 85, 0.75)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};

// Function to get lighter background style for content sections
export const getLightBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};
