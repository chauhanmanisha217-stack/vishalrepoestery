import React from 'react';
import DestinationTemplate from './DestinationTemplate';
import { packages, galleryImages } from '../mockData';

const Himachal = () => {
  return (
    <DestinationTemplate
      heroImage="https://images.unsplash.com/photo-1621617249658-f7541ef42a93?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxoaW1hbGF5YXMlMjBtb3VudGFpbnN8ZW58MHx8fHwxNzgwMjI5MTkwfDA&ixlib=rb-4.1.0&q=85"
      title="Explore The Beauty Of Himachal Pradesh"
      subtitle="Experience the majestic mountains, serene valleys, and adventurous trails of Himachal"
      packages={packages.himachal}
      galleryImages={galleryImages.slice(0, 6)}
    />
  );
};

export default Himachal;