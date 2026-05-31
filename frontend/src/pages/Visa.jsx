import React from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import { visaServices } from '../mockData';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Plane, Briefcase, GraduationCap, FileCheck, CheckCircle, ArrowRight } from 'lucide-react';

const iconMap = {
  Plane,
  Briefcase,
  GraduationCap,
  FileCheck
};

const Visa = () => {
  const navigate = useNavigate();

  const visaProcess = [
    { step: '1', title: 'Consultation', description: 'Free consultation to understand your visa requirements' },
    { step: '2', title: 'Documentation', description: 'We help you gather and prepare all necessary documents' },
    { step: '3', title: 'Application', description: 'Complete application form filling and submission' },
    { step: '4', title: 'Tracking', description: 'Track your visa application status with us' },
    { step: '5', title: 'Approval', description: 'Receive your visa and start planning your trip' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection
        backgroundImage="https://images.unsplash.com/photo-1454496406107-dc34337da8d6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHwzfHxwYXNzcG9ydCUyMHZpc2F8ZW58MHx8fHwxNzgwMjI5MjQ0fDA&ixlib=rb-4.1.0&q=85"
        title="Visa Assistance Services"
        subtitle="Complete visa support and documentation help for all major countries"
        primaryButtonText="Get Started"
        secondaryButtonText="Contact Us"
        onPrimaryClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
        onSecondaryClick={() => navigate('/contact')}
      />

      {/* Visa Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Our Visa <span className="text-[#0F4C81]">Services</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We provide comprehensive visa assistance for tourist, business, student, and work visas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {visaServices.map((service, index) => {
              const IconComponent = iconMap[service.icon];
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all group">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 mb-6 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#4DA8DA] flex items-center justify-center group-hover:scale-110 transition-transform">
                      {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    {service.countries && (
                      <div className="flex flex-wrap gap-2">
                        {service.countries.map((country, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-100 text-slate-700 text-sm rounded-full"
                          >
                            {country}
                          </span>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visa Process */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Our Visa <span className="text-[#0F4C81]">Process</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Simple and transparent visa application process
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {visaProcess.map((process, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-[#0F4C81] to-[#4DA8DA] flex items-center justify-center text-white text-2xl font-bold group-hover:scale-110 transition-transform">
                    {process.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      {process.title}
                    </h3>
                    <p className="text-slate-600 text-lg">
                      {process.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Countries Supported */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Countries We <span className="text-[#0F4C81]">Support</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Visa assistance for major countries worldwide
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {[
              'USA', 'UK', 'Canada', 'Australia', 'Germany', 'France',
              'Singapore', 'Dubai', 'Japan', 'China', 'Italy', 'Spain',
              'New Zealand', 'Switzerland', 'Netherlands', 'Sweden', 'Norway', 'Thailand'
            ].map((country, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <p className="font-semibold text-slate-900">{country}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us for Visa */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Why Choose <span className="text-[#0F4C81]">Us</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { title: 'Expert Guidance', description: 'Professional visa consultants with years of experience' },
              { title: 'High Success Rate', description: '98% visa approval rate across all categories' },
              { title: 'Fast Processing', description: 'Quick turnaround time for all visa applications' },
              { title: 'Complete Support', description: '24/7 assistance throughout the visa process' }
            ].map((item, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all group">
                <CardContent className="p-8 text-center">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 text-[#0F4C81] group-hover:scale-110 transition-transform" />
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-600">
                    {item.description}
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
            backgroundImage: 'url(https://images.unsplash.com/photo-1553697388-94e804e2f0f6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA3MDB8MHwxfHNlYXJjaHw0fHxwYXNzcG9ydCUyMHZpc2F8ZW58MHx8fHwxNzgwMjI5MjQ0fDA&ixlib=rb-4.1.0&q=85)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F4C81]/90 to-slate-900/90" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready To Apply For Your Visa?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Let our experts guide you through the visa application process
          </p>
          <Button
            size="lg"
            className="bg-[#F4B400] hover:bg-[#F4B400]/90 text-slate-900 font-semibold px-12 py-6 text-lg group"
            onClick={() => navigate('/contact')}
          >
            Get Visa Assistance
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Visa;