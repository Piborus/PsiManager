import { Paciente, Sexo, EstadoCivil, Escolaridade, TipoAnamnese, TipoMovimento, TipoDePagamento, TipoAntecedenteFamiliar, AgendaItem } from '../types';
import { addDays, format } from 'date-fns';

const today = new Date();
const tomorrow = addDays(today, 1);
const yesterday = addDays(today, -1);

export const MOCK_AGENDA: AgendaItem[] = [
    {
        id: 1,
        date: format(today, 'yyyy-MM-dd'),
        time: "14:00",
        title: "Reunião clínica",
        description: "Sala 2 - Discussão de casos complexos da semana.",
        type: 'MEETING',
        status: 'PENDING'
    },
    {
        id: 2,
        date: format(today, 'yyyy-MM-dd'),
        time: "15:30",
        title: "Atualizar prontuários",
        description: "3 pendentes de ontem (João, Maria, Pedro)",
        type: 'TASK',
        status: 'PENDING'
    },
    {
        id: 3,
        date: format(today, 'yyyy-MM-dd'),
        time: "16:00",
        title: "Novos cadastros",
        description: "Revisar anamnese de Ana Clara antes da primeira consulta.",
        type: 'TASK',
        status: 'PENDING'
    },
    {
        id: 4,
        date: format(today, 'yyyy-MM-dd'),
        time: "10:00",
        title: "Supervisão",
        description: "Concluída",
        type: 'MEETING',
        status: 'COMPLETED'
    },
    {
        id: 5,
        date: format(tomorrow, 'yyyy-MM-dd'),
        time: "09:00",
        title: "Consulta Inicial - Marcos",
        description: "Primeira sessão, confirmar presença.",
        type: 'SESSION',
        status: 'PENDING'
    },
    {
        id: 6,
        date: format(tomorrow, 'yyyy-MM-dd'),
        time: "11:00",
        title: "Revisão Financeira",
        description: "Fechar fluxo de caixa da semana.",
        type: 'TASK',
        status: 'PENDING'
    },
    {
        id: 7,
        date: format(yesterday, 'yyyy-MM-dd'),
        time: "14:00",
        title: "Sessão de Grupo",
        description: "Grupo de ansiedade - Sala 1",
        type: 'SESSION',
        status: 'COMPLETED'
    }
];

