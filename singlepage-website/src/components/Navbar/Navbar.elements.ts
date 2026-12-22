import styled from "styled-components"
import { Conatainer } from "../../GlobalStyles";
import { FaMagento } from "react-icons/fa"
import { Link } from "react-router-dom"

export const Nav = styled.nav`
  background: #1a1a1a;
  height: 70px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1rem;
  position: sticky;
  top: 0;
  z-index: 999;
  box-shadow: 0 4px 12px rgba(207, 46, 46, 0.2);
  border-bottom: 3px solid #cf2e2e;
`;

export const NavbarContainer = styled(Conatainer)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
  width: 100%;
  padding: 0;
  padding-left: 15px;
  padding-right: 30px;
`

export const NavLogo = styled(Link)`
  color: #fff;
  cursor: pointer;
  text-decoration: none;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  white-space: nowrap;
  flex-shrink: 0;
  font-weight: 600;
  letter-spacing: 0.5px;
  margin-right: auto;
`

export const NavIcon = styled(FaMagento)`
  margin-right: 0.75rem;
  color: #cf2e2e;
  font-size: 1.8rem;
`

export const MobileIcon = styled.div`
  display: none;

  @media screen and (max-width: 960px) {
    display: block;
    position: absolute;
    top: 50%;
    right: 1rem;
    transform: translateY(-50%);
    font-size: 1.5rem;
    cursor: pointer;
    color: #fff;
  }
`;

interface NavMenuProps {
  click?: boolean;
}

export const NavMenu = styled.ul<NavMenuProps>`
  display: flex;
  align-items: center;
  list-style: none;
  text-align: center;
  margin-left: 0;
  gap: 1rem;

  @media screen and (max-width: 960px) {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: calc(100vh - 50px);
    position: absolute;
    top: 50px;
    left: ${({ click }) => (click ? 0 : "-100%")};
    opacity: 1;
    transition: all 0.5s ease-in-out;
    background: #32373c;
    overflow-y: auto;
    gap: 0;
  }
`;

export const NavItem = styled.li`
  height: 70px;
  border-bottom: 3px solid transparent;
  display: flex;
  align-items: center;

  &:hover {
    border-bottom: 3px solid #cf2e2e;
    background: rgba(207, 46, 46, 0.05);
  }

  @media screen and (max-width: 960px) {
    width: 100%;
    height: auto;
    border-bottom: none;

    &:hover {
      background: rgba(207, 46, 46, 0.1);
    }
  }
`;

export const NavLinks = styled(Link)`
  color: #fff;
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 0.5rem 1.5rem;
  height: 100%;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    color: #ff6900;
  }

  @media screen and (max-width: 960px) {
    text-align: center;
    padding: 1.5rem;
    width: 100%;
    display: table;
    font-size: 1rem;

    &:hover {
      color: #cf2e2e;
      transition: all 0.3s ease;
    }
  }
`;

export const ImportButton = styled.button`
  background: linear-gradient(to right, #cf2e2e, #ff6900);
  color: #fff;
  border: none;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  height: 50px;
  white-space: nowrap;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(207, 46, 46, 0.3);

  &:hover {
    box-shadow: 0 6px 16px rgba(207, 46, 46, 0.5);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }

  @media screen and (max-width: 960px) {
    height: auto;
    padding: 1.5rem;
    width: 100%;
    justify-content: center;
    margin-top: 10px;
  }
`;