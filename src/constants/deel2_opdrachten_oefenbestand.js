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
}

export  default showOutcomeInConsole;