function generateNameTv(bestSellingTv) {
    const brand = bestSellingTv.brand;
    const typeTv = bestSellingTv.type;
    const nameTv = bestSellingTv.name;
    const name = `${brand} ${typeTv} - ${nameTv}`;
    return name;
}
export default generateNameTv;