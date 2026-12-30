import React, { useEffect } from 'react';
import './App.css';
import {BrowserRouter as Router, Switch, Route} from 'react-router-dom';
import Home from './pages';
import SigninPage from './pages/signin';
import CookieConsent, { getCookieConsentValue } from "react-cookie-consent";
import { CHOICE, DAYS, startAnalytics, forgetAnalytics } from './analytics';

// Both answers look the same on purpose: saying no must be as easy as saying yes.
const answer = { background: "#ffc93c", color: "#14112e", fontSize: "15px", fontWeight: 600, borderRadius: "999px", padding: "13px 20px", margin: "0 0 0 10px", whiteSpace: "nowrap" };

function App() {
  useEffect(() => {
    if (getCookieConsentValue(CHOICE) === 'true') startAnalytics(); else forgetAnalytics();
  }, []);

  return (
    <Router basename="/WRLandingP">
      <Switch>
        <Route path="/" component={Home} exact />
        <Route path="/signin" component={SigninPage} exact />
      </Switch>
      
      <CookieConsent
        location="bottom"
        cookieName={CHOICE}
        expires={DAYS}
        buttonText="Accept"
        enableDeclineButton
        declineButtonText="No thanks"
        onAccept={startAnalytics}
        onDecline={forgetAnalytics}
        style={{ background: "#2B373B", fontFamily: "ui-rounded, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", alignItems: "center", fontSize: "15px", lineHeight: 1.4 }}
        contentStyle={{ flex: "1 0 260px", margin: "12px 16px 8px" }}
        buttonWrapperClasses="cookie-answers"
        buttonStyle={answer}
        declineButtonStyle={answer}
      >
        May we count your visit? If you accept, Google Analytics saves a cookie in this browser. <a href="/privacy/#website" style={{ color: "#fff" }}>Privacy</a>
      </CookieConsent>
    </Router>
  );
}

export default App;
