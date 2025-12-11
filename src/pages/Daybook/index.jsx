import React, { useState } from "react";
import BasicTable from "../../components/atoms/Table";
import { Avatar, Button, TextField } from "@mui/material";
import InvertColorsIcon from "@mui/icons-material/InvertColors";
import { DateRangePicker } from "rsuite";
import { useEffect } from "react";
import { format } from "date-fns";
import { getAllCategories } from "../../services/getAllCategories";
import DatePicker from "react-datepicker";
import { createTransaction } from "../../services/createTransaction";
import { getAllDaybookTransactions } from "../../services/getAllDaybookTransactions";
import SimpleDialogDemo from "../../components/atoms/DialogBox";

function Daybook() {
  const columns = [
    "Category",
    "Income",
    "Income Due",
    "Expense",
    "Expense Due",
    "Date",
  ];
  const [openDialog, setOpenDialog] = useState(false);
  const [allTransactions, setAllTransactions] = useState([]);
  const [completeTransactions, setCompleteTransactions] = useState([]);
  const [value, setValue] = useState(null);
  const [allCategories, setAllCategories] = useState();
  const [dateOfPayment, setDateOfPayment] = useState();
  const [selectedCategory, setSelectedCategory] = useState({
    id: "",
    name: "",
  });
  const [amount, setAmount] = useState();
  const [mode, setMode] = useState();
  const [createOrEdit, setCreateOrEdit] = useState("");

  const getTransactions = () => {
    const payload = {
      start_date: value?.length ? format(value[0], "dd-MM-yyyy") : "",
      end_date: value?.length ? format(value[1], "dd-MM-yyyy") : "",
    };
    getAllDaybookTransactions(payload).then((res) => {
      console.log("the result", res);
      setCompleteTransactions(res?.data);
      setAllTransactions(
        res?.data?.map((item) => ({
          categoty: (
            <span
              style={{
                padding: "5px",
                borderRadius: "8px 0px",
                fontWeight: "600",
              }}
            >
              {item?.category}
            </span>
          ),
          income: (
            <span
              style={
                item?.income > 0
                  ? {
                      backgroundColor: "#E1F5E6",
                      padding: "5px",
                      color: "#0E8D57",
                      borderRadius: "8px",
                      fontWeight: "600",
                    }
                  : {}
              }
            >
              {item?.income}
            </span>
          ),
          incomeDue: item?.income_due,
          expense: (
            <span
              style={
                item?.expense > 0
                  ? {
                      backgroundColor: "#FFE5DF",
                      padding: "5px",
                      color: "#B71C19",
                      borderRadius: "8px",
                      fontWeight: "600",
                    }
                  : {}
              }
            >
              {item?.expense}
            </span>
          ),
          expenseDue: item?.expense_due < 0 ? 0 : item?.expense_due,
          date: item?.date,
        }))
      );
    });
  };

  useEffect(() => {
    getTransactions();
  }, [value]);

  useEffect(() => {
    getAllCategories().then((res) => {
      setAllCategories(res);
    });
  }, []);

  const totalIncome = () => {
    return completeTransactions.reduce((sum, val) => {
      return sum + Number(val?.income);
    }, 0);
  };

  const totalExpense = () => {
    return completeTransactions.reduce((sum, val) => {
      return sum + Number(val?.expense);
    }, 0);
  };

  const saveTransaction = () => {
    const payload = {
      type: "debit",
      category: selectedCategory?.name,
      description: "-",
      transaction_date: format(dateOfPayment, "yyyy-MM-dd"),
      reference_id: "",
      amount: amount,
      mode_of_payment: mode,
      category_id: selectedCategory?.id,
      branch_id: 1,
    };
    createTransaction(payload).then((res) => {
      getTransactions();
      setAmount("");
      setDateOfPayment();
      setSelectedCategory({});
      setOpenDialog(false);
    });
  };

  return (
    <div>
      <h2>Daybook</h2>
      {/* <div
        style={{
          marginBottom: "20px",
          display: "flex",
          width: "100%",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "20%",
            display: "flex",
            flexDirection: "column",
            marginRight: "20px",
          }}
        >
          <label style={{ fontSize: "12px" }}>Select Date Range</label>
          <DateRangePicker
            size="lg"
            placeholder="-- / -- / ----"
            value={value}
            onChange={setValue}
          />
        </div>
        <div
          style={{
            width: "20%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <label style={{ fontSize: "12px" }}>Select Branch</label>
          <select
            id="my-select"
            name="branch_id"
            style={{
              height: "41px",
              borderRadius: "5px",
              borderColor: "lightgray",
              fontSize: "14px",
            }}
          >
            {" "}
            <option value="1">All Branches</option>
            <option value="2">Mysore</option>
            <option value="3">Pulpalli</option>
            <option value="4">Sulthan Bathery</option>
          </select>
        </div>
      </div> */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 10,
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            padding: "10px 8px",
            borderRadius: "5px",
            fontSize: "14px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "600",
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
            border: "1px solid white",
          }}
        >
          Total Income:
          <span
            style={{
              fontWeight: "600",
              marginLeft: "5px",
              color: "#599B87",
            }}
          >
            {totalIncome()}
          </span>
        </div>
        <div
          style={{
            padding: "10px 8px",
            borderRadius: "5px",
            fontSize: "14px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "600",
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
            border: "1px solid white",
          }}
        >
          Total Expense:{" "}
          <span
            style={{
              fontWeight: "600",
              marginLeft: "5px",
              color: "#B55756",
            }}
          >
            {totalExpense()}
          </span>
        </div>
        <div
          style={{
            padding: "10px 8px",
            borderRadius: "5px",
            fontSize: "14px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "600",
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
            border: "1px solid white",
          }}
        >
          Balance:{" "}
          <span
            style={{
              fontWeight: "600",
              marginLeft: "5px",
            }}
          >
            {totalIncome() - totalExpense()}
          </span>
        </div>
        <Button
          style={{
            textTransform: "inherit",
            height: "40px",
            borderRadius: "5px",
            color: "white",
          }}
          variant="contained"
          onClick={() => {
            setOpenDialog(true);
          }}
        >
          Add Tranaction
        </Button>
      </div>
      {openDialog && (
        <SimpleDialogDemo
          open={openDialog}
          setOpen={setOpenDialog}
          content={
            <div style={{ height: "300px" }}>
              <div style={{ padding: "0px 20px 0px 20px" }}>
                <h4 style={{ fontWeight: "600", fontSize: "16px" }}>
                  Create Transaction
                </h4>
                <div style={{ display: "flex", gap: 10 }}>
                  <select
                    id="my-select"
                    style={{
                      borderRadius: "8px",
                      border: "1px solid lightgray",
                      padding: "10px",
                      fontSize: "14px",
                      height: "45px",
                      width: "250px",
                    }}
                    value={selectedCategory.id}
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      const selectedCat = allCategories?.find(
                        (cat) => cat.id == selectedId
                      );
                      setSelectedCategory({
                        id: selectedCat?.id || "",
                        name: selectedCat?.name || "",
                      });
                    }}
                  >
                    <option value="">Select Category</option>
                    {allCategories?.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  <select
                    id="my-select"
                    name="mode"
                    style={{
                      height: "45px",
                      borderRadius: "8px",
                      border: "1px solid lightgray",
                      width: "250px",
                      fontSize: "14px",
                      zIndex: "10px",
                    }}
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}
                  >
                    <option value="">Select Payment Mode</option>
                    <option value="Cash">Cash</option>
                    <option value="Gpay">Gpay</option>
                    <option value="Check">Check</option>
                  </select>
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: "10px" }}>
                  <DatePicker
                    className="daybookTransaction"
                    selected={dateOfPayment}
                    onChange={(date) => setDateOfPayment(date)}
                    placeholderText="Date"
                    popperPlacement="right"
                  />
                  <TextField
                    id="outlined-basic"
                    name="amount"
                    label="amount"
                    variant="outlined"
                    sx={{
                      zIndex: 0,
                      "& .MuiInputBase-root": {
                        height: "45px",
                        borderRadius: "8px",
                        backgroundColor: "white",
                        width: "250px",
                      },
                      "& .MuiInputLabel-root": {
                        top: "-5px",
                        fontSize: "14px",
                      },
                    }}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                {createOrEdit != "detail" && (
                  <div
                    style={{
                      padding: "30px 20px",
                      display: "flex",
                      justifyContent: "end",
                      textTransform: "inherit",
                    }}
                  >
                    <Button
                      variant="outlined"
                      onClick={() => setOpenDialog(false)}
                      style={{
                        textTransform: "inherit",
                        cursor: "pointer",
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="contained"
                      style={{
                        textTransform: "inherit",
                        cursor: "pointer",
                        marginLeft: "20px",
                      }}
                      onClick={() => saveTransaction()}
                    >
                      {createOrEdit === "detail" ? "Update" : "Create"}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          }
        />
      )}

      <BasicTable columns={columns} rows={allTransactions} />
    </div>
  );
}

export default Daybook;
