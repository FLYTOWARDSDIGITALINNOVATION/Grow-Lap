import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaPaperPlane,
  FaCheck,
  FaChevronDown,
  FaQuoteLeft,
  FaBullhorn,
  FaCut,
  FaCamera,
  FaBuilding,
  FaHardHat,
  FaIndustry,
  FaCar,
  FaArrowRight,
} from 'react-icons/fa';
import SEO from '../components/SEO';
import './HomePage.css';
import './DigitalAdvertisingCompanyPage.css';

const CAPABILITIES = [
  {
    icon: <FaBullhorn />,
    title: 'Digital Marketing',
    description:
      'Your customers are searching online every day. Make sure your business has a place where they can find you. We help you connect with people who are interested in what you sell.',
    items: [
      { label: 'Search Engine Optimization (SEO)', to: '/services/digital-marketing/seo' },
      { label: 'Social Media Marketing', to: '/services/digital-marketing/social-media-marketing' },
      { label: 'Meta Ads', to: '/services/digital-marketing/meta-ad' },
      { label: 'Google Ads', to: '/services/digital-marketing/google-ad' },
      { label: 'Email Marketing', to: '/services/digital-marketing/email' },
    ],
  },
  {
    icon: <FaCut />,
    title: 'Editing',
    description:
      'A good design can make your business easier to recognise. We pay attention to the details, colours and layout to give your brand a consistent look across different platforms.',
    items: [
      { label: 'Video Editing', to: '/services/editing/video-editing' },
      { label: 'Reels Editing', to: '/services/editing/reels-editing' },
      { label: 'Logo Design', to: '/services/editing/logo-design' },
      { label: 'Poster Design', to: '/services/editing/poster-design' },
      { label: 'Photo Editing', to: '/services/editing/photo-editing' },
    ],
  },
  {
    icon: <FaCamera />,
    title: 'Professional Shoots',
    description:
      'Customers like to see what they are buying. Clear photos and videos help them get a better idea of your products, workplace and services before they contact you.',
    items: [
      { label: 'DSLR Camera Shoots', to: '/services/shooting/dslr-shoot' },
      { label: 'Product Shoots', to: '/services/shooting/product-shoot' },
      { label: 'Drone Shoots', to: '/services/shooting/drone-shoot' },
      { label: 'Reel Shoots', to: '/services/shooting/reels-shoot' },
      { label: 'Podcast Shoots', to: '/services/shooting/podcast-shoot' },
    ],
  },
];

const WHY_CHOOSE = [
  {
    title: 'All Your Work in One Place',
    text: 'We bring digital marketing, design, editing and professional shoots together under one roof. You can work with our team for all your business needs, from promoting your brand to creating visuals.',
  },
  {
    title: 'Your Ideas Matter to Us',
    text: 'We start by understanding your business, your ideas and your goals. This helps us plan the work around what you need and turn your ideas into something meaningful.',
  },
  {
    title: 'Designs Made for Your Brand',
    text: "We create logos, posters, videos and other designs that reflect your brand's style. Every design is based on your business identity, helping you present your brand to your audience.",
  },
  {
    title: 'A Team You Can Talk To',
    text: 'We believe good work starts with good communication. Our team is here to listen to your ideas, discuss your requirements and keep you updated as your work takes shape.',
  },
  {
    title: 'A Plan That Suits Your Business',
    text: 'We take time to understand your business and its goals before planning our work. Based on your requirements, we bring together the right services to help your business reach more people and build its brand.',
  },
];

