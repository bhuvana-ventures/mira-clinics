import React from 'react';

interface Service {
  name: string;
  description: string;
  icon?: string;
}

interface ServicesSectionProps {
  title: string;
  services: Service[];
}

const ServicesSection: React.FC<ServicesSectionProps> = ({ title, services }) => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-blue-900 sm:text-4xl mb-12">
          {title}
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div 
              key={service.name + index}
              className="group p-8 bg-white rounded-3xl shadow-sm hover:shadow-xl border border-blue-100 transition-all duration-300 transform hover:-u-translate-y-2 flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:bg-blue-100 transition-colors duration-300">
                {service.icon || '🏥'}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.name}
              </h3>
              <p className="text-gray-600 leading-relaxed text-center">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
