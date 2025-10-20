/**
 * Utility functions for generating Google Maps embed URLs for Raleigh, North Carolina area locations
 */

export interface RaleighCoordinates {
  lat: number;
  lng: number;
}

// Primary Raleigh, NC coordinates
export const RALEIGH_CENTER: RaleighCoordinates = {
  lat: 35.7796,
  lng: -78.6382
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
    ? `${cleanLocationName} ${locationType}, Raleigh, NC 27617`
    : `${cleanLocationName}, Raleigh, NC 27617`;
  
  // Encode the location for the URL
  const encodedLocation = encodeURIComponent(fullLocation);
  
  // Return the Google Maps embed URL centered on Raleigh, North Carolina
  return `https://maps.google.com/maps?width=100%&height=400&hl=en&q=${encodedLocation}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export function generateCoordinateBasedEmbed(
  locationName: string,
  coordinates: RaleighCoordinates = RALEIGH_CENTER,
  zoomLevel: number = 13
): string {
  // Generate a map embed using exact Raleigh coordinates for precise location
  const { lat, lng } = coordinates;
  const encodedName = encodeURIComponent(`${locationName}, Raleigh, NC 27617`);
  
  // Use coordinate-based embedding for maximum accuracy in Raleigh area
  return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12192!2d${lng}!3d${lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f${zoomLevel}.1!3m3!1m2!1s0x0%3A0x0!2z${encodedName}!5e0!3m2!1sen!2sus!4v${Date.now()}!5m2!1sen!2sus`;
}

export function generateSimpleRaleighMapsEmbed(
  locationName: string,
  coordinates: RaleighCoordinates = RALEIGH_CENTER
): string {
  // Most reliable method - simple place search for Raleigh area locations
  const searchQuery = `${locationName.trim()}, Raleigh, NC 27617`;
  const encodedQuery = encodeURIComponent(searchQuery);
  
  // Using Google Maps place search - most reliable method for Raleigh area locations
  return `https://maps.google.com/maps?width=100%25&height=400&hl=en&q=${encodedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}

// Generate Raleigh area business location embed
export function generateRaleighBusinessEmbed(): string {
  const businessQuery = "Raleigh Golf Carts, 8821 Midway West Rd, Raleigh, NC 27617";
  const encodedQuery = encodeURIComponent(businessQuery);
  
  return `https://maps.google.com/maps?width=100%25&height=400&hl=en&q=${encodedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

// Generate Wake County area business location embed
export function generateWakeCountyBusinessEmbed(): string {
  const businessQuery = "Raleigh Golf Carts, Wake County, NC";
  const encodedQuery = encodeURIComponent(businessQuery);
  
  return `https://maps.google.com/maps?width=100%25&height=400&hl=en&q=${encodedQuery}&t=&z=12&ie=UTF8&iwloc=&output=embed`;
}