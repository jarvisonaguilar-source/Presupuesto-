import React from "react";
import { Transaction } from "../types";
import { formatCurrency, formatDate } from "../lib/utils";
import { Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

export function TransactionList({ transactions, onDeleteTransaction }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm flex flex-col text-center">
        <p className="text-slate-500 text-sm">No hay transacciones aún. Añade la primera.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
        <AnimatePresence initial={false}>
          {transactions.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="px-4 py-4 hover:bg-slate-50 flex items-center justify-between group transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`h-10 w-10 shrink-0 rounded-lg flex items-center justify-center font-bold ${
                    t.type === "income" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                  }`}
                >
                  <span className="text-xs">
                    {t.category.substring(0, 2).toUpperCase()}
                  </span>
                </div>
                <div className="flex flex-col justify-center overflow-hidden">
                  <p className="text-sm font-bold text-slate-900 leading-tight truncate">{t.description}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 truncate">
                    <span className={`inline-block px-1.5 py-0.5 rounded mr-1.5 ${
                      t.type === "income" ? "bg-emerald-50 text-emerald-600" : "bg-orange-50 text-orange-600"
                    }`}>
                      {t.category}
                    </span>
                    {formatDate(t.date)}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 shrink-0">
                <span
                  className={`text-sm font-bold ${
                    t.type === "income" ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}
                  {formatCurrency(t.amount)}
                </span>
                <button
                  onClick={() => onDeleteTransaction(t.id)}
                  className="text-slate-400 hover:text-rose-500 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity p-2"
                  title="Eliminar transacción"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
