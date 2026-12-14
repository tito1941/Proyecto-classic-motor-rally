// Muestra los estilos y los valores reales de los tokens CSS.
import { DOCUMENT } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';

interface StyleToken {
  label: string;
  property: string;
  value: string;
}

interface TokenGroup {
  title: string;
  tokens: StyleToken[];
}

@Component({
  selector: 'app-style-guide',
  styleUrl: './style-guide.scss',
  templateUrl: './style-guide.html',
})
export class StyleGuide implements OnInit {
  private readonly document = inject(DOCUMENT);

  protected tokenGroups: TokenGroup[] = [
    {
      title: 'Color',
      tokens: [
        { label: 'Verde carreras', property: '--color-racing-green', value: '' },
        { label: 'Verde profundo', property: '--color-racing-green-dark', value: '' },
        { label: 'Cuero', property: '--color-leather', value: '' },
        { label: 'Marfil', property: '--color-ivory', value: '' },
        { label: 'Marfil claro', property: '--color-ivory-light', value: '' },
        { label: 'Burdeos', property: '--color-burgundy', value: '' },
        { label: 'Cromado', property: '--color-chrome', value: '' },
        { label: 'Tinta', property: '--color-ink', value: '' },
        { label: 'Texto secundario', property: '--color-muted', value: '' },
      ],
    },
    {
      title: 'Espaciado',
      tokens: [
        { label: 'Espacio 1', property: '--space-1', value: '' },
        { label: 'Espacio 2', property: '--space-2', value: '' },
        { label: 'Espacio 3', property: '--space-3', value: '' },
        { label: 'Espacio 4', property: '--space-4', value: '' },
        { label: 'Espacio 5', property: '--space-5', value: '' },
        { label: 'Espacio 6', property: '--space-6', value: '' },
        { label: 'Espacio 7', property: '--space-7', value: '' },
        { label: 'Espacio 8', property: '--space-8', value: '' },
      ],
    },
    {
      title: 'Forma y profundidad',
      tokens: [
        { label: 'Radio pequeño', property: '--radius-small', value: '' },
        { label: 'Radio medio', property: '--radius-medium', value: '' },
        { label: 'Radio píldora', property: '--radius-pill', value: '' },
        { label: 'Sombra suave', property: '--shadow-soft', value: '' },
        { label: 'Sombra de cabecera', property: '--shadow-header', value: '' },
      ],
    },
    {
      title: 'Responsive',
      tokens: [
        { label: 'Móvil', property: '--breakpoint-mobile', value: '' },
        { label: 'Tablet', property: '--breakpoint-tablet', value: '' },
        { label: 'Escritorio', property: '--breakpoint-desktop', value: '' },
      ],
    },
  ];

  protected fonts: StyleToken[] = [
    { label: 'Titulares', property: '--font-display', value: '' },
    { label: 'Texto', property: '--font-body', value: '' },
    { label: 'Monoespaciada', property: '--font-mono', value: '' },
  ];

  // Consulta los valores de las variables CSS al cargar la página.
  ngOnInit(): void {
    const view = this.document.defaultView;
    if (!view) return;

    const styles = view.getComputedStyle(this.document.documentElement);
    this.tokenGroups = this.tokenGroups.map((group) => ({
      ...group,
      tokens: group.tokens.map((token) => ({
        ...token,
        value: styles.getPropertyValue(token.property).trim(),
      })),
    }));
    this.fonts = this.fonts.map((font) => ({
      ...font,
      value: styles.getPropertyValue(font.property).trim(),
    }));
  }
}
