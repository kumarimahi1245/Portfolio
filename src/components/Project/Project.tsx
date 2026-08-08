import { useState } from "react";
import { Container } from "./styles";
import externalLink from "../../assets/external-link.svg";
import ScrollAnimation from "react-animate-on-scroll";
import bakery from "../../assets/bakery.jpg";
import menured from "../../assets/menu-red-new.png";

export type ProjectCategory = "ad-creatives" | "social-media" | "email-designs" | "ui-ux";

export interface ProjectItem {
  id: string;
  title: string;
  category: "ad-creatives" | "social-media" | "email-designs" | "ui-ux";
  description: string;
  techList: string[];
  githubLink?: string;
  driveLink?: string;
  image?: string;
  video?: string;
}

const initialProjects: ProjectItem[] = [
  // Ad Creatives
  {
    id: "ad-creative-1",
    title: "Promotional Performance Ad Creative #1",
    category: "ad-creatives",
    description: "High-converting promotional ad design engineered to maximize click-through rate and drive targeted campaign conversions.",
    techList: ["Canva", "Illustrator", "Meta Ads"],
    driveLink: "https://drive.google.com/file/d/1UHZK2tk0oIpCYkXpkRrILGPOlEr4ablQ/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1UHZK2tk0oIpCYkXpkRrILGPOlEr4ablQ&sz=w800"
  },
  {
    id: "ad-creative-2",
    title: "Brand Campaign Banner #2",
    category: "ad-creatives",
    description: "Visually compelling brand asset created for digital advertising across Meta and Google display networks.",
    techList: ["Figma", "Photoshop", "Ad Design"],
    driveLink: "https://drive.google.com/file/d/19ScBXXfOCHnTZUnxcH4IDaDRVSb20vFn/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=19ScBXXfOCHnTZUnxcH4IDaDRVSb20vFn&sz=w800"
  },
  {
    id: "ad-creative-3",
    title: "Product Offer Ad Creative #3",
    category: "ad-creatives",
    description: "Eye-catching discount & product offer banner designed with modern typography and vibrant visual hierarchy.",
    techList: ["Canva", "Graphic Design", "Social Ads"],
    driveLink: "https://drive.google.com/file/d/1ftK6S8jF6fdi_hF7O537lcUCLx_2uauN/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1ftK6S8jF6fdi_hF7O537lcUCLx_2uauN&sz=w800"
  },
  {
    id: "ad-creative-4",
    title: "Digital Marketing Banner #4",
    category: "ad-creatives",
    description: "Strategic ad creative highlighting key value propositions to boost audience retention and engagement.",
    techList: ["Illustrator", "Canva", "Paid Ads"],
    driveLink: "https://drive.google.com/file/d/1DSbZaVbaUm6Q6BdPnZOgw8CF6euwBxRS/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1DSbZaVbaUm6Q6BdPnZOgw8CF6euwBxRS&sz=w800"
  },
  {
    id: "ad-creative-5",
    title: "Social Ad Showcase #5",
    category: "ad-creatives",
    description: "Custom tailored ad design optimized for multi-platform feed placement and paid social campaigns.",
    techList: ["Figma", "Canva", "Instagram Ads"],
    driveLink: "https://drive.google.com/file/d/1pclS_Tb-JVoldYXHrVDkfRyfpy6MQmge/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1pclS_Tb-JVoldYXHrVDkfRyfpy6MQmge&sz=w800"
  },
  {
    id: "ad-creative-6",
    title: "Special Promotion Creative #6",
    category: "ad-creatives",
    description: "High-impact visual banner showcasing promotional deals with sleek layout and brand color harmony.",
    techList: ["Photoshop", "Ad Design", "Branding"],
    driveLink: "https://drive.google.com/file/d/1XFvR3I2D_qSOaCiLo4JbA2eTwvKzFZkt/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1XFvR3I2D_qSOaCiLo4JbA2eTwvKzFZkt&sz=w800"
  },
  {
    id: "ad-creative-7",
    title: "Conversion-Focused Ad #7",
    category: "ad-creatives",
    description: "Dynamic ad creative designed for audience targeting, emphasizing strong call-to-action elements.",
    techList: ["Canva", "Illustrator", "Marketing"],
    driveLink: "https://drive.google.com/file/d/1CIndGgHUgcKU9L07PaLDcDYtOu4IgLm9/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1CIndGgHUgcKU9L07PaLDcDYtOu4IgLm9&sz=w800"
  },
  {
    id: "ad-creative-8",
    title: "Brand Identity Ad Creative #8",
    category: "ad-creatives",
    description: "Premium campaign graphic designed to reinforce brand recognition and boost online campaign ROI.",
    techList: ["Figma", "Graphic Design", "Meta Ads"],
    driveLink: "https://drive.google.com/file/d/1YKxfQTvCgCTVOfjichcUHVZelQSFcQ8j/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1YKxfQTvCgCTVOfjichcUHVZelQSFcQ8j&sz=w800"
  },
  {
    id: "ad-creative-9",
    title: "Modern Product Ad #9",
    category: "ad-creatives",
    description: "Clean and modern promotional creative highlighting features with high visual appeal.",
    techList: ["Canva", "Photoshop", "Ad Creative"],
    driveLink: "https://drive.google.com/file/d/13W-YyCbYxuMKzlZ655xxoOX1sU92v5Pa/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=13W-YyCbYxuMKzlZ655xxoOX1sU92v5Pa&sz=w800"
  },
  {
    id: "ad-creative-10",
    title: "Interactive Digital Ad #10",
    category: "ad-creatives",
    description: "Creative banner design engineered for digital marketing initiatives and audience engagement.",
    techList: ["Illustrator", "Figma", "Digital Marketing"],
    driveLink: "https://drive.google.com/file/d/1HkjoGe6Tjr_FwXp2y2Tu5MgRhJi3aZvm/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1HkjoGe6Tjr_FwXp2y2Tu5MgRhJi3aZvm&sz=w800"
  },
  {
    id: "ad-creative-11",
    title: "Campaign Showcase Creative #11",
    category: "ad-creatives",
    description: "Sleek, detail-oriented ad graphic crafted for high-performance marketing and brand growth.",
    techList: ["Canva", "Ad Design", "Performance Ads"],
    driveLink: "https://drive.google.com/file/d/19awe4a9g8VLrEJbTzU-rj0OC9cjIK1gX/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=19awe4a9g8VLrEJbTzU-rj0OC9cjIK1gX&sz=w800"
  },
  {
    id: "ad-creative-12",
    title: "Creative Banner Graphic #12",
    category: "ad-creatives",
    description: "High-impact promotional banner design tailored for digital campaigns and target audience reach.",
    techList: ["Figma", "Illustrator", "Ad Creative"],
    driveLink: "https://drive.google.com/file/d/1KhtBk_ZuQ73iFbWcXy5Dhg3IY3YQFKAW/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1KhtBk_ZuQ73iFbWcXy5Dhg3IY3YQFKAW&sz=w800"
  },

  // Social Media
  {
    id: "social-media-1",
    title: "Brand Social Media Visual #1",
    category: "social-media",
    description: "Engaging social media graphic designed for Instagram feed consistency, audience interaction, and brand storytelling.",
    techList: ["Canva", "Figma", "Social Media"],
    driveLink: "https://drive.google.com/file/d/1O2S4imvniKwwyNy7XQ8fceIncITcBQ-2/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1O2S4imvniKwwyNy7XQ8fceIncITcBQ-2&sz=w800"
  },
  {
    id: "social-media-2",
    title: "Promotional Carousel Post #2",
    category: "social-media",
    description: "Multi-slide Instagram carousel post engineered to increase save rates and boost profile traffic.",
    techList: ["Figma", "Photoshop", "Instagram Post"],
    driveLink: "https://drive.google.com/file/d/1z1wltvEsHfx777H7yiXWIb-KL7-_GTQS/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1z1wltvEsHfx777H7yiXWIb-KL7-_GTQS&sz=w800"
  },
  {
    id: "social-media-3",
    title: "Audience Engagement Graphic #3",
    category: "social-media",
    description: "Vibrant social media creative featuring custom typography and eye-catching visual elements.",
    techList: ["Canva", "Illustrator", "Branding"],
    driveLink: "https://drive.google.com/file/d/1RFbt_d7Hb_y7ar-MVAcz31DqA2E81U4F/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1RFbt_d7Hb_y7ar-MVAcz31DqA2E81U4F&sz=w800"
  },
  {
    id: "social-media-4",
    title: "Brand Awareness Creative #4",
    category: "social-media",
    description: "Tailored marketing graphic designed to establish brand authority and drive organic social engagement.",
    techList: ["Figma", "Canva", "Social Design"],
    driveLink: "https://drive.google.com/file/d/1MyTFUmVcHp9bTJwBU5PH7WLASi-Dt3jW/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1MyTFUmVcHp9bTJwBU5PH7WLASi-Dt3jW&sz=w800"
  },
  {
    id: "social-media-5",
    title: "Product Showcase Post #5",
    category: "social-media",
    description: "Clean social media feature graphic designed to highlight key product highlights and brand values.",
    techList: ["Illustrator", "Photoshop", "Graphics"],
    driveLink: "https://drive.google.com/file/d/1DIIn5-Cewi5DhRZSqfp3WDt8gNJHKIJQ/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1DIIn5-Cewi5DhRZSqfp3WDt8gNJHKIJQ&sz=w800"
  },
  {
    id: "social-media-6",
    title: "Seasonal Social Media Banner #6",
    category: "social-media",
    description: "Promotional social media artwork crafted for seasonal campaigns and brand highlight stories.",
    techList: ["Canva", "Social Media", "Branding"],
    driveLink: "https://drive.google.com/file/d/1ZeIi-ADosGe232BDSWPUwtPaVoq_Azmw/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1ZeIi-ADosGe232BDSWPUwtPaVoq_Azmw&sz=w800"
  },
  {
    id: "social-media-7",
    title: "Social Media Visual #7",
    category: "social-media",
    description: "Creative social media graphic designed for brand engagement and audience growth.",
    techList: ["Canva", "Figma", "Social Media"],
    driveLink: "https://drive.google.com/file/d/128iPRWNac2HZVrn1ssJk4vxyMHAQkbc2/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=128iPRWNac2HZVrn1ssJk4vxyMHAQkbc2&sz=w800"
  },
  {
    id: "social-media-8",
    title: "Social Media Visual #8",
    category: "social-media",
    description: "Eye-catching social media post crafted to drive engagement and brand visibility.",
    techList: ["Canva", "Figma", "Social Media"],
    driveLink: "https://drive.google.com/file/d/1M6r_-myqymQwoo07xT3BF72UZP8PwZsO/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1M6r_-myqymQwoo07xT3BF72UZP8PwZsO&sz=w800"
  },
  {
    id: "social-media-9",
    title: "Social Media Visual #9",
    category: "social-media",
    description: "Vibrant social media creative for audience interaction and brand storytelling.",
    techList: ["Canva", "Figma", "Social Media"],
    driveLink: "https://drive.google.com/file/d/1c6L1KvdoS9SfVR3mwS3QL3PQKhn4mm4K/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1c6L1KvdoS9SfVR3mwS3QL3PQKhn4mm4K&sz=w800"
  },
  {
    id: "social-media-10",
    title: "Social Media Visual #10",
    category: "social-media",
    description: "Seasonal social media graphic designed to boost reach and organic engagement.",
    techList: ["Canva", "Figma", "Social Media"],
    driveLink: "https://drive.google.com/file/d/15bemyc2GYJHzJRiBpDOlvFHYARxbNNQd/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=15bemyc2GYJHzJRiBpDOlvFHYARxbNNQd&sz=w800"
  },

  // Email Designs
  {
    id: "email-design-1",
    title: "E-Commerce Promotional Email Newsletter #1",
    category: "email-designs",
    description: "Responsive and conversion-focused HTML email newsletter design featuring product showcases, promotional banners, and clear call-to-action sections.",
    techList: ["HTML/CSS", "Figma", "Klaviyo"],
    driveLink: "https://drive.google.com/file/d/1P5m_w6hNODJrvv1h7Yjhjs3p6nMayxbM/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1P5m_w6hNODJrvv1h7Yjhjs3p6nMayxbM&sz=w800"
  },
  {
    id: "email-design-2",
    title: "Customer Onboarding & Promotional Email #2",
    category: "email-designs",
    description: "Clean, modern onboarding & campaign email template created to enhance subscriber retention and communicate brand values.",
    techList: ["Figma", "Canva", "Mailchimp"],
    driveLink: "https://drive.google.com/file/d/1IJSNp2hTrwuWv_2U2CK6HogRHXchoFUj/view?usp=drive_link",
    image: "https://drive.google.com/thumbnail?id=1IJSNp2hTrwuWv_2U2CK6HogRHXchoFUj&sz=w800"
  },

  // Email Designs additional entries
{
  id: "email-design-3",
  title: "Email Design #3",
  category: "email-designs",
  description: "Email design preview image.",
  techList: ["HTML/CSS", "Figma", "Mailchimp"],
  driveLink: "https://drive.google.com/file/d/1jSuzpKxyUlY7HQiVhvSBwBLuM2TcCxJ5/view?usp=drive_link",
  image: "https://drive.google.com/thumbnail?id=1jSuzpKxyUlY7HQiVhvSBwBLuM2TcCxJ5&sz=w800"
},
{
  id: "email-design-4",
  title: "Email Design #4",
  category: "email-designs",
  description: "Email design preview image.",
  techList: ["HTML/CSS", "Figma", "Mailchimp"],
  driveLink: "https://drive.google.com/file/d/1xS-fzbxJAlhFNew7MRB4s5jUnX_rmlmf/view?usp=drive_link",
  image: "https://drive.google.com/thumbnail?id=1xS-fzbxJAlhFNew7MRB4s5jUnX_rmlmf&sz=w800"
},
{
  id: "email-design-5",
  title: "Email Design #5",
  category: "email-designs",
  description: "Email design preview image.",
  techList: ["HTML/CSS", "Figma", "Mailchimp"],
  driveLink: "https://drive.google.com/file/d/1K9RsAogl9dt4XvozB8_X53db6OO1T6U7/view?usp=drive_link",
  image: "https://drive.google.com/thumbnail?id=1K9RsAogl9dt4XvozB8_X53db6OO1T6U7&sz=w800"
},
{
  id: "email-design-6",
  title: "Email Design #6",
  category: "email-designs",
  description: "Email design preview image.",
  techList: ["HTML/CSS", "Figma", "Mailchimp"],
  driveLink: "https://drive.google.com/file/d/1KDOeoP0BqIKyB_l0AGeCn5tiqKYm4d8w/view?usp=drive_link",
  image: "https://drive.google.com/thumbnail?id=1KDOeoP0BqIKyB_l0AGeCn5tiqKYm4d8w&sz=w800"
},
// UI/UX & Posters
  {
    id: "travel-landing",
    title: "Travel Website Landing Page",
    category: "ui-ux",
    description: "A curated set of reusable Figma animation prototypes showcasing transitions, micro-interactions, and motion principles. Designed to be plug-and-play for UI projects.",
    techList: ["Figma", "Parallax Animation", "Prototyping"],
    driveLink: "https://drive.google.com/file/d/1963MbmjBaTJnWXF-aLNT_zkJ7rNzJGjh/view?usp=sharing",
    video: "/videos/mainVideo.mp4"
  }
];

