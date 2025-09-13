import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";

export default function MatchModal({ open, onClose, payments, invoices }) {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      accountantComment: "",
    },
  });

  const onSubmit = (data) => {
    // Заглушка отправки
    console.log("Отправка данных:");
    console.log({
      selectedPayments: payments.map((p) => p.number),
      selectedInvoices: invoices.map((i) => i.number),
      accountantComment: data.accountantComment,
    });
    alert("Данные отправлены (см. консоль)");
    reset();
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{ sx: { maxHeight: "85vh" } }}
    >
      <DialogTitle>Форма сопоставления счетов и платежей</DialogTitle>
      <DialogContent dividers sx={{ overflowY: "auto" }}>
        {/* Выбранные счета */}
        <Box mb={2}>
          <Typography variant="subtitle1">Выбранные счета:</Typography>
          {invoices.length > 0 ? (
            invoices.map((inv) => (
              <Typography key={inv.id} variant="body2">
                {inv.number}
              </Typography>
            ))
          ) : (
            <Typography variant="body2">Нет</Typography>
          )}
        </Box>

        {/* Выбранные платежи */}
        <Box mb={2}>
          <Typography variant="subtitle1">Выбранные платежи:</Typography>
          {payments.length > 0 ? (
            payments.map((pay) => (
              <Typography key={pay.id} variant="body2">
                {pay.number}
              </Typography>
            ))
          ) : (
            <Typography variant="body2">Нет</Typography>
          )}
        </Box>

        {/* Комментарий бухгалтера */}
        <Controller
          name="accountantComment"
          control={control}
          rules={{ maxLength: 300 }}
          render={({ field }) => (
            <TextField
              {...field}
              label="Комментарий бухгалтера"
              fullWidth
              multiline
              rows={3}
              margin="normal"
              helperText={`${field.value.length}/300`}
            />
          )}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="secondary">
          Отмена
        </Button>
        <Button onClick={handleSubmit(onSubmit)} variant="contained" color="primary">
          Подтвердить
        </Button>
      </DialogActions>
    </Dialog>
  );
}
