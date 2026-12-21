import styled from "styled-components";

export const TableWrapper = styled.div`
  color: #1c2237;
  padding: 80px 0;
  background: #fff;
  
  @media screen and (max-width: 768px) {
    padding: 50px 0;
  }
`;

export const TableContainer = styled.div`
  z-index: 1;
  width: 100%;
  max-width: 1300px;
  margin-right: auto;
  margin-left: auto;
  padding-left: 50px;
  padding-right: 50px;

  @media screen and (max-width: 991px) {
    padding-left: 30px;
    padding-right: 30px;
  }
`;

export const TableHeading = styled.h2`
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 50px;
  color: #1c2237;
  text-align: center;

  @media screen and (max-width: 768px) {
    font-size: 32px;
    margin-bottom: 30px;
  }
`;

export const TableScroll = styled.div`
  overflow-x: auto;
  border-radius: 10px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  
  @media screen and (max-width: 768px) {
    overflow-x: scroll;
    -webkit-overflow-scrolling: touch;
  }
`;

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-family: "Source Sans Pro", sans-serif;
  font-size: 14px;

  @media screen and (max-width: 768px) {
    font-size: 12px;
  }
`;

export const TableHead = styled.thead`
  background: linear-gradient(to right, #4859f7, #0467fb);
  color: #fff;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

export const HeadRow = styled.tr`
  &:nth-child(1) {
    background: linear-gradient(to right, #4859f7, #0467fb);
  }

  &:nth-child(2) {
    background: rgba(72, 89, 247, 0.9);
  }

  &:nth-child(3) {
    background: rgba(72, 89, 247, 0.85);
  }
`;

export const HeadCell = styled.th`
  padding: 16px 12px;
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.5px;

  @media screen and (max-width: 768px) {
    padding: 10px 6px;
    font-size: 10px;
  }
`;

export const TableBody = styled.tbody``;

export const BodyRow = styled.tr`
  background: #fff;
  border-bottom: 1px solid #e0e0e0;
  transition: background-color 0.3s ease;

  &:hover {
    background: #f5f7ff;
  }

  &:last-child {
    border-bottom: none;
  }
`;

export const BodyCell = styled.td`
  padding: 14px 12px;
  text-align: center;
  border-right: 1px solid #f0f0f0;
  color: #1c2237;
  font-weight: 500;

  &:last-child {
    border-right: none;
  }

  @media screen and (max-width: 768px) {
    padding: 10px 6px;
  }
`;

export const StickyCell = styled(BodyCell)`
  background: #f8f9fb;
  font-weight: 600;
  color: #4859f7;
  border-right: 2px solid #4859f7;
  position: sticky;
  left: 0;
  z-index: 10;

  @media screen and (max-width: 768px) {
    min-width: 60px;
  }
`;

export const HighlightCell = styled(BodyCell)`
  background: rgba(72, 89, 247, 0.08);
  color: #0467fb;
  font-weight: 600;
  border-right: 2px solid #0467fb;
`;

export const SecondaryHighlightCell = styled(BodyCell)`
  background: rgba(74, 144, 226, 0.06);
  color: #1c2237;
`;

export const NoDataCell = styled(BodyCell)`
  color: #a9b3c1;
  font-style: italic;
`;
