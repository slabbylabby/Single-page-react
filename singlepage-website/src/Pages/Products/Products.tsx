import React from "react";
import InfoSection from "../../components/InfoSection/InfoSection";
import { homeObjOne1, homeObjOne2 } from "../Data";

function Products() {
  return (
    <>
      <InfoSection {...homeObjOne1} />
      <InfoSection {...homeObjOne2} />
    </>
  );
}

export default Products;
