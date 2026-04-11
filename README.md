# Orion Connect Hub

Aplicação web para gestão inteligente de contatos com foco em operação comercial e atendimento rápido via WhatsApp.

O projeto foi desenhado com abordagem mobile-first, visual profissional e navegação clara para facilitar uso diário por diferentes perfis de usuário, incluindo pessoas PCD.

## Visão geral

O Orion Connect Hub centraliza busca, filtro, visualização e contato direto com usuários em uma única interface.

Principais objetivos:

- acelerar localização de contatos
- reduzir fricção no fluxo de atendimento
- permitir ação imediata para conversa no WhatsApp
- manter leitura simples e organizada em qualquer dispositivo

## Recursos implementados

- Listagem de contatos com dados de nome, e-mail, telefone, cidade e empresa
- Filtros combinados por nome, e-mail, telefone e empresa
- Paginação para navegação objetiva entre resultados
- Expansão de card para detalhes adicionais
- Modal de confirmação para iniciar conversa no WhatsApp
- Estados de interface para carregamento, erro e lista vazia

## Arquitetura

- React + TypeScript + Vite
- Componentização por responsabilidade
- Tipagem explícita para segurança e manutenção
- Separação de camadas:
  - `services` para integração de dados
  - `types` para contratos de domínio
  - `components` para blocos de UI
  - `pages` para composição de fluxo

## Estrutura de pastas

```text
src/
  components/
    CardUser.tsx
    ChatModal.tsx
    FeedBack.tsx
    Input.tsx
    List.tsx
  pages/
    Home.tsx
  services/
    api.ts
  types/
    users.ts
  App.tsx
  App.css
  index.css
```

## Acessibilidade e usabilidade (PCD)

A aplicação foi construída para facilitar entendimento e interação:

- labels explícitas nos campos de filtro
- foco visível para navegação por teclado
- contraste de cores consistente
- conteúdo organizado por blocos sem excesso visual
- mensagens de estado com leitura objetiva
- layout responsivo para celular e desktop

Boas práticas recomendadas para evolução:

- adicionar atalho de teclado para abrir contato
- incluir opção de alto contraste configurável
- adicionar suporte multilíngue

## Como executar localmente

1. Instale as dependências

```bash
npm install
```

2. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

3. Acesse no navegador

```text
http://localhost:5173
```

## Build de produção

```bash
npm run build
npm run preview
```

## Padrão de código

- Código sem comentários inline
- Nomeação semântica e leitura direta
- Componentes focados em responsabilidade única
- Fluxo de estado previsível com React Hooks

## Roadmap sugerido

- autenticação e perfis de acesso
- histórico de interações por contato
- exportação de contatos filtrados
- integração com CRM

## Licença

Uso interno e evolutivo conforme necessidade do negócio.

