import { db } from "@/lib/db";
import { Package, CheckCircle, XCircle, TrendingUp } from "lucide-react";

export default async function DashboardPage() {
  // Mock Data metrics. In real logic, these would fetch from Prisma DB.
  // Example: 
  // const totalVentas = await db.ordenServicio.aggregate({ _sum: { cantidadFacturable: true } });
  
  const stats = [
    {
      name: "Total Facturado Hoy",
      value: "S/ 1,800.00",
      icon: TrendingUp,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      trend: "+12.5%",
    },
    {
      name: "Lotes en Proceso",
      value: "3",
      icon: Package,
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      trend: "Estable",
    },
    {
      name: "Prendas Aprobadas (Semana)",
      value: "600",
      icon: CheckCircle,
      color: "text-indigo-500",
      bg: "bg-indigo-500/10",
      trend: "Óptimo",
    },
    {
      name: "Merma Registrada",
      value: "20 / 3%",
      icon: XCircle,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
      trend: "-1% vs sem",
    },
  ];

  return (
    <div className="flex-1 space-y-8 p-8 pt-6 bg-zinc-950 min-h-screen text-slate-50">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-white">Dashboard eTextil</h2>
        <div className="flex items-center space-x-2">
          {/* Calendar Date Picker or Filters could go here */}
          <span className="text-sm text-zinc-400">Marzo 2026</span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 shadow hover:bg-zinc-900 transition-colors duration-300"
            >
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="tracking-tight text-sm font-medium text-zinc-400">
                  {stat.name}
                </h3>
                <div className={`p-2 rounded-md ${stat.bg}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <p className="text-xs text-zinc-500">{stat.trend}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Production Section Layout */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-8">
        <div className="col-span-4 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 shadow">
          <div className="flex flex-col space-y-1.5 mb-6">
            <h3 className="font-semibold text-white">Rendimiento por Taller</h3>
            <p className="text-sm text-zinc-400">Producción OK vs Mermas (Últimos 7 días)</p>
          </div>
          <div className="h-[300px] w-full flex items-center justify-center border-dashed border-2 border-zinc-800 rounded-lg">
            <span className="text-zinc-600 italic">Gráfico de Barras Estilizado...</span>
            {/* Real Chart will be loaded here using Recharts */}
          </div>
        </div>
        
        <div className="col-span-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 shadow">
          <div className="flex flex-col space-y-1.5 mb-6">
            <h3 className="font-semibold text-white">Lotes de 250 Activos</h3>
            <p className="text-sm text-zinc-400">Serigrafía y Confección</p>
          </div>
          <div className="space-y-8 mt-6">
            {/* Mock Data for Batch Tracking */}
            <div className="flex items-center">
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none text-white">LOTE-OT001-SER-1</p>
                <p className="text-sm text-zinc-500">eTextil Interno</p>
              </div>
              <div className="ml-auto font-medium text-emerald-400">240 / 250 (OK)</div>
            </div>
            <div className="flex items-center">
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none text-white">LOTE-OT001-SER-2</p>
                <p className="text-sm text-zinc-500">eTextil Interno</p>
              </div>
              <div className="ml-auto font-medium text-emerald-400">245 / 250 (OK)</div>
            </div>
            <div className="flex items-center">
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none text-white">LOTE-OT001-SER-3</p>
                <p className="text-sm text-zinc-500">eTextil Interno</p>
              </div>
              <div className="ml-auto font-medium text-blue-400">115 / 120 (OK)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
