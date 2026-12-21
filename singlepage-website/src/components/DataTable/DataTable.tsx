import React, { useState } from "react";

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

const DataTable = ({ inventoryData: externalData }: { inventoryData?: InventoryData | null }) => {
  const [inventoryData, setInventoryData] = useState<InventoryData>(externalData || data);

  React.useEffect(() => {
    if (externalData) {
      setInventoryData(externalData);
    }
  }, [externalData]);

  return (
    <div style={{ padding: "40px 20px", background: "#32373c", color: "#ffffff", minHeight: "100vh" }}>
      <div style={{ maxWidth: "100%", width: "100%", margin: "0 auto" }}>
        {/* Categories */}
        {Object.entries(inventoryData).map(([categoryName, subcategories]) => (
          <div key={categoryName} style={{ marginBottom: "50px" }}>
            {/* Category Title */}
            <h2
              style={{
                fontSize: "22px",
                fontWeight: "600",
                marginBottom: "15px",
                color: "#ffffff",
                borderBottom: "3px solid #cf2e2e",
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
                          background: "linear-gradient(to right, #cf2e2e, #ff6900)",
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
                          background: "#2a2e31",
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
                            background: "#3d4248",
                            borderBottom: "1px solid #2a2e31",
                            transition: "background-color 0.3s ease",
                          }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLTableRowElement).style.background = "#4a4f54";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLTableRowElement).style.background = "#3d4248";
                          }}
                        >
                          <td
                            style={{
                              padding: "9px 10px",
                              textAlign: "left",
                              color: "#ffffff",
                              fontWeight: "500",
                              fontSize: "13px",
                              border: "1px solid #2a2e31",
                              lineHeight: "1.4",
                            }}
                          >
                            {item.name}
                          </td>
                          <td
                            style={{
                              padding: "9px 10px",
                              textAlign: "center",
                              color: "#ff6900",
                              fontWeight: "600",
                              fontSize: "13px",
                              border: "1px solid #2a2e31",
                              background: "rgba(207, 46, 46, 0.1)",
                              lineHeight: "1.4",
                            }}
                          >
                            {item.quantity}
                          </td>
                          <td
                            style={{
                              padding: "9px 10px",
                              textAlign: "center",
                              border: "1px solid #2a2e31",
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
