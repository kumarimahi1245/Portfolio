import { Container } from "./styles";
import githubIcon from "../../assets/github.svg";
import externalLink from "../../assets/external-link.svg";
import ScrollAnimation from "react-animate-on-scroll";
import bakery from "../../assets/bakery.jpg";
import menured from "../../assets/menu-red-new.png";

export function Project() {
  return (
    <Container id="project">
      <h2>My Projects</h2>
      <div className="projects">

        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/kumarimahi1245/figma-animation"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="GitHub" />
                </a>
              </div>
            </header>
            <div className="body">
             <a href="https://drive.google.com/file/d/1963MbmjBaTJnWXF-aLNT_zkJ7rNzJGjh/view?usp=sharing"  target="_blank"
        rel="noreferrer">
              <video
                src="/videos/mainVideo.mp4"
                controls
                autoPlay
                loop
                muted
                style={{
                  width: "200px",
                  height:'255px',
                  maxWidth: "650px",
                  borderRadius: "12px",
                  marginBottom: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                }}
              />
              </a>
              <h3>Travel Website Landing Page</h3>
              <p>
                A curated set of reusable Figma animation prototypes showcasing
                transitions, micro-interactions, and motion principles. Designed
                to be plug-and-play for UI projects.
              </p>
            </div>
            <footer>
            <ul className="tech-list">
                <li>Figma</li>
                <li>Parallax Animation</li>
                <li>Prototyping</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

       
        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/kumarimahi1245/poster-design-uiux"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="GitHub" />
                </a>
              </div>
            </header>
            <div className="body">
               <a
        href="https://drive.google.com/file/d/1SIE0Olg2fdwSQfTLKnnGVKfRCPA2Dw0f/view?usp=sharing"
        target="_blank"
        rel="noreferrer"
      >
        <img
          src={bakery}
          alt="Poster project"
          style={{
            width: "180px",
            height:'250px',
            maxWidth: "650px",
            borderRadius: "12px",
            marginBottom: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
            cursor: "pointer",
          }}
        />
      </a>
              <h3>The Taste Journey</h3>
              <p>
                Discover a world of flavors on one poster — from spicy to sweet,
                from street food to gourmet delights, it’s all about the journey
                your taste buds will never forget.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>Figma</li>
                <li>Plugins</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

        
        <ScrollAnimation animateIn="flipInX">
          <div className="project">
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a
                  href="https://github.com/kumarimahi1245/restaurant-menu-uiux-designs"
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={githubIcon} alt="GitHub" />
                </a>
              </div>
            </header>
            <div className="body">
              <a href="https://drive.google.com/file/d/1RO0XPAdfszb39aOEQdxCI5-nkGFPRs4k/view?usp=sharing"  target="_blank"
        rel="noreferrer">
              <img
                src={menured}
                alt="Restaurant menu project"
                style={{
                  width: "150px",
                  height:'250px',
                  maxWidth: "650px",
                  borderRadius: "12px",
                  marginBottom: "15px",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                }}
              />
              </a>
              <h3>The Flavor Palette</h3>
              <p>
                A carefully curated menu that brings together a symphony of
                tastes — crafted to delight your senses, from the very first
                bite to the last sip.
              </p>
            </div>
            <footer>
              <ul className="tech-list">
                <li>Figma</li>
              </ul>
            </footer>
          </div>
        </ScrollAnimation>

      </div>
    </Container>
  );
}
