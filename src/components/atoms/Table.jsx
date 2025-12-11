import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import DeleteIcon from "@mui/icons-material/Delete";

export default function BasicTable({
  columns,
  rows,
  onClickFunction,
  deleteFunction,
}) {
  return (
    <TableContainer component={Paper} sx={{ backgroundColor: "white" }}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead
          sx={{ borderBottom: "1px solid gray", backgroundColor: "#898989" }}
        >
          <TableRow>
            {/* <TableCell style={{ fontWeight: "bold" }} align="center">
              S/N
            </TableCell> */}
            {columns?.map((col, index) => (
              <TableCell
                key={index}
                align="center"
                style={{ fontWeight: "bold", color: "white" }}
              >
                {col}
              </TableCell>
            ))}
            <TableCell
              style={{ fontWeight: "bold", color: "white" }}
              align="center"
            >
              Action
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows?.map((row, rowIndex) => (
            // Use a unique key for each row, assuming row.id is unique
            <TableRow
              key={row.id || rowIndex}
              sx={{
                "&:last-child td, &:last-child th": { border: 0 },
                // backgroundColor: rowIndex % 2 ? "#fafafa" : "#f0f0f0",
                textTransform: "capitalize",
              }}
              onClick={() => onClickFunction(row, rowIndex)}
            >
              {Object.keys(row).map((key, cellIndex) => (
                // Ensure a unique key by combining row.id with cellIndex
                <TableCell
                  key={`${row.id || rowIndex}-${cellIndex}`}
                  component="td"
                  align="center"
                >
                  {row[key]}
                </TableCell>
              ))}
              <TableCell component="td" align="center">
                <DeleteIcon
                  sx={{ color: "#898989", cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteFunction(row, rowIndex);
                  }}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