export const MOCK_PATIENTS: Paciente[] = [
  {
    id: 1,
    nome: "Ana Clara Silva",
    idade: 28,
    sexo: Sexo.FEMININO,
    dataNascimento: "1995-04-12",
    cpf: "123.456.789-00",
    rg: "12.345.678-9",
    telefone: "(11) 98765-4321",
    email: "ana.silva@email.com",
    religiao: "Católica",
    naturalidade: "São Paulo, SP",
    escolaridade: Escolaridade.SUPERIOR_COMPLETO,
    profissao: "Arquiteta",
    estadoCivil: EstadoCivil.SOLTEIRO,
    endereco: {
      cep: "01001-000",
      logradouro: "Praça da Sé",
      numero: "100",
      bairro: "Sé",
      cidade: "São Paulo",
      estado: "SP",
      complemento: "Apto 42"
    },
    status: true,
    dataCriacao: "2023-01-15T10:00:00Z",
    filiacoes: [
      { id: 1, nome: "Maria Silva", grauDeParentesco: "Mãe", telefone: "(11) 99999-1111", idade: 55 },
      { id: 2, nome: "José Silva", grauDeParentesco: "Pai", telefone: "(11) 99999-2222", idade: 60 }
    ]
  },
  {
    id: 2,
    nome: "Carlos Eduardo Santos",
    idade: 45,
    sexo: Sexo.MASCULINO,
    dataNascimento: "1978-08-20",
    cpf: "234.567.890-11",
    rg: "23.456.789-0",
    telefone: "(21) 97654-3210",
    email: "carlos.santos@email.com",
    religiao: "Evangélico",
    naturalidade: "Rio de Janeiro, RJ",
    escolaridade: Escolaridade.POS_GRADUACAO,
    profissao: "Engenheiro Civil",
    estadoCivil: EstadoCivil.CASADO,
    endereco: {
      cep: "20040-002",
      logradouro: "Rua Primeiro de Março",
      numero: "50",
      bairro: "Centro",
      cidade: "Rio de Janeiro",
      estado: "RJ"
    },
    status: true,
    dataCriacao: "2023-02-10T14:30:00Z",
    filiacoes: [
      { id: 3, nome: "Fernanda Santos", grauDeParentesco: "Esposa", telefone: "(21) 98888-7777", idade: 42 }
    ]
  },
  {
    id: 3,
    nome: "Julia Pereira",
    idade: 16,
    sexo: Sexo.FEMININO,
    dataNascimento: "2007-03-15",
    cpf: "345.678.901-22",
    rg: "34.567.890-1",
    telefone: "(31) 96543-2109",
    email: "julia.pereira@email.com",
    religiao: "Ateia",
    naturalidade: "Belo Horizonte, MG",
    escolaridade: Escolaridade.MEDIO_INCOMPLETO,
    profissao: "Estudante",
    estadoCivil: EstadoCivil.SOLTEIRO,
    endereco: {
      cep: "30140-000",
      logradouro: "Rua da Bahia",
      numero: "1200",
      bairro: "Centro",
      cidade: "Belo Horizonte",
      estado: "MG"
    },
    status: true,
    dataCriacao: "2023-03-05T09:15:00Z",
    filiacoes: [
      { id: 4, nome: "Roberta Pereira", grauDeParentesco: "Mãe", telefone: "(31) 97777-6666", idade: 40 }
    ]
  },
  {
    id: 4,
    nome: "Roberto Costa",
    idade: 62,
    sexo: Sexo.MASCULINO,
    dataNascimento: "1961-11-30",
    cpf: "456.789.012-33",
    rg: "45.678.901-2",
    telefone: "(41) 95432-1098",
    email: "roberto.costa@email.com",
    religiao: "Espírita",
    naturalidade: "Curitiba, PR",
    escolaridade: Escolaridade.DOUTORADO,
    profissao: "Professor Universitário",
    estadoCivil: EstadoCivil.VIUVO,
    endereco: {
      cep: "80020-310",
      logradouro: "Rua XV de Novembro",
      numero: "300",
      bairro: "Centro",
      cidade: "Curitiba",
      estado: "PR",
      complemento: "Bloco B"
    },
    status: false,
    dataCriacao: "2023-04-20T16:45:00Z",
    filiacoes: []
  },
  {
    id: 5,
    nome: "Mariana Oliveira",
    idade: 30,
    sexo: Sexo.FEMININO,
    dataNascimento: "1993-06-25",
    cpf: "567.890.123-44",
    rg: "56.789.012-3",
    telefone: "(51) 94321-0987",
    email: "mariana.o@email.com",
    religiao: "Não informada",
    naturalidade: "Porto Alegre, RS",
    escolaridade: Escolaridade.SUPERIOR_INCOMPLETO,
    profissao: "Designer Gráfico",
    estadoCivil: EstadoCivil.DIVORCIADO,
    endereco: {
      cep: "90010-150",
      logradouro: "Rua dos Andradas",
      numero: "1500",
      bairro: "Centro Histórico",
      cidade: "Porto Alegre",
      estado: "RS"
    },
    status: true,
    dataCriacao: "2023-05-12T11:20:00Z",
    filiacoes: [
       { id: 5, nome: "Lucas Oliveira", grauDeParentesco: "Irmão", telefone: "(51) 98888-9999", idade: 25 }
    ]
  }
];

// Dados auxiliares para outras tabs (mocks simples)
export const MOCK_PRONTUARIOS = [
    { id: 1, pacienteId: 1, data: "2023-01-20T10:00:00", texto: "Paciente relata ansiedade leve.", criadoPor: "Dr. Mock" },
    { id: 2, pacienteId: 1, data: "2023-01-27T10:00:00", texto: "Melhora nos sintomas após exercícios de respiração.", criadoPor: "Dr. Mock" }
];

export const MOCK_CARTEIRA = [
    { id: 1, pacienteId: 1, data: "2023-01-20T11:00:00", valor: 250.00, descricao: "Sessão Terapia", tipoMovimento: TipoMovimento.ENTRADA, tipoDePagamento: TipoDePagamento.PIX },
    { id: 2, pacienteId: 1, data: "2023-01-27T11:00:00", valor: 250.00, descricao: "Sessão Terapia", tipoMovimento: TipoMovimento.ENTRADA, tipoDePagamento: TipoDePagamento.CREDITO },
    { id: 3, pacienteId: 2, data: "2023-02-15T15:00:00", valor: 300.00, descricao: "Avaliação Inicial", tipoMovimento: TipoMovimento.ENTRADA, tipoDePagamento: TipoDePagamento.DINHEIRO }
];

export const MOCK_ANAMNESE = {
    1: {
        id: 1,
        pacienteId: 1,
        tipoAnamnese: TipoAnamnese.INICIAL,
        encaminhamento: "Encaminhada pelo clínico geral por queixas de insônia.",
        historicoAcompanhamento: "Primeira vez em terapia.",
        psicodinamicaFamiliar: "Relação conturbada com o pai.",
        observacao: "Paciente colaborativa.",
        desenvolvimento: {
            gravidezParto: "Normal",
            memoriasInfancia: "Boas memórias, brincava muito na rua.",
            fumante: false,
            etilista: true
        },
        antecedenteFamiliar: {
            tiposAntecedentes: [TipoAntecedenteFamiliar.ALCOOLISMO],
            descricao: "Avô paterno era alcoólatra."
        }
    }
};