# Assets por curso: organização e extração do Figma

Quando a identidade visual muda de um curso para outro, o componente recebe a prop `course` e busca cores e artes em um mapa. O `index.tsx` cuida de estrutura e comportamento; o `assets.ts` concentra o que varia. Um curso novo é uma entrada no mapa, sem condicionais novas no componente.

```
accordion/
  index.tsx     ← estrutura e comportamento
  assets.ts     ← mapa: curso → cores e artes
  assets/
    pce/        ← uma pasta por curso, com os mesmos nomes de arquivo
```

O exemplo em uso é o `Accordion` com `course="pce"`: veja `courseAccordionThemes` em `packages/ui/src/components/organisms/accordion/assets.ts`. Se a arte for só cor e forma simples, guarde as cores no mapa e desenhe com CSS, como o PCE faz. SVGs importados são componentes React, conforme o [guia de assets](guia-assets-png-svg.md).

---

## Como Extrair os SVGs do Figma

### Regras de exportação

Ao entrar no arquivo Figma de cada curso, siga este protocolo para garantir que os assets fiquem compatíveis:

**1. Selecionar o frame ou grupo correto**
- Selecione o asset isolado (só o background, só o ícone — nunca o componente inteiro)
- Verifique que o frame não tem padding invisível

**2. Configurar a exportação**
- Formato: `SVG`
- Sufixo: deixe **vazio** (o nome do arquivo virá do nome do layer no Figma)
- Sem escala (1x)
- Marque "Include id attribute" apenas se o SVG precisar de animação CSS

**3. Nomear o layer no Figma antes de exportar**

Use os nomes padronizados que o `assets.ts` espera:

| Tipo de asset | Nome do layer no Figma | Nome do arquivo exportado |
|---|---|---|
| Fundo fechado | `bgClosed` | `bgClosed.svg` |
| Fundo aberto | `bgOpen` | `bgOpen.svg` |
| Seta / ícone de toggle | `arrow` | `arrow.svg` |
| Topo decorativo | `top` | `top.svg` |
| Base decorativa | `bottom` | `bottom.svg` |
| Botão ativo | `btnOpen` | `btnOpen.svg` |
| Botão inativo | `btnClosed` | `btnClosed.svg` |

**4. Destino do arquivo após exportar**

```
Figma: MAIS LT → componente Accordion → layer "bgClosed"
         ↓ exportar como SVG
packages/ui/src/components/organisms/accordion/assets/lt/bgClosed.svg
```

```
Figma: MAIS MAT → componente Accordion → layer "bgClosed"
         ↓ exportar como SVG
packages/ui/src/components/organisms/accordion/assets/mat/bgClosed.svg
```

**Nunca coloque na pasta raiz de assets.** Cada arquivo vai direto para a subpasta do seu curso.

### Preview do componente completo

Junto com os SVGs individuais, sempre exporte uma imagem mostrando o componente inteiro — como ele aparece na tela, com todos os elementos no lugar (fundo, ícone, título, conteúdo expandido se houver).

**Nome do arquivo:** `preview.png`

**Destino:** na subpasta do curso, no mesmo nível dos demais assets:

```
accordion/assets/
  lt/
    bgClosed.svg
    bgOpen.svg
    arrow.svg
    preview.png   ← componente completo, como aparece no curso
  mat/
    bgClosed.svg
    bgOpen.svg
    arrow.svg
    preview.png
```

**Como exportar no Figma:**
- Selecione o frame do componente completo (com conteúdo representativo dentro)
- Formato: `PNG`, escala `2x` para ficar nítido em retinas
- O frame deve mostrar pelo menos as duas variações principais se cabir: fechado e aberto

O `preview.png` serve para três coisas:
1. Quem vai implementar o asset vê exatamente o resultado esperado sem precisar abrir o Figma
2. Serve de referência visual no code review para confirmar que os SVGs estão corretos
3. Pode ser usado diretamente na página de docs como imagem de capa da seção de variantes

### Checklist por componente

Antes de fechar o Figma, confirme para cada componente exportado:

- [ ] O `preview.png` mostra o componente completo e reconhecível
- [ ] O SVG abre corretamente em browser (arraste para o Chrome)
- [ ] Não tem `width`/`height` fixos no `<svg>` raiz (prefira `viewBox` apenas)
- [ ] Não referencia fontes externas ou imagens embedded desnecessárias
- [ ] O arquivo está na pasta correta: `assets/<curso>/<nome-padrão>.svg`
