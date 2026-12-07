# @modfly/ui

Componentes React para cursos e-learning. Requer React 18.2+ ou 19 e Tailwind CSS na aplicação.

```bash
pnpm add @modfly/ui
```

```tsx
import '@modfly/ui/styles.css'; // uma vez, na entrada da aplicação
import { ButtonLink } from '@modfly/ui';

<ButtonLink href="https://example.com">Saiba mais</ButtonLink>;
```

`styles.css` contém as classes e cores usadas pelos componentes. O reset (preflight) vem do Tailwind da aplicação.

`ButtonLink`, `Tooltip`, `Cards`, `CardFlip`, `Quotes` e `Carousel` têm visual e API novos. As versões anteriores continuam disponíveis com o sufixo `Legacy`, por exemplo `CardsLegacy`.

Props de texto que aceitam HTML não são sanitizadas: passe apenas conteúdo confiável.
