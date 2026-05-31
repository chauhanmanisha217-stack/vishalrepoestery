import React from 'react';
import DestinationTemplate from './DestinationTemplate';
import { packages, galleryImages } from '../mockData';

const Rajasthan = () => {
  return (
    <DestinationTemplate
      heroImage="https://images.unsplash.com/photo-1605944087400-8a5992d7b066?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHxyYWphc3RoYW4lMjBkZXNlcnR8ZW58MHx8fHwxNzgwMjI5MTk2fDA&ixlib=rb-4.1.0&q=85"
      title="Explore The Royal Heritage Of Rajasthan"
      subtitle="Discover majestic forts, golden deserts, and the rich cultural heritage of Rajasthan"
      packages={packages.rajasthan}
      galleryImages={galleryImages.slice(0, 6)}
    />
  );
};

export default Rajasthan;