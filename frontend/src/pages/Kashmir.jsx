import React from 'react';
import DestinationTemplate from './DestinationTemplate';
import { packages, galleryImages } from '../mockData';

const Kashmir = () => {
  return (
    <DestinationTemplate
      heroImage="https://images.unsplash.com/photo-1614591276564-7b3e69347a48?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxrYXNobWlyJTIwZGFsJTIwbGFrZXxlbnwwfHx8fDE3ODAyMjkxOTB8MA&ixlib=rb-4.1.0&q=85"
      title="Discover Paradise On Earth - Kashmir"
      subtitle="Experience the stunning beauty of Dal Lake, Gulmarg, and the magnificent Himalayas"
      packages={packages.kashmir}
      galleryImages={galleryImages.slice(0, 6)}
    />
  );
};

export default Kashmir;