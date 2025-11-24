import React from 'react';
import { Zap, Shield, Globe2, Cpu } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Processing",
    description: "Transform documents in seconds using our optimized cloud infrastructure."
  },
  {
    icon: Cpu,
    title: "AI-Powered Accuracy",
    description: "Leveraging state-of-the-art LLMs to understand context and preserve formatting."
  },
  {
    icon: Shield,
    title: "Enterprise Grade Security",
    description: "Your data is encrypted at rest and in transit. We delete files automatically after 24h."
  },
  {
    icon: Globe2,
    title: "Multi-Language Support",
    description: "Seamlessly translate and preserve layout across 50+ languages instantly."
  }
];

export const Features = () => {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Why Choose DocuMorph?</h2>
          <p className="mt-4 text-lg text-gray-600">
            We don't just convert files; we understand them. Our engine preserves the soul of your documents while changing their body.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
