// Raleigh Golf Carts - Professional Dealership Background Images  
// 6 new professional Raleigh golf cart dealership images for dynamic backgrounds

import image1 from "@assets/EVOLUTIOND5MAVERICK4PLUS_1751893115781_1753135231312.jpg";
import image2 from "@assets/EVOLUTIOND5MAVERICK4_1751893115780_1753135231312.jpg";
import image3 from "@assets/DENAGONEVCITY_1751893047472_1753135231313.jpg";
import image4 from "@assets/DENAGONEVNOMAD_1751893047472_1753135231313.jpg";
import image5 from "@assets/DENAGONEVROVERXL_1751893047473_1753135231313.jpg";
import image6 from "@assets/DENAGONEVROVERXL6_1751893047473_1753135231313.jpg";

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
  home: image1,           // Raleigh Golf Carts main dealership for homepage
  inventory: image2,      // Raleigh Golf Carts showroom display
  rentals: image3,        // Raleigh Golf Carts service-focused view
  services: image4,       // Raleigh Golf Carts professional service area
  about: image5,          // Raleigh Golf Carts welcoming interior
  contact: image6,        // Raleigh Golf Carts customer service area
  showroom: image1,       // Raleigh Golf Carts premium showroom
  denago: image4,         // Raleigh Golf Carts service area for Denago vehicles
  evolution: image5,      // Raleigh Golf Carts interior for Evolution vehicles
  vehicle: image3,        // Raleigh Golf Carts individual vehicle display
  vehicleDetail: image2,  // Raleigh Golf Carts premium vehicle showcase
  counties: image2,       // Raleigh Golf Carts for county pages
  locations: image6,      // Raleigh Golf Carts for location pages
  default: image1,        // Raleigh Golf Carts main dealership as fallback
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