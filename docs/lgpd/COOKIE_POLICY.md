# Política de Cookies e Armazenamento Local — IronFit

**Versão:** 1.0  
**Última atualização:** 28/11/2026

---

## 1. Transparência sobre Cookies e Armazenamento no Navegador

O **IronFit** adota uma arquitetura moderna *Single Page Application (SPA)* com autenticação baseada em tokens **JWT (JSON Web Token)** e prioriza a minimização de rastreamento.

**Não utilizamos cookies de publicidade, marketing comportamental ou rastreadores de terceiros.**

---

## 2. O que é Armazenado Localmente (`localStorage` e `sessionStorage`)

Para que a aplicação funcione corretamente, o navegador armazena estritamente dados essenciais de sessão e preferências locais:

| Mecanismo | Chave | Finalidade | Tipo / Necessidade | Retenção no Navegador |
|---|---|---|---|---|
| `localStorage` | `ironfit_token` | Manter o token JWT autenticado do usuário para envio seguro no cabeçalho `Authorization: Bearer` | Estritamente necessário (autenticação) | Até logout, expiração do JWT (`7d`), exclusão da conta ou limpeza pelo usuário |
| `localStorage` | `ironfit_user` | Cache leve dos dados não sensíveis de sessão (ID, nome, e-mail e metadados do último consentimento) para renderização imediata da interface | Estritamente necessário (sessão) | Até logout, exclusão da conta ou limpeza pelo usuário |
| `sessionStorage` | *(uso eventual temporário)* | Armazenamento efêmero de estado de navegação ou cronômetro durante a sessão ativa na aba | Funcional / Efêmero | Encerrado automaticamente ao fechar a aba do navegador |

---

## 3. Segurança do Token JWT

- O token JWT não contém senhas ou dados biométricos detalhados; carrega apenas o identificador do usuário (`sub`) e metadados padrão de emissão/expiração (`iat`, `exp`).
- No logout ou na exclusão definitiva da conta, todas as chaves locais (`ironfit_token`, `ironfit_user`) são removidas imediatamente do `localStorage`.
- Recomendamos utilizar o IronFit apenas em dispositivos confiáveis e realizar logout ao utilizar equipamentos compartilhados.

---

## 4. Gerenciamento pelo Usuário

Você pode inspecionar, bloquear ou limpar os dados de `localStorage` e `sessionStorage` a qualquer momento pelas configurações de privacidade do seu navegador. Ressaltamos que a limpeza do token `ironfit_token` encerrará sua sessão autenticada até um novo login.
