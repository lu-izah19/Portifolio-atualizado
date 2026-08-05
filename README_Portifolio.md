# 💼 Portfólio — Luiza Souza

Meu portfólio pessoal, feito do zero em HTML, CSS e JavaScript puro. Reúne apresentação, sobre mim, projetos e cursos em andamento — tudo num site responsivo, com efeito de digitação no título e navegação simples entre páginas.

🔗 **Site no ar:** [luizasouza.eti.br](https://luizasouza.eti.br)

## 📄 Páginas

| Página | O que tem |
|---|---|
| `index.html` | Apresentação, foto de perfil, botão de download do CV e carrossel com os projetos mais recentes |
| `sobre.html` | Texto sobre formação/perfil, habilidades técnicas e interpessoais |
| `projetos.html` | Grade completa com todos os projetos, cada um linkando pro repositório no GitHub |
| `cursos.html` | Cursos em andamento (Udemy), com imagem, instrutor e ano |

Todas as páginas compartilham a mesma navbar e o mesmo rodapé com os contatos (LinkedIn, GitHub, WhatsApp e e-mail).

## ✨ Funcionalidades

- **Efeito de digitação** no título principal via JS (`portifolio.js`)
- **Toggle de dark mode** (função `toggleMode()` já implementada no JS)
- Cards de projeto que linkam direto pros repositórios no GitHub
- Download de currículo em PDF direto na home
- Ícones via Font Awesome

## 🛠️ Tecnologias

- **HTML5**
- **CSS3**
- **JavaScript** (vanilla, sem frameworks)
- **Font Awesome** — ícones
- Hospedado em domínio próprio: `luizasouza.eti.br`

## 📁 Estrutura do projeto

```
portfolio---html/
├── index.html          # página inicial
├── sobre.html           # sobre mim
├── projetos.html         # todos os projetos
├── cursos.html           # cursos em andamento
├── portifolio.css        # estilos gerais
├── portifolio.js         # digitação + dark mode
├── imagens/              # fotos, ícones dos projetos e cursos
└── pdf/                  # currículo em PDF
```

## 🚀 Como rodar localmente

```bash
git clone https://github.com/lu-izah19/Portifolio-atualizado.git
cd Portifolio-atualizado
```

Depois é só abrir o `index.html` no navegador (ou usar a extensão Live Server do VS Code).

## ✨ Possíveis melhorias

- [ ] Adicionar imagens (`imgP`) nos cards de "App Música", "Salário Mensal" e "Notas" — hoje só o card da API de Clima tem imagem
- [ ] Trocar os `id` repetidos (`card`, `crd`, `imgP`, `imgC`) por `class`, já que IDs devem ser únicos por página — isso evita bugs de CSS/JS no futuro
- [ ] Botão de toggle de dark mode visível na navbar (a função já existe no JS, só falta o elemento clicável)
- [ ] Meta tags de SEO (description, Open Graph) pra melhorar preview em redes sociais

## 👩‍💻 Autora

Feito por [Luiza Souza](https://github.com/lu-izah19) — estudante de Sistemas de Informação.

📎 [LinkedIn](https://www.linkedin.com/in/luiza-souza-teixeira-4624b4312/) · [Portfólio](https://luizasouza.eti.br)
