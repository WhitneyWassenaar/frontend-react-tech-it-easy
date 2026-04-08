function generateNameTv(anyTv) {
    const brand = anyTv.brand;
    const typeTv = anyTv.type;
    const nameTv = anyTv.name;
    const name = `${brand} ${typeTv} - ${nameTv}`;
    return name;
}
export default generateNameTv;