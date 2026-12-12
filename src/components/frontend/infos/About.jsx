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
              <h4>Five Friends. One Tragedy. One Purpose</h4>
              <p>
                UFP – Union for Progress was founded in 2017 from a simple but
                powerful belief: no one should have to face life’s most
                difficult moments alone.
              </p>
              <p>
                Our story began following the tragic loss of a friend in an
                accident in Ohio. Five friends in New York were deeply affected
                by the news, particularly by the thought of the family grieving
                the loss of their loved one. Wanting to help bring him home so
                his mother could see her son one last time, the five friends
                came together and contributed what they could. Within minutes,
                they had raised $450.
              </p>
              <p>
                Although the amount was modest, the meaning behind that
                contribution was immeasurable. It represented compassion,
                friendship, solidarity, and the understanding that when one
                person suffers, the entire community should feel a
                responsibility to help.
              </p>
              <p>
                That experience inspired an important question: Why should we
                wait for another tragedy before coming together? From that
                question, UFP was born.
              </p>
              <p>
                What began as an act of kindness among five friends evolved into
                a collective commitment to support one another, celebrate life’s
                milestones, respond to hardship, and extend a helping hand
                beyond our immediate circle.
              </p>
              <p>
                Since 2017, UFP has grown into a community built around shared
                responsibility and humanitarian service. Through the consistent
                contributions and dedication of its members, we have supported
                families during difficult times, celebrated marriages and new
                births, contributed to religious and community initiatives,
                supported clean-water projects in Africa, and extended
                assistance to people affected by hardship, displacement, and
                other challenging circumstances.
              </p>
              <p>
                Our strength is not measured by the amount of money we raise,
                but by the lives we touch and the difference we make. Today, UFP
                represents something greater than an organization. It represents
                a family, a shared responsibility, and a lasting promise to
                stand together.
              </p>
              <p>
                We believe that progress begins when people care enough to act.
              </p>
              <p>Five friends. One tragedy. $450.</p>
              <p>
                A vision that continues to grow. That is our story. That is our
                foundation. That is UFP.
              </p>
            </div>
          </div>
          <div className="about-item">
            <h2>{t.about_page.who_we_are}</h2>
            <div className="about-item-content">
              <p>
                UFP – Union for Progress is a community-driven organization
                founded on the principles of unity, solidarity, compassion, and
                collective responsibility. We are individuals who believe that
                helping others is not simply an act of generosity; it is a
                responsibility we share as members of a wider human family.
              </p>
              <p>
                Our organization brings people together around a common
                commitment which is to support one another, uplift vulnerable
                communities, and contribute to initiatives that improve people’s
                lives. We are a community that celebrates together, grieves
                together, and stands together when challenges arise. Members
                contribute regularly, not because they expect personal rewards,
                but because they believe in the power of collective giving and
                the importance of being there for others.
              </p>

              <p>
                Our work is guided by faith, humanity, and the belief that every
                sincere act of kindness has value. We are more than members. We
                are a family united by purpose.
              </p>
            </div>
          </div>

          <div className="about-item">
            <h2>{t.about_page.what_we_do}</h2>
            <div className="about-item-content">
              <p>
                At UFP, our work is centered on strengthening communities,
                supporting families, and responding to humanitarian needs.
              </p>
              <p>Our activities are organized around the following areas:</p>
              <ul>
                <li>Member, Family and Community Support</li>
                <li>
                  Assistance to families following the loss of a loved one.
                </li>
                <li>Support and recognition during marriages.</li>
                <li>Celebrate the birth of newborn children.</li>
                <li>
                  Provide assistance during unexpected personal and family
                  hardships.
                </li>
                <li>Humanitarian Assistance.</li>
                <li>Provide clean water and community development.</li>
                <li>
                  Build partnerships with other nonprofit organizations and
                  community institutions to expand our collective impact.
                </li>
                <li>
                  Promote a culture of generosity, accountability, compassion,
                  and shared responsibility.
                </li>
              </ul>
            </div>
          </div>

          <div className="about-item">
            <h2>{t.about_page.our_mission}</h2>
            <div className="about-item-content">
              <p>
                Our mission is to bring people together through unity, mutual
                support, and humanitarian service, providing assistance to
                individuals and families facing difficult circumstances while
                promoting community development and social well-being.
              </p>
              <p>
                We are committed to making a difference, regardless of how big
                or small the contribution may be. Because we believe that when
                people unite around a common purpose, meaningful change becomes
                possible.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
