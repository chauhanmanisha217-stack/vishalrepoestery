import React from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import DestinationCard from '../components/DestinationCard';
import { destinations, stats, whyChooseUs, testimonials } from '../mockData';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { BadgeCheck, Package, FileText, Users, Shield, Headphones, Star, ArrowRight } from 'lucide-react';

const iconMap = {
  BadgeCheck,
  Package,
  FileText,
  Users,
  Shield,
  HeadphonesIcon: Headphones
};

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="https://images.unsplash.com/photo-1619796696652-a29a854f21a0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwxfHxpbmRpYSUyMG1vdW50YWluc3xlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85"
        title="Explore India Like Never Before"
        subtitle="Discover Himachal, Leh Ladakh, Spiti, Kashmir, Goa, Kerala, Rajasthan and more with customized travel experiences."
        primaryButtonText="Explore Packages"
        secondaryButtonText="Contact Us"
        onPrimaryClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
        onSecondaryClick={() => navigate('/contact')}
        showStats={true}
        stats={stats}
      />

      {/* Popular Destinations Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Popular <span className="text-[#0F4C81]">Destinations</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore India's most breathtaking destinations with our carefully curated travel packages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {destinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Why Choose <span className="text-[#0F4C81]">Pick My Trips</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We make your travel dreams come true with personalized service and unbeatable experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((feature, index) => {
              const IconComponent = iconMap[feature.icon];
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#4DA8DA] flex items-center justify-center group-hover:scale-110 transition-transform">
                      {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              What Our <span className="text-[#0F4C81]">Travelers Say</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Real experiences from real travelers who trusted us with their journeys
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-0 shadow-lg hover:shadow-xl transition-all">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                      <p className="text-sm text-slate-500">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="flex space-x-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F4B400] text-[#F4B400]" />
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {testimonial.review}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Travel <span className="text-[#0F4C81]">Gallery</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Glimpses of incredible moments captured during our journeys
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              'https://images.unsplash.com/photo-1564507592333-c60657eea523?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwyfHx0YWolMjBtYWhhbHxlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85',
              'https://images.unsplash.com/photo-1548013146-72479768bada?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzNDR8MHwxfHNlYXJjaHwzfHx0YWolMjBtYWhhbHxlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85',
              'https://images.unsplash.com/photo-1551632811-561732d1e306?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjB0cmVra2luZ3xlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85',
              'https://images.unsplash.com/photo-1568454537842-d933259bb258?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHw0fHxoaWtpbmclMjB0cmVra2luZ3xlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85',
              'https://images.unsplash.com/photo-1619796696652-a29a854f21a0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwxfHxpbmRpYSUyMG1vdW50YWluc3xlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85',
              'https://images.unsplash.com/photo-1607836046730-3317bd58a31b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwyfHxpbmRpYSUyMG1vdW50YWluc3xlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85'
            ].map((img, index) => (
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

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1551632811-561732d1e306?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NDh8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjB0cmVra2luZ3xlbnwwfHx8fDE3ODAyMjkyNDR8MA&ixlib=rb-4.1.0&q=85)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C81]/90 to-slate-900/90" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready For Your Next Adventure?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Let us help you create memories that will last a lifetime
          </p>
          <Button
            size="lg"
            className="bg-[#F4B400] hover:bg-[#F4B400]/90 text-slate-900 font-semibold px-12 py-6 text-lg group"
            onClick={() => navigate('/contact')}
          >
            Plan My Trip
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;