import React, { useState } from 'react';
import { Card } from '../components/UI';
import { Users, Calendar, TrendingUp, Clock, CheckCircle2, CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { MOCK_AGENDA } from '../services/mocks';
import { format, addDays, isSameDay, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const Dashboard: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handlePrevDay = () => setSelectedDate(prev => addDays(prev, -1));
  const handleNextDay = () => setSelectedDate(prev => addDays(prev, 1));

  const filteredAgenda = MOCK_AGENDA.filter(item => isSameDay(parseISO(item.date), selectedDate));
  
  const formattedDate = format(selectedDate, "EEEE, d 'de' MMMM", { locale: ptBR });
  const displayDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Visão Geral</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Bem-vindo ao seu painel de controle clínico.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-primary-500">
          <div className="flex justify-between items-start">
            <div>
               <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Pacientes Atendidos</p>
               <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mt-2">128</h3>
               <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full mt-2 inline-block">+12% este mês</span>
            </div>
            <div className="p-3 bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-lg">
               <Users size={24} />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <div className="flex justify-between items-start">
            <div>
               <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Consultas Hoje</p>
               <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mt-2">14</h3>
               <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-2 inline-block">3 cancelamentos</span>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg">
               <Calendar size={24} />
            </div>
          </div>
        </Card>

        <Card className="border-l-4 border-l-emerald-500">
          <div className="flex justify-between items-start">
            <div>
               <p className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">Faturamento (Mês)</p>
               <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mt-2">R$ 12.4k</h3>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg">
               <TrendingUp size={24} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <Card>
            <div className="flex items-center justify-between mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                    <CalendarDays className="text-primary-600 dark:text-primary-400" size={24} />
                    <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Agenda</h2>
                </div>
                <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg p-1.5">
                    <button onClick={handlePrevDay} className="p-1.5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm hover:ring-2 hover:ring-slate-200 dark:hover:ring-slate-700 rounded-md transition-all text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <ChevronLeft size={20} />
                    </button>
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 min-w-[180px] text-center capitalize">
                        {displayDate}
                    </span>
                    <button onClick={handleNextDay} className="p-1.5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm hover:ring-2 hover:ring-slate-200 dark:hover:ring-slate-700 rounded-md transition-all text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                {filteredAgenda.length === 0 ? (
                    <div className="text-center py-12 text-slate-400 dark:text-slate-500">
                        <Calendar size={48} className="mx-auto mb-3 opacity-20" />
                        <p>Nenhum compromisso para este dia.</p>
                    </div>
                ) : (
                    filteredAgenda.sort((a, b) => a.time.localeCompare(b.time)).map((item) => (
                        <div key={item.id} className={`flex flex-col md:flex-row gap-4 p-4 rounded-lg border-l-4 shadow-sm hover:shadow-md transition-all ${
                            item.status === 'COMPLETED' 
                                ? 'bg-slate-50 dark:bg-slate-900 border-slate-300 dark:border-slate-700 opacity-60' 
                                : item.type === 'MEETING' 
                                    ? 'bg-white dark:bg-brand-night border-primary-500 dark:border-primary-400'
                                    : item.type === 'TASK'
                                        ? 'bg-white dark:bg-brand-night border-amber-500 dark:border-amber-400'
                                        : 'bg-white dark:bg-brand-night border-blue-500 dark:border-blue-400'
                        } dark:border-slate-800`}>
                            <div className="flex md:flex-col items-center md:justify-center min-w-[80px] gap-2 md:gap-0">
                                {item.status === 'COMPLETED' ? (
                                    <CheckCircle2 size={16} className="text-slate-400 dark:text-slate-500 md:mb-1" />
                                ) : (
                                    <Clock size={16} className={`md:mb-1 ${
                                        item.type === 'MEETING' ? 'text-primary-600 dark:text-primary-400' : item.type === 'TASK' ? 'text-amber-600 dark:text-amber-400' : 'text-blue-600 dark:text-blue-400'
                                    }`} />
                                )}
                                <span className={`text-lg font-bold ${item.status === 'COMPLETED' ? 'text-slate-500 dark:text-slate-500 line-through' : 'text-slate-900 dark:text-slate-100'}`}>
                                    {item.time}
                                </span>
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className={`font-medium ${item.status === 'COMPLETED' ? 'text-slate-500 dark:text-slate-500 line-through' : 'text-slate-900 dark:text-slate-100'}`}>
                                        {item.title}
                                    </h4>
                                    {item.type === 'MEETING' && item.status !== 'COMPLETED' && (
                                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 dark:bg-red-500/10 text-red-600 dark:text-red-400 uppercase">Importante</span>
                                    )}
                                </div>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
                            </div>
                            <div className="flex items-center">
                                {item.status !== 'COMPLETED' && (
                                    <button className={`text-sm font-medium hover:underline ${
                                        item.type === 'MEETING' ? 'text-primary-600 dark:text-primary-400' : item.type === 'TASK' ? 'text-amber-600 dark:text-amber-400' : 'text-blue-600 dark:text-blue-400'
                                    }`}>
                                        {item.type === 'MEETING' ? 'Ver detalhes' : item.type === 'TASK' ? 'Iniciar' : 'Revisar'}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-50 dark:border-slate-800 text-center">
                <button className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 flex items-center justify-center gap-2 mx-auto">
                    Ver agenda completa
                </button>
            </div>
        </Card>
      </div>
    </div>
  );
};