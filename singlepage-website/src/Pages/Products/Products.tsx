import React from "react";
import  InfoSection  from "../../compoents/InfoSection/InfoSection";
import { homeObjOne1, homeObjOne2 } from "../Data";

function Products() {
  return (
    <html>
      <button>help</button>
   

    <>
      <InfoSection {...homeObjOne1} />
      <InfoSection {...homeObjOne2} />
    </>

     </html>
  );
}

export default Products;
