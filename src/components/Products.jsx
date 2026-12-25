import { use, useEffect, useState } from "react";
import { productLists } from "../services/productServices";
import ErrorToast from "./ErrorToast";

const Products = () => {
  const [message, setMessage] = useState("");
  const [displayError, setDisplayError] = useState(false);
  useEffect(() => {
    getProductList();
  }, []);

  const getProductList = async () => {
    try {
      let products = await productLists();
      console.log("products", products);
    } catch (error) {
      console.log(error.message);
      setMessage(error.message);
      setDisplayError(true);
    }
  };

  const handleClose = () => {
    setMessage("");
    setDisplayError(false);
  };
  return (
    <>
      <h2>Product Lists</h2>
      {displayError && <ErrorToast message={message} onClose={handleClose} />}
    </>
  );
};
export default Products;
