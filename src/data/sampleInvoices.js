const sampleInvoices = [];

for (let i = 1; i <= 25; i++) {
  sampleInvoices.push({
    id: i,
    number: `С-${i.toString().padStart(3, "0")}`,
    type: i % 2 === 0 ? "Обучение" : "Пошлина",
    examName: `ФИО Экзаменуемого ${i}`,
    qualification: `Кв-${i.toString().padStart(2, "0")}`,
    amount: (5000 + i * 500).toString(),
    customer: `ООО Заказчик ${i}`,
    customerInn: (1000000000 + i).toString(),
    executor: `АО Исполнитель ${i}`,
    executorInn: (9000000000 + i).toString(),
    paymentPurpose: `Назначение платежа ${i}`,
  });
}

export default sampleInvoices;
