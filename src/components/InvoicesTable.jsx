import { useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Checkbox, Paper, Box, Pagination
} from "@mui/material";

export default function InvoicesTable({ invoices, selected, toggleSelect }) {
  const [page, setPage] = useState(1);
  const rowsPerPage = 8;

  const handleChangePage = (event, value) => {
    setPage(value);
  };

  const paginatedData = invoices.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const pageCount = Math.ceil(invoices.length / rowsPerPage);

  return (
    <Paper>
      <TableContainer sx={{ maxHeight: 450 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox"></TableCell>
              <TableCell>№</TableCell>
              <TableCell>Тип</TableCell>
              <TableCell>ФИО экзаменуемого</TableCell>
              <TableCell>Квалификация</TableCell>
              <TableCell>Сумма</TableCell>
              <TableCell>Заказчик</TableCell>
              <TableCell>Заказчик ИНН</TableCell>
              <TableCell>Исполнитель</TableCell>
              <TableCell>Исполнитель ИНН</TableCell>
              <TableCell>Назначение платежа</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((i) => (
              <TableRow key={i.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.has(i.id)}
                    onChange={() => toggleSelect(i.id)}
                  />
                </TableCell>
                <TableCell>{i.number}</TableCell>
                <TableCell>{i.type}</TableCell>
                <TableCell>{i.examName}</TableCell>
                <TableCell>{i.qualification}</TableCell>
                <TableCell>{i.amount}</TableCell>
                <TableCell>{i.customer}</TableCell>
                <TableCell>{i.customerInn}</TableCell>
                <TableCell>{i.executor}</TableCell>
                <TableCell>{i.executorInn}</TableCell>
                <TableCell>{i.paymentPurpose}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box display="flex" justifyContent="flex-end" p={1}>
        <Pagination
          count={pageCount}
          page={page}
          onChange={handleChangePage}
          color="primary"
        />
      </Box>
    </Paper>
  );
}
