# EnemFlow

App de estudos para o ENEM: diagnóstico inicial, simulados com timer, painel
de desempenho, módulo de redação e autenticação real via Supabase (e-mail/senha
e Google).

## Stack

- **Next.js 14** (Pages Router)
- **React 18**
- **@supabase/supabase-js v2** — autenticação e banco de dados
- **recharts** — gráficos do painel de desempenho
- **lucide-react** — ícones

## Estrutura do projeto

```
enemflow/
├── .env.local              # suas credenciais reais (não versionado)
├── .env.local.example      # modelo do .env.local
├── next.config.js
├── jsconfig.json
├── package.json
├── public/
│   └── favicon.svg
├── styles/
│   └── globals.css
├── pages/
│   ├── _app.js             # envolve o app com <AuthProvider>
│   ├── index.js            # página inicial (login / loading / conteúdo)
│   └── auth/
│       └── callback.js     # retorno do fluxo OAuth do Google
└── src/
    ├── lib/
    │   └── supabaseClient.js   # cliente único do Supabase
    ├── contexts/
    │   └── AuthContext.js      # estado global de autenticação
    └── components/
        ├── EnemFlow.jsx        # app completo (dashboard, simulado, redação)
        ├── LoginScreen.jsx      # tela de login/cadastro
        └── LoadingScreen.jsx    # tela de carregamento
```

## Rodando no GitHub Codespaces (ou localmente)

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Configure as variáveis de ambiente.** O arquivo `.env.local` já vem
   preenchido com as credenciais do projeto Supabase usado durante o
   desenvolvimento. Se for usar outro projeto, copie o modelo:
   ```bash
   cp .env.local.example .env.local
   ```
   e preencha:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-ou-publishable
   ```
   Essas duas variáveis ficam em **Project Settings → API** no painel do
   Supabase.

3. **Rode as migrações do banco.** No SQL Editor do seu projeto Supabase,
   execute o script de schema mais recente que você já tem (tabelas
   `profiles`, `simulados_historico`, `questoes`, `redacoes_temas`,
   `enem_curiosidades`, RLS e triggers de `handle_new_user`).

4. **Suba o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   Abra `http://localhost:3000`.

5. **Login com Google (opcional):** para o botão "Continuar com Google"
   funcionar, habilite o provedor Google em *Authentication → Providers* no
   painel do Supabase (com Client ID/Secret do Google Cloud Console) e
   adicione `http://localhost:3000/auth/callback` em *Authentication → URL
   Configuration → Redirect URLs*.

## Observação sobre `src/components/EnemFlow.jsx`

A autenticação foi **unificada**: `EnemFlow.jsx` agora usa `useAuth()`
(o mesmo `AuthContext` de `LoginScreen`/`LoadingScreen`/`callback.js`) e o
cliente único `supabase` de `src/lib/supabaseClient.js` para todas as
leituras/gravações no banco (questões, histórico de simulados, temas de
redação, curiosidades). Não há mais nenhuma chamada `fetch` manual à API
REST do Supabase nem gerenciamento de sessão duplicado — um único sistema,
usando o SDK oficial `@supabase/supabase-js`, do início ao fim.

`pages/index.js` simplesmente renderiza `<EnemFlow />`; todo o roteamento
entre loading / login / onboarding / dashboard acontece dentro do próprio
componente, com base em `user`, `profile` e `loading` vindos do
`AuthContext`.

