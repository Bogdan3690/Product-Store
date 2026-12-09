import { useParams } from "react-router";
import { getProductById } from "../fakeAPI";

export const ProductDetails = () => {
    const {productID} = useParams()

    const product = getProductById(productID)
    console.log(product)
  return (
    <main>
      <h1>Product {product.name}</h1>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iusto,
        laboriosam placeat incidunt rem illum animi nemo quibusdam quia
        voluptatum voluptate.
      </p>
    </main>
  );
};