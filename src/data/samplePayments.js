const samplePayments = [];

for (let i = 1; i <= 25; i++) {
  samplePayments.push({
    id: i,
    number: `П-${i.toString().padStart(3, "0")}`,
    date: `2025-09-${(i % 30 + 1).toString().padStart(2, "0")}`,
    type: i % 2 === 0 ? "Электронный" : "Наличный",
    amount: (5000 + i * 500).toString(),
    customer: `ООО Заказчик ${i}`,
    customerInn: (1000000000 + i).toString(),
    executor: `АО Исполнитель ${i}`,
    executorInn: (9000000000 + i).toString(),
    examName: `ФИО Экзаменуемого ${i}`,
    paymentComment: `Комментарий платежа ${i}`,
    accountantComment: "",
  });
}

export default samplePayments;
