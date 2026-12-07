/// <reference types="vite/types/importMeta.d.ts" />
import { createElement, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { fireEvent, render, screen } from '@testing-library/react';
import { composeStories } from '@storybook/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import * as ui from './index';
import { themes } from './components/organisms/accordion';
import { banners } from './components/templates/minibanner';

beforeAll(() => {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
  Element.prototype.scrollTo = vi.fn() as never;
});

const modules = import.meta.glob('./components/**/*.stories.tsx', { eager: true });

describe('stories', () => {
  for (const [file, stories] of Object.entries(modules)) {
    const composed = composeStories(stories as Parameters<typeof composeStories>[0]);
    for (const [name, Story] of Object.entries(composed)) {
      it(`${file.split('/').pop()} › ${name} renderiza sem imagem quebrada`, () => {
        const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
        const element = createElement(Story as ComponentType);
        renderToString(element);
        const { container } = render(element);
        // Um componente SVGR usado como URL vira `src` ausente ou o código da função.
        for (const img of container.querySelectorAll('img')) expect(img.getAttribute('src')).toBeTruthy();
        expect(container.innerHTML).not.toMatch(/url\((&quot;)?(undefined|function|\(?props)/);
        expect(errors.mock.calls.filter(([m]) => /Invalid value for prop|is not a valid/.test(String(m)))).toEqual([]);
        for (const button of container.querySelectorAll('button')) {
          const label = button.getAttribute('aria-label') || button.textContent || button.querySelector('img')?.alt;
          expect(label, button.outerHTML.slice(0, 200)).toBeTruthy();
        }
        errors.mockRestore();
      });
    }
  }
});

describe('interação', () => {
  it.each([1, 7, 8, 9, 13, 23] as const)('Accordion bgColor %i abre pelo teclado', (bgColor) => {
    render(<ui.Accordion title="Título" bgColor={bgColor}><a href="#x">dentro</a></ui.Accordion>);
    expect(screen.queryByRole('link')).toBeNull();
    const header = screen.getByRole('button', { name: /Título/ });
    fireEvent.keyDown(header, { key: 'Enter' });
    expect(header.getAttribute('aria-expanded')).toBe('true');
    expect(screen.getByRole('link')).toBeTruthy();
    fireEvent.keyDown(header, { key: ' ' });
    expect(header.getAttribute('aria-expanded')).toBe('false');
  });

  it('Tooltip abre com foco e fecha com Escape', () => {
    render(<ui.Tooltip text="termo" content="definição" />);
    fireEvent.focus(screen.getByText('termo'));
    expect(screen.getByRole('tooltip').textContent).toContain('definição');
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).toBeNull();
  });

  it('Cards só expõe o conteúdo do card aberto', () => {
    const items = ['A', 'B'].map((title) => ({ title, imageUrl: 'x.png', content: <a href="#x">{title} link</a> }));
    render(<ui.Cards items={items} />);
    fireEvent.click(screen.getByRole('button', { name: 'Abrir: A' }));
    expect(screen.getAllByRole('link').map((link) => link.textContent)).toEqual(['A link']);
  });

  it('CardFlip vira e volta por botões', () => {
    render(<ui.CardFlip items={[{ title: 'A', imageUrl: 'x.png', content: 'verso' }]} />);
    fireEvent.click(screen.getByRole('button', { name: 'Virar cartão: A' }));
    fireEvent.click(screen.getByRole('button', { name: 'Voltar à frente do cartão: A' }));
    expect(screen.getByRole('button', { name: 'Virar cartão: A' })).toBeTruthy();
  });

  it('Carousel navega e respeita os limites', () => {
    render(<ui.Carousel items={[{ content: 'um' }, { content: 'dois' }]} />);
    const next = screen.getByRole('button', { name: 'Próximo slide' }) as HTMLButtonElement;
    fireEvent.click(next);
    expect(next.disabled).toBe(true);
    expect(screen.getByRole('button', { name: 'Ir para slide 2' }).getAttribute('aria-current')).toBe('true');
  });

  it('ReferenceModal fecha com Escape e devolve o foco', () => {
    render(<ui.ReferenceModal reference="Freire, 1996">citação</ui.ReferenceModal>);
    const trigger = screen.getByRole('button', { name: 'citação' });
    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Fechar' }));
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});

describe('contraste dos títulos', () => {
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a: string, b: string) => {
    const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (light + 0.05) / (dark + 0.05);
  };

  // 3:1 é o mínimo da WCAG AA para texto grande em negrito, caso de todos estes títulos.
  it.each(Object.entries(themes))('Accordion bgColor %s', (_, theme) => {
    for (const { fill, title } of [theme.closed, theme.open]) expect(contrast(fill, title)).toBeGreaterThanOrEqual(3);
  });
  it.each(Object.entries(banners))('Minibanner %s', (_, { fill, color }) => {
    expect(contrast(fill, color)).toBeGreaterThanOrEqual(3);
  });
});

it('Glossary abre com foco, fora do bloco que o contém, e fecha com Escape', () => {
  const { container } = render(<ui.Glossary word="termo" definition="definição" />);
  fireEvent.focus(screen.getByText('termo'));
  const tooltip = screen.getByRole('tooltip');
  expect(tooltip.textContent).toContain('definição');
  expect(container.contains(tooltip)).toBe(false);
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(screen.queryByRole('tooltip')).toBeNull();
});
