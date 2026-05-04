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
}

export  default showOutcomeInConsole;