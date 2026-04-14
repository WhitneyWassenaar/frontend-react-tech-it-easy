import totalSold from "./calculateTotalSoldTv.js";

function totalPurchasedStock(inventory) {
    let totalStock = 0;

    for (let i = 0; i < inventory.length; i++) {
        totalStock += inventory[i].originalStock;
    }
    return totalStock // Totaal aantal ingekochte tv's
}

export function remainingToSell(inventory){
    const totalStock = totalPurchasedStock(inventory);
    return totalStock - totalSold(inventory); // Nog te verkopen tv's
}

export default totalPurchasedStock;