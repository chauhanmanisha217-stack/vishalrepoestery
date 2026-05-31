import React from 'react';
import DestinationTemplate from './DestinationTemplate';
import { packages, galleryImages } from '../mockData';

const Leh = () => {
  return (
    <DestinationTemplate
      heroImage="https://images.unsplash.com/photo-1619837374214-f5b9eb80876d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwyfHxsZWglMjBsYWRha2h8ZW58MHx8fHwxNzgwMjI5MTkwfDA&ixlib=rb-4.1.0&q=85"
      title="Discover The Majesty Of Leh Ladakh"
      subtitle="Journey through the world's highest motorable roads and breathtaking landscapes"
      packages={packages.leh}
      galleryImages={galleryImages.slice(0, 6)}
    />
  );
};

export default Leh;