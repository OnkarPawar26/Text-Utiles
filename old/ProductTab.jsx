import Product from './Product';

function ProductTab(){
    // let option = [<li>hi-tech</li>,<li>fast</li>]
    // let option2 = ["ho-tech","slow"]
    return(
        <>
            <Product title="Laptop" price={60000}  />
            <Product title="Mobile" price={40000}  />
            <Product title="Pen" price = {5} />
        </>
    );
}
export default ProductTab;