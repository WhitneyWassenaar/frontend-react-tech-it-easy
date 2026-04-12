import './App.css';
import totalSold from "../helper-functions/calculateTotalSoldTv.js";
import {bestSellingTv, inventory} from "./constants/inventory.js";
import totalPurchasedStock, {remainingToSell} from "../helper-functions/calculateTotalPurchasedTv.js";
import generateNameTv, {generateImg} from "../helper-functions/generateNameTv.js";
import toEuroFormat from "../helper-functions/returnEuroFormat.js";
import generateAvailableScreenSizes from "../helper-functions/generateAvailableScreenSizes.js";
import check_icon from "./assets/check.png";
import not_icon from "./assets/minus.png";

function App() {

    function handlerSortClick(event) {
        console.log(event.target.textContent);
    }

    return (
        <>
            <div className="page">
                <div className="page__inner">

                    <h1>Tech it easy dashboard</h1>
                    <h2>Verkoopoverzicht</h2>
                    <div className="grid">
                        <article className="grid__statistics grid--green">Totaal verkochte TV&apos;s:
                            <span className="resultSoldTv">{totalSold(inventory)}</span>
                        </article>
                        <article className="grid__statistics">Totaal ingekochte TV&apos;s:
                            <span className="resultPurchasedTv">{totalPurchasedStock(inventory)}</span>
                        </article>
                        <article className="grid__statistics">
                            Totaal nog te verkopen TV&apos;s: <span className="remainingToSell">{remainingToSell(inventory)}</span>
                        </article>
                    </div>

                    <h2>Best verkochte tv</h2>
                    <article className="productInformation-article">
                        <div className="productImage">
                            <img src={generateImg(bestSellingTv)} alt="Image of the tv shown in this article"/>
                        </div>
                        <div className="productInformation-wrapper">
                            <div className="name-tv">{generateNameTv(bestSellingTv)}</div>
                            <div className="product-price">{toEuroFormat(bestSellingTv)}</div>
                            <div className="available-screen-sizes">{generateAvailableScreenSizes(bestSellingTv)}</div>
                            <div className="featuresTv">
                                <span><img src={String(check_icon)} alt="Icon that shows if a feature is present on this particular tv model."/>wifi</span>
                                <span><img src={String(not_icon)} alt="icon that shows if a feature is not present on this particular tv model."/> speech</span>
                                <span><img src={String(check_icon)} alt="Icon that shows if a feature is present on this particular tv model."/> hdr</span>
                                <span><img src={String(check_icon)} alt="Icon that shows if a feature is present on this particular tv model."/> bluetooth</span>
                                <span><img src={String(not_icon)} alt="icon that shows if a feature is not present on this particular tv model."/>ambilight</span>
                            </div>
                        </div>
                    </article>

                    <button type="button" onClick={handlerSortClick}>Meest verkocht eerst</button>
                    <button type="button" onClick={handlerSortClick}>Goedkoopste eerst</button>
                    <button type="button" onClick={handlerSortClick}>Meest geschikt voor sport eerst</button>
                </div>
            </div>
        </>
    )
}

export default App
