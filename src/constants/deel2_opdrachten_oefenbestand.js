import {inventory} from "./inventory.js";

function showOutcomeInConsole() {

    const tvTypes = inventory.map((tvNames)=> {
        return tvNames.type;
    });
    console.log(tvTypes);

    const soldOutTv = inventory.filter((tv) => {
        return tv.originalStock === tv.sold;
    });
    console.log(soldOutTv);

    const findSpecificModel = inventory.find((tv) => {
       return tv.type === "NH3216SMART";

    });
    console.log(findSpecificModel);

    const sportTV = inventory.map((tv) => {
        if (tv.refreshRate >= 100) {
            return {name: `${tv.brand} ${tv.name}`, suitable: true}
        } else {
            return {name: `${tv.brand} ${tv.name}`, suitable: false}
        }
    });
    console.log(sportTV);

    const largeTv = inventory.filter((tv) => {
        const largeScreen = tv.availableSizes.find((size) => {
            return size >= 65;
        });
        return largeScreen
    })
    console.log(largeTv);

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