export function Project() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("ad-creatives");

  const categories: { key: ProjectCategory; label: string }[] = [
    { key: "ad-creatives", label: "Ad Creatives" },
    { key: "social-media", label: "Social Media" },
    { key: "email-designs", label: "Email Designs" },
    { key: "ui-ux", label: "UI/UX & Posters" },
  ];

  const filteredProjects = initialProjects.filter(p => p.category === activeCategory);

  const getCategoryCount = (categoryKey: ProjectCategory) => {
    return initialProjects.filter(p => p.category === categoryKey).length;
  };

  return (
    <Container id="project">
      <h2>My Projects</h2>

      {/* Category Filter Nav Tabs */}
      <div className="filter-tabs">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`tab-btn ${activeCategory === cat.key ? "active" : ""}`}
            onClick={() => setActiveCategory(cat.key)}
          >
            {cat.label}
            <span className="badge">{getCategoryCount(cat.key)}</span>
          </button>
        ))}
      </div>

      <div className="projects">
        {filteredProjects.map((project) => (
          <ScrollAnimation key={project.id} animateIn="flipInX">
            <div className="project">
              <header>
                <div className="project-links">
                  {project.driveLink && project.driveLink !== "#" && (
                    <a
                      href={project.driveLink}
                      target="_blank"
                      rel="noreferrer"
                      title="View Design Details"
                    >
                      <img src={externalLink} alt="External Link" />
                    </a>
                  )}
                </div>
              </header>
              <div className="body">
                {project.video ? (
                  <a
                    href={project.driveLink || "#"}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <video
                      src={project.video}
                      controls
                      autoPlay
                      loop
                      muted
                      style={{
                        width: "100%",
                        height: "320px",
                        objectFit: "cover",
                        borderRadius: "12px",
                        marginBottom: "15px",
                        boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
                      }}
                    />
                  </a>
                ) : project.image ? (
                  <a
                    href={project.driveLink || "#"}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      style={{
                        width: "100%",
                        height: "320px",
                        objectFit: "cover",
                        borderRadius: "12px",
                        marginBottom: "15px",
                        boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
                        cursor: "pointer",
                      }}
                    />
                  </a>
                ) : null}
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <footer>
                <ul className="tech-list">
                  {project.techList.map((tech, idx) => (
                    <li key={idx}>{tech}</li>
                  ))}
                </ul>
              </footer>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </Container>
  );
}


