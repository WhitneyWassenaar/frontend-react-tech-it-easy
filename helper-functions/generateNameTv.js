function generateNameTv(anyTv) {
    const brand = anyTv.brand;
    const typeTv = anyTv.type;
    const nameTv = anyTv.name;
    const name = `${brand} ${typeTv} - ${nameTv}`;
    return name;
}

// export function generateImg(anyTv){
//     const productImage = anyTv.sourceImg;
//     return productImage;
// }
export default generateNameTv;