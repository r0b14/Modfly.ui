# Guia de assets: PNG e SVG em `packages/ui`

## Qual formato usar

| Situação | Formato |
|:---|:---|
| Ícone ou decoração vetorial (seta, borda, faixa) | SVG |
| Textura ou arte que não pode ser vetorizada | PNG |
| Foto ou imagem de conteúdo do curso | Prop `src: string`; a biblioteca não embute conteúdo |
| Logo de terceiros (MEC, UFPE, USP) | Fica no projeto do curso |

## Como importar

Todo `.svg` importado em `packages/ui` é um **componente React**, no tsup, no Storybook e no Vitest. PNG, JPG e WebP são URLs, embutidas no pacote como data URL.

```tsx
import Arrow from './assets/arrow.svg';
import texture from './assets/texture.png';

<Arrow aria-hidden="true" className="w-4 h-6" />
<img src={texture} alt="" />
```

Não use um SVG importado em `<img src>` nem em `background-image: url(...)`: o valor é uma função e a imagem quebra.

## Onde guardar

Em `assets/`, na pasta do próprio componente. Para artes que mudam por curso, veja [assets-multi-curso.md](assets-multi-curso.md).

## Antes de abrir o PR

- Remova os arquivos que nenhum componente importa.
- Otimize os SVGs com o [SVGOMG](https://jakearchibald.github.io/svgomg/).
- Confira o resultado no Storybook.
