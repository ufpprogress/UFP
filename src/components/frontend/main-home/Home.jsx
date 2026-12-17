import { useEffect, useState } from "react";
import "./home.css";
import { Link } from "react-router-dom";
import Header from "../navigation/Header";
import Footer from "../navigation/Footer";
import { useLanguage } from "../context/LanguageContext";
import workImages from "../data/workImages";

const Home = () => {
  const { t } = useLanguage();

  const [imageIndex, setImageIndex] = useState(() =>
    Math.floor(Math.random() * workImages.length),
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setImageIndex((currentIndex) => {
        const nextOffset =
          Math.floor(Math.random() * (workImages.length - 1)) + 1;
        return (currentIndex + nextOffset) % workImages.length;
      });
    }, 30_000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className="page-container home-page-container">
      {/* Main header  */}
      <Header />
      {/* Main content */}
      <main className="main-content">
        <div className="content-row">
          <section className="home-copy" aria-labelledby="home-headline">
            <div>
              <h2 id="home-headline">
                {t.home_page.title}
                <br />
              </h2>
              <p>{t.home_page.description}</p>
            </div>
            <div className="home-actions">
              <Link
                to="/member-login"
                className="home-button home-button--member"
              >
                {t.home_page.member_login}
              </Link>
              <Link to="/contact" className="home-button home-button--join">
                {t.home_page.join_us}
              </Link>
            </div>
          </section>
          <div className="home-image">
            <img
              src={workImages[imageIndex].src}
              alt={workImages[imageIndex].alt}
              style={{
                objectFit: workImages[imageIndex].objectFit || "cover",
                objectPosition:
                  workImages[imageIndex].objectPosition || "center",
                marginTop: workImages[imageIndex].marginTop,
              }}
            />
            <p className="image-description">
              {
                t.home_page.image_descriptions[
                  workImages[imageIndex].descriptionKey
                ]
              }
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
