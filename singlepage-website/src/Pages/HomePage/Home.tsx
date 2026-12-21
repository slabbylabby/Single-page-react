import React from 'react'
import DataTable from '../../components/DataTable/DataTable';

interface InventoryItem {
  name: string;
  sku: string;
  quantity: number;
  price: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
}

interface Category {
  [key: string]: InventoryItem[];
}

type InventoryData = Record<string, Category> | null;

const Home = ({ inventoryData }: { inventoryData?: InventoryData }) => {
  return (
    <DataTable inventoryData={inventoryData} />
  );
}

export default Home