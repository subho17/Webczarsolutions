export interface ServiceFaqItem {
  id: number;
  q: string;
  a: string;
  category?: "Overview" | "Digital Marketing & SEO" | "Web & Software" | "Cloud & Messaging";
}

export const SERVICES_FAQS: ServiceFaqItem[] = [
  {
    id: 1,
    category: "Overview",
    q: "What services does Webczar Solutions offer?",
    a: "Webczar Solutions is a full-service IT company, digital marketing agency, and branding agency based in Mohali, Punjab. We offer comprehensive digital solutions, including website development, eCommerce website development, custom software development, mobile application development, SEO, social media marketing, Google Ads, branding, IVR solutions, bulk SMS, bulk WhatsApp marketing, and RCS messaging solutions. We help businesses establish, promote, and grow their digital presence.",
  },
  {
    id: 2,
    category: "Digital Marketing & SEO",
    q: "Which is the best digital marketing agency in Mohali?",
    a: "Webczar Solutions provides professional digital marketing services in Mohali, Chandigarh, Panchkula, Zirakpur, and across India. Our services include SEO, Google Ads, Meta Ads, social media management, lead generation, WhatsApp marketing, and online reputation management. We create customized digital marketing strategies to help businesses generate quality leads, increase brand awareness, and achieve measurable business growth.",
  },
  {
    id: 3,
    category: "Digital Marketing & SEO",
    q: "Does Webczar Solutions provide SEO services to improve Google rankings?",
    a: "Yes, Webczar Solutions provides professional SEO services to improve your website's visibility on Google and other search engines. Our SEO services include keyword research, on-page SEO, technical SEO, off-page SEO, local SEO, content optimization, website speed optimization, and Google Business Profile optimization. Our goal is to improve organic traffic, keyword rankings, and relevant business inquiries.",
  },
  {
    id: 4,
    category: "Web & Software",
    q: "Do you provide professional website design and development services in Mohali?",
    a: "Yes, Webczar Solutions specializes in professional website design and development services in Mohali. We develop responsive, mobile-friendly, SEO-friendly, and user-friendly websites for startups, small businesses, corporates, and enterprises. Our solutions include business websites, corporate websites, WordPress websites, custom Next.js/React websites, landing pages, and dynamic web applications.",
  },
  {
    id: 5,
    category: "Web & Software",
    q: "Can you develop custom eCommerce websites and online shopping applications?",
    a: "Yes, Webczar Solutions develops customized eCommerce websites and online shopping applications to help businesses sell products and services online. Our eCommerce solutions include product catalogs, shopping carts, payment gateway integration, order management, inventory management, customer accounts, shipping integration, and admin dashboards. We build scalable eCommerce platforms tailored to your business requirements.",
  },
  {
    id: 6,
    category: "Web & Software",
    q: "Does Webczar Solutions develop custom software and business management applications?",
    a: "Yes, Webczar Solutions provides custom software development services for businesses looking to automate their operations and improve productivity. We develop CRM software, ERP solutions, inventory management systems, billing software, booking applications, employee management systems, and customized web-based business applications. Our software solutions are designed according to individual business workflows and requirements.",
  },
  {
    id: 7,
    category: "Cloud & Messaging",
    q: "What is an IVR solution, and how can it help my business?",
    a: "An Interactive Voice Response (IVR) solution is an automated telephone system that interacts with callers through voice instructions and keypad inputs. Webczar Solutions provides IVR solutions for businesses to automate incoming calls, manage customer inquiries, route calls to different departments, provide automated information, and improve customer support. IVR systems help businesses manage high call volumes efficiently.",
  },
  {
    id: 8,
    category: "Cloud & Messaging",
    q: "Does Webczar Solutions provide bulk SMS marketing services in India?",
    a: "Yes, Webczar Solutions provides bulk SMS services in India for promotional campaigns, transactional notifications, OTP messages, appointment reminders, payment alerts, and customer updates. Our bulk SMS solutions help businesses communicate with thousands of customers through a reliable messaging platform. We also assist businesses with SMS campaign management and delivery reporting, subject to applicable telecom regulations.",
  },
  {
    id: 9,
    category: "Cloud & Messaging",
    q: "Can I send bulk WhatsApp messages to my customers for marketing?",
    a: "Yes, Webczar Solutions provides official WhatsApp Business Platform solutions for businesses looking to connect with customers through WhatsApp. Our services include approved WhatsApp marketing campaigns, promotional notifications, customer engagement, automated messaging, reminders, and business communication. We help businesses streamline customer interactions using compliant WhatsApp messaging solutions.",
  },
  {
    id: 10,
    category: "Cloud & Messaging",
    q: "What is RCS messaging, and how is it better than traditional SMS?",
    a: "RCS (Rich Communication Services) is an advanced messaging technology that enables businesses to send interactive and branded messages with images, videos, action buttons, and rich multimedia content. Unlike traditional SMS, RCS provides a verified sender identity and an engaging customer experience. Webczar Solutions offers bulk RCS messaging solutions for promotional campaigns, customer engagement, product promotions, and business notifications, subject to device, network, and platform support.",
  },
  {
    id: 11,
    category: "Overview",
    q: "Does Webczar Solutions provide branding and graphic design services?",
    a: "Yes, Webczar Solutions offers professional branding and creative design services to help businesses build a strong and consistent brand identity. Our services include logo design, brand identity development, corporate presentations, brochures, flyers, social media creatives, product catalogs, packaging design, and digital advertising creatives. We help businesses establish a recognizable and professional brand image.",
  },
  {
    id: 12,
    category: "Digital Marketing & SEO",
    q: "Do you provide Google Ads and Facebook & Instagram advertising services?",
    a: "Yes, Webczar Solutions provides performance-driven Google Ads and Meta Ads management services, including Facebook and Instagram advertising. Our services include campaign planning, audience targeting, creative development, lead generation campaigns, remarketing, conversion tracking, and campaign optimization. We help businesses reach potential customers and generate high-ROI business inquiries through paid digital advertising.",
  },
  {
    id: 13,
    category: "Overview",
    q: "Does Webczar Solutions offer digital marketing and IT services outside Mohali?",
    a: "Yes, although Webczar Solutions is headquartered at Unit 51, Level 2, Kalkat Bhawan, Airport Rd, Aerocity/C, Mohali, Punjab, we serve clients across Chandigarh, Panchkula, Zirakpur, Dera Bassi, Kharar, New Chandigarh, and across India and globally. We also provide remote IT development, software solutions, website development, and digital marketing services to businesses operating across the US, UK, Canada, Australia, and the Middle East.",
  },
  {
    id: 14,
    category: "Overview",
    q: "How much does website development or digital marketing cost?",
    a: "The cost of website development, software development, and digital marketing depends on your business requirements, project complexity, features, technology stack, and campaign scope. At Webczar Solutions, we offer transparent, customized, and cost-effective packages for startups, small businesses, and established enterprises. Contact our team at +91 99882 21729 or request a free proposal for a customized quotation.",
  },
  {
    id: 15,
    category: "Overview",
    q: "Why should I choose Webczar Solutions for IT and digital marketing services?",
    a: "Webczar Solutions combines IT engineering expertise, creative branding, and performance digital marketing under one roof. Instead of coordinating with multiple agencies, businesses can get website development, custom software, SEO, Google/Meta advertising, IVR, bulk SMS, WhatsApp marketing, and RCS messaging solutions from a single verified technology and marketing partner. We focus on data-driven strategies, 100% intellectual property ownership, dedicated 24/7 support, and solutions that accelerate measurable revenue growth.",
  },
];

/**
 * Returns Schema.org FAQPage structured data for Google Search rich snippets
 */
export function getServicesFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": SERVICES_FAQS.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a,
      },
    })),
  };
}
