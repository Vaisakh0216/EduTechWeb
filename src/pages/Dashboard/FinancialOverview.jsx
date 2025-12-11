import { Card } from "@mui/material";
import React from "react";
import ReactApexChart from "react-apexcharts";

const PieChart = ({ title, subtitle, keySeries, valueSeries }) => {
  console.log("the", keySeries, valueSeries);
  const options = {
    chart: {
      type: "pie",
    },
    labels: keySeries ? keySeries : "",
    theme: {
      monochrome: {
        enabled: true,
        color: "#898989",
      },
    },
    plotOptions: {
      pie: {
        dataLabels: {
          offset: -5,
        },
      },
    },
    grid: {
      padding: {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      },
    },
    dataLabels: {
      formatter: function (val, opts) {
        const name = opts.w.globals.labels[opts.seriesIndex];
        return [name, val.toFixed(1) + "%"];
      },
    },
    legend: {
      show: false,
    },
    title: {
      text: title,
      align: "left",
    },
    subtitle: {
      text: subtitle,
      align: "left",
    },
  };

  return (
    <Card
      sx={{
        borderRadius: "10px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        flexGrow: "1",
      }}
    >
      <ReactApexChart
        options={options}
        series={valueSeries ? valueSeries : ""}
        type="pie"
        width={410}
      />
    </Card>
  );
};

export default PieChart;
