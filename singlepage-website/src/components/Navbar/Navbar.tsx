import React, { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { IconContext } from "react-icons/lib";
import { useFileUpload } from "../../hooks/useFileUpload";
import {
  Nav,
  NavbarContainer,
  NavLogo,
  NavIcon,
  MobileIcon,
  NavMenu,
  NavItem,
  NavLinks,
  ImportButton,
} from "./Navbar.elements";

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

const Navbar = ({ onDataChange }: { onDataChange?: (data: InventoryData, fileName: string) => void }) => {
  const [click, setClick] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => setClick(!click);

  const showButton = () => {
    if (window.innerWidth <= 960) {
      setClick(false);
    }
  };

  const handleFileUpload = useFileUpload((data, fileName) => {
    onDataChange?.(data, fileName);
  });

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  useEffect(() => {
    window.addEventListener("resize", showButton);
    return () => window.removeEventListener("resize", showButton);
  }, []);

  return (
    <IconContext.Provider value={{ color: "#fff" }}>
      <Nav>
        <NavbarContainer>
          <NavLogo to="/">
            <NavIcon />
            MPL Inventory Tracker beta
          </NavLogo>
          <MobileIcon onClick={handleClick}>
            {click ? <FaTimes /> : <FaBars />}
          </MobileIcon>
          <NavMenu onClick={handleClick} click={click}>
            <NavItem>
              <NavLinks to="/">Home</NavLinks>
            </NavItem>
            <NavItem>
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleFileUpload}
                style={{
                  display: "none",
                }}
                id="excel-upload-navbar"
              />
              <ImportButton onClick={handleImportClick}>
                📥 Import Excel File
              </ImportButton>
            </NavItem>
          </NavMenu>
        </NavbarContainer>
      </Nav>
    </IconContext.Provider>
  );
};

export default Navbar;
