import React from 'react';
import DestinationTemplate from './DestinationTemplate';
import { packages, galleryImages } from '../mockData';

const Spiti = () => {
  return (
    <DestinationTemplate
      heroImage="https://images.unsplash.com/photo-1617159156637-dfb8655c9f95?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MTN8MHwxfHNlYXJjaHwzfHxzcGl0aSUyMHZhbGxleXxlbnwwfHx8fDE3ODAyMjkxOTB8MA&ixlib=rb-4.1.0&q=85"
      title="Experience The Cold Desert Of Spiti Valley"
      subtitle="Explore ancient monasteries, pristine landscapes, and unique culture of the Himalayas"
      packages={packages.spiti}
      galleryImages={galleryImages.slice(0, 6)}
    />
  );
};

export default Spiti;