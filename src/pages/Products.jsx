import { Link, useLocation, useSearchParams } from "react-router";
import { getProducts } from "../fakeAPI";


export const Products = () => {
  const products = getProducts()

   const [searchParams, setSearchParams] = useSearchParams()

   console.log(searchParams.get("name"))

   const productName = searchParams.get("name") ?? ""

   const filteredProducts = products.filter(p =>
  p.name.toLowerCase().includes(productName.toLocaleLowerCase()))

    const updateQueryString = (e) => {
      const query = e.target.value

      const nextParam = query !== "" ? {name: query} : {}

setSearchParams(nextParam)
    }

    const location = useLocation()
    console.log(location);
    

  return (
    <main>
      <h1>Products</h1>
      <input type="text" onChange={updateQueryString} />

      {filteredProducts.map(product => (<div key={product.id}>
        <Link to={product.id} state={{ from : location}}>
          {product.name}
        </Link>
      </div>))}
    </main>
  );
};