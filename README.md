# Aprenda História

Site gratuito de apoio aos estudos, com assuntos de História para o ENEM e concursos.

**Acesse:** https://tvinicius97.github.io/site-historia/

## Sobre o projeto

A primeira versão era feita com uma página HTML para cada assunto. Na reforma, o conteúdo passou para um banco de dados, e uma única página exibe qualquer assunto. A versão original está na tag `versao-1`.

## Funcionalidades

- Índice de assuntos agrupados por período
- Cadastro de assuntos pelo painel do Supabase, sem alterar o código
- Campo `publicado`, para revisar o texto antes de ir ao ar
- Layout adaptado ao celular
- Consulta diária automática, para reduzir o risco de pausa do banco

## Tecnologias

- HTML, CSS e JavaScript
- Supabase (PostgreSQL e API REST)
- GitHub Pages (hospedagem)
- GitHub Actions (automação)

## Estrutura

```text
├── index.html          # índice dos assuntos
├── assunto.html        # exibe o assunto escolhido
├── css/style.css       # visual do site
├── js/app.js           # busca os dados e monta as páginas
├── js/config.js        # URL e chave pública do Supabase
├── img/                # imagens
├── conteudo/           # páginas HTML da versão anterior
└── .github/workflows/  # consulta diária ao banco
```

## Banco de dados

```sql
create table public.assuntos (
  id        bigint generated always as identity primary key,
  slug      text not null unique,
  titulo    text not null,
  periodo   text not null,
  conteudo  text,
  publicado boolean not null default false
);

alter table public.assuntos enable row level security;

create policy "leitura publica"
on public.assuntos for select
to anon
using (publicado = true);

grant select on public.assuntos to anon;
```

## Como rodar

1. Clone o repositório:
   ```bash
   git clone https://github.com/Tvinicius97/site-historia.git
   ```
2. Para usar seu próprio banco, crie a tabela acima em um projeto Supabase e troque a URL e a chave em `js/config.js` e no arquivo da pasta `.github/workflows`.
3. Abra o `index.html` com a extensão Live Server do VS Code.

## Segurança

A chave no repositório é a *publishable*, feita para ser pública. O visitante só consegue ler os assuntos publicados. Chaves secretas e a senha do banco não ficam no código.

## Contato

Sugestões ou correções: keeltec00@gmail.com
