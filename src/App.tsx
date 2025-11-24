import React from 'react';
import { Navbar } from './components/Navbar';
import { TransformationEngine } from './components/TransformationEngine';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-100/50 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
                Transform Documents with <span className="text-indigo-600">Intelligent AI</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Convert, summarize, translate, and enhance your documents instantly. 
                Experience the next generation of document processing powered by advanced machine learning.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative z-10"
          >
            <TransformationEngine />
          </motion.div>
        </div>
      </section>

      <Features />
      
      {/* CTA Section */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to streamline your workflow?</h2>
          <p className="text-indigo-100 text-lg mb-8">
            Join thousands of professionals using DocuMorph to handle their document needs efficiently.
          </p>
          <button className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors shadow-lg">
            Get Started for Free
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
