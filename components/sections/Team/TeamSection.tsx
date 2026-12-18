"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { gsap, EASE, prefersReducedMotion } from "@/lib/gsap";
import styles from "./TeamSection.module.css";

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  country?: string;
  category: "leadership" | "engineering" | "design" | "marketing" | "culture";
  src: string;
  focus?: string;
  tag: string;
  bio: string;
  skills: string[];
  linkedin?: string;
}

export const TEAM_DATA: TeamMemberItem[] = [
  {
    id: "gagan-kalra",
    name: "Gagan Kalra",
    role: "Business Head: Retention",
    country: "INDIA",
    category: "leadership",
    src: "/images/team/gagan-kalra.jpg",
    focus: "center 15%",
    tag: "Business Head",
    bio: "Developing a pricing strategy that maximizes profits but considers customer satisfaction. Directing, planning, coordinating, evaluating and maintaining marketing strategy and growth.",
    skills: ["Pricing Strategy", "Business Head", "Customer Retention", "Marketing Strategy"],
    linkedin: "https://www.linkedin.com/in/gagan-kalra-462bb1343/",
  },
  {
    id: "sarbjit-singh",
    name: "Sarbjit Singh",
    role: "Full Stack Developer",
    country: "UK",
    category: "engineering",
    src: "/images/team/sarbjit-singh.jpg",
    focus: "center 22%",
    tag: "Full-Stack Dev",
    bio: "Highly creative lead project developer for iOS & Android platforms. 8+ years experience across PHP, Laravel, React, Next.js, AWS, Python and embedded systems.",
    skills: ["React / Next.js", "iOS & Android", "PHP / Laravel", "AWS & Cloud"],
  },
  {
    id: "harvinder-singh",
    name: "Harvinder Singh",
    role: ".NET Developer, CRM & Apps",
    country: "INDIA",
    category: "engineering",
    src: "/images/team/harvinder-singh.jpg",
    focus: "center 15%",
    tag: ".NET & CRM",
    bio: "5+ years experience developing web applications using ASP.Net (C#) and MVC, with strong OOP design and n-Tier application development.",
    skills: ["ASP.NET (C#)", "MVC Architecture", "CRM Systems", "OOP Design"],
  },
  {
    id: "kajal-thakur",
    name: "Kajal Thakur",
    role: "HR & Administration",
    country: "INDIA",
    category: "leadership",
    src: "/images/team/kajal-thakur.jpg",
    focus: "center 20%",
    tag: "HR & Admin",
    bio: "Identifies and resolves employee concerns to create a more satisfying work environment for employees and employers alike.",
    skills: ["HR Operations", "Talent Management", "Employee Relations", "Office Administration"],
  },
  {
    id: "shanu-kansal",
    name: "Shanu Kansal",
    role: "Account Manager, Sales (Domestic)",
    country: "INDIA",
    category: "marketing",
    src: "/images/team/shanu-kansal.jpg",
    focus: "center 20%",
    tag: "Domestic Sales",
    bio: "4+ years experience in the field of customer support. Sets up meetings with potential clients, converts leads into sales and nurtures strong client relationships.",
    skills: ["Client Relations", "Lead Conversion", "Domestic Sales", "Account Management"],
  },
  {
    id: "roma-gupta",
    name: "Roma Gupta",
    role: "Assistant Manager, International Business",
    country: "CANADA",
    category: "marketing",
    src: "/images/team/roma-gupta.jpg",
    focus: "center 20%",
    tag: "International Sales",
    bio: "Sales promotion and business development in domestic as well as international markets. Identifies and develops international marketing opportunities in foreign countries.",
    skills: ["International Business", "Cross-Border Sales", "Global Markets", "Brand Outreach"],
  },
  {
    id: "manish-gupta",
    name: "Manish Gupta",
    role: "Graphic & Multimedia Consultant",
    country: "INDIA",
    category: "design",
    src: "/images/team/manish-gupta.jpg",
    focus: "center 15%",
    tag: "Multimedia & UX",
    bio: "23+ years experience in multimedia, graphics, motion, brand and UX consulting with work exposure across India, Indonesia and Singapore.",
    skills: ["Multimedia & Motion", "Brand Strategy", "UX Consulting", "Graphic Design"],
  },
  {
    id: "chirag-manocha",
    name: "Chirag Manocha",
    role: "Content & Blog Writer",
    country: "INDIA",
    category: "marketing",
    src: "/images/team/chirag-manocha.jpg",
    focus: "center 20%",
    tag: "Content Strategy",
    bio: "Writes creative, unique and relevant content with the ability to transform technical and digital information into compelling stories.",
    skills: ["SEO Copywriting", "Content Strategy", "Technical Writing", "Brand Narrative"],
  },
  {
    id: "akshay-kumar",
    name: "Akshay Kumar",
    role: "Legal & Admin Support",
    country: "INDIA",
    category: "leadership",
    src: "/images/team/akshay-kumar.jpg",
    focus: "center 20%",
    tag: "Legal & Admin",
    bio: "Analyzes contracts and agreements for payment recovery, recommends legal actions and advises on negotiation tactics for resolving disputes.",
    skills: ["Legal Support", "Contract Analysis", "Dispute Negotiation", "Compliance"],
  },
  {
    id: "kanha-makkar",
    name: "Kanha Makkar",
    role: "Product Photography & Videography",
    country: "INDIA",
    category: "design",
    src: "/images/team/kanha-makkar.jpg",
    focus: "center 18%",
    tag: "Media & Photo",
    bio: "2+ years experience in product photography – developing creative concepts and shot lists aligned with brand identity and campaign goals.",
    skills: ["Product Photography", "Commercial Video", "Lighting & Composition", "Visual Concepts"],
  },
  {
    id: "harshit-thakur",
    name: "Harshit Thakur",
    role: "Graphic & Multimedia, 3D Animation",
    country: "INDIA",
    category: "design",
    src: "/images/team/team-9.jpg",
    focus: "center 18%",
    tag: "3D & Motion",
    bio: "5+ years experience in 2D and 3D animation, motion graphics and AR experiences – from character design and timing to compositing.",
    skills: ["3D Animation", "Motion Graphics", "AR Experiences", "Compositing"],
  },
  {
    id: "amanpreet-singh",
    name: "Amanpreet Singh",
    role: "Front-End Developer & Designer",
    country: "INDIA",
    category: "engineering",
    src: "/images/team/amanpreet-singh.jpg",
    focus: "center 18%",
    tag: "Frontend & UI",
    bio: "5+ years experience in front-end design and development with strong graphic design skills, a keen eye for visual composition and timely delivery.",
    skills: ["Frontend Engineering", "UI/UX Design", "Next.js & React", "Responsive Web"],
  },
  {
    id: "jitin-goel",
    name: "Jitin Goel",
    role: "Networking Manager",
    country: "CANADA",
    category: "engineering",
    src: "/images/team/jitin-goel.jpg",
    focus: "center 15%",
    tag: "Networking & Infra",
    bio: "8+ years experience in server and network management ensuring high availability, security and performance of IT systems.",
    skills: ["Server Management", "Network Infrastructure", "System Security", "High Availability"],
  },
  {
    id: "jeenu-maluja",
    name: "Jeenu Maluja",
    role: "Sr. Developer (.NET)",
    country: "INDIA",
    category: "engineering",
    src: "/images/team/jeenu-maluja.jpg",
    focus: "center 20%",
    tag: "Sr. .NET Backend",
    bio: "20+ years of strong programming and troubleshooting skills using C#, ASP.Net and MS SQL, with MVC, Web API and Angular experience.",
    skills: ["ASP.NET Core", "C#", "MS SQL / Databases", "Web APIs & Angular"],
  },
  {
    id: "subhadeep-chanda",
    name: "Subhadeep Chanda",
    role: "AI Researcher & Software Developer",
    country: "INDIA",
    category: "engineering",
    src: "/images/team/subhadeep-chanda.jpg",
    focus: "center 18%",
    tag: "AI & Engineering",
    bio: "Specializing in artificial intelligence research, machine learning, and full-stack software development to build intelligent, scalable digital solutions.",
    skills: ["AI Research", "Machine Learning", "Full-Stack Dev", "Intelligent Systems"],
  },
  {
    id: "anjishnu-shadu",
    name: "Anjishnu Shadu",
    role: "Software Developer & Designer",
    country: "INDIA",
    category: "engineering",
    src: "/images/team/anjishnu-shadu.jpg",
    focus: "center 18%",
    tag: "Developer & UI",
    bio: "Creative software developer and UI/UX designer crafting intuitive, high-performance applications with sleek user interfaces.",
    skills: ["Full Stack Dev", "UI/UX Design", "TypeScript / React", "Performance Tuning"],
  },
  {
    id: "ashwani-tuli",
    name: "Ashwani Tuli",
    role: "Product Design & Maintain Servers",
    country: "INDIA",
    category: "leadership",
    src: "/images/team/ashwani-tuli.jpg",
    focus: "center 20%",
    tag: "Product & Systems",
    bio: "Specializing in digital product design and server maintenance, ensuring reliable system uptime, robust infrastructure, and seamless user experiences.",
    skills: ["Product Design", "Server Maintenance", "System Uptime", "Infrastructure"],
  },
  {
    id: "komal-preet",
    name: "Komal Preet",
    role: "Sr. Accountant & Billing",
    country: "INDIA",
    category: "leadership",
    src: "/images/team/komal-preet.jpg",
    focus: "center 20%",
    tag: "Finance & Billing",
    bio: "Overseeing financial accounting, billing operations, and compliance with precision to ensure streamlined cash flows and transparent financial management.",
    skills: ["Financial Accounting", "Billing Operations", "Compliance", "Cash Flow Optimization"],
  },
  {
    id: "office-workstations",
    name: "Engineering Bullpen",
    role: "Deep Work & Sprint Sessions",
    category: "culture",
    src: "/images/gallery/office-workstations.jpg",
    tag: "Office Life",
    bio: "Where our developers and product designers collaborate in focused sprint cycles, shipping scalable products with speed and precision.",
    skills: ["Pair Programming", "Sprint Planning", "Unit 51 Kalkat Bhawan", "Mohali HQ"],
  },
  {
    id: "office-meeting",
    name: "Strategy & Ideation Lab",
    role: "Product Roadmaps & Brainstorms",
    category: "culture",
    src: "/images/gallery/office-meeting.jpg",
    tag: "Office Life",
    bio: "Weekly architectural syncs, design crits, and client strategy sessions shaping the next wave of web and mobile innovations.",
    skills: ["Strategy Workshops", "Design Reviews", "Tech Talks", "Collaboration"],
  },
  {
    id: "office-desks",
    name: "Tricity Tech Workspace",
    role: "Aerocity C, Mohali",
    category: "culture",
    src: "/images/gallery/office-desks.jpg",
    tag: "Office Life",
    bio: "An open, vibrant atmosphere designed for seamless teamwork, quick problem solving, and creative synergy.",
    skills: ["Modern Workspace", "Ergonomic Setup", "Tricity Tech Corridor", "Innovation"],
  },
  {
    id: "office-breakout",
    name: "Creative Breakout Lounge",
    role: "Coffee & Informal Syncs",
    category: "culture",
    src: "/images/gallery/office-breakout.jpg",
    tag: "Office Life",
    bio: "Great ideas spark over coffee. Our breakout space fosters relaxed conversations, spontaneous ideas, and team bonding.",
    skills: ["Coffee Chats", "Team Camaraderie", "Relaxation", "Spontaneous Ideas"],
  },
];

