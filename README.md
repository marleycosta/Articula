# Articula

Gerador de pranchas fonológicas: escolha fonemas, defina a quantidade de figuras e baixe a prancha em PNG ou JPG.

Feito para uso em fonoaudiologia, a busca é pelo **som** (pronúncia), não pela letra. Ex.: `/Z/` pode trazer *casa* (`/kaza/`).

Sem login. Só abrir e usar. Pensado principalmente para o celular: monta a prancha, baixa e leva para a sessão. Também funciona no computador.

## Como funciona

- **Frontend:** React + TypeScript + Tailwind (Vite)
- **Figuras:** PNGs locais em `public/emojis/` (Noto Emoji, Apache 2.0)
- **Exportação:** canvas A5 horizontal → PNG/JPG no navegador

Você seleciona um ou mais fonemas (oclusivas, fricativas, nasais, laterais e róticos), opcionalmente omite sons que não quer na prancha, escolhe se as figuras podem se repetir, informa a quantidade e gera. O app sorteia palavras do acervo que contenham o som-alvo e nenhum dos omitidos, e monta um grid no formato A5. Dá para embaralhar e baixar de novo.

O acervo tem **325 figuras** em português brasileiro. Cada uma tem nome, transcrição e a lista de fonemas da pronúncia.

### Telas


| Rota           | O que faz                                       |
| -------------- | ----------------------------------------------- |
| `/`       | Fonemas, omissão, opções e geração da prancha   |
| `/acervo` | Galeria do acervo com filtro por fonema         |


## Como rodar

```bash
npm install
npm run dev
```

Abra **[http://localhost:5173](http://localhost:5173)**


| Comando           | O que faz                                                 |
| ----------------- | --------------------------------------------------------- |
| `npm run dev`     | Sobe o app em desenvolvimento                             |
| `npm run build`   | Gera a versão final em `dist/`                            |
| `npm run preview` | Visualiza o build localmente                              |
| `npm run emojis`  | Baixa só PNGs que ainda faltam (não altera os existentes) |
| `npm run lint`    | Verifica o código                                         |


> As figuras já vêm em `public/emojis/`. Só rode `npm run emojis` se adicionar uma figura nova sem PNG.

## Estrutura

```
public/     → estáticos (favicon + PNGs das figuras)
scripts/    → baixar emojis que ainda faltam
src/
  components/  → título, seleção de fonemas, preview e rodapé
  pages/       → gerador e galeria do acervo
  data/        → fonemas e figuras
  lib/         → sorteio, layout A5 e exportação
  App.tsx      → rotas `/` e `/acervo`
```

## Stack

React · TypeScript · Tailwind · Vite · Oxlint · Noto Emoji (PNGs locais)

## Detalhes da prancha

- Formato A5 horizontal (2480 × 1748 px)
- Até 60 figuras por prancha (o tamanho das figuras se adapta ao A5)
- Sem repetição: usa figuras distintas até acabar o acervo compatível
- Com repetição: pode repetir para atingir a quantidade
- Omissão: exclui figuras que tenham qualquer fonema marcado em “Omitir”

