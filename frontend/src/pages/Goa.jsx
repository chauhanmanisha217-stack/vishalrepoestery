import React from 'react';
import DestinationTemplate from './DestinationTemplate';
import { packages, galleryImages } from '../mockData';

const Goa = () => {
  return (
    <DestinationTemplate
      heroImage="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHxnb2ElMjBiZWFjaHxlbnwwfHx8fDE3ODAyMjkxOTd8MA&ixlib=rb-4.1.0&q=85"
      title="Discover The Beaches Of Goa"
      subtitle="Experience sun, sand, beaches, and vibrant nightlife in India's party capital"
      packages={packages.goa}
      galleryImages={galleryImages.slice(0, 6)}
    />
  );
};

export default Goa;