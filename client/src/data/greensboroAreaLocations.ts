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

export const GREENSBORO_AREA_LOCATIONS: Municipality[] = [
  // Primary Greensboro Areas
  { name: 'Greensboro', type: 'City', slug: 'greensboro', url: '/greensboro-golf-carts', population: 301000, coordinates: { lat: 36.0726, lng: -79.7920 } },
  { name: 'Downtown Greensboro', type: 'Area', slug: 'downtown-greensboro', url: '/downtown-greensboro-golf-carts', population: 18000, coordinates: { lat: 36.0744, lng: -79.7911 } },
  { name: 'East Greensboro', type: 'Area', slug: 'east-greensboro', url: '/east-greensboro-golf-carts', population: 28000, coordinates: { lat: 36.0726, lng: -79.7420 } },
  { name: 'North Greensboro', type: 'Area', slug: 'north-greensboro', url: '/north-greensboro-golf-carts', population: 35000, coordinates: { lat: 36.1226, lng: -79.7920 } },
  { name: 'South Greensboro', type: 'Area', slug: 'south-greensboro', url: '/south-greensboro-golf-carts', population: 32000, coordinates: { lat: 36.0226, lng: -79.7920 } },
  { name: 'West Greensboro', type: 'Area', slug: 'west-greensboro', url: '/west-greensboro-golf-carts', population: 30000, coordinates: { lat: 36.0726, lng: -79.8420 } },
  
  // Guilford County Municipalities
  { name: 'High Point', type: 'City', slug: 'high-point', url: '/high-point-golf-carts', population: 119559, coordinates: { lat: 35.9557, lng: -80.0053 } },
  { name: 'Jamestown', type: 'Town', slug: 'jamestown', url: '/jamestown-golf-carts', population: 3685, coordinates: { lat: 35.9943, lng: -79.9353 } },
  { name: 'Kernersville', type: 'Town', slug: 'kernersville', url: '/kernersville-golf-carts', population: 27439, coordinates: { lat: 36.1199, lng: -80.0737 } },
  { name: 'Oak Ridge', type: 'Town', slug: 'oak-ridge', url: '/oak-ridge-golf-carts', population: 7474, coordinates: { lat: 36.1735, lng: -79.9889 } },
  { name: 'Archdale', type: 'Town', slug: 'archdale', url: '/archdale-golf-carts', population: 11907, coordinates: { lat: 35.9146, lng: -79.9720 } },
  { name: 'Gibsonville', type: 'Town', slug: 'gibsonville', url: '/gibsonville-golf-carts', population: 8971, coordinates: { lat: 36.1057, lng: -79.5422 } },
  { name: 'Pleasant Garden', type: 'Town', slug: 'pleasant-garden', url: '/pleasant-garden-golf-carts', population: 4800, coordinates: { lat: 35.9630, lng: -79.7694 } },
  { name: 'Stokesdale', type: 'Town', slug: 'stokesdale', url: '/stokesdale-golf-carts', population: 5500, coordinates: { lat: 36.2360, lng: -79.9792 } },
  { name: 'Summerfield', type: 'Town', slug: 'summerfield', url: '/summerfield-golf-carts', population: 10900, coordinates: { lat: 36.2093, lng: -79.9014 } },
  { name: 'Whitsett', type: 'Town', slug: 'whitsett', url: '/whitsett-golf-carts', population: 750, coordinates: { lat: 36.0360, lng: -79.5953 } },
  { name: 'Sedalia', type: 'Town', slug: 'sedalia', url: '/sedalia-golf-carts', population: 650, coordinates: { lat: 36.1165, lng: -79.5539 } },
  
  // Nearby Cities (Within 45 Miles)
  { name: 'Winston-Salem', type: 'City', slug: 'winston-salem', url: '/winston-salem-golf-carts', population: 249545, coordinates: { lat: 36.0999, lng: -80.2442 } },
  { name: 'Burlington', type: 'City', slug: 'burlington', url: '/burlington-golf-carts', population: 57303, coordinates: { lat: 36.0957, lng: -79.4378 } },
  { name: 'Elon', type: 'Town', slug: 'elon', url: '/elon-golf-carts', population: 11336, coordinates: { lat: 36.1029, lng: -79.5067 } },
  
  // Additional Areas
  { name: 'Forest Oaks', type: 'Area', slug: 'forest-oaks', url: '/forest-oaks-golf-carts', population: 3900, coordinates: { lat: 36.0543, lng: -79.7103 } },
  { name: 'McLeansville', type: 'Area', slug: 'mcleansville', url: '/mcleansville-golf-carts', population: 1200, coordinates: { lat: 36.1068, lng: -79.6575 } }
];