const PROCESS_STEPS = [
  {
    step: 'Step 1',
    title: 'Tell Us About Your Business',
    text: 'We start with a conversation about your business, what you sell, the services you provide and what you want to improve.',
  },
  {
    step: 'Step 2',
    title: 'Decide Who You Want to Reach',
    text: 'We discuss the customers you want to bring to your business and where they are most likely to find you.',
  },
  {
    step: 'Step 3',
    title: 'Decide What Needs to Be Done',
    text: 'After understanding your needs, we discuss the work, whether it is SEO, social media, advertising, editing or a photo shoot.',
  },
  {
    step: 'Step 4',
    title: 'We Get to Work',
    text: 'Once we agree on the work, our team starts handling the selected tasks and keeps you updated along the way.',
  },
  {
    step: 'Step 5',
    title: 'Look at the Work and Make Changes',
    text: 'We check the completed work and review advertising results. If something needs to be changed or improved, we discuss it with you.',
  },
];

const INDUSTRIES = [
  {
    num: '01',
    icon: <FaBuilding />,
    title: 'Real Estate',
    text: 'Looking to promote houses, apartments or plots? We help you share property photos, videos and details so people can see what is available and get in touch when they are interested.',
  },
  {
    num: '02',
    icon: <FaHardHat />,
    title: 'Construction',
    text: 'Your projects tell people a lot about your business. Share photos of completed buildings, ongoing projects and the work your team does. This helps potential clients understand your experience and the services you provide.',
  },
  {
    num: '03',
    icon: <FaIndustry />,
    title: 'Manufacturing',
    text: 'Whether you manufacture machinery, equipment or other products, people need to know what you can supply. We help you present your products and explain what your business offers to potential buyers.',
  },
  {
    num: '04',
    icon: <FaCar />,
    title: 'Automobile',
    text: 'Selling cars, bikes, spare parts or accessories? Give customers a better look at what you have available. We help you share product photos, videos offers and service details through online platforms.',
  },
];

const WHY_ADVERTISE = [
  {
    num: '01',
    title: 'Increase Your Brand Awareness',
    text: 'Online ads help more people become familiar with your business, your brand name and what you offer. Regularly showcasing your business helps people recognise your brand.',
  },
  {
    num: '02',
    title: 'Reach Your Target Audience',
    text: 'You can show your ads to people based on their location, interests, age and preferences. This helps you reach an audience that matches your business.',
  },
  {
    num: '03',
    title: 'Showcase Your Products and Services',
    text: 'Share product images, videos, service details and special offers through online ads. It gives people a clear idea of what your business offers.',
  },
  {
    num: '04',
    title: 'Generate Customer Enquiries',
    text: 'Online ads encourage people to take action by calling your business, sending messages or filling out enquiry forms. This helps you connect with potential customers.',
  },
  {
    num: '05',
    title: 'Measure Your Advertising Results',
    text: 'You can track clicks, views, engagement and enquiries from your ads. These results help you understand how your campaigns are performing and plan your advertising accordingly.',
  },
  {
    num: '06',
    title: 'Manage Your Advertising Budget',
    text: 'You can set your daily or campaign budget based on your business needs. This gives you flexibility to plan, monitor and manage your advertising spending.',
  },
];

const REVIEWS = [
  {
    quote:
      'Grow Lap helped us showcase our projects online and generate steady enquiries through targeted ads and clean creatives.',
    author: 'Client Partner',
    role: 'Real Estate & Construction',
  },
  {
    quote:
      'Having shoots, editing, and digital marketing under one roof made our campaigns much faster and more consistent.',
    author: 'Business Owner',
    role: 'Manufacturing',
  },
  {
    quote:
      'Clear communication and practical ad strategies that actually brought relevant local customers to our showroom.',
    author: 'Marketing Lead',
    role: 'Automobile',
  },
];

