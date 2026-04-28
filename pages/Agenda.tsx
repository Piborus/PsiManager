import React, { useState } from 'react';
import { Card, Button, Input, Badge, Spinner } from '../components/UI';
import { Calendar as CalendarIcon, Clock, User, FileText, CheckCircle2, ChevronLeft, ChevronRight, Ban, MessageCircle } from 'lucide-react';
import { format, addDays, isSameDay, parseISO, startOfWeek, addWeeks, subWeeks } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface Consulta {
    id: number;
    data: string;
    hora: string;
    paciente: string;
    tipo: string;
    status: 'AGENDADA' | 'REALIZADA' | 'CANCELADA' | 'NAO_REALIZADA';
    confirmacao: 'PENDENTE' | 'CONFIRMADA' | 'RECUSADA' | 'NAO_RESPONDEU';
}

const mockConsultas: Consulta[] = [
    { id: 1, data: format(new Date(), 'yyyy-MM-dd'), hora: '09:00', paciente: 'Ana Clara Souza', tipo: 'Consulta Inicial', status: 'AGENDADA', confirmacao: 'CONFIRMADA' },
    { id: 2, data: format(new Date(), 'yyyy-MM-dd'), hora: '10:00', paciente: 'Marcos Almeida', tipo: 'Sessão de Terapia', status: 'CANCELADA', confirmacao: 'RECUSADA' },
    { id: 3, data: format(addDays(new Date(), 1), 'yyyy-MM-dd'), hora: '14:00', paciente: 'João Pedrosa', tipo: 'Avaliação', status: 'AGENDADA', confirmacao: 'PENDENTE' },
    { id: 4, data: format(new Date(), 'yyyy-MM-dd'), hora: '16:00', paciente: 'Maria Eduarda', tipo: 'Sessão de Terapia', status: 'AGENDADA', confirmacao: 'CONFIRMADA' },
];

