import React, { useState } from "react";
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

// Inventory Management System Data
const data: InventoryData = {
  "Mobility": {
    "Phones - Verizon": [
      { name: "Phones", sku: "IPHN001", quantity: 42, price: 999, status: "In Stock" },
      { name: "Ipads", sku: "SAMS001", quantity: 8, price: 899, status: "Low Stock" },
      { name: "Jetpacks", sku: "GOOG001", quantity: 25, price: 799, status: "In Stock" },
    ],
    "Phones - AT&T": [
      { name: "Phones", sku: "IPHN001", quantity: 42, price: 999, status: "In Stock" },
      { name: "Ipads", sku: "SAMS001", quantity: 8, price: 899, status: "Low Stock" },
      { name: "Jetpacks", sku: "GOOG001", quantity: 25, price: 799, status: "In Stock" },
    ],
    "Chargers": [
      { name: "USB-C Charger 65W", sku: "CHAR001", quantity: 120, price: 49, status: "In Stock" },
      { name: "Wireless Charger", sku: "CHAR002", quantity: 1, price: 29, status: "Low Stock" },
      { name: "Lightning Cable", sku: "CHAR003", quantity: 0, price: 19, status: "Out of Stock" },
    ],
    "Cases": [
      { name: "Phone Case Silicone", sku: "CASE001", quantity: 85, price: 15, status: "In Stock" },
      { name: "Laptop Sleeve 13\"", sku: "CASE002", quantity: 12, price: 35, status: "Low Stock" },
    ],
  },
  "Laptops": {
    "Laptops": [
      { name: "10Keys New", sku: "LAPB001", quantity: 15, price: 1999, status: "In Stock" },
      { name: "10Keys Old", sku: "LAPD001", quantity: 3, price: 1299, status: "Low Stock" },
      { name: "Regs New", sku: "LAPT001", quantity: 0, price: 999, status: "Out of Stock" },
      { name: "Regs Old", sku: "LAPT001", quantity: 0, price: 999, status: "Out of Stock" },
    ],
  },
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "In Stock":
      return "bg-green-100 text-green-800";
    case "Low Stock":
      return "bg-yellow-100 text-yellow-800";
    case "Out of Stock":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const DataTable = () => {
  const [inventoryData, setInventoryData] = useState<InventoryData>(data);
  const [fileName, setFileName] = useState<string>("");

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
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

        setInventoryData(transformedData);
        alert(`✅ Successfully imported ${jsonData.length} items from ${file.name}`);
      } catch (error) {
        alert("❌ Error reading Excel file. Please ensure it has columns: Category, Subcategory, Product Name, SKU, Quantity, Price, Status");
        console.error(error);
      }
    };

    reader.readAsArrayBuffer(file);
    event.target.value = "";
  };

  return (
    <div style={{ padding: "40px 20px", background: "#101522", color: "#f7f8fa", minHeight: "100vh" }}>
      <div style={{ maxWidth: "100%", width: "100%", margin: "0 auto" }}>
        {/* Header Section */}
        <div style={{ marginBottom: "30px", display: "flex", alignItems: "center", justifyContent: "space-between", paddingRight: "20px" }}>
          <div>
            <h1 style={{ fontSize: "40px", fontWeight: "bold", marginBottom: "5px", color: "#f7f8fa", lineHeight: "1.2" }}>
              Inventory Management
            </h1>
            {fileName && (
              <p style={{ fontSize: "13px", color: "#4b59f7", fontWeight: "500", lineHeight: "1.4" }}>
                📄 Loaded from: {fileName}
              </p>
            )}
          </div>

          {/* Import Button */}
          <div style={{ position: "relative" }}>
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileUpload}
              style={{
                position: "absolute",
                opacity: 0,
                width: 0,
                height: 0,
                cursor: "pointer",
              }}
              id="excel-upload"
            />
            <label
              htmlFor="excel-upload"
              style={{
                display: "inline-block",
                padding: "10px 18px",
                background: "linear-gradient(to right, #4859F7, #0467FB)",
                color: "#fff",
                fontWeight: "600",
                fontSize: "13px",
                borderRadius: "6px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                border: "2px solid transparent",
                boxShadow: "0 2px 8px rgba(72, 89, 247, 0.3)",
                lineHeight: "1.4",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLLabelElement).style.boxShadow =
                  "0 4px 12px rgba(72, 89, 247, 0.5)";
                (e.currentTarget as HTMLLabelElement).style.transform =
                  "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLLabelElement).style.boxShadow =
                  "0 2px 8px rgba(72, 89, 247, 0.3)";
                (e.currentTarget as HTMLLabelElement).style.transform =
                  "translateY(0)";
              }}
            >
              📥 Import Excel File
            </label>
          </div>
        </div>

        {/* Categories */}
        {Object.entries(inventoryData).map(([categoryName, subcategories]) => (
          <div key={categoryName} style={{ marginBottom: "50px" }}>
            {/* Category Title */}
            <h2
              style={{
                fontSize: "22px",
                fontWeight: "600",
                marginBottom: "15px",
                color: "#f7f8fa",
                borderBottom: "3px solid #4859F7",
                paddingBottom: "8px",
                lineHeight: "1.3",
              }}
            >
              {categoryName}
            </h2>

            {/* Subcategories Grid - 2 Column Layout */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                marginBottom: "30px",
              }}
            >
              {Object.entries(subcategories).map(([subcategoryName, items]) => (
                <div key={subcategoryName} style={{ display: "flex", flexDirection: "column" }}>
                  {/* Table */}
                  <div
                    style={{
                      overflow: "auto",
                      borderRadius: "8px",
                      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                    }}
                  >
                    <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontFamily: '"Source Sans Pro", sans-serif',
                    }}
                  >
                    <thead>
                      {/* Category Header */}
                      <tr
                        style={{
                          background: "linear-gradient(to right, #4859F7, #0467FB)",
                        }}
                      >
                        <th
                          colSpan={3}
                          style={{
                            padding: "10px 12px",
                            textAlign: "left",
                            color: "#fff",
                            fontWeight: "600",
                            fontSize: "14px",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            lineHeight: "1.3",
                          }}
                        >
                          {subcategoryName}
                        </th>
                      </tr>

                      {/* Column Headers */}
                      <tr
                        style={{
                          background: "rgba(72, 89, 247, 0.9)",
                        }}
                      >
                        <th
                          style={{
                            padding: "9px 10px",
                            textAlign: "left",
                            color: "#fff",
                            fontWeight: "600",
                            fontSize: "12px",
                            textTransform: "uppercase",
                            letterSpacing: "0.3px",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            lineHeight: "1.3",
                          }}
                        >
                          Product Name
                        </th>
                        <th
                          style={{
                            padding: "9px 10px",
                            textAlign: "center",
                            color: "#fff",
                            fontWeight: "600",
                            fontSize: "12px",
                            textTransform: "uppercase",
                            letterSpacing: "0.3px",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            lineHeight: "1.3",
                          }}
                        >
                          Quantity
                        </th>
                        <th
                          style={{
                            padding: "9px 10px",
                            textAlign: "center",
                            color: "#fff",
                            fontWeight: "600",
                            fontSize: "12px",
                            textTransform: "uppercase",
                            letterSpacing: "0.3px",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            lineHeight: "1.3",
                          }}
                        >
                          Status
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {items.map((item, idx) => (
                        <tr
                          key={`${subcategoryName}-${idx}`}
                          style={{
                            background: "#1a2032",
                            borderBottom: "1px solid #2a3a52",
                            transition: "background-color 0.3s ease",
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLTableRowElement).style.background = "#2a3a52";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLTableRowElement).style.background = "#1a2032";
                          }}
                        >
                          <td
                            style={{
                              padding: "9px 10px",
                              textAlign: "left",
                              color: "#f7f8fa",
                              fontWeight: "500",
                              fontSize: "13px",
                              border: "1px solid #2a3a52",
                              lineHeight: "1.4",
                            }}
                          >
                            {item.name}
                          </td>
                          <td
                            style={{
                              padding: "9px 10px",
                              textAlign: "center",
                              color: "#4b59f7",
                              fontWeight: "600",
                              fontSize: "13px",
                              border: "1px solid #2a3a52",
                              background: "rgba(72, 89, 247, 0.15)",
                              lineHeight: "1.4",
                            }}
                          >
                            {item.quantity}
                          </td>
                          <td
                            style={{
                              padding: "9px 10px",
                              textAlign: "center",
                              border: "1px solid #2a3a52",
                            }}
                          >
                            <span
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: "4px 8px",
                                borderRadius: "14px",
                                fontSize: "11px",
                                fontWeight: "600",
                                lineHeight: "1.3",
                              }}
                              className={getStatusColor(item.status)}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataTable;
