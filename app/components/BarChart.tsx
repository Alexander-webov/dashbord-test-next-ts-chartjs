"use client";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import { useEffect, useState } from "react";
import { MdBorderColor } from "react-icons/md";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
  Title
);

function BarChart() {
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Sales",
      },
    },
  };

  const labels = ["January", "February", "March", "April", "May", "June"];
  const data = {
    labels,
    datasets: [
      {
        label: "Salse $",
        data: [18127, 22201, 19490, 17938, 24587, 17984, 22587],
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
      {
        label: "New customer",
        data: [34, 52, 345, 43, 645, 87, 4454],
        backgroundColor: "rgba(53, 162, 235, 0.5)",
      },
    ],
  };
  return (
    <>
      <div className="w-full md:col-span-2 relative lg:h-[70vh] h-[50vh] m-auto p-4 border rounded-lg  border-gray-200 bg-white">
        <Bar data={data} options={options} />
      </div>
    </>
  );
}

export default BarChart;