const FAQS = [
  {
    q: '1. What is a digital advertising company?',
    a: 'A digital advertising company helps you advertise your business on the internet. For example, it can run ads on Google, Facebook and Instagram to show your products or services to potential customers.',
  },
  {
    q: '2. Why should I advertise my business online?',
    a: 'Think about how many people use Google and social media every day. Advertising on these platforms gives your business a chance to reach people who may need what you sell or offer.',
  },
  {
    q: '3. What work can Grow Lap handle for my business?',
    a: 'We handle online marketing, advertising and creative work. This includes SEO, social media, Google Ads, Meta Ads, email marketing, video editing, graphic design, photography and videography.',
  },
  {
    q: '4. Do I need to provide the content and images for Facebook and Instagram ads?',
    a: 'You can share your product details, business information and any photos or videos you already have. If you need new visuals, we can also discuss photo shoots, video shoots and editing.',
  },
  {
    q: '5. What is the starting price for your services?',
    a: 'The price depends on the work you need. Managing social media, running ads and creating videos are different tasks, so the cost can vary. Contact us and tell us what you are looking for. We can discuss the price with you.',
  },
  {
    q: '6. How soon will I get enquiries from my ads?',
    a: 'It is difficult to give an exact time. It depends on what you are advertising, your budget and the people you want to reach. We monitor the campaign and make changes when needed, but enquiries cannot be guaranteed.',
  },
];

