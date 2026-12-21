import styled from "styled-components"
import { Conatainer } from "../../GlobalStyles";
import { FaMagento } from "react-icons/fa"
import { Link } from "react-router-dom"

export const Nav = styled.nav`
  background: #32373c;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1rem;
  position: sticky;
  top: 0;
  z-index: 999;
`;

export const NavbarContainer = styled(Conatainer)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 50px;
  width: 100%;
  padding: 0 30px;
`

export const NavLogo = styled(Link)`
  color: #fff;
  cursor: pointer;
  text-decoration: none;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  white-space: nowrap;
  flex-shrink: 0;
`

export const NavIcon = styled(FaMagento)`
  margin-right: 0.5rem;
  color: #cf2e2e;
`

export const MobileIcon = styled.div`
  display: none;

  @media screen and (max-width: 960px) {
    display: block;
    position: absolute;
    top: 0;
    right: 0;
    transform: translate(-100%, 60%) !important;
    font-size: 1.8rem;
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
  margin-left: auto;

  @media screen and (max-width: 960px) {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 90vh;
    position: absolute;
    top: 50px;
    left: ${({ click }) => (click ? 0 : "-100%")};
    opacity: 1;
    transition: all 0.5s ease-in-out;
    background: #32373c;
  }
`;

export const NavItem = styled.li`
  height: 50px;
  border-bottom: 2px solid transparent;
  display: flex;
  align-items: center;

  &:hover {
    border-bottom: 2px solid #cf2e2e;
  }

  @media screen and (max-width: 960px) {
    width: 100%;
    height: auto;

    &:hover {
      border: none;
    }
  }
`;

export const NavLinks = styled(Link)`
  color: #fff;
  display: flex;
  align-items: center;
  text-decoration: none;
  padding: 0.5rem 1rem;
  height: 100%;
  font-size: 0.95rem;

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
  padding: 0.5rem 1rem;
  font-size: 0.95rem;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  height: 50px;
  white-space: nowrap;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(207, 46, 46, 0.3);

  &:hover {
    box-shadow: 0 4px 12px rgba(207, 46, 46, 0.5);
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