import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    title: {
      description: 'Texto que será exibido dentro do botão',
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

// Variação 1: Botão Padrão do Achamigos
export const Default: Story = {
  args: {
    title: 'Clique Aqui',
  },
};

// Variação 2: Exemplo de Botão de Sucesso/Ação
export const Enviar: Story = {
  args: {
    title: 'Cadastrar Pet',
  },
};

// Variação 3: Botão Desabilitado (Herdado do HTML nativo através do ...rest)
export const Disabled: Story = {
  args: {
    title: 'Carregando...',
    disabled: true,
  },
};