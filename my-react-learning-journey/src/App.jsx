import React from 'react';
import "./App.css";
import MultipleComponents from "./lessons/02_Components/MultipleComponents.jsx";


    {/* =========PROPS LESSON========== */}
import StringPass from "./lessons/03_Props/StringPass.jsx";
import MultiProps from "./lessons/03_Props/MultiProps.jsx";
import ReuseProps from "./lessons/03_Props/ReuseProps.jsx";
import ProductCard from "./lessons/03_Props/ProductCard.jsx";
import PropsDestructure from "./lessons/03_Props/PropsDestructure.jsx";
import Greeting from "./lessons/03_Props/Greeting.jsx";
import Status from "./lessons/03_Props/Status.jsx";
import ArrayDestruct from "./lessons/03_Props/ArrayDestruct.jsx";
import PropsChild from "./lessons/03_Props/PropsChild.jsx";

function App() {
  return (
    <div className="app-container">

      {/* =========================
          COMPONENT COMPOSITION
      ========================== */}
      <section className="lesson-section">
        <h2>Component Composition</h2>

        <div className="example-card">
          <MultipleComponents />
        </div>
      </section>

      {/* =========================
          REACT PROPS
      ========================== */}
      <section className="lesson-section">
        <h2>React Props</h2>

        <div className="example-card">
          <StringPass name="Rennel" />
        </div>

        <div className="example-card">
          <MultiProps
            name="Rennel"
            age={19}
            course="BSIT"
          />
        </div>
      </section>

      {/* =========================
          REUSABLE COMPONENTS
      ========================== */}
      <section className="lesson-section">
        <h2>Reusable Components</h2>

        <div className="example-card">
          <ReuseProps name="John" />
        </div>

        <div className="example-card">
          <ReuseProps name="Mary" />
        </div>

        <div className="example-card">
          <ReuseProps name="Peter" />
        </div>

        <div className="example-card">
          <ReuseProps name="Angela" />
        </div>
      </section>

      {/* =========================
          PRODUCT CARD EXAMPLES
      ========================== */}
      <section className="lesson-section">
        <h2>Product Card</h2>

        <div className="example-card">
          <ProductCard
            name="Laptop"
            price={45000}
          />
        </div>

        <div className="example-card">
          <ProductCard
            name="Keyboard"
            price={1200}
          />
        </div>
      </section>

      {/* =========================
          PROPS DESTRUCTURING
      ========================== */}
      <section className="lesson-section">
          <h2>Props Destructuring</h2>

          <div className="example-card">
            <PropsDestructure
              name="John" lesson="Props Destructuring" age={20} course="BSIT"
            />
          </div>

          <div className="example-card">
            <Greeting firstName="Rennel"  lastName="Senyahan"/>
          </div>

          <div className="example-card">
              <Status isOnline={true}/>
          </div>

          <div className="example-card">
              <ArrayDestruct items={["Apple", "Banana", "Orange"]} />
          </div>


          {/* PROPS CHILD */}
         <div className="example-card">
            <PropsChild>
              <h1>Welcome</h1>
              <p>This is all about Props Child.</p>
            </PropsChild>
         </div>



      </section>
    </div>
  );
}

export default App;