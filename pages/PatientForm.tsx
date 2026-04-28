import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import { MOCK_PATIENTS } from '../services/mocks';
import { Paciente, Sexo, EstadoCivil, Escolaridade } from '../types';
import { Button, Input, Select, Card, Spinner } from '../components/UI';
import { maskCPF, maskPhone, maskCEP } from '../utils/masks';

export const PatientForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;

  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<Paciente>();

  const { data: existingPatient, isLoading: isFetching } = useQuery({
    queryKey: ['paciente', id],
    queryFn: async () => {
      if (!isEdit) return null;
      try {
          const res = await api.get<Paciente>(`/pacientes/${id}`);
          return res.data;
      } catch (e) {
          // Fallback to Mock
          return MOCK_PATIENTS.find(p => p.id === Number(id)) || null;
      }
    },
    enabled: isEdit,
  });

  useEffect(() => {
    if (existingPatient) {
      reset(existingPatient);
    }
  }, [existingPatient, reset]);

  const [redirectAction, setRedirectAction] = React.useState<'list' | 'anamnese'>('list');

  const mutation = useMutation({
    mutationFn: (data: Paciente) => {
      if (isEdit) return api.put(`/pacientes/${id}`, data);
      return api.post('/pacientes', data);
    },
    onSuccess: (data: any) => {
      if (redirectAction === 'anamnese') {
          // If we receive the id from the created patient, navigate to it. Otherwise fallback to the provided edit ID or a generic new one
          const patientId = data?.data?.id || id || Date.now();
          navigate(`/pacientes/${patientId}/anamnese`);
      } else {
          navigate('/pacientes');
      }
    },
    onError: (err) => {
      if (redirectAction === 'anamnese') {
          const patientId = id || Date.now();
          navigate(`/pacientes/${patientId}/anamnese`);
      } else {
          navigate('/pacientes');
      }
    }
  });

  const onSubmit = (data: Paciente) => {
    mutation.mutate(data);
  };

  if (isEdit && isFetching) return <div className="flex justify-center p-8"><Spinner size="lg" /></div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">{isEdit ? 'Editar Paciente' : 'Novo Paciente'}</h1>
        <Button variant="ghost" onClick={() => navigate(-1)}>Voltar</Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card title="Dados Pessoais">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nome Completo" {...register('nome', { required: 'Nome é obrigatório' })} error={errors.nome?.message} />
            <Input label="Email" type="email" {...register('email', { required: 'Email é obrigatório' })} error={errors.email?.message} />
            
            <div className="grid grid-cols-2 gap-4">
              <Controller
                name="cpf"
                control={control}
                rules={{ required: 'CPF obrigatório' }}
                render={({ field }) => (
                  <Input 
                    label="CPF" 
                    {...field} 
                    value={field.value || ''}
                    onChange={(e) => field.onChange(maskCPF(e.target.value))} 
                    error={errors.cpf?.message}
                    maxLength={14}
                  />
                )}
              />
              <Input label="RG" {...register('rg')} />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <Controller
                name="telefone"
                control={control}
                render={({ field }) => (
                  <Input 
                    label="Telefone" 
                    {...field} 
                    value={field.value || ''}
                    onChange={(e) => field.onChange(maskPhone(e.target.value))}
                    maxLength={15}
                  />
                )}
              />
              <Input label="Data Nascimento" type="date" {...register('dataNascimento', { required: true })} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input label="Idade" type="number" {...register('idade', { valueAsNumber: true })} />
              <Select label="Sexo" {...register('sexo')} options={Object.values(Sexo).map(v => ({ label: v, value: v }))} />
            </div>

            <Select label="Estado Civil" {...register('estadoCivil')} options={[{label: 'Selecione', value: ''}, ...Object.values(EstadoCivil).map(v => ({ label: v, value: v }))]} />
            <Select label="Escolaridade" {...register('escolaridade')} options={[{label: 'Selecione', value: ''}, ...Object.values(Escolaridade).map(v => ({ label: v, value: v }))]} />
            
            <Input label="Profissão" {...register('profissao')} />
            <Input label="Religião" {...register('religiao')} />
            <Input label="Naturalidade" {...register('naturalidade')} />
          </div>
        </Card>

        <Card title="Endereço">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <Controller
                name="endereco.cep"
                control={control}
                render={({ field }) => (
                  <Input 
                    label="CEP" 
                    {...field} 
                    value={field.value || ''}
                    onChange={(e) => field.onChange(maskCEP(e.target.value))}
                    maxLength={9}
                  />
                )}
              />
             <div className="grid grid-cols-3 gap-2">
               <div className="col-span-2"><Input label="Logradouro" {...register('endereco.logradouro')} /></div>
               <Input label="Número" {...register('endereco.numero')} />
             </div>
             <Input label="Bairro" {...register('endereco.bairro')} />
             <Input label="Complemento" {...register('endereco.complemento')} />
             <Input label="Cidade" {...register('endereco.cidade')} />
             <div className="grid grid-cols-2 gap-4">
                <Input label="Estado" {...register('endereco.estado')} />
                <Input label="País" {...register('endereco.pais')} defaultValue="Brasil" />
             </div>
          </div>
        </Card>

        <div className="flex justify-end gap-4 mt-8">
          <Button type="button" variant="secondary" onClick={() => navigate('/pacientes')}>Cancelar</Button>
          <Button type="button" variant="outline" onClick={() => { setRedirectAction('anamnese'); handleSubmit((d) => mutation.mutate(d))(); }} isLoading={mutation.isPending && redirectAction === 'anamnese'}>Salvar e Preencher Anamnese</Button>
          <Button type="submit" onClick={() => setRedirectAction('list')} isLoading={mutation.isPending && redirectAction === 'list'}>Salvar Paciente</Button>
        </div>
      </form>
    </div>
  );
};