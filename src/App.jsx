import { useState } from "react";
import { PLANTS } from "./data";
import Cart from "./Cart";
import Plants from "./Plants";

export default function App() {
  const [selectedPlant, addPlant] = useState();
  return (
    <>
      <h1>Proper Plants</h1>
      <main>
        <Plants plants={PLANTS}></Plants>
        <Cart selectedPlant={selectedPlant} addPlant={addPlant}></Cart>
      </main>
    </>
  );
}
