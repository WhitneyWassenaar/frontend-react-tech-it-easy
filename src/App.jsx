import './App.css';
import totalSold from "../helper-functions/calculateTotalSoldTv.js";
import {bestSellingTv, inventory} from "./constants/inventory.js";
import totalPurchasedStock, {remainingToSell} from "../helper-functions/calculateTotalPurchasedTv.js";
import generateNameTv from "../helper-functions/generateNameTv.js";
import toEuroFormat from "../helper-functions/returnEuroFormat.js";
import generateAvailableScreenSizes from "../helper-functions/generateAvailableScreenSizes.js";

function App() {

  return (
      <>
          <article className="productInformation">
              <h1>Begin hier met met maken van de applicatie!</h1>
              <p>Totaal verkochte TV&apos;s: <span className="resultSoldTv">{totalSold(inventory)}</span></p>
              <p>Totaal ingekochte TV&apos;s: <span className="resultPurchasedTv">{totalPurchasedStock(inventory)}</span></p>
              <p>Totaal nog te verkopen TV&apos;s: <span className="remainingToSell">{remainingToSell(inventory)}</span></p>
              <div>{generateNameTv(bestSellingTv)}</div>
              <div>{toEuroFormat(bestSellingTv)}</div>
              <div>{generateAvailableScreenSizes(bestSellingTv)}</div>
          </article>

      </>
  )
}

export default App
