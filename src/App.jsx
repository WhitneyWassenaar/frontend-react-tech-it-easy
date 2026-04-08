import './App.css';
import totalSold from "../helper-functions/calculateTotalSoldTv.js";
import {bestSellingTv, inventory} from "./constants/inventory.js";
import totalPurchasedStock, {remainingToSell} from "../helper-functions/calculateTotalPurchasedTv.js";
import generateNameTv from "../helper-functions/generateNameTv.js";
import toEuroFormat from "../helper-functions/returnEuroFormat.js";
import generateAvailableScreenSizes from "../helper-functions/generateAvailableScreenSizes.js";
import {generateImg} from "../helper-functions/generateNameTv.js";

function App() {

  return (
      <>
          <p>Totaal verkochte TV&apos;s: <span className="resultSoldTv">{totalSold(inventory)}</span></p>
          <p>Totaal ingekochte TV&apos;s: <span className="resultPurchasedTv">{totalPurchasedStock(inventory)}</span></p>
          <p>Totaal nog te verkopen TV&apos;s: <span className="remainingToSell">{remainingToSell(inventory)}</span></p>

          <article className="productInformation-article">
              <div className="productImage"><img src={generateImg(bestSellingTv)} alt="Image of the tv shown in this article"/></div>
              <div className="productInformation-wrapper">
                  <div className="name-tv">{generateNameTv(bestSellingTv)}</div>
                  <div className="product-price">{toEuroFormat(bestSellingTv)}</div>
                  <div className="available-screen-sizes">{generateAvailableScreenSizes(bestSellingTv)}</div>
              </div>
          </article>

      </>
  )
}
export default App
