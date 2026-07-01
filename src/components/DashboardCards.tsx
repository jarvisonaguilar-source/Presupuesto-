import React from "react";
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";
import { formatCurrency } from "../lib/utils";
import { motion } from "motion/react";

interface DashboardCardsProps {
  balance: number;
  income: number;
  expense: number;
}

export function DashboardCards({ balance, income, expense }: DashboardCardsProps) {
  return (
    <div className="flex flex-col gap-4 mb-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-indigo-600 p-5 rounded-2xl shadow-lg flex flex-col justify-between"
      >
        <div className="flex justify-between items-center mb-2">
          <p className="text-xs font-bold text-indigo-200 uppercase tracking-widest">Balance Total</p>
          <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center text-white">
            <Wallet className="h-4 w-4" />
          </div>
        </div>
        <h3 className="text-4xl font-bold text-white mb-1 tracking-tight">
          {formatCurrency(balance)}
        </h3>
      </motion.div>

      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="h-6 w-6 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
              <ArrowUpRight className="h-3 w-3" />
            </div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Ingresos</p>
          </div>
          <h3 className="text-lg font-bold text-emerald-600">
            {formatCurrency(income)}
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="h-6 w-6 bg-rose-50 rounded-full flex items-center justify-center text-rose-600">
              <ArrowDownRight className="h-3 w-3" />
            </div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Gastos</p>
          </div>
          <h3 className="text-lg font-bold text-rose-600">
            {formatCurrency(expense)}
          </h3>
        </motion.div>
      </div>
    </div>
  );
}
