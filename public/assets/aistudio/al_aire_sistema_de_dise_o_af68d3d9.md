---
name: "Al Aire — Sistema de Diseño"
description: "Sistema de diseño editorial y de transmisión en vivo 24/7 para Al Aire, la macroplataforma multimedia del sureste de Veracruz."
---

## Overview

**Al Aire** transforma a Visual Production en una macroplataforma de medios vivos 24/7 para Coatzacoalcos, Minatitlán, Acayucan y el sureste de Veracruz. Su personalidad visual combina la cercanía comunitaria y utilidad inmediata de *Juan Contigo* con la energía audiovisual contemporánea de las barras de espectro cromático de su logotipo.

El sistema adopta una estética **Editorial Broadcast Moderna**: superficies claras y cálidas de alta legibilidad para noticias, guías y reportes ciudadanos, contrastadas con un escenario de transmisión oscuro en azul marino profundo (`#081229`) para el reproductor **En Vivo 24/7**, donde la señal nunca se detiene.

## Colors

La paleta parte del azul marino institucional del logotipo de **Al Aire** (`#081229`) como ancla de autoridad y legibilidad, acompañado por el azul eléctrico (`#0042C7`) para acciones interactivas y el magenta vivo (`#BB0058` / `#FF007A`) reservado para indicadores **EN VIVO**, alertas de última hora y ganchos de registro del Club de Fundadores. Los cinco colores del ecualizador del logotipo (`wave-cyan`, `wave-blue`, `wave-purple`, `wave-magenta`, `wave-amber`) se usan como acentos categóricos para distinguir Noticias, Podcasts, Influencers, Música y Voz Ciudadana.

```yaml
colors:
  brand-navy: "#081229"
  brand-cream: "#FAF4EE"
  wave-cyan: "#00D2D3"
  wave-blue: "#0057FF"
  wave-purple: "#6C00FF"
  wave-magenta: "#FF007A"
  wave-amber: "#FFB800"
  live-pulse: "#FF007A"
  success: "#0F9D58"
  warning: "#D97706"
  light:
    primary: "#081229"
    on-primary: "#FFFFFF"
    primary-container: "#111B32"
    on-primary-container: "#DAE2FF"
    secondary: "#0042C7"
    on-secondary: "#FFFFFF"
    secondary-container: "#DCE1FF"
    on-secondary-container: "#001550"
    tertiary: "#BB0058"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFD9E0"
    on-tertiary-container: "#3F0019"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8F6"
    on-background: "#1B1B1D"
    surface: "#FAF8F6"
    surface-dim: "#DCD9DC"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F6F3F5"
    surface-container: "#F0EDEF"
    surface-container-high: "#EAE7EA"
    surface-container-highest: "#E4E2E4"
    on-surface: "#1B1B1D"
    surface-variant: "#E2E2EA"
    on-surface-variant: "#45464D"
    outline: "#76777E"
    outline-variant: "#C6C6CE"
    inverse-surface: "#111B32"
    inverse-on-surface: "#F3F0F2"
    inverse-primary: "#BDC6E5"
  dark:
    primary: "#BDC6E5"
    on-primary: "#081229"
    primary-container: "#081229"
    on-primary-container: "#DAE2FF"
    secondary: "#B6C4FF"
    on-secondary: "#00277F"
    secondary-container: "#003AB2"
    on-secondary-container: "#DCE1FF"
    tertiary: "#FFB1C3"
    on-tertiary: "#66002C"
    tertiary-container: "#3F0019"
    on-tertiary-container: "#FFD9E0"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0D1322"
    on-background: "#E4E2E4"
    surface: "#0D1322"
    surface-dim: "#081229"
    surface-bright: "#273048"
    surface-container-lowest: "#081229"
    surface-container-low: "#111B32"
    surface-container: "#18223C"
    surface-container-high: "#222D4A"
    surface-container-highest: "#2D3856"
    on-surface: "#F3F0F2"
    surface-variant: "#3D4660"
    on-surface-variant: "#C6C6CE"
    outline: "#8790AD"
    outline-variant: "#3D4660"
    inverse-surface: "#FAF8F6"
    inverse-on-surface: "#1B1B1D"
    inverse-primary: "#081229"
```

## Typography

Se utiliza **Rubik** para titulares de alto impacto y etiquetas de programación en vivo por su geometría sólida y legible, **Plus Jakarta Sans** para cuerpo editorial, tarjetas y formularios de captura, y **Fira Code** para marcas de tiempo, contadores de audiencia en vivo y métricas.

```yaml
typography:
  display-lg:
    fontFamily: "Rubik"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 46px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Rubik"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Rubik"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Rubik"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Rubik"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Rubik"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Fira Code"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

En escritorio (`1280px`), la plataforma usa una retícula fija centrada de máximo `1280px` con 12 columnas y márgenes laterales de `24px`, permitiendo combinar el reproductor principal 24/7 con la parrilla de programación en tiempo real. En móvil (`390px`), colapsa a una columna fluida con barra de navegación inferior fija y reproductor compacto persistente. Toda la escala de espaciado parte de una base de `4px` / `8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

La jerarquía visual se construye mediante **capas tonales** (`surface` → `surface-container-low` → `surface-container-lowest`) combinadas con bordes sutiles de `1px` en `outline-variant` para separar bloques editoriales sin ruido visual. El reproductor **En Vivo 24/7** y las tarjetas del **Club de Fundadores** utilizan un contraste de superficie invertida (`brand-navy`) para destacar como puntos focales inmediatos.

## Shapes

Radios geométricos amigables inspirados en las barras redondeadas del ecualizador de **Al Aire**: tarjetas de contenido con `16px` (`lg`), botones y campos de entrada con `12px` (`md`), etiquetas de categoría y estado **EN VIVO** en formato píldora (`full`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

El movimiento refuerza la sensación de transmisión activa: transiciones rápidas (`120ms`) en botones, pestañas y tarjetas al pasar el cursor, y un pulso discreto únicamente en el indicador **EN VIVO** cuando hay transmisión activa. Se respeta `prefers-reduced-motion` y no se animan propiedades de layout.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Tono **cercano, directo y regional** (español de México / Veracruz). Se evitan tecnicismos de agencia o inglés innecesario.

- **Mayúsculas:** Tipo oración en titulares y botones (`Únete al Club de Fundadores`, `Reportar en Voz Ciudadana`), y mayúsculas sostenidas únicamente en badges breves de estado (`EN VIVO`, `NUEVO`, `EXCLUSIVO`).
- **Botones orientados a beneficio:** Verbo + valor claro (`Recibir alertas por WhatsApp`, `Desbloquear entrevista completa`, `Enviar reporte ciudadano`).
- **Tiempos y cifras:** Hora local en formato 24h o `h:mm a.m./p.m.` (`16:00 hrs`, `Hace 12 min`), moneda en `MXN` (`$1,000 MXN`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
