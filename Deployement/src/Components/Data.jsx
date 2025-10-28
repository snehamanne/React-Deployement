import Data1 from "../assets/DataJson.json";

export default function Data() {
  return (
    <>
      {Data1.Products.map((item) => (
        <div>
          <p>The name of the product is {item.name}</p>
          <p>The price of the product is {item.price}</p>
        </div>
      ))}
    </>
  );
}
