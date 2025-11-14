import LocationPageTemplate from "./LocationPageTemplate";
import { GREENSBORO_AREA_LOCATIONS } from "@/data/greensboroAreaLocations";

// Guilford County Municipality Location Pages
// All major Guilford County municipalities and areas in Greensboro, NC

export function GreensboroPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'greensboro')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function DowntownGreensboroPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'downtown-greensboro')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function EastGreensboroPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'east-greensboro')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function NorthGreensboroPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'north-greensboro')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SouthGreensboroPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'south-greensboro')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function WestGreensboroPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'west-greensboro')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function HighPointPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'high-point')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function JamestownPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'jamestown')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function KernersvillePage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'kernersville')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function OakRidgePage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'oak-ridge')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function ArchdalePage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'archdale')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function GibsonvillePage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'gibsonville')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function PleasantGardenPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'pleasant-garden')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function StokesdalePage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'stokesdale')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SummerfieldPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'summerfield')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function WhitsettPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'whitsett')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function SedaliaPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'sedalia')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function WinstonSalemPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'winston-salem')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function BurlingtonPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'burlington')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function ElonPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'elon')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function ForestOaksPage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'forest-oaks')!;
  return <LocationPageTemplate municipality={municipality} />;
}

export function McLeansvillePage() {
  const municipality = GREENSBORO_AREA_LOCATIONS.find(m => m.slug === 'mcleansville')!;
  return <LocationPageTemplate municipality={municipality} />;
}
