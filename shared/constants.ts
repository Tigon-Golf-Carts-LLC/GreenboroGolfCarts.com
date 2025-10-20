// Centralized constants for Raleigh Golf Carts
export const BUSINESS_INFO = {
  name: "Raleigh Golf Carts",
  phone: "919-824-1433",
  email: "info@raleighgolfcarts.com",
  address: {
    street: "8821 Midway West Rd",
    city: "Raleigh",
    state: "North Carolina",
    zip: "27617",
    county: "Wake County"
  },
  coordinates: {
    lat: 35.7796,
    lng: -78.6382
  },
  domain: "raleighgolfcarts.com",
  baseUrl: "https://raleighgolfcarts.com",
  serviceArea: {
    primary: "Raleigh",
    state: "North Carolina", 
    county: "Wake County",
    radius: "40-mile radius"
  }
};

export const SEO_DEFAULTS = {
  businessName: BUSINESS_INFO.name,
  defaultKeywords: "golf carts, Raleigh area, electric golf carts, golf cart sales, golf cart service, Raleigh golf carts, North Carolina golf carts, Wake County golf carts",
  ogImage: "/attached_assets/RALEIGH GOLF CARTS (1)_1756300912850.png"
};

export const LEGACY_REPLACEMENTS = {
  oldPhones: ["1-844-844-6638", "609-929-0998", "919-803-4500"],
  oldDomains: ["bayvillegolfcarts.com"],
  oldBusinessName: "Bayville Golf Carts",
  oldLocation: {
    city: "Bayville",
    state: "New Jersey",
    areas: ["Ocean County", "New Jersey"]
  }
};