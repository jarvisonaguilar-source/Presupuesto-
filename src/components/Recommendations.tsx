import React from "react";
import { Lightbulb, ShieldCheck, TrendingUp, PiggyBank } from "lucide-react";
import { motion } from "motion/react";

export function Recommendations({ balance, income, expense }: { balance: number; income: number; expense: number }) {
  const savingsRate = income > 0 ? ((income - expense) / income) * 100 : 0;
  
  let tip = {
    title: "Comienza a ahorrar",
    description: "Intenta guardar al menos el 10% de tus ingresos. Cada moneda cuenta para tu tranquilidad futura.",
    icon: <PiggyBank className="w-6 h-6 text-indigo-600" />,
    color: "bg-indigo-50",
    borderColor: "border-indigo-100"
  };

  if (expense > income && income > 0) {
    tip = {
      title: "Alerta de gastos",
      description: "Tus gastos están superando tus ingresos. Revisa tus gastos en 'Entretenimiento' o 'Otros' para ver dónde puedes recortar.",
      icon: <Lightbulb className="w-6 h-6 text-rose-600" />,
      color: "bg-rose-50",
      borderColor: "border-rose-100"
    };
  } else if (savingsRate >= 20) {
    tip = {
      title: "¡Excelente capacidad de ahorro!",
      description: "Estás ahorrando una buena parte de tus ingresos. Considera abrir una cuenta de ahorro de alto rendimiento o un CDT (Certificado de Depósito a Término) para que tu dinero crezca de forma segura.",
      icon: <TrendingUp className="w-6 h-6 text-emerald-600" />,
      color: "bg-emerald-50",
      borderColor: "border-emerald-100"
    };
  } else if (savingsRate > 0 && savingsRate < 20) {
    tip = {
      title: "Vas por buen camino",
      description: "Estás logrando ahorrar. Una buena meta es crear un fondo de emergencia que cubra 3 meses de tus gastos básicos.",
      icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
      color: "bg-blue-50",
      borderColor: "border-blue-100"
    };
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-5 rounded-xl border ${tip.borderColor} ${tip.color} shadow-sm flex gap-4`}
    >
      <div className="shrink-0 mt-1">
        {tip.icon}
      </div>
      <div>
        <h4 className="text-sm font-bold text-slate-800 mb-1">{tip.title}</h4>
        <p className="text-sm text-slate-600 leading-relaxed">{tip.description}</p>
      </div>
    </motion.div>
  );
}