export const Agenda: React.FC = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [viewMode, setViewMode] = useState<'day' | 'week'>('day');

    const handleNext = () => {
        if (viewMode === 'day') setSelectedDate(addDays(selectedDate, 1));
        else setSelectedDate(addWeeks(selectedDate, 1));
    };

    const handlePrev = () => {
        if (viewMode === 'day') setSelectedDate(addDays(selectedDate, -1));
        else setSelectedDate(subWeeks(selectedDate, 1));
    };

    const startOfCurrentWeek = startOfWeek(selectedDate, { weekStartsOn: 1 });
    
    const displayDate = viewMode === 'day' 
        ? format(selectedDate, "EEEE, d 'de' MMMM", { locale: ptBR })
        : `Semana de ${format(startOfCurrentWeek, 'dd/MM', { locale: ptBR })} a ${format(addDays(startOfCurrentWeek, 6), 'dd/MM', { locale: ptBR })}`;

    const getConsultasForDay = (date: Date) => {
        return mockConsultas
            .filter(c => isSameDay(parseISO(c.data), date))
            .sort((a,b) => a.hora.localeCompare(b.hora));
    };

    const currentDayConsultas = getConsultasForDay(selectedDate);
    const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(startOfCurrentWeek, i));

    const renderConsultaCard = (consulta: Consulta) => (
        <div key={consulta.id} className="group relative flex flex-col sm:flex-row gap-4 p-5 bg-white dark:bg-slate-900 rounded-xl border-2 border-slate-200 dark:border-slate-700 hover:border-primary-400 dark:hover:border-primary-500 hover:shadow-md transition-all">
            {/* Left Status Bar */}
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-xl ${
                consulta.status === 'CANCELADA' ? 'bg-rose-500' :
                consulta.status === 'REALIZADA' ? 'bg-slate-400' :
                consulta.confirmacao === 'CONFIRMADA' ? 'bg-emerald-500' :
                'bg-amber-400'
            }`}></div>

            {/* Time */}
            <div className="flex sm:flex-col items-center sm:justify-center min-w-[80px] gap-2 sm:gap-1 ml-2">
                <Clock size={18} className={`${consulta.status === 'CANCELADA' ? 'text-rose-500' : 'text-slate-400 dark:text-slate-500'}`} />
                <span className={`text-xl font-bold ${consulta.status === 'CANCELADA' ? 'text-slate-400 line-through' : 'text-slate-900 dark:text-slate-100'}`}>
                    {consulta.hora}
                </span>
            </div>

            {/* Details */}
            <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                    <h4 className={`text-lg font-bold ${consulta.status === 'CANCELADA' ? 'text-slate-500' : 'text-slate-800 dark:text-white'}`}>
                        {consulta.paciente}
                    </h4>
                    <Badge color="gray">{consulta.tipo}</Badge>
                </div>
                
                <div className="flex flex-wrap items-center gap-3 text-sm">
                    {consulta.status === 'AGENDADA' && (
                        <div className="flex items-center gap-1.5">
                            <Badge color={consulta.confirmacao === 'CONFIRMADA' ? 'green' : consulta.confirmacao === 'PENDENTE' ? 'yellow' : 'red'}>
                                {consulta.confirmacao === 'CONFIRMADA' && <CheckCircle2 size={12} className="mr-1 inline" />}
                                {consulta.confirmacao === 'PENDENTE' && <Clock size={12} className="mr-1 inline animate-pulse" />}
                                {consulta.confirmacao}
                            </Badge>
                        </div>
                    )}
                    {consulta.status === 'CANCELADA' && (
                        <Badge color="red"><Ban size={12} className="mr-1 inline" /> CANCELADA (Paciente não poderá comparecer)</Badge>
                    )}
                </div>
            </div>

            {/* Actions */}
            <div className="flex sm:flex-col items-end justify-center gap-2 border-t sm:border-t-0 sm:border-l border-slate-100 dark:border-slate-800 pt-4 sm:pt-0 sm:pl-4">
                {consulta.status === 'AGENDADA' && (
                    <>
                        <Button size="sm" variant="outline" className="w-full justify-center">Iniciar Sessão</Button>
                        <div className="flex gap-2 w-full">
                            <Button size="sm" variant="secondary" className="flex-1 justify-center"><MessageCircle size={16} /></Button>
                            <Button size="sm" variant="outline" className="flex-1 justify-center text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 border-rose-200 dark:border-rose-800"><Ban size={16} /></Button>
                        </div>
                    </>
                )}
                {consulta.status === 'CANCELADA' && (
                    <Button size="sm" variant="secondary" className="w-full justify-center">Remarcar</Button>
                )}
            </div>
        </div>
    );

    return (
        <div className="space-y-6 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                        <CalendarIcon className="text-primary-600 dark:text-primary-400" />
                        Agenda de Consultas
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Gerencie seus horários e sessões clínicas.</p>
                </div>
                <div className="flex gap-2">
                     <Button leftIcon={<Clock size={18} />}>Agendar Consulta</Button>
                </div>
            </div>

            <Card>
                <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-slate-100 dark:border-slate-800 gap-4">
                    <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                         <button 
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'day' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                            onClick={() => setViewMode('day')}
                         >
                            Dia
                         </button>
                         <button 
                            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'week' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                            onClick={() => setViewMode('week')}
                         >
                            Semana
                         </button>
                    </div>

                    <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-900 rounded-lg p-1.5 border border-slate-200 dark:border-slate-800">
                        <button onClick={handlePrev} className="p-1.5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm hover:ring-2 hover:ring-slate-200 dark:hover:ring-slate-700 rounded-md transition-all text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500">
                            <ChevronLeft size={20} />
                        </button>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 min-w-[200px] text-center capitalize">
                            {displayDate}
                        </span>
                        <button onClick={handleNext} className="p-1.5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm hover:ring-2 hover:ring-slate-200 dark:hover:ring-slate-700 rounded-md transition-all text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                <div className="p-6">
                    {viewMode === 'day' ? (
                        currentDayConsultas.length === 0 ? (
                            <div className="text-center py-16 text-slate-400 dark:text-slate-500 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl">
                                <CalendarIcon size={48} className="mx-auto mb-4 opacity-50" />
                                <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300">Nenhuma consulta agendada</h3>
                                <p className="mt-1">Você tem tempo livre neste período.</p>
                                <Button variant="secondary" className="mt-4">Agendar agora</Button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {currentDayConsultas.map(renderConsultaCard)}
                            </div>
                        )
                    ) : (
                        <div className="space-y-8">
                            {weekDays.map(day => {
                                const consultas = getConsultasForDay(day);
                                return (
                                    <div key={day.toISOString()} className="space-y-4">
                                        <div className="flex items-center gap-4">
                                            <div className="flex flex-col items-center justify-center w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
                                                <span className="text-xs font-semibold text-slate-500 uppercase">{format(day, 'EEE', { locale: ptBR })}</span>
                                                <span className="text-xl font-bold text-slate-900 dark:text-slate-100">{format(day, 'dd')}</span>
                                            </div>
                                            <div className="flex-1 h-px bg-slate-100 dark:bg-slate-800"></div>
                                        </div>
                                        
                                        {consultas.length === 0 ? (
                                            <div className="text-center py-6 text-slate-400 dark:text-slate-500 border-2 border-dashed border-slate-50 dark:border-slate-800/50 rounded-xl">
                                                <p className="text-sm">Sem consultas</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                {consultas.map(renderConsultaCard)}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
};
