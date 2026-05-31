import React from 'react';
import DestinationTemplate from './DestinationTemplate';
import { packages, galleryImages } from '../mockData';

const Kerala = () => {
  return (
    <DestinationTemplate
      heroImage="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwxfHxrZXJhbGElMjBiYWNrd2F0ZXJzfGVufDB8fHx8MTc4MDIyOTE5Nnww&ixlib=rb-4.1.0&q=85"
      title="Experience God's Own Country - Kerala"
      subtitle="Explore the serene backwaters, lush greenery, and rich culture of Kerala"
      packages={packages.kerala}
      galleryImages={galleryImages.slice(0, 6)}
    />
  );
};

export default Kerala;