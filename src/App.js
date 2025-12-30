import logo from "./logo.svg";
import "./App.css";
import TimerApp from "./components/TimerApp";
import { useState, useEffect } from "react";
import News from "./components/News";

function App() {
  // Creating a stateto store the selected category
  const [category, setCategory] = useState("general");

  return (
    <div className="App">
      <h2>News Application</h2>
      {/* // buttons to change category */}
      <button onClick={() => setCategory("general")}>General</button>
      <button onClick={() => setCategory("technology")}>Technology</button>
      <button onClick={() => setCategory("sports")}>Sports</button>
      <button onClick={() => setCategory("entertainment")}>Entertainment</button>
      <button onClick={() => setCategory("health")}>Health</button>
      <button onClick={() => setCategory("science")}>Science</button>



      {/* Passing the Category */}
      <News category={category} />

      <TimerApp />
    </div>
  );
}

export default App;
