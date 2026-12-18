import { createContext } from "react";

export const DataContext = createContext();

const ProductContext = ({ children }) => {
  const products = [
    {
      id: 1,
      name: "Creative Website",
      category: "Web Development",
      price: "₹9,999",
    },
    {
      id: 2,
      name: "Portfolio Design",
      category: "UI / UX Design",
      price: "₹4,999",
    },
    {
      id: 3,
      name: "E-Commerce Website",
      category: "Web Development",
      price: "₹19,999",
    },
    {
      id: 4,
      name: "Business Website",
      category: "Web Development",
      price: "₹14,999",
    },
  ];

  return (
    <div>
      <DataContext.Provider value={products}>{children}</DataContext.Provider>
    </div>
  );
};

export default ProductContext;
