import React from 'react';
import Head from 'next/head';
import HeroSection from '../components/sections/HeroSection';
import PhilosophySection from '../components/sections/PhilosophySection';
import ProgramsSection from '../components/sections/ProgramsSection';
import LocationSection from '../components/sections/LocationSection';
import Footer from '../components/sections/Footer';

export default function HexisFitnessWebsite() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Hexis Fitness',
    image: 'https://hexis.fitness/logo.png',
    description: 'Personal training in Singapore specializing in sustainable fat loss and health optimization',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Clarke Quay – The Central',
      addressLocality: 'Singapore'
    },
    telephone: '+65-8727-2450',
    email: 'wayne.nonis12@gmail.com',
    url: 'https://hexis.fitness',
    priceRange: '$$'
  };

  return (
    <>
      <Head>
        <title>Hexis Fitness - Personal Training Singapore | Fat Loss & Health Coaching</title>
        <meta
          name="description"
          content="Professional personal training in Singapore. Specialized fat loss programs, health optimization, and private coaching at Clarke Quay. FISAF certified trainer since 2002."
        />
        <meta name="keywords" content="personal training Singapore, fat loss, health coaching, private trainer, fitness" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Hexis Fitness - Personal Training Singapore" />
        <meta
          property="og:description"
          content="Sustainable fat loss and health optimization through personalized coaching. Private training studio at Clarke Quay."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://hexis.fitness" />
        <meta property="og:image" content="https://hexis.fitness/og-image.png" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>

      <div className="min-h-screen bg-white text-slate-900">
        <HeroSection />
        <PhilosophySection />
        <ProgramsSection />
        <LocationSection />
        <Footer />
      </div>
    </>
  );
}
