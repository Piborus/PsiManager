import React from 'react';
import { Card } from '../components/UI';
import { Users, Calendar, TrendingUp, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const today = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Visão Geral</h1>
        <p className="text-slate-500 mt-1">Bem-vindo ao seu painel de controle clínico.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-primary-500">
          <div className="flex justify-between items-start">
            <div>
               <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Pacientes Atendidos</p>
               <h3 className="text-3xl font-bold text-slate-900 mt-2">128</h3>
               <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full mt-2 inline-block">+12% este mês</span>
            </div>
            <div className="p-3 bg-primary-50 text-primary-600 rounded-lg">
               <Users size={24} />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <div className="flex justify-between items-start">
            <div>
               <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Consultas Hoje</p>
               <h3 className="text-3xl font-bold text-slate-900 mt-2">14</h3>
               <span className="text-xs font-medium text-slate-500 mt-2 inline-block">3 cancelamentos</span>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
               <Calendar size={24} />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-emerald-500">
          <div className="flex justify-between items-start">
            <div>
               <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Faturamento (Mês)</p>
               <h3 className="text-3xl font-bold text-slate-900 mt-2">R$ 12.4k</h3>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
               <TrendingUp size={24} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <Card title="Agenda do Dia" subtitle={today.charAt(0).toUpperCase() + today.slice(1)}>
            <div className="space-y-4 mt-4">
                <div className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-lg border-l-4 border-primary-500 hover:bg-slate-100 transition-colors">
                    <div className="flex md:flex-col items-center md:justify-center min-w-[80px] gap-2 md:gap-0">
                        <Clock size={16} className="text-primary-600 md:mb-1" />
                        <span className="text-lg font-bold text-slate-900">14:00</span>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-slate-900">Reunião clínica</h4>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-600 uppercase">Importante</span>
                        </div>
                        <p className="text-sm text-slate-500">Sala 2 - Discussão de casos complexos da semana.</p>
                    </div>
                    <div className="flex items-center">
                         <button className="text-sm text-primary-600 font-medium hover:underline">Ver detalhes</button>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 p-4 bg-white border border-slate-100 rounded-lg border-l-4 border-amber-500 shadow-sm hover:shadow-md transition-all">
                    <div className="flex md:flex-col items-center md:justify-center min-w-[80px] gap-2 md:gap-0">
                        <Clock size={16} className="text-amber-600 md:mb-1" />
                        <span className="text-lg font-bold text-slate-900">15:30</span>
                    </div>
                    <div className="flex-1">
                        <h4 className="font-medium text-slate-900">Atualizar prontuários</h4>
                        <p className="text-sm text-slate-500">3 pendentes de ontem (João, Maria, Pedro)</p>
                    </div>
                    <div className="flex items-center">
                         <button className="text-sm text-amber-600 font-medium hover:underline">Iniciar</button>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 p-4 bg-white border border-slate-100 rounded-lg border-l-4 border-blue-500 shadow-sm hover:shadow-md transition-all">
                    <div className="flex md:flex-col items-center md:justify-center min-w-[80px] gap-2 md:gap-0">
                        <Clock size={16} className="text-blue-600 md:mb-1" />
                        <span className="text-lg font-bold text-slate-900">16:00</span>
                    </div>
                    <div className="flex-1">
                        <h4 className="font-medium text-slate-900">Novos cadastros</h4>
                        <p className="text-sm text-slate-500">Revisar anamnese de Ana Clara antes da primeira consulta.</p>
                    </div>
                    <div className="flex items-center">
                         <button className="text-sm text-blue-600 font-medium hover:underline">Revisar</button>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 p-4 bg-white border border-slate-100 rounded-lg border-l-4 border-green-500 shadow-sm hover:shadow-md transition-all opacity-60">
                    <div className="flex md:flex-col items-center md:justify-center min-w-[80px] gap-2 md:gap-0">
                        <CheckCircle2 size={16} className="text-green-600 md:mb-1" />
                        <span className="text-lg font-bold text-slate-900 line-through">10:00</span>
                    </div>
                    <div className="flex-1">
                        <h4 className="font-medium text-slate-900 line-through">Supervisão</h4>
                        <p className="text-sm text-slate-500">Concluída</p>
                    </div>
                </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-50 text-center">
                <button className="text-sm text-primary-600 font-medium hover:text-primary-700 flex items-center justify-center gap-2 mx-auto">
                    Ver agenda completa
                </button>
            </div>
        </Card>
      </div>
    </div>
  );
};