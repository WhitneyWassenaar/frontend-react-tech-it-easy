import {inventory} from "./inventory.js";

function showOutcomeInConsole() {

    const tvTypes = inventory.map((tvNames)=> {
        return tvNames.type;

    });
    console.log(tvTypes);

}


export  default showOutcomeInConsole;