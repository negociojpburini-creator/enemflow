// pages/index.js
//
// Página inicial: renderiza o app completo (EnemFlow). Todo o roteamento
// entre loading / login / onboarding / dashboard acontece dentro do
// próprio componente <EnemFlow />, que consome o AuthContext diretamente
// (useAuth()) — não há mais lógica de autenticação duplicada aqui.

import EnemFlow from "../src/components/EnemFlow";

export default function Home() {
  return <EnemFlow />;
}
