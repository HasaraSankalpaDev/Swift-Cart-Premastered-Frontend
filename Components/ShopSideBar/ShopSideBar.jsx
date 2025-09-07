"use client";

import React, { useContext, useEffect, useState } from "react";
import ShopContent from "../ShopContent/ShopContent";
import MobileMenu from "./MobileMenu";
import SideBar from "./SideBar";
import { AppContext } from "@/app/Context/AppContext";

const ShopSideBar = () => {
  const { productsList, searchData, searchBarVisible } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);
  const [openFilter, setOpenFilter] = useState(null);

  const [selectedFilters, setSelectedFilters] = useState({
    Availability: [],
    Brands: [],
    Type: [],
  });
  const [filteredProducts, setFilteredProducts] = useState(productsList || []);

  // Handle filter selection
  const handleFilterChange = (filterName, option) => {
    setSelectedFilters((prev) => {
      const newFilters = { ...prev };
      if (newFilters[filterName].includes(option)) {
        newFilters[filterName] = newFilters[filterName].filter(
          (item) => item !== option
        );
      } else {
        newFilters[filterName] = [...newFilters[filterName], option];
      }
      return newFilters;
    });
  };

  // Filter products based on selected filters
  useEffect(() => {
    const filtered = productsList.filter((product) => {
      // Safety check for undefined fields
      if (!product) return false;

      // Availability filter
      if (
        selectedFilters.Availability.length > 0 &&
        !selectedFilters.Availability.includes(product.availability)
      ) {
        return false;
      }

      // Type Filter
      if (
        selectedFilters.Type.length > 0 &&
        !selectedFilters.Type.includes(product.type)
      ) {
        return false;
      }

      // Brand filter
      if (
        selectedFilters.Brands.length > 0 &&
        !selectedFilters.Brands.some((brand) =>
          product.brand?.trim().toLowerCase().includes(brand.toLowerCase())
        )
      ) {
        return false;
      }

      // Search Filter
      if (searchData && searchBarVisible) {
        return product.productName
          ?.toLowerCase()
          .includes(searchData.toLowerCase());
      }

      return true;
    });

    setFilteredProducts(filtered);
  }, [productsList, selectedFilters, searchData, searchBarVisible]);

  // Clear all filters
  const clearAllFilters = () => {
    setSelectedFilters({
      Availability: [],
      Brands: [],
      Type: [],
    });
  };

  return (
    <>
      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        openFilter={openFilter}
        setOpenFilter={setOpenFilter}
        handleFilterChange={handleFilterChange}
        selectedFilters={selectedFilters}
        setSelectedFilters={setSelectedFilters}
      />

      {/* Desktop Side Bar */}
      <SideBar
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        openFilter={openFilter}
        setOpenFilter={setOpenFilter}
        handleFilterChange={handleFilterChange}
        selectedFilters={selectedFilters}
        setSelectedFilters={setSelectedFilters}
        clearAllFilters={clearAllFilters}
      />

      {/* Main Content Page */}
      <ShopContent products={filteredProducts} />
    </>
  );
};

export default ShopSideBar;
