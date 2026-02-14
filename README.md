# 🎯 DevHunter - Plataforma de Vagas Remotas

![Next.js](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8)

O **DevHunter** é uma aplicação web desenvolvida para conectar desenvolvedores a oportunidades de trabalho remoto em todo o mundo. O projeto consome a API pública da [Remotive.io](https://remotive.com/) para listar vagas reais em tempo real.

## 🚀 Tecnologias Utilizadas

O projeto foi construído utilizando as práticas mais modernas do ecossistema React/Next.js:

- **Next.js (App Router):** Utilizado para roteamento e renderização do lado do servidor (SSR).
- **React Server Components (RSC):** Para busca de dados eficiente diretamente no servidor.
- **TypeScript:** Para tipagem estática e segurança do código.
- **Tailwind CSS:** Para estilização responsiva e moderna.
- **Fetch API:** Para consumo de dados (substituindo o Axios para reduzir o bundle size).

## ✨ Funcionalidades

- **Autenticação Simulada:** Sistema de login com validação de credenciais e persistência de token (Mock).
- **Dashboard de Vagas:** Listagem de oportunidades com layout em Grid responsivo.
- **Server-Side Rendering:** As vagas são carregadas no servidor para melhor performance e SEO.
- **Detalhes da Vaga:** Página dinâmica (`/vaga/[id]`) que busca os detalhes de uma oportunidade específica.
- **Feedback Visual:** Efeitos de hover e estados de carregamento.

## 📦 Como Rodar o Projeto

Siga os passos abaixo para rodar a aplicação em sua máquina local:

### 1. Clone o repositório
```bash
git clone [https://github.com/seu-usuario/devhunter.git](https://github.com/seu-usuario/devhunter.git)
cd devhunter
