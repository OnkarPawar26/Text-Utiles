import './Product.css'
function Product({title,price ,features}){
    // const list = features.map((feature) => <li>{feature}</li>);
    let isDiscount = price > 30000 ? "Discount 5%" : "";
    let styles = {backgroundColor : price > 30000 ? "pink" : ""};
    return(
        <div className="Product" style={styles}>
            <h4>{title}</h4>
            <p>Price = {price}</p>
            {price > 30000 ? <p>Discount 5 %</p> : null}
            {/* <p>{features}</p> */}
            {/* <ul>{list}</ul> */}
            {/* <p>{f2}</p> */}
            {/* <p>{list}</p> */}
        </div>
    );
}

export default Product;