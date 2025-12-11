import React, { useEffect, useState } from "react";
import BasicTable from "../../components/atoms/Table";
import ClearIcon from "@mui/icons-material/Clear";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import DeleteIcon from "@mui/icons-material/Delete";
import Drawer from "../../components/atoms/Drawer";
import { Button, Stack, TextField } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import axiosInstance from "../../config/axiosConfig";
import { listCourseFee } from "../../services/listCourseFee";
import { listAdmissions } from "../../services/listAdmissions";
import DatePicker from "react-datepicker";
import { getAdmissionTransaction } from "../../services/getFeeTransactionByAdmission";
import { format } from "date-fns";
import { createTransaction } from "../../services/createTransaction";
import GppMaybeIcon from "@mui/icons-material/GppMaybe";
import MovingIcon from "@mui/icons-material/Moving";

function StudentFee() {
  const TransactionHead = ["Transaction Id", "Description", "Amount", "Date"];
  const [open, setOpen] = useState(false);
  const [studentFee, setStudentFee] = useState(0);
  const [collegeFee, setCollegeFee] = useState(0);
  const [transactionRow, setTransactionRow] = useState([]);
  const [collegeTransactionRow, setCollegeTransactionRow] = useState([]);
  const [transactionDetail, setTransactionDetail] = useState({
    type: "",
    category: "",
    description: "",
    transaction_date: "",
    reference_id: "",
    amount: "",
    mode_of_payment: "",
    category_id: "",
  });
  const [transactions, setTransactions] = useState([]);
  const [collegeTransactionDetail, setCollegeTransactionDetail] = useState({
    type: "",
    category: "",
    description: "",
    transaction_date: "",
    reference_id: "",
    amount: "",
    mode_of_payment: "",
    category_id: "",
  });
  const [totalFee, setTotalFee] = useState();
  const [admission, setAdmission] = useState([]);
  const [admissionDetail, setAdmissionDetail] = useState();
  const [selectedAdmissionDetail, setSelectedAdmissionDetail] = useState();
  const [feeCollected, setFeeCollected] = useState();
  const columns = [
    "Admission Number",
    "Student Name",
    "College Name",
    "Date",
    "Course",
  ];
  const [dateOfPayment, setDateOfPayment] = useState();
  const [selectedAdmissionNumber, setSelectedAdmissionNumber] = useState();

  console.log("this is selected", selectedAdmissionDetail);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await listAdmissions();
        setAdmissionDetail(res);
        setAdmission(
          res?.data?.map((item) => ({
            aNumber: item?.id,
            Name: item?.student?.first_name.concat(
              " ",
              item?.student?.last_name
            ),
            CollegeName: item?.institute?.name,
            course: item?.course?.name,
            admissionDate: item?.admission_date,
          }))
        );
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const saveTransation = () => {
    const payload = {
      type: "credit",
      category: "Admissions",
      description: transactionDetail?.description,
      transaction_date: format(dateOfPayment, "yyyy-MM-dd"),
      reference_id: selectedAdmissionNumber,
      amount: transactionDetail?.amount,
      mode_of_payment: transactionDetail?.mode_of_payment,
      category_id: 1,
      branch_id: selectedAdmissionDetail?.branch_id,
    };
    createTransaction(payload).then((res) => {
      getAdmissionTransaction(selectedAdmissionNumber, 1).then((res) => {
        setFeeCollected(res);
        setStudentFee(
          res?.reduce((sum, val) => {
            return val?.type === "credit" ? sum + Number(val?.amount) : sum;
          }, 0)
        );
        setTransactions(
          res
            ?.filter((item) => item?.type === "credit")
            .map((item) => ({
              ref: (
                <span style={{ textTransform: "uppercase" }}>
                  {item?.description}
                </span>
              ),
              description: (
                <span
                  style={{
                    backgroundColor: "Orange",
                    padding: "5px",
                    borderRadius: "8px 0px",
                    color: "white",
                    fontWeight: "600",
                    fontSize: "12px",
                  }}
                >
                  {item?.mode_of_payment}
                </span>
              ),
              amount: (
                <div
                  style={{
                    backgroundColor: "#E1F5E6",
                    padding: "5px 0px",
                    color: "#0E8D57",
                    borderRadius: "8px",
                    fontWeight: "600",
                  }}
                >
                  {item?.amount}
                </div>
              ),
              paymentDate: item?.transaction_date,
            }))
        );
      });
    });
  };

  const saveCollegeTransation = () => {
    const payload = {
      type: "debit",
      category: "Paid to College",
      description: collegeTransactionDetail?.description,
      transaction_date: format(dateOfPayment, "yyyy-MM-dd"),
      reference_id: selectedAdmissionNumber,
      amount: collegeTransactionDetail?.amount,
      mode_of_payment: collegeTransactionDetail?.mode_of_payment,
      category_id: 5,
      branch_id: selectedAdmissionDetail?.branch_id,
    };
    createTransaction(payload).then((res) => {
      getAdmissionTransaction(selectedAdmissionNumber, 5).then((res) => {
        setFeeCollected(res);
        setCollegeFee(
          res?.reduce((sum, val) => {
            return val?.type === "debit" ? sum + Number(val?.amount) : sum;
          }, 0)
        );
        setCollegeTransactionRow(
          res
            ?.filter((item) => item?.type === "debit")
            .map((item) => ({
              ref: item?.description,
              description: (
                <span
                  style={{
                    backgroundColor: "Orange",
                    padding: "5px",
                    borderRadius: "8px 0px",
                    color: "white",
                    fontWeight: "600",
                    fontSize: "12px",
                  }}
                >
                  {item?.mode_of_payment}
                </span>
              ),
              amount: (
                <div
                  style={{
                    backgroundColor: "#FFE5DF",
                    padding: "5px 0px",
                    color: "#B71C19",
                    borderRadius: "8px",
                    fontWeight: "600",
                  }}
                >
                  {item?.amount}
                </div>
              ),
              paymentDate: item?.transaction_date,
            }))
        );
      });
    });
  };

  const calculateTotalFee = () => {
    return (
      (Number(selectedAdmissionDetail?.course_fee?.hostel_term_1) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.hostel_term_2) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.hostel_term_3) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.hostel_term_4) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.hostel_term_5) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.hostel_term_6) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.service_charge) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.tuition_term_1) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.tuition_term_2) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.tuition_term_3) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.tuition_term_4) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.tuition_term_5) || 0) +
      (Number(selectedAdmissionDetail?.course_fee?.tuition_term_6) || 0)
    );
  };

  const calculateCollectedTotalFee = () => {
    return collegeTransactionRow?.reduce(
      (sum, val) => sum + Number(val?.amount?.props?.children),
      0
    );
  };

  const getDetail = (val) => {
    setOpen(true);
    setSelectedAdmissionDetail(
      admissionDetail?.data?.filter((res) => res?.id === val?.aNumber)[0]
    );
    setSelectedAdmissionNumber(val?.aNumber);
    getAdmissionTransaction(val?.aNumber, 1).then((res) => {
      setStudentFee(
        res?.reduce((sum, val) => {
          return val?.type === "credit" ? sum + Number(val?.amount) : sum;
        }, 0)
      );

      setTransactions(
        res
          ?.filter((item) => item?.type === "credit")
          .map((item) => ({
            ref: (
              <span style={{ textTransform: "uppercase" }}>
                {item?.description}
              </span>
            ),
            description: (
              <span
                style={{
                  backgroundColor: "Orange",
                  padding: "5px",
                  borderRadius: "8px 0px",
                  color: "white",
                  fontWeight: "600",
                  fontSize: "12px",
                }}
              >
                {item?.mode_of_payment}
              </span>
            ),
            amount: (
              <div
                style={{
                  backgroundColor: "#E1F5E6",
                  padding: "5px 0px",
                  color: "#0E8D57",
                  borderRadius: "8px",
                  fontWeight: "600",
                }}
              >
                {item?.amount}
              </div>
            ),
            paymentDate: item?.transaction_date,
          }))
      );
    });
    getAdmissionTransaction(val?.aNumber, 5).then((res) => {
      setCollegeFee(
        res?.reduce((sum, val) => {
          return val?.type === "debit" ? sum + Number(val?.amount) : sum;
        }, 0)
      );
      setCollegeTransactionRow(
        res
          ?.filter((item) => item?.type === "debit")
          .map((item) => ({
            ref: item?.description,
            description: (
              <span
                style={{
                  backgroundColor: "Orange",
                  padding: "5px",
                  borderRadius: "8px 0px",
                  color: "white",
                  fontWeight: "600",
                  fontSize: "12px",
                }}
              >
                {item?.mode_of_payment}
              </span>
            ),
            amount: (
              <div
                style={{
                  backgroundColor: "#FFE5DF",
                  padding: "5px 0px",
                  color: "#B71C19",
                  borderRadius: "8px",
                  fontWeight: "600",
                }}
              >
                {item?.amount}
              </div>
            ),
            paymentDate: item?.transaction_date,
          }))
      );
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTransactionDetail((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCollegeChange = (e) => {
    const { name, value } = e.target;
    setCollegeTransactionDetail((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ---------- NEW HELPER LOGICS ----------

  const getAmountToReceiveText = () => {
    if (!selectedAdmissionDetail) return "-";

    const serviceCharge =
      Number(selectedAdmissionDetail?.course_fee?.service_charge) || 0;
    const receivedFromStudent = Number(studentFee) || 0;
    const paidToCollege = Number(collegeFee) || 0;

    // Excess collected (after consultancy keeps its service charge)
    const excessBalanceForCollege =
      receivedFromStudent - serviceCharge - paidToCollege;

    // Case 1: Still not collected full service charge from student
    if (receivedFromStudent < serviceCharge) {
      const pending = serviceCharge - receivedFromStudent;
      return pending; // you can change to `${receivedFromStudent} / ${serviceCharge}` if you prefer
    }

    // Case 2: Service charge fully collected, but there is excess still to be sent to college
    if (excessBalanceForCollege > 0) {
      return `To pay college: ${excessBalanceForCollege}`;
    }

    // Case 3: Service charge collected and no pending excess to pass on
    return "Paid";
  };

  const getCollegePaymentText = () => {
    if (!selectedAdmissionDetail) return "-";

    const serviceCharge =
      Number(selectedAdmissionDetail?.course_fee?.service_charge) || 0;
    const totalCourseFee = calculateTotalFee();
    const totalPayableToCollege = totalCourseFee - serviceCharge;
    const paidToCollege = calculateCollectedTotalFee();

    if (totalPayableToCollege <= 0) return "-";

    if (paidToCollege === totalPayableToCollege) {
      return "Paid";
    }

    if (paidToCollege < totalPayableToCollege) {
      return `${paidToCollege} / ${totalPayableToCollege}`;
    }

    // Overpaid scenario
    const excess = paidToCollege - totalPayableToCollege;
    return `Excess paid: ${excess}`;
  };

  // --------------------------------------

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          alignItems: "center",
        }}
      >
        <div>
          <h2 style={{ fontWeight: "600" }}> Fee Tracking</h2>
        </div>
      </div>
      <BasicTable
        columns={columns}
        rows={admission}
        onClickFunction={getDetail}
      />
      {open && (
        <Drawer
          width="50%"
          open={open}
          setOpen={setOpen}
          content={
            <div style={{ color: "black", overflowY: "scroll" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "15px",
                  borderBottom: "1px solid gray",
                }}
              >
                <h3>Student Fee Tracking</h3>
                <ClearIcon onClick={() => setOpen(false)} />
              </div>
              <div style={{ padding: "15px" }}>
                <div style={{ marginTop: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignContent: "center",
                      gap: "5px",
                    }}
                  >
                    <h3
                      style={{
                        backgroundColor: "white",
                        padding: "10px 8px",
                        borderRadius: "5px",
                        fontSize: "14px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontWeight: "600",
                        border: "1px solid lightgray",
                      }}
                    >
                      Transactions History
                    </h3>
                    <h3
                      style={{
                        fontSize: "12px",
                        fontWeight: "normal",
                        padding: "4px",
                        flexGrow: "1",
                        display: "flex",
                        justifyContent: "end",
                        alignItems: "center",
                      }}
                    >
                      <GppMaybeIcon
                        style={{
                          width: "15px",
                          height: "15px",
                          marginRight: "5px",
                          color: "gray",
                        }}
                      />
                      Amount to be received: {getAmountToReceiveText()}
                    </h3>
                  </div>
                </div>
                <div style={{ padding: "5px", border: "1px solid gray" }}>
                  <Stack style={{}}>
                    <BasicTable
                      columns={TransactionHead}
                      rows={transactions}
                      onClickFunction={getDetail}
                    />
                    <div
                      style={{
                        display: "flex",
                        gap: "5px",
                        marginTop: "10px",
                      }}
                    >
                      <TextField
                        id="outlined-basic"
                        name="description"
                        label="Transation Ref"
                        variant="outlined"
                        autoComplete="off"
                        style={{ width: "100%" }}
                        sx={{
                          "& .MuiInputBase-root": {
                            height: "45px",
                            borderRadius: "8px",
                            fontSize: "14px",
                          },
                          "& .MuiInputLabel-root": {
                            top: "-3px",
                            fontSize: "14px",
                          },
                        }}
                        onChange={(e) => handleChange(e)}
                      />

                      <select
                        id="my-select"
                        name="mode_of_payment"
                        style={{
                          height: "45px",
                          borderRadius: "8px",
                          width: "100%",
                          border: "1px solid lightgray",
                          fontSize: "14px",
                        }}
                        onChange={(e) => handleChange(e)}
                      >
                        <option value="">Select Payment Mode</option>
                        <option value="Cash">Cash</option>
                        <option value="Gpay">Gpay</option>
                        <option value="Check">Check</option>
                      </select>
                      <DatePicker
                        className="paymentDate"
                        selected={dateOfPayment}
                        onChange={(date) => setDateOfPayment(date)}
                        placeholderText="Date"
                      />
                      <TextField
                        id="outlined-basic"
                        name="amount"
                        label="Amount"
                        variant="outlined"
                        autoComplete="off"
                        style={{ width: "100%" }}
                        sx={{
                          "& .MuiInputBase-root": {
                            height: "45px",
                            borderRadius: "8px",
                            fontSize: "14px",
                          },
                          "& .MuiInputLabel-root": {
                            top: "-3px",
                            fontSize: "14px",
                          },
                        }}
                        onChange={(e) => handleChange(e)}
                      />
                      <Button
                        variant="contained"
                        style={{
                          height: "43px",
                          borderRadius: "8px",
                          textTransform: "inherit",
                          backgroundColor: "#0E8D57",
                        }}
                        onClick={() => saveTransation()}
                      >
                        Save
                      </Button>
                    </div>
                  </Stack>
                </div>

                <div style={{ marginTop: "50px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignContent: "center",
                      gap: "5px",
                    }}
                  >
                    <h3
                      style={{
                        backgroundColor: "white",
                        padding: "10px 8px",
                        borderRadius: "5px",
                        fontSize: "14px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontWeight: "600",
                        border: "1px solid lightgray",
                      }}
                    >
                      Amount Paid To College
                    </h3>
                    <h3
                      style={{
                        fontSize: "14px",
                        fontWeight: "normal",
                        padding: "10px",
                      }}
                    >
                      {getCollegePaymentText()}
                    </h3>
                  </div>
                  <div style={{ padding: "5px", border: "1px solid gray" }}>
                    <Stack style={{}}>
                      <BasicTable
                        columns={TransactionHead}
                        rows={collegeTransactionRow}
                        onClickFunction={getDetail}
                      />
                      {collegeFee !==
                        calculateTotalFee() -
                          (Number(
                            selectedAdmissionDetail?.course_fee?.service_charge
                          ) || 0) && (
                        <div
                          style={{
                            display: "flex",
                            gap: "5px",
                            marginTop: "10px",
                          }}
                        >
                          <TextField
                            id="outlined-basic"
                            name="description"
                            label="Transation Ref"
                            variant="outlined"
                            autoComplete="off"
                            style={{ width: "100%" }}
                            sx={{
                              "& .MuiInputBase-root": {
                                height: "45px",
                                borderRadius: "8px",
                              },
                              "& .MuiInputLabel-root": {
                                top: "-3px",
                                fontSize: "14px",
                              },
                            }}
                            onChange={(e) => handleCollegeChange(e)}
                          />
                          <select
                            id="my-select"
                            name="mode_of_payment"
                            style={{
                              height: "45px",
                              borderRadius: "8px",
                              width: "100%",
                              border: "1px solid lightgray",
                            }}
                            onChange={(e) => handleCollegeChange(e)}
                          >
                            <option value="">Select Payment Mode</option>
                            <option value="Cash">Cash</option>
                            <option value="Gpay">Gpay</option>
                            <option value="Check">Check</option>
                          </select>
                          <DatePicker
                            className="paymentDate"
                            selected={dateOfPayment}
                            onChange={(date) => setDateOfPayment(date)}
                            placeholderText="DD-MM-YYYY"
                          />
                          <TextField
                            id="outlined-basic"
                            name="amount"
                            label="Amount"
                            variant="outlined"
                            autoComplete="off"
                            style={{ width: "100%" }}
                            sx={{
                              "& .MuiInputBase-root": {
                                height: "45px",
                                borderRadius: "8px",
                              },
                              "& .MuiInputLabel-root": {
                                top: "-3px",
                                fontSize: "14px",
                              },
                            }}
                            onChange={(e) => handleCollegeChange(e)}
                          />
                          <Button
                            variant="contained"
                            style={{
                              height: "43px",
                              borderRadius: "8px",
                              textTransform: "inherit",
                              backgroundColor: "#0E8D57",
                            }}
                            onClick={() => saveCollegeTransation()}
                          >
                            Save
                          </Button>
                        </div>
                      )}
                    </Stack>
                  </div>
                </div>
              </div>
            </div>
          }
        />
      )}
    </div>
  );
}

export default StudentFee;
