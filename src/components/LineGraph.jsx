// components/LineChart.js
import React from "react";
import { Line } from "react-chartjs-2";

const LineChart = ({ data, options }) => {
  const defaultOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
  };

  return <Line data={data} options={options || defaultOptions} />;
};

export default LineChart;
