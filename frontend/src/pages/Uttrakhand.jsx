import React from 'react';
import DestinationTemplate from './DestinationTemplate';
import { packages, galleryImages } from '../mockData';

const Uttrakhand = () => {
  return (
    <DestinationTemplate
      heroImage="https://images.unsplash.com/photo-1650341278999-d1b5142cfe30?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NjZ8MHwxfHNlYXJjaHwzfHx1dHRhcmFraGFuZCUyMHRlbXBsZXxlbnwwfHx8fDE3ODAyMjkxOTZ8MA&ixlib=rb-4.1.0&q=85"
      title="Explore The Divine Beauty Of Uttrakhand"
      subtitle="Discover sacred temples, pristine mountains, and spiritual serenity"
      packages={packages.uttrakhand}
      galleryImages={galleryImages.slice(0, 6)}
    />
  );
};

export default Uttrakhand;