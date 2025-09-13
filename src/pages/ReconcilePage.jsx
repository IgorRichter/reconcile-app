import { useState } from "react";
import {
  Grid,
  Button,
  Typography,
  Paper,
  Box,
  TextField,
  Tabs,
  Tab,
} from "@mui/material";
import { useForm } from "react-hook-form";
import PaymentsTable from "../components/PaymentsTable";
import InvoicesTable from "../components/InvoicesTable";
import MatchModal from "../components/MatchModal";
import samplePayments from "../data/samplePayments";
import sampleInvoices from "../data/sampleInvoices";

export default function ReconcilePage() {
  const [tab, setTab] = useState(0);
  const [selectedPayments, setSelectedPayments] = useState(new Set());
  const [selectedInvoices, setSelectedInvoices] = useState(new Set());
  const [modalOpen, setModalOpen] = useState(false);

  const { control, handleSubmit, watch, reset } = useForm({
    defaultValues: { accountantComment: "" },
  });
  const accountantComment = watch("accountantComment");

  const togglePayment = (id) => {
    setSelectedPayments((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleInvoice = (id) => {
    setSelectedInvoices((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const onSubmit = (data) => {
    console.log(
      "Сопоставлено:",
      Array.from(selectedPayments),
      Array.from(selectedInvoices),
      data.accountantComment
    );
    setModalOpen(false);
    reset();
    setSelectedPayments(new Set());
    setSelectedInvoices(new Set());
  };

  return (
    <Paper sx={{ padding: 3, margin: 3 }}>
      <Typography variant="h4" gutterBottom>
        Сопоставление счетов и платежей
      </Typography>

      {/* Вкладки */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mt={2}>
        {/* Вкладки */}
        <Tabs value={tab} onChange={(e, val) => setTab(val)}>
          <Tab label={`Платежи (${selectedPayments.size})`} />
          <Tab label={`Счета (${selectedInvoices.size})`} />
        </Tabs>

        {/* Кнопка сопоставления справа */}
        <Button
          variant="contained"
          color="primary"
          size="large"
          onClick={() => setModalOpen(true)}
          disabled={selectedPayments.size === 0 || selectedInvoices.size === 0}
        >
          Сопоставить
        </Button>
      </Box>

      <Box mt={2}>
        {/* Таблица Платежей */}
        {tab === 0 && (
          <Box>
            <Paper sx={{ padding: 2, mb: 2, backgroundColor: "#f5f5f5" }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Фильтр по всем полям (не реализовано)"
                InputProps={{ readOnly: true }}
              />
            </Paper>

            <PaymentsTable
              payments={samplePayments}
              selected={selectedPayments}
              toggleSelect={togglePayment}
            />
          </Box>
        )}

        {/* Таблица Счетов */}
        {tab === 1 && (
          <Box>
            <Paper sx={{ padding: 2, mb: 2, backgroundColor: "#f5f5f5" }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Фильтр по всем полям (не реализовано)"
                InputProps={{ readOnly: true }}
              />
            </Paper>

            <InvoicesTable
              invoices={sampleInvoices}
              selected={selectedInvoices}
              toggleSelect={toggleInvoice}
            />
          </Box>
        )}
      </Box>

      {/* Модальная форма */}
      <MatchModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleSubmit(onSubmit)}
        payments={samplePayments.filter((p) => selectedPayments.has(p.id))}
        invoices={sampleInvoices.filter((i) => selectedInvoices.has(i.id))}
        control={control}
        accountantComment={accountantComment}
      />
    </Paper>
  );
}
