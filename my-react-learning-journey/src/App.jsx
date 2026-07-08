import React from 'react';

import MultipleComponents from "./lessons/02_Components/MultipleComponents";

import StringPass from "./lessons/03_Props/StringPass";
import MultiProps from "./lessons/03_Props/MultiProps";
import ReuseProps from "./lessons/03_Props/ReuseProps.jsx";

import ProductCard from "./lessons/03_Props/ProductCard.jsx";

function App() {
  return (
    <>
     {/*THIS IS A Component Composition */}
      <MultipleComponents/>


    {/*Below A React Props Examples */}
    <StringPass name="Rennel" />
    <MultiProps name="Rennel" age={19} course="BSIT"/>

     {/* Reusing one component in React */}
     <ReuseProps name="John" />
     <ReuseProps name="Mary" />
     <ReuseProps name="Peter" />
     <ReuseProps name="Angela" />

     <ProductCard name="Laptop" price={45000}/>
     <ProductCard name="Keyboard" price={1200}/>
        
    </>
  );
}

export default App;