import { Link } from "react-router";
import { getProducts } from "../fakeAPI";


export const Products = () => {
  const products = getProducts()
  console.log(products)
  return (
    <main>
      <h1>Products</h1>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
      </p>

      {products.map(product => (<div key={product.id}>
        <Link to={product.id}>
          {product.name}
        </Link>
      </div>))}
    </main>
  );
};