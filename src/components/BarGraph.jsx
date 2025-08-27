import React from "react";
import { Bar } from "react-chartjs-2";

const BarChart = ({ data, options }) => {
  const defaultOptions = {
    responsive: true,
    plugins: { legend: { display: false } },
  };

  return <Bar data={data} options={options || defaultOptions} />;
};

export default BarChart;
