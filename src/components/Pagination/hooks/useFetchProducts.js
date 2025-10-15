import { useEffect, useState } from "react";
import { API } from "../constants";

export const useFetchProducts = () => {
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    const data = await fetch(API);
    const json = await data.json();
    setProducts(json.products);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return products;
};