type FilterType = "all" | "team" | "culture";

export default function TeamSection() {
  const root = useRef<HTMLElement>(null);
  const gridWrapRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<FilterType>("all");
  const [activeModalItem, setActiveModalItem] = useState<TeamMemberItem | null>(null);
  const isPausedRef = useRef(false);
  const pauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const coreTeamCount = TEAM_DATA.filter((i) => i.category !== "culture").length;
  const cultureCount = TEAM_DATA.filter((i) => i.category === "culture").length;

  const filteredItems = TEAM_DATA.filter((item) => {
    if (filter === "team") return item.category !== "culture";
    if (filter === "culture") return item.category === "culture";
    return true;
  });

  // GSAP entrance reveal
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.head} > *`, {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        ease: EASE.outExpo,
        stagger: 0.08,
        immediateRender: false,
        scrollTrigger: { trigger: el, start: "top 75%" },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  // Automatic Smooth Continuous Scroll
  useEffect(() => {
    const container = gridWrapRef.current;
    if (!container || prefersReducedMotion()) return;

    let rafId: number;
    let accumulated = 0;
    const speed = 0.85; // pixels per frame

    const tick = () => {
      if (!isPausedRef.current && container) {
        accumulated += speed;
        if (accumulated >= 1) {
          const step = Math.floor(accumulated);
          accumulated -= step;

          // If reached near the end, wrap smoothly to beginning
          if (container.scrollLeft >= container.scrollWidth - container.clientWidth - 4) {
            container.scrollLeft = 0;
          } else {
            container.scrollLeft += step;
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [filter]);

  // Handle manual navigation via Left / Right buttons
  const handleScroll = useCallback((direction: "left" | "right") => {
    const container = gridWrapRef.current;
    if (!container) return;

    // Temporarily pause auto-scroll during manual button interaction
    isPausedRef.current = true;
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);

    const scrollAmount = container.clientWidth * 0.65;
    const targetScroll =
      direction === "left"
        ? Math.max(0, container.scrollLeft - scrollAmount)
        : Math.min(container.scrollWidth - container.clientWidth, container.scrollLeft + scrollAmount);

    container.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });

    // Resume auto-scroll after 3 seconds
    pauseTimeoutRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, 3000);
  }, []);

  // Pause auto-scroll on hover or touch
  const handleMouseEnter = () => {
    isPausedRef.current = true;
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
  };

  const handleMouseLeave = () => {
    isPausedRef.current = false;
  };

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveModalItem(null);
    };
    if (activeModalItem) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeModalItem]);

  return (
    <section className={styles.teamSection} id="team" ref={root}>
      <div className={styles.wrap}>
        {/* Header */}
        <div className={styles.head}>
          <p className={styles.eyebrow}>
            <span>09</span> Our Team &amp; Culture
          </p>
          <h2 className={styles.h2}>
            The People Behind <em className={styles.serif}>Webczar.</em>
          </h2>
          <p className={styles.lede}>
            Meet our {coreTeamCount} multidisciplinary software engineers, AI developers, product designers, and growth
            strategists based at our Mohali tech headquarters.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className={styles.tabs} role="tablist" aria-label="Team Categories">
          <button
            type="button"
            className={`${styles.tabBtn} ${filter === "all" ? styles.tabBtnActive : ""}`}
            onClick={() => setFilter("all")}
            role="tab"
            aria-selected={filter === "all"}
          >
            <span>All Photos</span>
            <span className={styles.tabCount}>{TEAM_DATA.length}</span>
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${filter === "team" ? styles.tabBtnActive : ""}`}
            onClick={() => setFilter("team")}
            role="tab"
            aria-selected={filter === "team"}
          >
            <span>Core Team Members</span>
            <span className={styles.tabCount}>{coreTeamCount}</span>
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${filter === "culture" ? styles.tabBtnActive : ""}`}
            onClick={() => setFilter("culture")}
            role="tab"
            aria-selected={filter === "culture"}
          >
            <span>Office Life &amp; Moments</span>
            <span className={styles.tabCount}>{cultureCount}</span>
          </button>
        </div>

        {/* Carousel Stage with Side Buttons */}
        <div
          className={styles.carouselStage}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Scroll Button Left */}
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navBtnLeft}`}
            onClick={() => handleScroll("left")}
            aria-label="Scroll left"
            title="Scroll left"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Left / Right Vignette Fades */}
          <div className={styles.fadeLeft} aria-hidden="true" />
          <div className={styles.fadeRight} aria-hidden="true" />

          {/* Horizontal Scroll Track */}
          <div className={styles.gridWrap} ref={gridWrapRef}>
            <div className={styles.grid}>
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className={styles.card}
                  onClick={() => setActiveModalItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveModalItem(item);
                    }
                  }}
                  aria-label={`View details for ${item.name}`}
                >
                  <div className={styles.cardImgWrap}>
                    <img
                      src={item.src}
                      alt={item.name}
                      className={styles.cardImg}
                      style={{ objectPosition: item.focus || "center 20%" }}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.cardScrim} />
                  <span
                    className={`${styles.cardBadge} ${item.category === "leadership" ? styles.cardBadgeAccent : ""
                      }`}
                  >
                    {item.tag}
                  </span>
                  <div className={styles.cardContent}>
                    <span className={styles.cardName}>{item.name}</span>
                    <span className={styles.cardRole}>
                      {item.country ? `${item.country} • ${item.role}` : item.role}
                    </span>
                    <span className={styles.cardHint}>Click to view bio ↗</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll Button Right */}
          <button
            type="button"
            className={`${styles.navBtn} ${styles.navBtnRight}`}
            onClick={() => handleScroll("right")}
            aria-label="Scroll right"
            title="Scroll right"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.highlights}>
            <div className={styles.highlightItem}>
              <span className={styles.highlightDot} />
              <span>Unit 51, Kalkat Bhawan, Mohali</span>
            </div>
            <div className={styles.highlightItem}>
              <span className={styles.highlightDot} />
              <span>{coreTeamCount} Core Specialists</span>
            </div>
            <div className={styles.highlightItem}>
              <span className={styles.highlightDot} />
              <span>850+ Digital Projects Delivered</span>
            </div>
          </div>
          <div className={styles.actionLinks}>
            <Link href="/careers" className={styles.joinBtn}>
              Join Our Team <span>→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Lightbox / Bio Modal */}
      {activeModalItem && (
        <div
          className={styles.modalBackdrop}
          onClick={() => setActiveModalItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.modalCloseBtn}
              onClick={() => setActiveModalItem(null)}
              aria-label="Close modal"
            >
              ✕
            </button>
            <div className={styles.modalImgSide}>
              <img
                src={activeModalItem.src}
                alt={activeModalItem.name}
                className={styles.modalImg}
                style={{ objectPosition: activeModalItem.focus || "center 20%" }}
              />
            </div>
            <div className={styles.modalInfoSide}>
              <span className={styles.modalTag}>{activeModalItem.tag}</span>
              <h3 className={styles.modalName}>{activeModalItem.name}</h3>
              <p className={styles.modalRole}>
                {activeModalItem.country ? `${activeModalItem.country} • ${activeModalItem.role}` : activeModalItem.role}
              </p>
              <p className={styles.modalBio}>{activeModalItem.bio}</p>
              <div className={styles.modalSkills}>
                {activeModalItem.skills.map((skill) => (
                  <span key={skill} className={styles.modalSkill}>
                    #{skill}
                  </span>
                ))}
              </div>
              <div className={styles.modalAction}>
                {activeModalItem.linkedin ? (
                  <a
                    href={activeModalItem.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.modalActionBtn}
                  >
                    LinkedIn Profile <span>↗</span>
                  </a>
                ) : (
                  <Link href="/contact" className={styles.modalActionBtn}>
                    Connect with our team <span>→</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
