import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import PackageCard from '../components/PackageCard';
import { Button } from '../components/ui/button';
import { ArrowRight } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const DestinationTemplate = ({ 
  heroImage, 
  title, 
  subtitle, 
  packages, 
  galleryImages 
}) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleBookPackage = (pkg) => {
    toast({
      title: "Package Selected!",
      description: `You selected ${pkg.name}. Redirecting to contact...`,
    });
    setTimeout(() => navigate('/contact'), 1500);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection
        backgroundImage={heroImage}
        title={title}
        subtitle={subtitle}
        primaryButtonText="View Packages"
        secondaryButtonText="Contact Us"
        onPrimaryClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
        onSecondaryClick={() => navigate('/contact')}
      />

      {/* Packages Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Tour <span className="text-[#0F4C81]">Packages</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Choose from our carefully curated packages designed for an unforgettable experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <PackageCard 
                key={pkg.id} 
                packageData={pkg} 
                onBook={handleBookPackage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      {galleryImages && galleryImages.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Photo <span className="text-[#0F4C81]">Gallery</span>
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Explore the beauty through our lens
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {galleryImages.map((img, index) => (
                <div key={index} className="relative h-64 overflow-hidden rounded-lg group cursor-pointer">
                  <img
                    src={img}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/30 transition-all" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroImage})`
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C81]/90 to-slate-900/90" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready To Book Your Trip?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Contact us now and let's plan your perfect getaway
          </p>
          <Button
            size="lg"
            className="bg-[#F4B400] hover:bg-[#F4B400]/90 text-slate-900 font-semibold px-12 py-6 text-lg group"
            onClick={() => navigate('/contact')}
          >
            Book Now
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default DestinationTemplate;
