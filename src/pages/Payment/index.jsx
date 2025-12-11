import React from "react";
import BasicTabs from "../../components/atoms/Tab";
import StudentFee from "./StudentFee";
import AgentFee from "./AgentFee";

function Payment() {
  const headers = ["Student Fee", "Service Charge"];
  const content = [
    <div>
      <StudentFee />
    </div>,
    <div>
      <AgentFee />
    </div>,
  ];
  return (
    <div>
      <StudentFee />
    </div>
  );
}

export default Payment;
