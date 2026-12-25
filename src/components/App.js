
import React, { useState } from "react";
import './../styles/App.css';
import Card from "./Card";

const App = () => {
  const [data, Setdata] = useState({
    emperature: 25, conditions: "Sunny"
  })
  return (
    <div>
      <Card config={data}/>
    </div>
  )
}

export default App
