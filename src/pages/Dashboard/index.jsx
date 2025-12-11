import {
  Grid2,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import Income from "./Income";
import AdmissionTotal from "./Admissions";
import TotalExpense from "./Expense";
import Net from "./NetProfit";
import PieChart from "./FinancialOverview";
import AreaChart from "./AdmissionBars";

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import dayjs from "dayjs";

import { getDashData } from "../../services/getDashboardData.js";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState();

  const userData = JSON.parse(localStorage.getItem("userInfo"));

  // ---- FILTER STATES ----
  const [branchId, setBranchId] = useState(1);

  // keep as array so fetchDashboard logic is the same
  const [dateRange, setDateRange] = useState([
    dayjs("2024-04-11"),
    dayjs("2025-05-21"),
  ]);

  // ---- Mock branch list (replace with API if needed) ----
  const branches = [
    { id: 1, name: "Mysore" },
    { id: 2, name: "Sulthan Bathery" },
  ];

  const fetchDashboard = () => {
    const payload = {
      start_date: dateRange[0]?.format("YYYY-MM-DD"),
      end_date: dateRange[1]?.format("YYYY-MM-DD"),
      branch_id: branchId,
    };

    console.log("Dashboard filter payload:", payload);

    getDashData(payload).then((res) => {
      setDashboardData(res);
    });
  };

  useEffect(() => {
    fetchDashboard();
  }, [dateRange, branchId]);

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {/* ---------------- HEADER ---------------- */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ width: "50%" }}>
          <h1 style={{ fontWeight: "500", fontSize: "35px", margin: 0 }}>
            Hi {userData?.name}
          </h1>
          <span style={{ color: "#898989" }}>Welcome Back</span>
        </div>

        {/* --------- FILTERS --------- */}
        <div
          style={{
            width: "50%",
            display: "flex",
            justifyContent: "flex-end",
            gap: "15px",
            alignItems: "center",
          }}
        >
          {/* ---- Branch Dropdown ---- */}
          <FormControl size="small" style={{ width: 150 }}>
            <InputLabel>Branch</InputLabel>
            <Select
              value={branchId}
              label="Branch"
              onChange={(e) => setBranchId(e.target.value)}
            >
              {branches.map((b) => (
                <MenuItem key={b.id} value={b.id}>
                  {b.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* ---- Date Pickers (From / To) ---- */}
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label="From"
              value={dateRange[0]}
              onChange={(newValue) => {
                setDateRange([newValue, dateRange[1]]);
              }}
              slotProps={{ textField: { size: "small" } }}
            />

            <DatePicker
              label="To"
              value={dateRange[1]}
              onChange={(newValue) => {
                setDateRange([dateRange[0], newValue]);
              }}
              slotProps={{ textField: { size: "small" } }}
            />
          </LocalizationProvider>

          {/* ---- Apply Filter Button ---- */}
          <Button
            variant="contained"
            style={{ height: 40, backgroundColor: "#0E8D57" }}
            onClick={fetchDashboard}
          >
            Apply
          </Button>
        </div>
      </div>

      {/* ---------------- TOP CARDS ---------------- */}
      <Grid2 container spacing={2} sx={{ marginTop: "50px" }}>
        <Income data={dashboardData?.profit} />
        <TotalExpense data={dashboardData?.totalExpense} />
        <Net data={dashboardData?.totalIncome} />
        <AdmissionTotal data={dashboardData?.totalAdmissions} />
      </Grid2>

      {/* ---------------- CHARTS ---------------- */}
      <Grid2 container spacing={2} sx={{ marginTop: "15px" }}>
        <PieChart
          title="Admissions on Each Days"
          subtitle="2025"
          keySeries={dashboardData?.admissionsByMonth?.map(
            (item) => item?.month
          )}
          valueSeries={dashboardData?.admissionsByMonth?.map(
            (item) => item?.count
          )}
        />

        <AreaChart title="Profit Range" subtitle="2025" width={450} />
      </Grid2>
    </div>
  );
}

export default Dashboard;
