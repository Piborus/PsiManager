// Base Audit
export interface BaseAuditEntity {
  id: number;
  dataCriacao?: string;
  dataAtualizacao?: string;
  dataDelecao?: string;
  criadoPor?: string;
  atualizadoPor?: string;
  status?: boolean;
  deletado?: boolean;
}

// Enums
export enum Sexo {
  MASCULINO = 'MASCULINO',
  FEMININO = 'FEMININO'
}

export enum EstadoCivil {
  SOLTEIRO = 'SOLTEIRO',
  CASADO = 'CASADO',
  DIVORCIADO = 'DIVORCIADO',
  VIUVO = 'VIUVO'
}

export enum Escolaridade {
  FUNDAMENTAL_INCOMPLETO = 'FUNDAMENTAL_INCOMPLETO',
  FUNDAMENTAL_COMPLETO = 'FUNDAMENTAL_COMPLETO',
  MEDIO_INCOMPLETO = 'MEDIO_INCOMPLETO',
  MEDIO_COMPLETO = 'MEDIO_COMPLETO',
  SUPERIOR_INCOMPLETO = 'SUPERIOR_INCOMPLETO',
  SUPERIOR_COMPLETO = 'SUPERIOR_COMPLETO',
  POS_GRADUACAO = 'POS_GRADUACAO',
  MESTRADO = 'MESTRADO',
  DOUTORADO = 'DOUTORADO'
}

export enum TipoMovimento {
  ENTRADA = 'ENTRADA',
  SAIDA = 'SAIDA'
}

export enum TipoDePagamento {
  CREDITO = 'CREDITO',
  DEBITO = 'DEBITO',
  DINHEIRO = 'DINHEIRO',
  PIX = 'PIX'
}

export enum TipoAnamnese {
  INICIAL = 'INICIAL',
  REAVALIACAO = 'REAVALIACAO'
}

export enum TipoAntecedenteFamiliar {
  TRANSTORNO_MENTAL = 'TRANSTORNO_MENTAL',
  SUICIDIO = 'SUICIDIO',
  ALCOOLISMO = 'ALCOOLISMO',
  HOMICIDIO = 'HOMICIDIO',
  OUTROS = 'OUTROS'
}

export enum TipoUsuario {
  ADMINISTRADOR = 'ADMINISTRADOR',
  PSICOLOGO = 'PSICOLOGO'
}

// Common
export interface Page<T> {
  content: T[];
  page: number;
  size: number;
  totalCount: number;
  totalPages: number;
}

export interface User {
  id: number;
  email: string;
  nome: string;
  roles: string[];
}

export interface LoginResponse {
  accessToken: string;
  expiresIn: number;
}

// Domain Entities
export interface Endereco {
  logradouro: string;
  numero: string;
  bairro: string;
  cep: string;
  complemento?: string;
  cidade: string;
  estado: string;
  pais?: string;
}

export interface Filiacao extends BaseAuditEntity {
  nome: string;
  idade: number;
  cpf?: string;
  telefone?: string;
  email?: string;
  grauDeParentesco: string;
  pacienteId?: number;
}

export interface Paciente extends BaseAuditEntity {
  nome: string;
  idade: number;
  sexo: Sexo;
  dataNascimento: string;
  cpf: string;
  rg?: string;
  telefone: string;
  email: string;
  religiao?: string;
  naturalidade?: string;
  escolaridade?: Escolaridade;
  profissao?: string;
  estadoCivil?: EstadoCivil;
  endereco: Endereco;
  // Relationships for display/listing mostly handled via separate endpoints
  filiacoes?: Filiacao[];
}

export interface Prontuario extends BaseAuditEntity {
  data: string;
  texto: string;
  pacienteId: number;
}

export interface Carteira extends BaseAuditEntity {
  data: string;
  valor: number;
  descricao: string;
  tipoMovimento: TipoMovimento;
  tipoDePagamento: TipoDePagamento;
  pacienteId: number;
  pacienteNome?: string; // Optional for listing
}

export interface AnamneseDesenvolvimento extends BaseAuditEntity {
  gravidezParto?: string;
  memoriasInfancia?: string;
  memoriasAdolescencia?: string;
  faseAdulta?: string;
  faseAtual?: string;
  moraComQuem?: string;
  numeroFilhos?: number;
  numeroIrmaos?: number;
  ordemNascimento?: string;
  fumante?: boolean;
  etilista?: boolean;
  usoMedicamento?: boolean;
  descricaoMedicamentos?: string;
  rotina?: string;
}

export interface AntecedenteFamiliar extends BaseAuditEntity {
  tiposAntecedentes: TipoAntecedenteFamiliar[];
  descricao?: string;
}

export interface Anamnese extends BaseAuditEntity {
  pacienteId: number;
  tipoAnamnese: TipoAnamnese;
  encaminhamento?: string;
  historicoAcompanhamento?: string;
  psicodinamicaFamiliar?: string;
  observacao?: string;
  desenvolvimento?: AnamneseDesenvolvimento;
  antecedenteFamiliar?: AntecedenteFamiliar;
}

export interface AgendaItem {
  id: number;
  time: string;
  title: string;
  description: string;
  type: 'MEETING' | 'TASK' | 'REMINDER' | 'SESSION';
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  date: string; // YYYY-MM-DD
}

// Request Objects
export type PacienteRequest = Omit<Paciente, 'id' | keyof BaseAuditEntity>;
export type ProntuarioRequest = { texto: string; pacienteId: number };
export type CarteiraRequest = Omit<Carteira, 'id' | 'data' | keyof BaseAuditEntity | 'pacienteNome'>;
export type AnamneseRequest = Omit<Anamnese, 'id' | keyof BaseAuditEntity>;