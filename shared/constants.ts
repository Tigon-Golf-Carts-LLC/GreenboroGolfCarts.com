// Centralized constants for Greenboro Golf Carts
export const BUSINESS_INFO = {
  name: "Greenboro Golf Carts",
  phone: "919-824-1433",
  email: "info@greenborogolfcarts.com",
  address: {
    street: "2850 W Gate City Blvd",
    city: "Greensboro",
    state: "North Carolina",
    zip: "27403",
    county: "Guilford County"
  },
  coordinates: {
    lat: 36.0726,
    lng: -79.7920
  },
  domain: "greenborogolfcarts.com",
  baseUrl: "https://greenborogolfcarts.com",
  serviceArea: {
    primary: "Greensboro",
    state: "North Carolina", 
    county: "Guilford County",
    radius: "40-mile radius"
  }
};

export const SEO_DEFAULTS = {
  businessName: BUSINESS_INFO.name,
  defaultKeywords: "Greenboro Golf Carts, golf carts, Greensboro area, electric golf carts, golf cart sales, golf cart service, Greensboro golf carts, North Carolina golf carts, Guilford County golf carts, Golf Carts In Greensboro North Carolina",
  ogImage: "/attached_assets/RALEIGH GOLF CARTS (1)_1756300912850.png"
};

export const LEGACY_REPLACEMENTS = {
  oldPhones: ["1-844-844-6638", "609-929-0998", "919-803-4500"],
  oldDomains: ["bayvillegolfcarts.com", "raleighgolfcarts.com"],
  oldBusinessName: "Raleigh Golf Carts",
  oldLocation: {
    city: "Raleigh",
    state: "North Carolina",
    areas: ["Wake County", "Raleigh"]
  }
};