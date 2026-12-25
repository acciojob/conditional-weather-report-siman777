
import React, { useState } from "react";
import './../styles/App.css';
import Card from "./Card";

const App = () => {
  const [data, Setdata] = useState({
    temperature: 25, conditions: "Sunny"
  })
  return (
    <div>
      <Card data={data}/>
    </div>
  )
}

export default App
