import axios from "axios";
import { createContext, useContext, useState } from "react";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState();
  const fetchAllProducts = async () => {
    try {
      const res = await axios.get(
        "https://dummyjson.com/products?limit=150"      );

      console.log("Fetched products:", res.data);

      // The fakestoreapi.com response is just an array (not inside `.products`)
      const productsData = res.data.products // ✅ no `.products`
      setData(productsData);
    } catch (error) {
      console.error("API error:", error);
    }
  };

  const getUniqueCategory = (data, property) => {
    let newVal = data?.map((curElem) => {
      return curElem[property];
    });
    newVal = ["All", ...new Set(newVal)];
    return newVal;
  };

  const categoryOnlyData = getUniqueCategory(data, "category");
  const brandOnlyData = getUniqueCategory(data, "brand");
  return (
    <DataContext.Provider
      value={{
        data,
        setData,
        fetchAllProducts,
        categoryOnlyData,
        brandOnlyData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const getData = () => useContext(DataContext);
