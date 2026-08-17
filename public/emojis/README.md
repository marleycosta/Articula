# Figuras do Articula

Esta pasta guarda os **PNGs fixos** usados nas pranchas.

- São arquivos do projeto (não vêm de uma biblioteca em tempo de execução).
- Depois de salvos aqui, **não mudam** sozinhos — nem se o Noto Emoji atualizar na internet.
- O site sempre carrega `/emojis/{id}.png` daqui.

Para adicionar uma figura nova:

1. Inclua a entrada em `src/data/figures.ts`
2. Rode `npm run emojis` (baixa só o que ainda não existe)

Só use `npm run emojis -- --force` se quiser rebaixar **todas** as imagens de propósito.
