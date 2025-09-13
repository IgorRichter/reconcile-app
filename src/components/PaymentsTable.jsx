import { useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Checkbox, Paper, Box, Pagination
} from "@mui/material";

export default function PaymentsTable({ payments, selected, toggleSelect }) {
  const [page, setPage] = useState(1);
  const rowsPerPage = 8;

  const handleChangePage = (event, value) => {
    setPage(value);
  };

  const paginatedData = payments.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const pageCount = Math.ceil(payments.length / rowsPerPage);

  return (
    <Paper>
      <TableContainer sx={{ maxHeight: 450 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox"></TableCell>
              <TableCell>№</TableCell>
              <TableCell>Дата создания</TableCell>
              <TableCell>Тип</TableCell>
              <TableCell>Сумма</TableCell>
              <TableCell>Заказчик</TableCell>
              <TableCell>Заказчик ИНН</TableCell>
              <TableCell>Исполнитель</TableCell>
              <TableCell>Исполнитель ИНН</TableCell>
              <TableCell>ФИО экзаменуемого</TableCell>
              <TableCell>Комментарий платежа</TableCell>
              <TableCell>Комментарий бухгалтера</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((p) => (
              <TableRow key={p.id} hover>
                <TableCell padding="checkbox">
                  <Checkbox
                    checked={selected.has(p.id)}
                    onChange={() => toggleSelect(p.id)}
                  />
                </TableCell>
                <TableCell>{p.number}</TableCell>
                <TableCell>{p.date}</TableCell>
                <TableCell>{p.type}</TableCell>
                <TableCell>{p.amount}</TableCell>
                <TableCell>{p.customer}</TableCell>
                <TableCell>{p.customerInn}</TableCell>
                <TableCell>{p.executor}</TableCell>
                <TableCell>{p.executorInn}</TableCell>
                <TableCell>{p.examName}</TableCell>
                <TableCell>{p.paymentComment}</TableCell>
                <TableCell>{p.accountantComment}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Пагинация */}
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
