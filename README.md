# Desafio Prato Saudável

Aplicação responsiva em React, TypeScript e Vite com receitas, montagem de pratos, cardápio semanal, perfil e gamificação local. O servidor Express oferece o chat NutriBot em modo demonstrativo ou integrado a um provedor de IA.

## Requisitos

- Node.js 20 ou superior (o backend usa `fetch` nativo).
- npm.

## Desenvolvimento

```bash
npm install
npm run server
```

Em outro terminal, no mesmo diretório:

```bash
npm run dev
```

Abra a URL exibida pelo Vite. O proxy encaminha `/api` para o servidor Express em `http://localhost:3001`. Sem `OPENAI_API_KEY`, o chat usa respostas demonstrativas e o restante do jogo funciona normalmente.

## Verificações

```bash
npm run typecheck
npm test
npm run build
```

## Integração da NutriBot

Copie `.env.example` para `.env` e preencha a chave no ambiente do servidor:

```env
OPENAI_API_KEY=sua_chave
OPENAI_MODEL=gpt-4o-mini
PORT=3001
```

O backend chama a API compatível com OpenAI; a chave nunca é enviada ao navegador. O prompt instrui a assistente a manter o conteúdo educativo e evitar diagnósticos, dietas clínicas e recomendações médicas. Proteja também o acesso ao servidor, aplique limites de requisições e monitore custos antes de disponibilizar a integração publicamente. Não compartilhe o `.env`.

O painel futuro de administração prevê a proteção `ADMIN_TOKEN` no servidor. Nenhuma senha administrativa padrão está incluída; a tela administrativa ainda é apenas uma área reservada, e não oferece funções de gestão nesta versão.

## Publicação

### Google Cloud Run

O `Dockerfile` constrói o frontend e serve os arquivos de `dist/` e a API Express no mesmo serviço. Com Google Cloud CLI instalado e autenticado, projeto existente selecionado e faturamento habilitado:

```bash
gcloud run deploy desafio-prato-saudavel --source . --project SEU_PROJECT_ID --region southamerica-east1 --allow-unauthenticated
```

O deploy público pode gerar custos no Google Cloud. Para ativar IA real, configure `OPENAI_API_KEY` como segredo no Cloud Run/Secret Manager e `OPENAI_MODEL` como variável de ambiente; não inclua a chave na imagem ou no repositório. Sem a chave, o chat segue em modo demonstrativo.

Para outros provedores, gere o frontend com `npm run build` e publique `dist/` em um host estático HTTPS; execute `npm start` em um host Node para a API e configure o proxy `/api`. Defina `PORT` e os segredos como variáveis privadas do ambiente de execução.

O progresso inicial fica no `localStorage` do navegador. Para publicação com persistência entre dispositivos, será necessário adicionar autenticação e um banco de dados; nenhuma base de dados ou conta de jogador é exigida nesta versão. As fotografias usam URLs do Unsplash e dependem de conexão externa.

## Publicação gratuita no GitHub Pages

O workflow em `.github/workflows/deploy-pages.yml` publica o frontend sem custos. O NutriBot permanece em modo demonstrativo nessa hospedagem, pois o GitHub Pages não executa o backend Express.

1. Crie um repositório no GitHub sem conteúdo ou com este projeto.
2. Inicialize e envie o código:
   ```bash
   git init
   git add .
   git commit -m "Publicar Desafio Prato Saudável"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
   git push -u origin main
   ```
3. Em **Settings > Pages > Build and deployment**, selecione **GitHub Actions**.
4. Aguarde o workflow **Deploy to GitHub Pages** terminar e abra a URL exibida em Pages.

## Conteúdo e escopo

As receitas são sugestões culinárias gerais, com quantidades e tempos estimados; revise-as para suas necessidades. Não há promessas de emagrecimento nem alegações nutricionais. O botão do e-book abre a página oficial da Kiwify em nova aba. Não há depoimentos, descontos, garantias ou resultados inventados.
