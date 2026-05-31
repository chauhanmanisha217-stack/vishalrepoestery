import React from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import { stats, whyChooseUs, testimonials } from '../mockData';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { BadgeCheck, Package, FileText, Users, Shield, Headphones, Target, Eye, Award, Star, ArrowRight } from 'lucide-react';

const iconMap = {
  BadgeCheck,
  Package,
  FileText,
  Users,
  Shield,
  HeadphonesIcon: Headphones
};

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="https://images.unsplash.com/photo-1508904635850-d986b19765d0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHw0fHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85"
        title="About Pick My Trips"
        subtitle="Creating Unforgettable Travel Experiences Across India Since 2015"
        primaryButtonText="View Packages"
        secondaryButtonText="Contact Us"
        onPrimaryClick={() => navigate('/')}
        onSecondaryClick={() => navigate('/contact')}
      />

      {/* Company Introduction */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Who <span className="text-[#0F4C81]">We Are</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Pick My Trips is India's leading travel company specializing in customized tour packages across the most beautiful destinations. With over 8 years of experience, we've helped more than 5000+ travelers explore the incredible diversity of India.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#4DA8DA] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Our Mission</h3>
                  <p className="text-slate-600">
                    To make travel accessible, affordable, and memorable for every Indian explorer
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#4DA8DA] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Our Vision</h3>
                  <p className="text-slate-600">
                    To be India's most trusted and loved travel companion for every journey
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-all group">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#4DA8DA] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Our Values</h3>
                  <p className="text-slate-600">
                    Excellence, integrity, customer satisfaction, and sustainable tourism
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gradient-to-br from-[#0F4C81] to-[#4DA8DA]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-gray-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Why Choose <span className="text-[#0F4C81]">Us</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We go beyond just booking trips - we create experiences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((feature, index) => {
              const IconComponent = iconMap[feature.icon];
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all group">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 mb-6 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#4DA8DA] flex items-center justify-center group-hover:scale-110 transition-transform">
                      {IconComponent && <IconComponent className="w-7 h-7 text-white" />}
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

      {/* Team Showcase */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Meet Our <span className="text-[#0F4C81]">Team</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Passionate travel experts dedicated to making your journey memorable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Rajesh Kumar', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85' },
              { name: 'Priya Sharma', role: 'Travel Director', image: 'https://images.unsplash.com/photo-1508904635850-d986b19765d0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHw0fHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85' },
              { name: 'Vikram Singh', role: 'Operations Head', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHx0cmF2ZWwlMjB0ZWFtfGVufDB8fHx8MTc4MDIyOTI0NHww&ixlib=rb-4.1.0&q=85' }
            ].map((member, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden group">
                <div className="h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                  <p className="text-[#0F4C81] font-medium">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              What Travelers <span className="text-[#0F4C81]">Say</span>
            </h2>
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
            Start Your Journey With Us
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Let's create unforgettable memories together
          </p>
          <Button
            size="lg"
            className="bg-[#F4B400] hover:bg-[#F4B400]/90 text-slate-900 font-semibold px-12 py-6 text-lg group"
            onClick={() => navigate('/contact')}
          >
            Contact Us
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;