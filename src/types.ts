export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string;
}

export const EXPENSE_CATEGORIES = [
  "Vivienda",
  "Alimentación",
  "Transporte",
  "Salud",
  "Entretenimiento",
  "Educación",
  "Ropa",
  "Servicios",
  "Otros",
];

export const INCOME_CATEGORIES = [
  "Salario",
  "Negocios",
  "Inversiones",
  "Regalos",
  "Otros",
];
