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
}

export  default showOutcomeInConsole;