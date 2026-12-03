# SVP · Sistema Vida para o Propósito (app)

- Banco de dados: Supabase, projeto **sistema-vp** (região São Paulo), ref `lrmagkeylspfjkbqdjcb`.
- Funções no servidor: `svp-auth` (conta do coach, convites e novo link) e `abacuque` (IA).
- App: `index.html` + `icon.svg` + `manifest.json`. É um site estático e pode ser publicado no GitHub Pages.
- Primeiro acesso: a tela pede para criar a conta do coach. Só uma conta de coach pode existir por enquanto.
- O Abacuque responde de verdade depois que a chave da IA (ANTHROPIC_API_KEY) for cadastrada nos segredos das Edge Functions do Supabase.
