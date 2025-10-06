import Plants from "./plants/Plants";
import Cart from "./cart/Cart";
import PLANTS from "./data";

export default function App() {
  return (
    <>
      <h1>Proper Plants</h1>
      <main>
        <Plants plants={PLANTS}></Plants>
      </main>
    </>
  );
}
