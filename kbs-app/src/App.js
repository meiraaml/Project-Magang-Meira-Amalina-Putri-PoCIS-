import React, { useState } from "react";
import WelcomeScreen from "./Components/WelcomeScreen";
import Login from "./Components/Login";
import ForgotPassword from "./Components/ForgotPassword";
import MyAccount from "./Components/MyAccount";
import UserInfo from "./Components/UserInfo";
import EditProfile from "./Components/EditProfile";
import ChangePass from "./Components/ChangePass";
import Home from "./Components/Home";
import News from "./Components/News";
import Rewards from "./Components/Rewards";
import Contact from "./Components/Contact";
import Dashboard from "./Components/Dashboard";
import PilotingSelection from "./Components/PilotingSelection";
import PilotingActivity from "./Components/PilotingActivity";
import BerthingForm from "./Components/BerthingForm";
import VasselActivity from "./Components/VasselActivity";
import VasselSelect from "./Components/VasselSelect";

function App() {
  const [screen, setScreen] = useState("welcome");

  return (
    <div>
      {screen === "welcome" && (
        <WelcomeScreen onLoginClick={() => setScreen("login")} />
      )}

      {screen === "login" && (
        <Login
          onForgotPasswordClick={() => setScreen("forgot")}
          onLoginSuccess={() => setScreen("dashboard")} // Login sukses → ke Home
        />
      )}

      {screen === "forgot" && (
        <ForgotPassword onBack={() => setScreen("login")} />
      )}

      {screen === "dashboard" && (
        <Dashboard
          onBackClick={() => setScreen("welcome")}
          onPiloting={() => setScreen("pilotingselection")}
          onVassel={() => setScreen("vasselactivity")} />
      )}

      {screen === "news" && (
        <News
          News onBack={() => setScreen("home")}
          onProfileClick={() => setScreen("myaccount")}
        />
      )}

      {screen === "rewards" && (
        <Rewards
          Rewards onBack={() => setScreen("home")}
          onProfileClick={() => setScreen("myaccount")}
        />
      )}

      {screen === "contact" && (
        <Contact
          Contact onBack={() => setScreen("home")}
        />
      )}

      {screen === "home" && (
        <Home
          onNewsClick={() => setScreen("news")}
          onRewardsClick={() => setScreen("rewards")}
          onProfileClick={() => setScreen("myaccount")} // Klik profile icon → MyAccount
          onContactClick={() => setScreen("contact")}
        />
      )}

      {screen === "myaccount" && (
        <MyAccount
          onBack={() => setScreen("home")} // Kembali dari MyAccount → Home
          onUserInfo={() => setScreen("userinfo")}
          onChangePassword={() => setScreen("changepass")}
          onLogout={() => setScreen("welcome")}
        />
      )}

      {screen === "userinfo" && (
        <UserInfo
          onBack={() => setScreen("myaccount")}
          onEdit={() => setScreen("editprofile")}
        />
      )}

      {screen === "editprofile" && (
        <EditProfile onBack={() => setScreen("userinfo")} />
      )}

      {screen === "changepass" && (
        <ChangePass onBack={() => setScreen("myaccount")} />
      )}

      {screen === "pilotingselection" && (
        <PilotingSelection
          onBack={() => setScreen("dashboard")}
          onNext={() => setScreen("pilotingactivity")}
        />
      )}

      {/* Piloting Activity */}
      {screen === "pilotingactivity" && (
        <PilotingActivity 
        onBack={() => setScreen("pilotingselection")}
        onBerthing={() => setScreen("berthingform")}
        />
      )}

      {screen === "berthingform" && (
        <BerthingForm
          onBack={() => setScreen("pilotingactivity")}/>
      )}

      {screen === "vasselactivity" && (
        <VasselActivity
          onBack={() => setScreen("dashboard")}
          onNext={() => setScreen("vasselselect")}/>
      )}

       {screen === "vasselselect" && (
        <VasselSelect
          onBack={() => setScreen("vasselactivity")}/>
      )}
    </div>
  );
}

export default App;
