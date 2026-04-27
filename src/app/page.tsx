"use client";

import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import AppointmentForm from '@/components/AppointmentForm';

const servicesData = [
  { name: "Piles Treatment", description: "Advanced and painless treatment options", icon: "🩺" },
  { name: "Hernia Surgery", description: "Safe and modern surgical care", icon: "🏥" },
  { name: "Constipation Care", description: "Effective digestive health solutions", icon: "💊" }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection 
        title="Advanced Care for Piles & Hernia"
        subtitle="Consult with experienced specialists and get back to your life with our minimally invasive treatments. We provide comprehensive healthcare solutions tailored to your needs."
        buttonText="Book Appointment"
        onButtonClick={() => console.log('Appointment booking clicked')}
      />

      <ServicesSection 
        title="Our Treatments"
        services={servicesData}
      />

      <section className="py-20 bg-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AppointmentForm />
        </div>
      </section>
      
      {/* Additional sections can go here */}
    </main>
  );
}
