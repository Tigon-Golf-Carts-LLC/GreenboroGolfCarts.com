import LocationPageTemplate from "./LocationPageTemplate";
import { RALEIGH_AREA_LOCATIONS } from "@/data/raleighAreaLocations";

// Wake County Municipality Location Pages
// All major Wake County municipalities and areas in Raleigh, NC

export function RaleighPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'raleigh')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function DowntownRaleighPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'downtown-raleigh')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function EastRaleighPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'east-raleigh')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function MidtownRaleighPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'midtown-raleigh')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function NorthRaleighPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'north-raleigh')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function RDUBrierCreekPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'rdu-brier-creek')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SouthRaleighPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'south-raleigh')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function WestRaleighPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'west-raleigh')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function ApexPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'apex')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function CaryPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'cary')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function FuquayVarinaPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'fuquay-varina')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function GarnerPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'garner')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function HollySpringsPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'holly-springs')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function KnightdalePage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'knightdale')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function MorrisvillePage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'morrisville')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function RolesvillePage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'rolesville')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function WakeForestPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'wake-forest')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function WendellPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'wendell')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function ZebulonPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'zebulon')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function AngierPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'angier')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function DurhamPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'durham')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function ClaytonPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'clayton')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SanfordPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'sanford')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function MorrisvilleRTPPage() {
  const municipality = RALEIGH_AREA_LOCATIONS.find(m => m.slug === 'morrisville-rtp')!;
  return <LocationPageTemplate municipality={municipality} />;
}