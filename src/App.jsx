import './App.css';
import totalSold from "../helper-functions/calculateTotalSoldTv.js";
import {bestSellingTv, inventory} from "./constants/inventory.js";
import totalPurchasedStock, {remainingToSell} from "../helper-functions/calculateTotalPurchasedTv.js";
import generateNameTv from "../helper-functions/generateNameTv.js";
import toEuroFormat from "../helper-functions/returnEuroFormat.js";
import generateAvailableScreenSizes from "../helper-functions/generateAvailableScreenSizes.js";
import check_icon from "./assets/check.png";
import not_icon from "./assets/minus.png";

import showOutcomeInConsole from "./constants/deel2_opdrachten_oefenbestand.js";
import outOfStock from "./assets/out-of-stock.png";



function App() {
    // Deel 2 opdracht 1
    showOutcomeInConsole();

    // function handlerSortClick(event) {
    //     console.log(event.target.textContent);
    // }

    // Deel 2 opdracht 3a
    function sortBestSeller() {
        inventory.sort((a,b) => {
            return b.sold - a.sold;
        });

        console.log("Meest verkocht eerst", inventory)
    }

    // Deel 2 3b
    function sortCheapest() {
        inventory.sort((a,b) => {
            return a.price - b.price
        })
        console.log("Goedkoopste eerst", inventory)
    }

    // Deel 2 3c
    function sortForSport() {
        inventory.sort((a, b) => {
            return b.refreshRate - a.refreshRate
        });
        console.log("Meest geschikt voor sport", inventory)
    }

    // Bonus 1
    function sortLargestSize() {
        inventory.sort((a,b) => {
            const sizeA = a.availableSizes[a.availableSizes.length-1]
            const sizeB = b.availableSizes[b.availableSizes.length-1]

            return sizeB - sizeA
        })
        console.log("Grootste tvs eerst", inventory)
    }




    return (
        <>
            {/*Verkoop overzicht*/}
            <div className="page">
                <div className="page__inner">
                    <div className="container">
                        <h1>Tech it easy dashboard</h1>
                        <h2>Verkoopoverzicht</h2>
                        <div className="grid">
                            <article className="grid__statistics grid--green">
                                <div className="grid__statistics-content">
                                    Aantal verkochte producten
                                    <span className="resultSoldTv">{totalSold(inventory)}</span>
                                </div>
                            </article>
                            <article className="grid__statistics grid--blue ">
                                <div className="grid__statistics-content">
                                    Aantal ingekochte producten
                                    <span className="resultPurchasedTv">{totalPurchasedStock(inventory)}</span>
                                </div>
                            </article>
                            <article className="grid__statistics grid--red">
                                <div className="grid__statistics-content">
                                    Aantal te verkopen producten<span className="remainingToSell">{remainingToSell(inventory)}</span>
                                </div>
                            </article>
                        </div>

                        {/*Beschikbare merken*/}
                        {/*Deel 2 opdracht 2a*/}
                        <h3>Beschikbare merken</h3>
                        <ul>
                            {inventory.map((tv) => {
                                return <li key={`Merkenlijst-${tv.type}`}>{tv.brand}</li>
                            })}
                        </ul>
                    </div>


            {/*Best verkochte tv*/}
            <div className="container">
                <h2>Best verkochte tv</h2>
                <article className="productInformation-article">
                    <div className="productImage">
                        <img src={bestSellingTv.sourceImg} alt="Image of the tv shown in this article"/>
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
            </div>

                    {/*Alle tvs / buttons*/}
            <div className="container">
                <h2>Alle TVs</h2>
                <div className="button-group">
                    <button type="button" onClick={sortBestSeller}>Meest verkocht eerst</button>
                    <button type="button" onClick={sortCheapest}>Goedkoopste eerst</button>
                    <button type="button" onClick={sortForSport}>Meest geschikt voor sport eerst</button>
                    <button type="button" onClick={sortLargestSize}>Grootste schermgroottes eerst</button>

                </div>

                {/*Deel 2 opdracht 2b*/}
                {inventory.map((tv) => {
                    return (
                            <div className="container" key={tv.type}>
                                <article className="productInformation-article">
                                    <div className="productImage">
                                        {tv.originalStock - tv.sold === 0 ? (
                                                <img src={outOfStock} alt="Out of stock" />
                                        ): (<img src={tv.sourceImg} alt="Image of the tv shown in this article"/>)}


                                    </div>
                                    <div className="productInformation-wrapper">
                                        <div className="name-tv">{generateNameTv(tv)}</div>
                                        <div className="product-price">{toEuroFormat(tv)}</div>
                                        <div className="available-screen-sizes">{generateAvailableScreenSizes(tv)}</div>
                                        <ul className="option-list">
                                            {tv.options.map((option) => {
                                                if (option.applicable === true) {
                                                    return <li key={`${tv.type}-${option.name}`}>
                                                        <img src={check_icon} alt="Icon: aanwezig" className="icon"/>
                                                        {option.name}
                                                        </li>
                                                } else {
                                                    return <li key={`${tv.type}-${option.name}`}>
                                                        <img src={not_icon} alt="Icon: Niet aanwezig" className="icon"/>
                                                        {option.name}
                                                    </li>
                                                }
                                            })}
                                        </ul>
                                    </div>
                                </article>
                            </div>

                    )
                })}
            </div>

                </div>
            </div>
        </>
    )
}

export default App
