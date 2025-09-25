// Raleigh Golf Carts - Professional Dealership Background Images  
// 6 new professional Raleigh golf cart dealership images for dynamic backgrounds

import image1 from "@assets/Raleigh Golf Carts - North Carolina Golf cart Dealership - United States Golf Carts_1758815671910.jpeg";
import image2 from "@assets/Raleigh Golf Carts - North Carolina Golf cart Dealership - United States Golf Carts 1_1758815671910.jpeg";
import image3 from "@assets/Raleigh Golf Carts - North Carolina Golf cart Dealership - United States Golf Carts 2_1758815671909.jpeg";
import image4 from "@assets/Raleigh Golf Carts - North Carolina Golf cart Dealership - United States Golf Carts 3_1758815671909.jpeg";
import image5 from "@assets/Raleigh Golf Carts - North Carolina Golf cart Dealership - United States Golf Carts 4_1758815671908.jpeg";
import image6 from "@assets/Raleigh Golf Carts - North Carolina Golf cart Dealership - United States Golf Carts 5_1758815671908.jpeg";

export const backgroundImages = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
];

// Page-specific background image assignments for consistency
export const pageBackgrounds = {
  home: image1,                    // Raleigh Golf Carts main dealership for homepage
  inventory: image2,               // Raleigh Golf Carts showroom display
  rentals: image3,                 // Raleigh Golf Carts service-focused view
  services: image4,                // Raleigh Golf Carts professional service area
  about: image5,                   // Raleigh Golf Carts welcoming interior
  contact: image6,                 // Raleigh Golf Carts customer service area
  showroom: image1,                // Raleigh Golf Carts premium showroom
  denago: image2,                  // Raleigh Golf Carts for Denago vehicles
  evolution: image3,               // Raleigh Golf Carts for Evolution vehicles
  vehicle: image4,                 // Raleigh Golf Carts individual vehicle display
  vehicleDetail: image5,           // Raleigh Golf Carts premium vehicle showcase
  counties: image6,                // Raleigh Golf Carts for county pages
  locations: image1,               // Raleigh Golf Carts for location pages
  "thank-you": image2,            // Raleigh Golf Carts thank you page
  "policy-corrections": image3,   // Raleigh Golf Carts policy pages
  "policy-delivery": image4,      // Raleigh Golf Carts delivery policy
  "policy-ethics": image5,        // Raleigh Golf Carts ethics policy
  "policy-feedback": image6,      // Raleigh Golf Carts feedback policy
  "policy-publishing": image1,    // Raleigh Golf Carts publishing policy
  "policy-rental": image2,        // Raleigh Golf Carts rental policy
  "policy-return": image3,        // Raleigh Golf Carts return policy
  "policy-staffing": image4,      // Raleigh Golf Carts staffing policy
  "policy-storage": image5,       // Raleigh Golf Carts storage policy
  "policy-terms": image6,         // Raleigh Golf Carts terms policy
  "policy-diversity": image1,     // Raleigh Golf Carts diversity policy
  default: image1,                 // Raleigh Golf Carts main dealership as fallback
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