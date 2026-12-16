import { Link, useLocation, useParams } from "react-router";
import { getProductById } from "../fakeAPI";

export const ProductDetails = () => {
    const {productID} = useParams()

    const product = getProductById(productID)

    const location = useLocation()
    console.log(location);
    const backLinkHref = location.state?.from ?? "/products"
    
    console.log(product)
  return (
    <main>
      <Link to={backLinkHref}> → </Link>
      <h1>Product {product.name}</h1>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iusto,
        laboriosam placeat incidunt rem illum animi nemo quibusdam quia
        voluptatum voluptate.
      </p>
    </main>
  );
};