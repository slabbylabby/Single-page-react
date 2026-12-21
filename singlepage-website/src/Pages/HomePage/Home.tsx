import React from 'react'

import InfoSection from "../../components/InfoSection/InfoSection"
import { homeObjOne1 } from "../Data";
import DataTable from '../../components/DataTable/DataTable';

const Home = () => {
  return (
    <>
      <DataTable />
      <InfoSection {...homeObjOne1} />
    </>
  );
}

export default Home