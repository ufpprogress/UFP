import { useLocation } from "react-router-dom";
import "./about.css";
import Header from "../navigation/Header";
import Footer from "../navigation/Footer";
import { useLanguage } from "../context/LanguageContext";

const About = () => {
  const { state } = useLocation();
  const isMemberView = state?.memberView === true;
  const { t } = useLanguage();

  return (
    <div className="page-container">
      <Header isMemberView={isMemberView} />

      {/* Main content */}
      <main className="main-content">
        {/* website content goes here */}
        <div className="about-grid">
          <div className="about-item">
            <h2>{t.about_page.the_story}</h2>
            <div className="about-item-content">
              <h4>{t.about_page_content.the_story.title}</h4>
              <p>{t.about_page_content.the_story.section_1}</p>
              <p>{t.about_page_content.the_story.section_2}</p>
              <p>{t.about_page_content.the_story.section_3}</p>
              <p>{t.about_page_content.the_story.section_4}</p>
              <p>{t.about_page_content.the_story.section_5}</p>
              <p>{t.about_page_content.the_story.section_6}</p>
              <p>{t.about_page_content.the_story.section_7}</p>
              <p>{t.about_page_content.the_story.section_8}</p>
              <p>{t.about_page_content.the_story.section_9}</p>
              <p>{t.about_page_content.the_story.section_10}</p>
            </div>
          </div>
          <div className="about-item">
            <h2>{t.about_page.who_we_are}</h2>
            <div className="about-item-content">
              <p>{t.about_page_content.who_we_are.section_1}</p>
              <p>{t.about_page_content.who_we_are.section_2}</p>

              <p>{t.about_page_content.who_we_are.section_3}</p>
            </div>
          </div>

          <div className="about-item">
            <h2>{t.about_page.what_we_do}</h2>
            <div className="about-item-content">
              <p>{t.about_page_content.what_we_do.section_1}</p>
              <p>{t.about_page_content.what_we_do.section_2}</p>
              <ul>
                <li>{t.about_page_content.what_we_do.list_1}</li>
                <li>{t.about_page_content.what_we_do.list_2}</li>
                <li>{t.about_page_content.what_we_do.list_3}</li>
                <li>{t.about_page_content.what_we_do.list_4}</li>
                <li>{t.about_page_content.what_we_do.list_5}</li>
                <li>{t.about_page_content.what_we_do.list_6}</li>
                <li>{t.about_page_content.what_we_do.list_7}</li>
                <li>{t.about_page_content.what_we_do.list_8}</li>
                <li>{t.about_page_content.what_we_do.list_9}</li>
              </ul>
            </div>
          </div>

          <div className="about-item">
            <h2>{t.about_page.our_mission}</h2>
            <div className="about-item-content">
              <p>{t.about_page_content.our_mission.section_1}</p>
              <p>{t.about_page_content.our_mission.section_2}</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
