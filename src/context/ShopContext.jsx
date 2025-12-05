import React, { createContext, useState, useEffect } from 'react';
import heroFarm from '../assets/hero-farm.png';
import heroSplash from '../assets/hero-splash.png';
import productMilk from '../assets/product-milk.png';
import productPaneer from '../assets/product-paneer.png';
import productBakery from '../assets/product-bakery.png';
import icecreamChocolate from '../assets/icecream-chocolate.png';
import icecreamStrawberry from '../assets/icecream-strawberry.png';
import icecreamMango from '../assets/icecream-mango.png';
import icecreamPista from '../assets/icecream-pista.png';
import sweetGulabJamun from '../assets/sweet-gulab-jamun.png';
import sweetRasgulla from '../assets/sweet-rasgulla.png';
import sweetKajuKatli from '../assets/sweet-kaju-katli.png';
import sweetMotichoor from '../assets/sweet-motichoor.png';

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  // Initial Product Data
  const initialProducts = [
    { id: 6, name: "Belgian Chocolate", price: 220, category: "icecream", image: icecreamChocolate, rating: 4.9, unit: "500ml", featured: true, description: "Rich dark chocolate with shavings.", calories: "120 kcal", stock: 50 },
    { id: 7, name: "Strawberry Bliss", price: 200, category: "icecream", image: icecreamStrawberry, rating: 4.8, unit: "500ml", featured: true, description: "Made with fresh strawberries.", calories: "110 kcal", stock: 40 },
    { id: 8, name: "Alphonso Mango", price: 210, category: "icecream", image: icecreamMango, rating: 4.9, unit: "500ml", featured: true, description: "The king of fruits in a scoop.", calories: "115 kcal", stock: 45 },
    { id: 9, name: "Pista Royale", price: 230, category: "icecream", image: icecreamPista, rating: 4.9, unit: "500ml", featured: true, description: "Loaded with roasted pistachios.", calories: "130 kcal", stock: 30 },
    { id: 13, name: "Gulab Jamun", price: 150, category: "sweets", image: sweetGulabJamun, rating: 4.9, unit: "250g", description: "Hot, syrup-soaked dumplings.", calories: "300 kcal", stock: 100 },
    { id: 14, name: "Rasgulla", price: 140, category: "sweets", image: sweetRasgulla, rating: 4.8, unit: "250g", description: "Soft, spongy cottage cheese balls.", calories: "250 kcal", stock: 80 },
    { id: 15, name: "Kaju Katli", price: 400, category: "sweets", image: sweetKajuKatli, rating: 4.9, unit: "250g", description: "Premium cashew fudge.", calories: "350 kcal", stock: 60 },
    { id: 16, name: "Motichoor Laddoo", price: 180, category: "sweets", image: sweetMotichoor, rating: 4.7, unit: "250g", description: "Melt-in-mouth gram flour balls.", calories: "320 kcal", stock: 90 },
    { id: 1, name: "Full Cream Milk", price: 60, category: "milk", image: productMilk, rating: 4.9, unit: "1L", description: "Rich and creamy.", calories: "150 kcal", stock: 200 },
    { id: 3, name: "Fresh Paneer", price: 120, category: "paneer", image: productPaneer, rating: 4.9, unit: "250g", description: "Soft, fresh cottage cheese.", calories: "200 kcal", stock: 50 },
    { id: 4, name: "Chocolate Brownie", price: 80, category: "bakery", image: productBakery, rating: 4.6, unit: "piece", description: "Fudgy, rich chocolate.", calories: "250 kcal", stock: 40 },
    { id: 5, name: "Butter Croissant", price: 45, category: "bakery", image: productBakery, rating: 4.5, unit: "piece", description: "Flaky, buttery pastry.", calories: "180 kcal", stock: 30 },
  ];

  // Load from LocalStorage or use initial
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('products');
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // Actions
  const updateStock = (productId, newStock) => {
    setProducts(prev => prev.map(p => 
      p.id === productId ? { ...p, stock: parseInt(newStock) } : p
    ));
  };

  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const addProduct = (newProduct) => {
    setProducts(prev => [...prev, { ...newProduct, id: Date.now() }]);
  };

  const placeOrder = (cartItems, total) => {
    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      items: cartItems,
      total: total,
      status: 'Completed'
    };

    // Deduct stock
    const updatedProducts = products.map(product => {
      const cartItem = cartItems.find(item => item.id === product.id);
      if (cartItem) {
        return { ...product, stock: product.stock - cartItem.quantity };
      }
      return product;
    });

    setProducts(updatedProducts);
    setOrders(prev => [newOrder, ...prev]);
    return true;
  };

  // Employee Management
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('employees');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Rajesh Kumar", role: "Manager", email: "rajesh@jasandmey.com" },
      { id: 2, name: "Suresh Singh", role: "Delivery", email: "suresh@jasandmey.com" }
    ];
  });

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const addEmployee = (employee) => {
    setEmployees(prev => [...prev, { ...employee, id: Date.now() }]);
  };

  const deleteEmployee = (id) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
  };

  return (
    <ShopContext.Provider value={{ 
      products, 
      orders, 
      updateStock, 
      deleteProduct, 
      addProduct, 
      placeOrder,
      employees,
      addEmployee,
      deleteEmployee 
    }}>
      {children}
    </ShopContext.Provider>
  );
};
