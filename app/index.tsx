
import { useState } from "react";
import LoginScreen from "../screens/LoginScreen";
import CameraScreen from "../screens/CameraScreen";
import HomeScreen from "../screens/HomeScreen";

export default function App() {
  const [screen, setScreen] = useState("login"); // 'login' | 'camera' | 'home'
  const [email, setEmail] = useState("");

  if (screen === "login") {
    return <LoginScreen onStartFaceLogin={() => setScreen("camera")} onChangeEmail={setEmail} />;
  }

  if (screen === "camera") {
    return <CameraScreen onCancel={() => setScreen("login")} onSuccess={() => setScreen("home")} />;
  }

  return <HomeScreen email={email} onLogout={() => setScreen("login")} />;
}
