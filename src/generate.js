const generateCustomerRecords = (count) => {
  const records = [];
  for (let i = 1; i <= count; i++) {
    records.push({
      id: i,
      name: `Customer Name`,
      email: `john.doe@gmail.com`,
      phone: '+917600000001',
      last_message: `July 12, 2024, 12:45pm`,
      addby: `Kartikey Mishra`,
    });
  }
  return records;
};
export default generateCustomerRecords;