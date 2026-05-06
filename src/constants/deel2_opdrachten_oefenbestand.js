import {inventory} from "./inventory.js";

function showOutcomeInConsole() {
// Deel 2 1a
    const tvTypes = inventory.map((tvNames)=> {
        return tvNames.type;
    });
    console.log(tvTypes);

// Deel 2 1b
    const soldOutTv = inventory.filter((tv) => {
        return tv.originalStock === tv.sold;
    });
    console.log(soldOutTv);

// Deel 2 1c
    const findSpecificModel = inventory.find((tv) => {
       return tv.type === "NH3216SMART";
    });
    console.log(findSpecificModel);

    // Deel 2 1d
    const sportTV = inventory.map((tv) => {
        if (tv.refreshRate >= 100) {
            return {name: `${tv.brand} ${tv.name}`, suitable: true}
        } else {
            return {name: `${tv.brand} ${tv.name}`, suitable: false}
        }
    });
    console.log(sportTV);

// Deel 2 1e
    const largeTv = inventory.filter((tv) => {
        const largeScreen = tv.availableSizes.find((size) => {
            return size >= 65;
        });
        return largeScreen
    })
    console.log(largeTv);

    // Deel 2 1f
    const ambilightTV = inventory.filter((tv) => {
        const optionAmbilight = tv.options.find((option) => {
            return option.name === "ambiLight";
        });

        if (optionAmbilight.applicable === true) {
            return true;
        }
    });
    console.log(ambilightTV);
}

export  default showOutcomeInConsole;