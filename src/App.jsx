import './App.css';
import totalSold from "../helper-functions/calculateTotalSoldTv.js";
import {inventory} from "./constants/inventory.js";

function App() {

  return (
      <>
        <h1>Begin hier met met maken van de applicatie!</h1>
          <p>Totaal verkochte TV&apos;s: <span className="resultSoldTv">{totalSold(inventory)}</span></p>
      </>
  )
}

export default App
