export interface Municipality {
  name: string;
  type: 'Town' | 'City' | 'Village' | 'Township' | 'Area';
  slug: string;
  url: string;
  population: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const RALEIGH_AREA_LOCATIONS: Municipality[] = [
  // Primary Raleigh Areas
  { name: 'Raleigh', type: 'City', slug: 'raleigh', url: '/raleigh-golf-carts', population: 474069, coordinates: { lat: 35.7796, lng: -78.6382 } },
  { name: 'Downtown Raleigh', type: 'Area', slug: 'downtown-raleigh', url: '/downtown-raleigh-golf-carts', population: 15000, coordinates: { lat: 35.7721, lng: -78.6386 } },
  { name: 'East Raleigh', type: 'Area', slug: 'east-raleigh', url: '/east-raleigh-golf-carts', population: 25000, coordinates: { lat: 35.7762, lng: -78.5569 } },
  { name: 'Midtown Raleigh', type: 'Area', slug: 'midtown-raleigh', url: '/midtown-raleigh-golf-carts', population: 20000, coordinates: { lat: 35.7906, lng: -78.6414 } },
  { name: 'North Raleigh', type: 'Area', slug: 'north-raleigh', url: '/north-raleigh-golf-carts', population: 35000, coordinates: { lat: 35.8677, lng: -78.6252 } },
  { name: 'RDU/Brier Creek', type: 'Area', slug: 'rdu-brier-creek', url: '/rdu-brier-creek-golf-carts', population: 18000, coordinates: { lat: 35.8777, lng: -78.7875 } },
  { name: 'South Raleigh', type: 'Area', slug: 'south-raleigh', url: '/south-raleigh-golf-carts', population: 30000, coordinates: { lat: 35.7324, lng: -78.6569 } },
  { name: 'West Raleigh', type: 'Area', slug: 'west-raleigh', url: '/west-raleigh-golf-carts', population: 28000, coordinates: { lat: 35.7869, lng: -78.7036 } },
  
  // Wake County Municipalities
  { name: 'Apex', type: 'Town', slug: 'apex', url: '/apex-golf-carts', population: 55220, coordinates: { lat: 35.7324, lng: -78.8503 } },
  { name: 'Cary', type: 'Town', slug: 'cary', url: '/cary-golf-carts', population: 174721, coordinates: { lat: 35.7915, lng: -78.7811 } },
  { name: 'Fuquay-Varina', type: 'Town', slug: 'fuquay-varina', url: '/fuquay-varina-golf-carts', population: 28573, coordinates: { lat: 35.5846, lng: -78.8000 } },
  { name: 'Garner', type: 'Town', slug: 'garner', url: '/garner-golf-carts', population: 30345, coordinates: { lat: 35.7112, lng: -78.6142 } },
  { name: 'Holly Springs', type: 'Town', slug: 'holly-springs', url: '/holly-springs-golf-carts', population: 41239, coordinates: { lat: 35.6513, lng: -78.8336 } },
  { name: 'Knightdale', type: 'Town', slug: 'knightdale', url: '/knightdale-golf-carts', population: 15687, coordinates: { lat: 35.7899, lng: -78.4803 } },
  { name: 'Morrisville', type: 'Town', slug: 'morrisville', url: '/morrisville-golf-carts', population: 29630, coordinates: { lat: 35.8235, lng: -78.8264 } },
  { name: 'Rolesville', type: 'Town', slug: 'rolesville', url: '/rolesville-golf-carts', population: 9688, coordinates: { lat: 35.9224, lng: -78.4572 } },
  { name: 'Wake Forest', type: 'Town', slug: 'wake-forest', url: '/wake-forest-golf-carts', population: 47601, coordinates: { lat: 35.9799, lng: -78.5097 } },
  { name: 'Wendell', type: 'Town', slug: 'wendell', url: '/wendell-golf-carts', population: 7406, coordinates: { lat: 35.7799, lng: -78.3697 } },
  { name: 'Zebulon', type: 'Town', slug: 'zebulon', url: '/zebulon-golf-carts', population: 5712, coordinates: { lat: 35.8224, lng: -78.3142 } },
  
  // Additional Municipalities in Raleigh Area
  { name: 'Angier', type: 'Town', slug: 'angier', url: '/angier-golf-carts', population: 4350, coordinates: { lat: 35.5135, lng: -78.7392 } },
  { name: 'Durham', type: 'City', slug: 'durham', url: '/durham-golf-carts', population: 283506, coordinates: { lat: 35.9940, lng: -78.8986 } },
  { name: 'Clayton', type: 'Town', slug: 'clayton', url: '/clayton-golf-carts', population: 25691, coordinates: { lat: 35.6513, lng: -78.4569 } },
  { name: 'Sanford', type: 'City', slug: 'sanford', url: '/sanford-golf-carts', population: 30261, coordinates: { lat: 35.4799, lng: -79.1803 } },
  
  // Research Triangle Park Area
  { name: 'Morrisville/RTP', type: 'Area', slug: 'morrisville-rtp', url: '/morrisville-rtp-golf-carts', population: 45000, coordinates: { lat: 35.8235, lng: -78.8264 } }
];