const DigitalAdvertisingCompanyPage = () => {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const elements = document.querySelectorAll('.dac-reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="digital-advertising-page" style={{ backgroundColor: 'var(--bg-dark)', color: '#fff' }}>
      <SEO
        title="Digital Advertising Company | Grow Lap"
        description="Grow Lap helps businesses reach more customers through digital advertising, SEO, social media marketing and creative services. Talk to our team today."
        keywords="Digital Advertising Company"
        url="/digital-advertising-company"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': 'https://www.growlap.com/#organization',
                name: 'Grow Lap',
                url: 'https://www.growlap.com/',
              },
              {
                '@type': 'WebSite',
                '@id': 'https://www.growlap.com/#website',
                url: 'https://www.growlap.com/',
                name: 'Grow Lap',
                publisher: { '@id': 'https://www.growlap.com/#organization' },
              },
              {
                '@type': 'WebPage',
                '@id': 'https://www.growlap.com/digital-advertising-company#webpage',
                url: 'https://www.growlap.com/digital-advertising-company',
                name: 'Digital Advertising Company | Grow Lap',
                description:
                  'Grow Lap helps businesses reach more customers through digital advertising, SEO, social media marketing and creative services. Talk to our team today.',
                isPartOf: { '@id': 'https://www.growlap.com/#website' },
                about: { '@id': 'https://www.growlap.com/digital-advertising-company#service' },
              },
              {
                '@type': 'Service',
                '@id': 'https://www.growlap.com/digital-advertising-company#service',
                name: 'Digital Advertising Services',
                serviceType: 'Digital Advertising',
                url: 'https://www.growlap.com/digital-advertising-company',
                provider: { '@id': 'https://www.growlap.com/#organization' },
              },
              {
                '@type': 'FAQPage',
                '@id': 'https://www.growlap.com/digital-advertising-company#faq',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'What is a digital advertising company?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'A digital advertising company helps you advertise your business on the internet. For example, it can run ads on Google, Facebook and Instagram to show your products or services to potential customers.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Why should I advertise my business online?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Think about how many people use Google and social media every day. Advertising on these platforms gives your business a chance to reach people who may need what you sell or offer.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What work can Grow Lap handle for my business?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'We handle online marketing, advertising and creative work. This includes SEO, social media, Google Ads, Meta Ads, email marketing, video editing, graphic design, photography and videography.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Do I need to provide the content and images for Facebook and Instagram ads?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'You can share your product details, business information and any photos or videos you already have. If you need new visuals, we can also discuss photo shoots, video shoots and editing.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What is the starting price for your services?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'The price depends on the work you need. Managing social media, running ads and creating videos are different tasks, so the cost can vary. Contact us and tell us what you are looking for. We can discuss the price with you.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'How soon will I get enquiries from my ads?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'It is difficult to give an exact time. It depends on what you are advertising, your budget and the people you want to reach. We monitor the campaign and make changes when needed, but enquiries cannot be guaranteed.',
                    },
                  },
                ],
              },
            ],
          }),
        }}
      />

      {/* Section 1: Hero / Intro */}
      <section className="section-padding" style={{ paddingTop: '130px', paddingBottom: '5rem' }}>
        <div
          className="container"
          style={{
            maxWidth: '1200px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            alignItems: 'center',
            gap: '2.5rem',
          }}
        >
          <div>
            <h1 className="dac-hero-animate" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 800, lineHeight: 1.2, marginBottom: '1.5rem' }}>
              Digital Advertising Company for Business Growth
            </h1>
            <p className="dac-hero-animate-delay-1" style={{ fontSize: '1.1rem', color: '#ffffff', lineHeight: 1.75, marginBottom: '1.25rem' }}>
              Need more customers for your business? At Grow Lap, we help your business reach more people through online advertising, social media marketing, SEO and business development.
            </p>
            <p className="dac-hero-animate-delay-1" style={{ fontSize: '1.05rem', color: '#ffffff', lineHeight: 1.75, marginBottom: '2rem' }}>
              Every business has its own goals and audience. We take the time to understand your business and what you want to achieve. Based on that, we bring together the right marketing strategies, professional photo and video shoots, and creative editing to showcase your brand, reach more people and generate valuable enquiries.
            </p>
            <Link to="/contact" className="hero-cta-btn dac-hero-animate-delay-2">
              <FaPaperPlane className="hero-btn-icon" /> Talk to Our Team
            </Link>
          </div>

          <div className="dac-hero-animate-delay-1" style={{ display: 'flex', justifyContent: 'center' }}>
            <img
              src="/digital-marketing-hero.png"
              alt="Digital Marketing Services"
              style={{
                width: '100%',
                maxWidth: '560px',
                height: 'auto',
                objectFit: 'contain',
                filter: 'drop-shadow(0 16px 32px rgba(255, 85, 0, 0.2))',
              }}
            />
          </div>
        </div>
      </section>

      {/* Section 2: About Grow Lap */}
      <section className="section-padding dac-reveal" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div
          className="container"
          style={{
            maxWidth: '1200px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            alignItems: 'center',
            gap: '2.5rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img
              src="/build-your-brand.jpg"
              alt="Build Your Brand"
              style={{
                width: '100%',
                maxWidth: '460px',
                height: 'auto',
                borderRadius: '24px',
                border: '1px solid rgba(255, 85, 0, 0.3)',
                boxShadow: '0 20px 45px rgba(0, 0, 0, 0.5)',
                objectFit: 'cover',
              }}
            />
          </div>

          <div style={{ textAlign: 'left' }}>
            <p className="text-accent" style={{ fontWeight: 600, letterSpacing: '1.5px', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              About Grow Lap
            </p>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '1.5rem' }}>
              Helping Businesses Build a Strong Online Presence
            </h2>
            <div style={{ display: 'grid', gap: '1.25rem', color: '#d4d4d8', lineHeight: 1.75, fontSize: '1.03rem' }}>
              <p style={{ margin: 0 }}>
                Every business wants to reach more people and share what makes its products or services special. Connecting with the right audience and building a strong online presence can help your business grow.
              </p>
              <p style={{ margin: 0 }}>
                At Grow Lap we help businesses with their online marketing and creative work. This includes promoting products and services, managing social media, running online ads, improving search visibility, and creating photos and videos for their brand.
              </p>
              <p style={{ margin: 0 }}>
                Whether you are running an established business or just getting started we work with you to find practical ways to promote your business and reach more people.
              </p>
            </div>
            <div style={{ marginTop: '2rem' }}>
              <Link to="/about" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderRadius: '999px', textDecoration: 'none' }}>
                Know More About Us <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Capabilities */}
      <section className="section-padding dac-reveal">
        <div className="container" style={{ maxWidth: '1200px' }}>
          <p className="text-accent" style={{ fontWeight: 600, letterSpacing: '1.5px', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Our Capabilities
          </p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem', maxWidth: '850px' }}>
            We provide digital marketing, editing, and professional shoots to help your business grow.
          </h2>
          <p style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '2.5rem', maxWidth: '760px' }}>
            At Grow Lap, we help you promote your business, create better designs and take professional photos and videos. You can get all these services in one place.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem' }}>
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(180deg, rgba(255, 85, 0, 0.08) 0%, #141417 35%)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '22px',
                  padding: '2rem',
                  boxShadow: '0 16px 36px rgba(0, 0, 0, 0.45)',
                  transition: 'transform 0.3s ease, border-color 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = 'rgba(255, 85, 0, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                }}
              >
                {/* Top orange accent bar */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: 'linear-gradient(90deg, var(--accent-orange), #ff3d00)',
                  }}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '1rem' }}>
                  <div
                    style={{
                      flexShrink: 0,
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, var(--accent-orange), #ff3d00)',
                      boxShadow: '0 6px 16px rgba(255, 85, 0, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                      color: '#ffffff',
                    }}
                  >
                    {cap.icon}
                  </div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                    {cap.title}
                  </h3>
                </div>

                <p style={{ color: '#d4d4d8', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                  {cap.description}
                </p>

                <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)', marginBottom: '1.15rem' }} />

                <p style={{ fontWeight: 700, color: 'var(--accent-orange)', marginBottom: '0.85rem', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  What we offer
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.6rem' }}>
                  {cap.items.map((item) => (
                    <li key={item.label} style={{ listStyle: 'none' }}>
                      <Link
                        to={item.to}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.65rem',
                          color: '#ffffff',
                          fontSize: '0.93rem',
                          textDecoration: 'none',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid rgba(255, 255, 255, 0.05)',
                          borderRadius: '10px',
                          padding: '0.5rem 0.75rem',
                          transition: 'background 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 85, 0, 0.12)';
                          e.currentTarget.style.borderColor = 'rgba(255, 85, 0, 0.45)';
                          e.currentTarget.style.transform = 'translateX(4px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                          e.currentTarget.style.transform = 'translateX(0)';
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                          <FaCheck style={{ color: 'var(--accent-orange)', flexShrink: 0, fontSize: '0.8rem' }} />
                          <span>{item.label}</span>
                        </span>
                        <FaArrowRight style={{ color: 'var(--accent-orange)', fontSize: '0.75rem', opacity: 0.8 }} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Why Businesses Choose Grow Lap */}
      <section className="section-padding dac-reveal" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem' }}>
            Why Businesses Choose Grow Lap
          </h2>
          <p style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '2.5rem', maxWidth: '780px' }}>
            Every business has its own ideas, goals and way of growing. At Grow Lap, we get to know your business, understand your ideas and work with you to bring them to life.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem' }}>
            {WHY_CHOOSE.map((item) => (
              <div
                key={item.title}
                className="dac-card"
                style={{ flex: '1 1 320px', maxWidth: '370px' }}
              >
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--accent-orange)' }}>{item.title}</h3>
                <p style={{ color: '#ffffff', lineHeight: 1.65, margin: 0 }}>{item.text}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <Link to="/contact" className="hero-cta-btn">
              Let&apos;s Work Together
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Our Working Process */}
      <section className="section-padding dac-reveal">
        <div className="container" style={{ maxWidth: '1100px' }}>
          <p className="text-accent" style={{ fontWeight: 600, letterSpacing: '1.5px', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Our Working Process
          </p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem' }}>
            How We Work With Your Business
          </h2>
          <p style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '2.5rem', maxWidth: '760px' }}>
            Before we start any work, we want to know what your business does and what kind of help you are looking for. Here is how we take things forward.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {PROCESS_STEPS.map((item, idx) => {
              const stepNum = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={item.step}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    position: 'relative',
                    transition: 'transform 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(6px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  {/* Right chevron/arrow banner */}
                  <div
                    style={{
                      flex: 1,
                      position: 'relative',
                      background: 'linear-gradient(135deg, rgba(255, 85, 0, 0.22), rgba(20, 20, 23, 0.96))',
                      clipPath: 'polygon(24px 0%, calc(100% - 34px) 0%, 100% 50%, calc(100% - 34px) 100%, 0% 100%)',
                      padding: '1.5rem 3.5rem 1.5rem 2.5rem',
                      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff', margin: '0 0 0.4rem' }}>
                        {item.title}
                      </h3>
                      <p style={{ color: '#e4e4e7', lineHeight: 1.6, margin: 0, fontSize: '0.95rem' }}>
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
            <Link to="/contact" className="hero-cta-btn">
              Get Started with Grow Lap
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: Industries We Work With */}
      <section className="section-padding dac-reveal" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <p className="text-accent" style={{ fontWeight: 600, letterSpacing: '1.5px', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Industries We Work With
          </p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem' }}>
            Digital Advertising for Different Industries
          </h2>
          <p style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '2.5rem', maxWidth: '760px' }}>
            Every business has something different to offer. We work with different industries and help them show their products, projects and services to more people.
          </p>

          <div
            style={{
              position: 'relative',
              maxWidth: '960px',
              margin: '0 auto',
            }}
          >
            {/* Center Website Logo */}
            <div
              className="dac-center-logo"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 10,
                width: '88px',
                height: '88px',
                borderRadius: '50%',
                background: '#141417',
                border: '3px solid var(--accent-orange)',
                boxShadow: '0 0 30px rgba(255, 85, 0, 0.4), 0 8px 24px rgba(0, 0, 0, 0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px',
              }}
            >
              <img
                src="/Grow Lap.webp?v=2"
                alt="Grow Lap Logo"
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
                gap: '1.75rem',
              }}
            >
            {INDUSTRIES.map((ind, idx) => {
              const isRightCol = idx % 2 === 1;
              const isBottomRow = idx >= 2;
              const cornerPos = isBottomRow
                ? isRightCol
                  ? { top: 0, left: 0, borderBottomRightRadius: '100%' }
                  : { top: 0, right: 0, borderBottomLeftRadius: '100%' }
                : isRightCol
                  ? { bottom: 0, left: 0, borderTopRightRadius: '100%' }
                  : { bottom: 0, right: 0, borderTopLeftRadius: '100%' };

              const badgeInnerPos = isBottomRow
                ? isRightCol
                  ? { top: '24px', left: '28px' }
                  : { top: '24px', right: '28px' }
                : isRightCol
                  ? { bottom: '24px', left: '28px' }
                  : { bottom: '24px', right: '28px' };

              return (
                <div
                  key={ind.num}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    background: '#141417',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '36px',
                    padding: '2.25rem',
                    minHeight: '300px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: isBottomRow ? 'flex-end' : 'flex-start',
                    textAlign: 'left',
                    boxShadow: '0 20px 45px rgba(0, 0, 0, 0.45)',
                    transition: 'transform 0.3s ease, border-color 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = 'rgba(255, 85, 0, 0.45)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  }}
                >
                  {/* Inner-corner quarter-circle accent */}
                  <div
                    style={{
                      position: 'absolute',
                      width: '155px',
                      height: '155px',
                      background: 'linear-gradient(135deg, var(--accent-orange), #ff3d00)',
                      boxShadow: '0 0 30px rgba(255, 85, 0, 0.25)',
                      pointerEvents: 'none',
                      ...cornerPos,
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        color: '#ffffff',
                        lineHeight: 1.1,
                        ...badgeInnerPos,
                      }}
                    >
                      <span style={{ fontSize: '1.15rem', marginBottom: '4px', opacity: 0.95 }}>
                        {ind.icon}
                      </span>
                      <span style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-0.5px' }}>
                        {ind.num}
                      </span>
                    </div>
                  </div>

                  {/* Card content */}
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      maxWidth: '72%',
                      marginLeft: isRightCol ? 'auto' : 0,
                      marginRight: isRightCol ? 0 : 'auto',
                    }}
                  >
                    <h3
                      style={{
                        fontSize: '1.3rem',
                        fontWeight: 800,
                        color: '#ffffff',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        marginBottom: '0.6rem',
                      }}
                    >
                      {ind.title}
                    </h3>
                    <div
                      style={{
                        height: '2px',
                        width: '100%',
                        background: 'rgba(255, 85, 0, 0.5)',
                        marginBottom: '0.85rem',
                      }}
                    />
                    <p style={{ color: '#ffffff', lineHeight: 1.65, fontSize: '0.95rem', margin: 0 }}>
                      {ind.text}
                    </p>
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Why Advertise Online? */}
      <section className="section-padding dac-reveal">
        <div className="container" style={{ maxWidth: '1200px' }}>
          <p className="text-accent" style={{ fontWeight: 600, letterSpacing: '1.5px', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Why Advertise Online?
          </p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem' }}>
            Help More People Find Your Business
          </h2>
          <p style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '2.5rem', maxWidth: '820px' }}>
            Online advertising gives your business a way to showcase your products and services, connect with potential customers and share what makes your business special. It helps you bring your business in front of people and turn their interest into enquiries.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
            {WHY_ADVERTISE.map((item, idx) => {
              const isMiddleCol = idx % 3 === 1;
              const whyIcons = [<FaBullhorn />, <FaPaperPlane />, <FaCamera />, <FaCheck />, <FaCut />, <FaIndustry />];
              const whyIcon = whyIcons[idx % whyIcons.length];
              return (
                <div
                  key={item.num}
                  style={{
                    position: 'relative',
                    marginTop: isMiddleCol ? '2.25rem' : '0',
                    background: 'rgba(255, 85, 0, 0.1)',
                    border: '1px solid rgba(255, 85, 0, 0.35)',
                    borderRadius: '22px',
                    padding: '10px',
                    boxShadow: '0 16px 36px rgba(0, 0, 0, 0.45)',
                    transition: 'transform 0.3s ease, border-color 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.borderColor = 'rgba(255, 85, 0, 0.7)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'rgba(255, 85, 0, 0.35)';
                  }}
                >
                  {/* Inner dark card */}
                  <div
                    style={{
                      background: '#141417',
                      borderRadius: '16px',
                      padding: '1.5rem',
                      height: '100%',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.85rem', marginBottom: '0.9rem' }}>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#ffffff', margin: 0, lineHeight: 1.3 }}>
                        {item.title}
                      </h3>
                      <div
                        style={{
                          flexShrink: 0,
                          width: '40px',
                          height: '40px',
                          borderRadius: '10px',
                          background: 'linear-gradient(135deg, var(--accent-orange), #ff3d00)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#ffffff',
                          fontSize: '1.1rem',
                          boxShadow: '0 4px 12px rgba(255, 85, 0, 0.35)',
                        }}
                      >
                        {whyIcon}
                      </div>
                    </div>
                    <p style={{ color: '#e4e4e7', lineHeight: 1.65, fontSize: '0.95rem', margin: 0 }}>
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Client Review */}
      <section className="testimonials-process-section section-padding">
        <div className="container">
          <div className="section-header text-center">
            <p className="section-subtitle text-accent">CLIENT FEEDBACK</p>
            <h2 className="section-title">What They Say</h2>
            <div className="section-line"></div>
          </div>

          <div className="testimonials-process-container">
            <div className="testimonials-process-line"></div>
            <div className="testimonials-process-line-diagonal">
              <FaPaperPlane className="testimonials-process-arrow" />
            </div>

            <div className="testimonials-process-grid">
              {[
                {
                  name: "Eve’s Era",
                  role: "",
                  content:
                    "Working with Grow Lap has been a great experience. Their creative shoots, video editing, and Instagram marketing have helped us present our brand in a fresh and engaging way. Now they also handle our SEO to improve our online visibility. We love their creative ideas, ongoing support and dedication!",
                  image: '/eves-era-logo.jpg',
                },
                {
                  name: "EToSM Technology",
                  role: "",
                  content:
                    "Grow Lap helped us with our website design and SEO. Their team understood our requirements and worked with us to improve our website and online presence. We appreciate their clear communication and support.",
                  image: '/etosm-logo.webp',
                },
                {
                  name: "High Grip Socks",
                  role: "",
                  content:
                    "We were looking for support with our digital marketing, and Grow Lap has been a helpful partner. Their team brings fresh ideas and helps us showcase our brand online. It's been a positive experience working with them.",
                  image: '/highgrip-logo.png',
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className={`testimonials-process-card ${index % 2 !== 0 ? 'card-down' : ''}`}
                >
                  <div className="testimonials-step-number">
                    <FaQuoteLeft />
                  </div>
                  <p className="testimonials-card-desc">"{testimonial.content}"</p>

                  <div className="testimonials-author">
                    <img src={testimonial.image} alt={testimonial.name} className="author-image" />
                    <div>
                      <span className="author-name">{testimonial.name}</span>
                      {testimonial.role && <p>{testimonial.role}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Frequently Asked Questions */}
      <section className="section-padding dac-reveal">
        <div className="container" style={{ maxWidth: '960px' }}>
          <p className="text-accent" style={{ fontWeight: 600, letterSpacing: '1.5px', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Frequently Asked Questions
          </p>
          <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '1rem' }}>
            Want to Know More About Grow Lap?
          </h2>
          <p style={{ color: '#ffffff', fontSize: '1.05rem', marginBottom: '2rem' }}>
            Before choosing a company to handle your advertising, you may want to know a little more about the work, services and costs. Here are some common questions.
          </p>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="dac-card dac-faq-card"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                    <h3 style={{ fontSize: '1.08rem', fontWeight: 700, margin: 0 }}>{faq.q}</h3>
                    <FaChevronDown
                      style={{
                        color: 'var(--accent-orange)',
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0,
                      }}
                    />
                  </div>
                  {isOpen && (
                    <p className="dac-faq-answer" style={{ color: '#ffffff', lineHeight: 1.7, marginTop: '0.9rem', marginBottom: 0 }}>
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding" style={{ paddingTop: '2rem', paddingBottom: '5rem' }}>
        <div className="container" style={{ maxWidth: '520px' }}>
          <div
            style={{
              background: '#141417',
              border: '1px solid rgba(255, 85, 0, 0.35)',
              borderRadius: '24px',
              overflow: 'hidden',
              textAlign: 'center',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55)',
            }}
          >
            {/* Top header with paper-plane icon */}
            <div
              style={{
                position: 'relative',
                background: '#141417',
                padding: '3rem 2rem 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <FaPaperPlane
                style={{
                  fontSize: '4.25rem',
                  color: 'var(--accent-orange)',
                  filter: 'drop-shadow(0 10px 24px rgba(255, 85, 0, 0.45))',
                }}
              />
              {/* Curved wave divider */}
              <svg
                viewBox="0 0 500 50"
                preserveAspectRatio="none"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: '100%',
                  height: '36px',
                  display: 'block',
                }}
              >
                <path
                  d="M0,25 C120,55 380,-5 500,25 L500,50 L0,50 Z"
                  fill="#141417"
                />
              </svg>
            </div>

            {/* Bottom card body */}
            <div style={{ padding: '1.25rem 2.25rem 2.75rem' }}>
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.1rem)', fontWeight: 800, color: '#ffffff', marginBottom: '0.85rem' }}>
                Your Next Big Move Starts Here!
              </h2>
              <p style={{ color: '#d4d4d8', fontSize: '1.02rem', lineHeight: 1.65, maxWidth: '420px', margin: '0 auto 2rem' }}>
                Have a business goal in mind? Let&apos;s turn your ideas into action and make your brand stand out.
              </p>
              <Link to="/contact" className="hero-cta-btn">
                Let&apos;s Get Started!
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DigitalAdvertisingCompanyPage;
