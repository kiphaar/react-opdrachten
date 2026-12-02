const Product = ({productName, price, description}) => {
    return ( 

        <section>
            <h2>{productName}</h2>
            <h2>{price}</h2>
            <h2>{description}</h2>
            <button>Product toeveige</button>
        </section>
     );
}
 
export default Product;