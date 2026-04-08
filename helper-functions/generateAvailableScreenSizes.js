function generateAvailableScreenSizes(anyTv) {
    let availableSize = ""; // String moet leeg zijn, voor elke beschikbare schermgrootte wordt er een bepaalde format toegevoegd.

    for (let i = 0; i < anyTv.availableSizes.length; i++) { // availableSizes is een array. Dus voor alle items in deze array loopt de i er doorheen
        const sizeInInch = anyTv.availableSizes[i]; // schermgrootte wordt al in inch weergegeven.
        let sizeInCm = Math.round(sizeInInch * 2.54); // schermgrootte in cm moet nog gecalculeerd worden
        availableSize += `${sizeInInch} inches (${sizeInCm} cm)`; // availableSize is een lege string, maar voor elke item die beschikbaar is in de availableSizes-array. Wordt de informatie in dit format toegevoegd. Omdat er elke keer strings worden toegevoegd zal elke schermgrootte achter de vorige worden geplakt.

        if (i < anyTv.availableSizes.length - 1) { // Zie comment onderaan voor uitleg
            availableSize += " | ";
        }
    }
    return availableSize;
}
export default generateAvailableScreenSizes;

// Je wilt dat na elke schermgrootte er een '|' wordt toegevoegd als er daarna nog een schermgrootte beschikbaar is in de availableSizes-array.
// Dus als de huidige item niet de laatste item is in de array.
//
// Voorbeeld: Een array van [33,66,2]
// index loopt van 0 tot 2. Dus [0,1,2]
// i loopt door index-items.
// 0 < (3 -1) Ja
// 1 < (3-1) Ja
// 2 < (3-1) Nee. Dus hier wordt code-blok niet meer uitgevoerd.

// Documentatie
// Getallen afronden: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round