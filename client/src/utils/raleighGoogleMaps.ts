/**
 * Utility functions for generating Google Maps embed URLs for Greensboro, North Carolina area locations
 */

export interface RaleighCoordinates {
  lat: number;
  lng: number;
}

// Primary Greensboro, NC coordinates
export const RALEIGH_CENTER: RaleighCoordinates = {
  lat: 36.0726,
  lng: -79.7920
};

export function generateRaleighGoogleMapsEmbed(
  locationName: string, 
  coordinates: RaleighCoordinates = RALEIGH_CENTER,
  locationType?: string
): string {
  // Clean up the location name for the search query
  const cleanLocationName = locationName.trim();
  
  // Create the full location string with proper formatting for Google Maps
  const fullLocation = locationType 
    ? `${cleanLocationName} ${locationType}, Greensboro, NC 27403`
    : `${cleanLocationName}, Greensboro, NC 27403`;
  
  // Encode the location for the URL
  const encodedLocation = encodeURIComponent(fullLocation);
  
  // Return the Google Maps embed URL centered on Greensboro, North Carolina
  return `https://maps.google.com/maps?width=100%&height=400&hl=en&q=${encodedLocation}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export function generateCoordinateBasedEmbed(
  locationName: string,
  coordinates: RaleighCoordinates = RALEIGH_CENTER,
  zoomLevel: number = 13
): string {
  // Generate a map embed using exact Greensboro coordinates for precise location
  const { lat, lng } = coordinates;
  const encodedName = encodeURIComponent(`${locationName}, Greensboro, NC 27403`);
  
  // Use coordinate-based embedding for maximum accuracy in Greensboro area
  return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12192!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f${zoomLevel}.1!3m3!1m2!1s0x0%3A0x0!2z${encodedName}!5e0!3m2!1sen!2sus!4v${Date.now()}!5m2!1sen!2sus`;
}

export function generateSimpleRaleighMapsEmbed(
  locationName: string,
  coordinates: RaleighCoordinates = RALEIGH_CENTER
): string {
  // Most reliable method - simple place search for Greensboro area locations
  const searchQuery = `${locationName.trim()}, Greensboro, NC 27403`;
  const encodedQuery = encodeURIComponent(searchQuery);
  
  // Using Google Maps place search - most reliable method for Greensboro area locations
  return `https://maps.google.com/maps?width=100%25&height=400&hl=en&q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}

// Generate Greensboro area business location embed
export function generateRaleighBusinessEmbed(): string {
  const businessQuery = "Greenboro Golf Carts, 2850 W Gate City Blvd, Greensboro, NC 27403";
  const encodedQuery = encodeURIComponent(businessQuery);
  
  return `https://maps.google.com/maps?width=100%25&height=400&hl=en&q=${encodedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

// Generate Guilford County area business location embed
export function generateWakeCountyBusinessEmbed(): string {
  const businessQuery = "Greenboro Golf Carts, Guilford County, NC";
  const encodedQuery = encodeURIComponent(businessQuery);
  
  return `https://maps.google.com/maps?width=100%25&height=400&hl=en&q=${encodedQuery}&t=&z=12&ie=UTF8&iwloc=&output=embed`;
}