import React, { useState } from "react";
import styled from "styled-components";
import { FaChevronDown, FaChevronUp, FaEdit, FaSave, FaTimes } from "react-icons/fa";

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
type InventoryStatus = InventoryItem["status"];

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6px 10px;
  border: 0;
  border-radius: 4px;
  background: linear-gradient(to right, #cf2e2e, #ff6900);
  color: #fff;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(207, 46, 46, 0.25);
  transition: box-shadow 0.2s ease, transform 0.2s ease;

  &:hover {
    box-shadow: 0 4px 10px rgba(207, 46, 46, 0.4);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.55;
    transform: none;
  }
`;

const QuantityControl = styled.div`
  display: inline-flex;
  align-items: stretch;
  width: 70px;
  border: 1px solid #60666c;
  border-radius: 4px;
  background: #2a2e31;
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus-within {
    border-color: #ff6900;
    box-shadow: 0 0 0 2px rgba(255, 105, 0, 0.25);
  }
`;

const QuantityInput = styled.input`
  box-sizing: border-box;
  width: 50px;
  min-width: 0;
  padding: 6px 4px;
  border: 0;
  background: transparent;
  color: #fff;
  font: inherit;
  font-size: 13px;
  text-align: center;
  appearance: textfield;

  &:focus {
    outline: none;
  }

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    margin: 0;
    appearance: none;
  }
`;

const QuantityStepper = styled.div`
  display: flex;
  flex-direction: column;
  width: 20px;
  border-left: 1px solid #60666c;
`;

const QuantityStepperButton = styled.button`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  background: transparent;
  color: #ff6900;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover:not(:disabled) {
    background: linear-gradient(to right, #cf2e2e, #ff6900);
    color: #fff;
  }

  &:focus-visible {
    position: relative;
    z-index: 1;
    outline: 2px solid #ff6900;
    outline-offset: -2px;
  }

  &:disabled {
    color: #60666c;
    cursor: not-allowed;
  }
`;

const StatusSelect = styled.select`
  box-sizing: border-box;
  max-width: 100%;
  padding: 6px 26px 6px 8px;
  border: 1px solid #60666c;
  border-radius: 4px;
  background: #2a2e31;
  color: #fff;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:focus {
    border-color: #ff6900;
    outline: none;
    box-shadow: 0 0 0 2px rgba(255, 105, 0, 0.25);
  }

  option {
    background: #2a2e31;
    color: #fff;
  }
`;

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
  const [editingRow, setEditingRow] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<{ quantity: string; status: InventoryStatus } | null>(null);

  React.useEffect(() => {
    if (externalData) {
      setInventoryData(externalData);
    }
  }, [externalData]);

  const startEditing = (rowKey: string, item: InventoryItem) => {
    setEditingRow(rowKey);
    setEditValues({ quantity: String(item.quantity), status: item.status });
  };

  const saveEdit = (categoryName: string, subcategoryName: string, itemIndex: number) => {
    if (!editValues || editValues.quantity === "") return;

    setInventoryData((currentData) => ({
      ...currentData,
      [categoryName]: {
        ...currentData[categoryName],
        [subcategoryName]: currentData[categoryName][subcategoryName].map((item, index) =>
          index === itemIndex
            ? { ...item, quantity: Number(editValues.quantity), status: editValues.status }
            : item
        ),
      },
    }));
    setEditingRow(null);
    setEditValues(null);
  };

  const cancelEdit = () => {
    setEditingRow(null);
    setEditValues(null);
  };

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
                          colSpan={4}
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
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {items.map((item, idx) => (
                        (() => {
                          const rowKey = `${categoryName}-${subcategoryName}-${idx}`;
                          const isEditing = editingRow === rowKey;

                          return (
                        <tr
                          key={rowKey}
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
                            {isEditing && editValues ? (
                              <QuantityControl>
                                <QuantityInput
                                  type="number"
                                  inputMode="numeric"
                                  min={0}
                                  step={1}
                                  aria-label={`Quantity for ${item.name}`}
                                  value={editValues.quantity}
                                  onChange={(event) => {
                                    const quantity = event.target.value;
                                    if (quantity === "" || /^[0-9]+$/.test(quantity)) {
                                      setEditValues({ ...editValues, quantity });
                                    }
                                  }}
                                />
                                <QuantityStepper>
                                  <QuantityStepperButton
                                    type="button"
                                    aria-label={`Increase quantity for ${item.name}`}
                                    onClick={() => setEditValues({
                                      ...editValues,
                                      quantity: String((Number(editValues.quantity) || 0) + 1),
                                    })}
                                  >
                                    <FaChevronUp aria-hidden="true" size={8} />
                                  </QuantityStepperButton>
                                  <QuantityStepperButton
                                    type="button"
                                    aria-label={`Decrease quantity for ${item.name}`}
                                    disabled={Number(editValues.quantity) <= 0}
                                    onClick={() => setEditValues({
                                      ...editValues,
                                      quantity: String(Math.max(0, Number(editValues.quantity) - 1)),
                                    })}
                                  >
                                    <FaChevronDown aria-hidden="true" size={8} />
                                  </QuantityStepperButton>
                                </QuantityStepper>
                              </QuantityControl>
                            ) : item.quantity}
                          </td>
                          <td
                            style={{
                              padding: "9px 10px",
                              textAlign: "center",
                              border: "1px solid #2a2e31",
                            }}
                          >
                            {isEditing && editValues ? (
                              <StatusSelect
                                aria-label={`Status for ${item.name}`}
                                value={editValues.status}
                                onChange={(event) => setEditValues({
                                  ...editValues,
                                  status: event.target.value as InventoryStatus,
                                })}
                              >
                                <option value="In Stock">In Stock</option>
                                <option value="Low Stock">Low Stock</option>
                                <option value="Out of Stock">Out of Stock</option>
                              </StatusSelect>
                            ) : <span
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
                            </span>}
                          </td>
                          <td style={{ padding: "9px 10px", textAlign: "center", border: "1px solid #2a2e31" }}>
                            {isEditing ? (
                              <>
                                <ActionButton
                                  type="button"
                                  disabled={editValues?.quantity === ""}
                                  aria-label="Save changes"
                                  title="Save changes"
                                  onClick={() => saveEdit(categoryName, subcategoryName, idx)}
                                >
                                  <FaSave aria-hidden="true" />
                                </ActionButton>{" "}
                                <ActionButton
                                  type="button"
                                  aria-label="Cancel editing"
                                  title="Cancel editing"
                                  onClick={cancelEdit}
                                >
                                  <FaTimes aria-hidden="true" />
                                </ActionButton>
                              </>
                            ) : (
                              <ActionButton
                                type="button"
                                aria-label={`Edit ${item.name}`}
                                title={`Edit ${item.name}`}
                                onClick={() => startEditing(rowKey, item)}
                              >
                                <FaEdit aria-hidden="true" />
                              </ActionButton>
                            )}
                          </td>
                        </tr>
                          );
                        })()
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
