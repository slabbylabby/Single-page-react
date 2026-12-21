import * as XLSX from "xlsx";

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

type InventoryData = Record<string, Category>;

export const useFileUpload = (onDataChange: (data: InventoryData, fileName: string) => void) => {
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        const workbook = XLSX.read(arrayBuffer, { type: "array" });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);

        // Transform Excel data to our format
        const transformedData: InventoryData = {};

        jsonData.forEach((row) => {
          const category = row.Category || "Uncategorized";
          const subcategory = row.Subcategory || "General";

          if (!transformedData[category]) {
            transformedData[category] = {};
          }

          if (!transformedData[category][subcategory]) {
            transformedData[category][subcategory] = [];
          }

          transformedData[category][subcategory].push({
            name: row["Product Name"] || row.Name || "",
            sku: row.SKU || row.Sku || "",
            quantity: parseInt(row.Quantity) || 0,
            price: parseFloat(row.Price) || 0,
            status: row.Status || "In Stock",
          });
        });

        onDataChange(transformedData, file.name);
        alert(`✅ Successfully imported ${jsonData.length} items from ${file.name}`);
      } catch (error) {
        alert("❌ Error reading Excel file. Please ensure it has columns: Category, Subcategory, Product Name, SKU, Quantity, Price, Status");
        console.error(error);
      }
    };

    reader.readAsArrayBuffer(file);
    event.target.value = "";
  };

  return handleFileUpload;
};
