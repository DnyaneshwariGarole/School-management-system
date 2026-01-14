
const BASE_URL = "http://localhost:8080/api/parents"; 

export const getStudents = async () => {
  const res = await fetch(`${BASE_URL}/students`);
  return res.json();
};

export const payFees = async (payment) => {
  const res = await fetch(`${BASE_URL}/fees/pay`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payment),
  });
  return res.json();
};
