import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Nav_sidebar from "./Nav_sidebar";
import Admin_dashboard from "./Admin_dashboard";
import Attendencechart from "./Attendencechart";

function App() {
  return (
    <>
      <div>
        <Nav_sidebar/>
       <Admin_dashboard/>
       <Attendencechart/>
      </div>
    </>
  );
}

export default App;
