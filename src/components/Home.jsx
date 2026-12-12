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
              A Software Engineer with{" "}
              {/* {`${new Date().getFullYear() - 2022}`} */} 4.5 years of
              experience turning ideas into seamless, user-friendly digital
              experiences
            </p>
            <a
              className="secondary-btn home__resume-btn"
              href="https://drive.google.com/file/d/1qGjyGGMyI9gr5tlK4ygl_1LqL0vvWI_Q/preview"
              target="_blank"
              rel="noopener noreferrer"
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
