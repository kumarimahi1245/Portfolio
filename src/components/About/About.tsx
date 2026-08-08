import { Container } from "./styles";
import ScrollAnimation from "react-animate-on-scroll";

// Images
import Mahi from "../../assets/Mahi.jpg";
import canva from "../../assets/canva.png";
import illustrator from "../../assets/illustrator.png";
import figma from "../../assets/figma.png";
import jsIcon from "../../assets/js-icon.svg";
import reactIcon from "../../assets/react-icon.svg";
import typescriptIcon from "../../assets/typescript-icon.svg";
import htmlIcon from "../../assets/html-icon.svg";
import cssIcon from "../../assets/css-icon.svg";
import photoshopIcon from "../../assets/photoshop.svg";
import premiereProIcon from "../../assets/premiere-pro.svg";

export function About() {
  return (
    <Container id="about">
      <div className="about-text">
        <ScrollAnimation animateIn="fadeInLeft">
          <h2>About Me</h2>
        </ScrollAnimation>

        <ScrollAnimation animateIn="fadeInLeft" delay={200}>
          <p>
            Hello! I'm <strong>Mahi Kumari</strong>, an innovative and detail-oriented creative professional with expertise in
            <strong> Graphic Design</strong>,
            <strong> UI/UX Development</strong>, and
            <strong> Video Editing</strong>. Passionate about translating complex ideas into visually compelling, user-centric digital experiences. Adept at designing impactful brand identities, intuitive user interfaces, and engaging multimedia content that drives audience engagement and business growth.
          </p>
        </ScrollAnimation>

        {/* Experience */}

        <ScrollAnimation animateIn="fadeInLeft" delay={300}>
          <div className="experience">
            <h3>Work Experience</h3>

            <h4>Graphic Designer</h4>

            <p>
              <strong>Offshore Marketers, Mohali</strong>
            </p>

            <p>December 2025 – Present</p>

            <p>
              Spearhead the creation of impactful social media creatives, marketing collateral, and brand assets that significantly boost online engagement and brand consistency. Design intuitive, modern UI mockups and user experiences for digital campaigns, ensuring seamless navigation and aesthetic appeal across all touchpoints. Produce, edit, and optimize promotional videos and dynamic visual content to support digital marketing initiatives and storytelling.
            </p>
          </div>
        </ScrollAnimation>

        {/* Education */}

        <ScrollAnimation animateIn="fadeInLeft" delay={400}>
          <div className="education">
            <h3>Education</h3>

            <h4>Bachelor of Computer Applications (BCA)</h4>

            <p>Lovely Professional University, Phagwara</p>

            <p>July 2023 – 2026</p>

            <p>
              <strong>CGPA: 8.57</strong>
            </p>
          </div>
        </ScrollAnimation>

        {/* Skills */}

        <ScrollAnimation animateIn="fadeInLeft" delay={500}>
          <h3>Professional Skills</h3>
        </ScrollAnimation>

        <div className="hard-skills">

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp">
              <img src={canva} alt="Canva" />
              <span>Canva</span>
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={50}>
              <img src={illustrator} alt="Adobe Illustrator" />
              <span>Illustrator</span>
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={100}>
              <img src={figma} alt="Figma" />
              <span>Figma</span>
            </ScrollAnimation>
          </div>



          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={200}>
              <img src={jsIcon} alt="JavaScript" />
              <span>JavaScript</span>
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={250}>
              <img src={reactIcon} alt="React" />
              <span>React</span>
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={300}>
              <img src={typescriptIcon} alt="TypeScript" />
              <span>TypeScript</span>
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={350}>
              <img src={htmlIcon} alt="HTML5" />
              <span>HTML5</span>
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={400}>
              <img src={cssIcon} alt="CSS3" />
              <span>CSS3</span>
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={450}>
              <img src={photoshopIcon} alt="Photoshop" />
              <span>Photoshop</span>
            </ScrollAnimation>
          </div>

          <div className="hability">
            <ScrollAnimation animateIn="fadeInUp" delay={500}>
              <img src={premiereProIcon} alt="Premiere Pro" />
              <span>Premiere Pro</span>
            </ScrollAnimation>
          </div>



        </div>
      </div>

      <div className="about-image">
        <ScrollAnimation animateIn="fadeInRight">
          <img src={Mahi} alt="Mahi Kumari" />
        </ScrollAnimation>
      </div>
    </Container>
  );
}