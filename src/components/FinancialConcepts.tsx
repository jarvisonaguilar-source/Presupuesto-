import React, { useState, useEffect } from "react";
import { BookOpen, AlertCircle, PieChart, Shield, TrendingUp, Landmark, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

interface DynamicInvestment {
  title: string;
  description: string;
  iconType: "bank" | "trend" | "shield" | string;
}

export function FinancialConcepts() {
  const [investments, setInvestments] = useState<DynamicInvestment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchInvestments = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch("/api/investments");
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setInvestments(data);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const concepts = [
    {
      title: "Fondo de Emergencia",
      description: "Es un dinero guardado solo para imprevistos (como perder el empleo o una urgencia médica). Ayuda a no endeudarse. Lo ideal es juntar lo equivalente a 3 a 6 meses de tus gastos necesarios.",
      icon: <Shield className="w-5 h-5 text-indigo-500" />
    },
    {
      title: "Regla del 50/30/20",
      description: "Una forma sencilla de dividir tus ingresos: 50% para necesidades (renta, comida), 30% para gustos (salidas, compras) y 20% para ahorro o pagar deudas.",
      icon: <PieChart className="w-5 h-5 text-emerald-500" />
    },
    {
      title: "Gastos Hormiga",
      description: "Son esas compras pequeñas y diarias (un café, chicles, suscripciones que no usas) que parecen inofensivas, pero a fin de mes suman una gran cantidad de dinero.",
      icon: <AlertCircle className="w-5 h-5 text-rose-500" />
    }
  ];

  const getDynamicIcon = (type: string) => {
    switch (type) {
      case "bank": return <Landmark className="w-5 h-5 text-blue-500" />;
      case "trend": return <TrendingUp className="w-5 h-5 text-emerald-500" />;
      case "shield": return <Shield className="w-5 h-5 text-indigo-500" />;
      default: return <BookOpen className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Aprende sobre Finanzas</h3>
        <div className="space-y-6">
          {concepts.map((concept, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex gap-4"
            >
              <div className="shrink-0 w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                {concept.icon}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">{concept.title}</h4>
                <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">
                  {concept.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-slate-800">Opciones de Inversión Actuales</h3>
          <button 
            onClick={fetchInvestments}
            disabled={loading}
            className="flex items-center justify-center p-2 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors disabled:opacity-50"
            title="Buscar recomendaciones en internet"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {loading && investments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-slate-400 space-y-3">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-300" />
            <p className="text-sm">Buscando las mejores opciones en la web...</p>
          </div>
        ) : error && investments.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-sm text-rose-500 mb-3">No pudimos conectar para buscar las opciones.</p>
            <button onClick={fetchInvestments} className="text-sm font-bold text-indigo-600 hover:underline">Reintentar</button>
          </div>
        ) : investments.length === 0 ? (
          <div className="text-center py-6 border-2 border-dashed border-slate-100 rounded-xl bg-slate-50">
            <p className="text-sm text-slate-500 mb-3">Descubre qué hacer con tus ahorros de forma segura.</p>
            <button 
              onClick={fetchInvestments}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold shadow-sm hover:bg-indigo-700 transition-colors inline-flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Buscar Recomendaciones
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-4 bg-emerald-50 inline-block px-2 py-1 rounded">Basado en datos recientes</p>
            {investments.map((inv, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-4"
              >
                <div className="shrink-0 w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center border border-indigo-100">
                  {getDynamicIcon(inv.iconType)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{inv.title}</h4>
                  <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">
                    {inv.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
