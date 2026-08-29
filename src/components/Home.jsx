import React from "react";
import Lottie from "react-lottie-player";
import developerAnimation from "../assets/developer-animation.json";

const Home = () => {
  return (
    <>
      <section>
        <div className="home-section " id="home">
          <div className="home__content">
            <p>Hi, I'm</p>
            <p>Sachin Pundir</p>
            <p>
              a Software Engineer with {`${new Date().getFullYear() - 2022}`}+ years of experience turning ideas
              into seamless, user-friendly digital experiences
            </p>
            <a
              className="secondary-btn home__resume-btn"
              href="./Sachin_pundir_resume_5.4.pdf"
              download="Sachin_pundir_resume"
            >
              Resume
            </a>
          </div>
          <Lottie
            loop
            animationData={developerAnimation}
            play
            className="lottie-custom"
          />
        </div>
        {/* </div> */}
      </section>
    </>
  );
};

export default Home;
