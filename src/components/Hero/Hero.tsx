import { BrowserRouter } from "react-router-dom";
import { Container } from "./styles";
import ScrollAnimation from "react-animate-on-scroll";
import { NavHashLink } from "react-router-hash-link";

import Illustration from "../../assets/illustration.svg";
import Hello from "../../assets/Hello.gif";

import linkedin from "../../assets/linkedin.svg";
import githubIcon from "../../assets/github.svg";
import emailIcon from "../../assets/email-icon.svg";

export function Hero() {
  return (
    <Container id="home">
      <div className="hero-text">
        <ScrollAnimation animateIn="fadeInUp">
          <p>
            Hello <img src={Hello} alt="Hello" width="22px" />, I'm
          </p>
        </ScrollAnimation>

        <ScrollAnimation animateIn="fadeInUp" delay={200}>
          <h1>Mahi Kumari</h1>
        </ScrollAnimation>

        <ScrollAnimation animateIn="fadeInUp" delay={400}>
          <h3>
            Graphic Designer • UI/UX Designer • Video Editor
          </h3>
        </ScrollAnimation>

        <ScrollAnimation animateIn="fadeInUp" delay={600}>
          <p className="small-resume">
            Innovative and detail-oriented creative professional at <strong>Offshore Marketers, Mohali</strong> with expertise in Graphic Design, UI/UX Development, and Video Editing. Passionate about translating complex ideas into visually compelling, user-centric digital experiences that drive audience engagement and business growth.
          </p>
        </ScrollAnimation>

        <ScrollAnimation animateIn="fadeInUp" delay={800}>
          <BrowserRouter>
            <div className="buttons">
              <NavHashLink smooth to="#contact" className="button">
                Let's Connect
              </NavHashLink>
              <a
                href="https://drive.google.com/file/d/1wwqSDl0efGLrnSKen9U7ECYy9omG5MNj/view?usp=drive_link"
                target="_blank"
                rel="noreferrer"
                className="button"
              >
                Resume
              </a>
            </div>
          </BrowserRouter>
        </ScrollAnimation>

        <ScrollAnimation animateIn="fadeInUp" delay={1000}>
          <div className="social-media">
            <a
              href="https://www.linkedin.com/in/mahikumari23/"
              target="_blank"
              rel="noreferrer"
            >
              <img src={linkedin} alt="LinkedIn" />
            </a>

            <a
              href="https://github.com/kumarimahi1245"
              target="_blank"
              rel="noreferrer"
            >
              <img src={githubIcon} alt="GitHub" />
            </a>

            <a
              href="mailto:kumarimahi417@gmail.com"
              target="_blank"
              rel="noreferrer"
            >
              <img src={emailIcon} alt="Email" />
            </a>
          </div>
        </ScrollAnimation>
      </div>

      <div className="hero-image">
        <ScrollAnimation animateIn="fadeInRight" delay={1000}>
          <img src={Illustration} alt="Mahi Kumari Illustration" />
        </ScrollAnimation>
      </div>
    </Container>
  );
}