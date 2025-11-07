import React from "react";
import { LineChart } from "@mui/x-charts/LineChart";

const Attendencechart = () => {
  return (
    <div classNameName="chart">
      <div className="container">
        <div className="row align-items-start">
          <div className="col col-sm-12  col-lg-6">
            <LineChart
              xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
              series={[
                {
                  data: [2, 5.5, 2, 8.5, 1.5, 5],
                  area: true,
                },
              ]}
              height={300}
            />
          </div>
          <div className="col col-sm-12  col-lg-6">
            <LineChart
              xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
              series={[
                {
                  data: [2, 5.5, 2, 8.5, 1.5, 5],
                  area: true,
                },
              ]}
              height={300}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Attendencechart;
