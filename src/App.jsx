import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/frontend/context/ThemeProvider";
import { LanguageProvider } from "./components/frontend/context/LanguageProvider";
import PaymentStatus from "./components/frontend/layout/PaymentStatus";
import "./App.css";
import Rules from "./components/frontend/rules-and-regulations/Rules";
import Assistance from "./components/frontend/assistance/Assistance";
import BoardMeetings from "./components/frontend/meetings/BoardMeetings";
import AgendaSuggestion from "./components/frontend/agenda/AgendaSuggestion";
import Schedule from "./components/frontend/ruling-schedule/schedule";
import About from "./components/frontend/infos/About";
import PastEvents from "./components/frontend/infos/PastEvents";
import UpcomingEvents from "./components/frontend/infos/UpcomingEvents";
import Contact from "./components/frontend/infos/Contact";
import Donate from "./components/frontend/infos/Donate";
import MemberLoginPage from "./components/frontend/member-home-page/MemberLoginPage";
import MemberHome from "./components/frontend/member-home-page/MemberHome";
import RequireActiveMember from "./components/frontend/member-home-page/RequireActiveMember";
import PublicHomeRoute from "./components/frontend/member-home-page/PublicHomeRoute";
import ResetPassword from "./components/frontend/member-home-page/ResetPassword";
import MeetingSummary from "./components/frontend/meeting-summary/MeetingSummary";
import SetPassword from "./components/frontend/member-home-page/SetPassword";
import WithdrawalManager from "./components/frontend/withdraw/WithdrawalManager";
const App = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            {/* Visitors see the public home; active members are redirected to their dashboard. */}
            <Route path="/" element={<PublicHomeRoute />} />
            <Route path="/about" element={<About />} />
            <Route path="/past-event" element={<PastEvents />} />
            <Route path="/upcoming-event" element={<UpcomingEvents />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/member-login" element={<MemberLoginPage />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/set-password" element={<SetPassword />} />
            {/* All member pages inherit the session and active-profile check. */}
            <Route
              path="/user-login"
              element={
                <RequireActiveMember
                  render={(member) => <MemberHome member={member} />}
                />
              }
            >
              <Route index element={<h2>Member Home</h2>} />
              <Route path="records" element={<PaymentStatus />} />
              <Route path="rules" element={<Rules />} />
              <Route path="ruling-schedule" element={<Schedule />} />
              <Route path="meetings" element={<BoardMeetings />} />
              <Route path="agenda" element={<AgendaSuggestion />} />
              <Route path="assistance" element={<Assistance />} />
              <Route path="meeting-summary" element={<MeetingSummary />} />
              <Route path="withdrawal" element={<WithdrawalManager />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
