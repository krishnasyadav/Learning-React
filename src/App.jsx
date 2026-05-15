import React, { useState } from "react";
import Products from "./Products";

export default function App() {
  var [a, b] = useState(69);
  return (
    <div className="w-full h-screen bg-zinc-900 text-white p-5">
      <Products age="25" data={{age: 26, name: "Krishna"}}/>
      <Products age="30" data={{age: 32, name: "Rajesh"}}/>
      <Products age="0" data={{age: 32, name: "Rajesh"}}/>
    </div>
  );
}
