import React from "react";
import InfoSection from "../../components/InfoSection/InfoSection";
import Pricing from "../../components/Pricing/Pricing";
import { homeObjOne1, homeObjOne3 } from "../Data";

function Services() {
  return (
    <>
      <Pricing />
      <InfoSection {...homeObjOne1} />
      <InfoSection {...homeObjOne3} />
    </>
  );
}

export default Services;
