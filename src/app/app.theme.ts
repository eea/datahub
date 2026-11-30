import { definePreset } from '@openng/optimus-ui-themes';
import Aura from '@openng/optimus-ui-themes/aura';

const AppTheme = definePreset(Aura, {
  primitive: {
    cyan: undefined,
    fuchsia: undefined,
    gray: undefined,
    indigo: undefined,
    lime: undefined,
    neutral: undefined,
    pink: undefined,
    rose: undefined,
    stone: undefined,
    teal: undefined,
    violet: undefined,
    eea: {
      blue: {
        50: '#eff6ff',
        100: '#a0d7ff',
        200: '#47b3ff',
        300: '#008ff5',
        400: '#0079cf',
        500: '#006bb8',
        600: '#004b7f',
        700: '#003c66',
        800: '#003052',
        900: '#002d4c',
        950: '#001e33',
      },
      paleBlue: '#cfe6f7',
      red: {
        50: '#fbeef8',
        100: '#f6ddf0',
        200: '#e7b2c0',
        400: '#c65b59',
        500: '#b83230',
        600: '#5c1918',
      },
      text: '#3d5265',
      oldSilver: '#808285',
      supplementary: '#f9f9f9',
      infoBackground: '#f8ffff',
      hover: '#edf1f2',
      overlay: 'rgba(29, 42, 54, 0.6)',
      white: '#ffffff',
      green: '#007b6c',
      navy: '#212d38',
      darkBlue: '#0a3d61',
      grey: '#e6e7e8',
      silver: '#d3d3d3',
      lightGrey: '#f2f3f4',
      coolGrey: '#eef1f4',
      darkGrey: '#2e3e4c',
    },
  },
  semantic: {
    primary: {
      50: '{eea.blue.50}',
      100: '{eea.blue.100}',
      200: '{eea.blue.200}',
      300: '{eea.blue.300}',
      400: '{eea.blue.400}',
      500: '{eea.blue.500}',
      600: '{eea.blue.600}',
      700: '{eea.blue.700}',
      800: '{eea.blue.800}',
      900: '{eea.blue.900}',
      950: '{eea.blue.950}',
    },
    focusRing: {
      width: '2px',
      color: '{primary.300}',
      offset: '2px',
    },
    formField: {
      focusRing: {
        width: '{focus.ring.width}',
        style: '{focus.ring.style}',
        color: '{focus.ring.color}',
        offset: '{focus.ring.offset}',
        shadow: 'none',
      },
    },
    content: {
      borderRadius: '{border.radius.md}',
    },
    colorScheme: {
      light: {
        primary: {
          activeColor: '{primary.800}',
        },
        text: {
          color: '{eea.text}',
          hoverColor: '{eea.text}',
        },
        highlight: {
          focusBackground: '{eea.hover}',
        },
        formField: {
          color: '{text.color}',
          borderColor: '{eea.oldSilver}',
          hoverBorderColor: '{text.color}',
        },
      },
    },
    secondary: {
      background: '{eea.supplementary}',
    },
    muted: '{slate.300}',
    mutedForeground: '{slate.500}',
    destructive: {
      color: '{eea.red.500}',
      contrastColor: '{eea.white}',
    },
    filterAction: {
      contrastColor: '{eea.white}',
      include: {
        color: '{primary.500}',
        hoverColor: '{primary.600}',
      },
      exclude: {
        color: '{eea.red.500}',
        hoverColor: '{eea.red.600}',
      },
      deselect: {
        color: '{eea.oldSilver}',
        hoverColor: '{eea.text}',
      },
    },
    excludedChip: {
      background: '{eea.red.50}',
      color: '{eea.red.500}',
      borderColor: '{eea.red.200}',
      hoverBackground: '{eea.red.100}',
    },
    footer: {
      background: {
        start: '{eea.green}',
        end: '{eea.navy}',
      },
      color: '{eea.white}',
    },
    banner: {
      mutedColor: '{eea.paleBlue}',
    },
    stats: {
      background: '{eea.lightGrey}',
    },
    activeFilters: {
      borderColor: '{eea.grey}',
    },
    statCard: {
      value: {
        color: '{eea.blue.700}',
        fontSize: '3rem',
        fontWeight: '400',
      },
      label: {
        color: '{eea.text}',
        fontSize: '{fontSize.paragraph}',
      },
      gap: '0',
    },
    header: {
      systems: {
        background: '{eea.grey}',
        color: '{eea.darkGrey}',
      },
      menu: {
        background: '{eea.darkBlue}',
        color: '{eea.white}',
      },
    },
    imageTile: {
      height: '210px',
      overlay: {
        color: '{eea.overlay}',
      },
      label: {
        color: '{eea.white}',
        fontSize: '1.875rem',
        fontWeight: '700',
        lineHeight: '2.25rem',
      },
    },
    popularRecord: {
      imageHeight: '200px',
      title: {
        fontSize: '1.125rem',
        fontWeight: '700',
        lineHeight: '1.375rem',
      },
    },
    fontSize: {
      base: '0.875rem',
      body: '0.875rem',
      h1: '2.75rem',
      h2: '2rem',
      h3: '1.625rem',
      label: '0.765625rem',
      lead: '1.125rem',
      paragraph: '1rem',
      paragraphSmall: '0.9375rem',
      searchControl: '1rem',
      searchInput: '2.5rem',
      mobile: {
        h1: '1.875rem',
        h2: '1.5rem',
        h3: '1.25rem',
        searchInput: '1.75rem',
        headerTitle: '1rem',
      },
      footer: {
        contact: '1.25rem',
        button: '1rem',
      },
      header: {
        top: '0.75rem',
        language: '1rem',
        title: '2rem',
        navigation: '1.125rem',
        menuLink: '1.25rem',
      },
      record: {
        title: '2.5rem',
      },
    },
    fontWeight: {
      h1: '700',
      h2: '600',
      h3: '600',
      searchControl: '600',
      searchInput: '200',
    },
  },
  css: ({ dt }) => `
    @media (width < 48rem) {
      :root {
        --p-font-size-h1: ${dt('fontSize.mobile.h1')};
        --p-font-size-h2: ${dt('fontSize.mobile.h2')};
        --p-font-size-h3: ${dt('fontSize.mobile.h3')};
        --p-font-size-record-title: ${dt('fontSize.mobile.h1')};
        --p-font-size-search-input: ${dt('fontSize.mobile.searchInput')};
        --p-font-size-header-title: ${dt('fontSize.mobile.headerTitle')};
      }
    }
  `,
  components: {
    accordion: {
      panel: {
        borderWidth: '1px',
      },
      header: {
        color: '{text.color}',
        hoverColor: '{text.color}',
        activeColor: '{text.color}',
        activeHoverColor: '{text.color}',
        padding: '1rem 1.25rem',
        background: '{eea.coolGrey}',
        hoverBackground: '{eea.coolGrey}',
        activeBackground: '{eea.coolGrey}',
        activeHoverBackground: '{eea.coolGrey}',
        toggleIcon: {
          color: '{surface.500}',
          hoverColor: '{surface.500}',
          activeColor: '{surface.500}',
          activeHoverColor: '{surface.500}',
        },
      },
      content: {
        padding: '1.75rem',
      },
    },
    button: {
      root: {
        borderRadius: '0',
        paddingX: '1.75rem',
      },
      colorScheme: {
        light: {
          root: {
            primary: {
              background: '{primary.600}',
              hoverBackground: '{primary.700}',
              activeBackground: '{primary.800}',
              borderColor: '{primary.600}',
              hoverBorderColor: '{primary.700}',
              activeBorderColor: '{primary.800}',
            },
          },
        },
      },
    },
    carousel: {
      indicatorList: {
        padding: '1rem 1rem 2rem',
        gap: '0.625rem',
      },
      indicator: {
        width: '1.25rem',
        height: '1.25rem',
        borderRadius: '50%',
      },
      colorScheme: {
        light: {
          indicator: {
            background: 'transparent',
            hoverBackground: '{eea.hover}',
            activeBackground: '{primary.600}',
          },
        },
      },
      // Only the current page's dot is filled, so the others need an outline to show.
      css: ({ dt }) => `
        .p-carousel-indicator-button {
          border: 1px solid ${dt('primary.600')};
        }
      `,
    },
    card: {
      root: {
        borderRadius: '{border.radius.md}',
        shadow: 'none',
      },
      body: {
        padding: '1.75rem 2rem',
      },
    },
    checkbox: {
      root: {
        width: '1rem',
        height: '1rem',
        borderRadius: '{border.radius.xs}',
        borderColor: '{eea.oldSilver}',
        hoverBorderColor: '{text.color}',
        focusBorderColor: '{eea.oldSilver}',
      },
      icon: {
        size: '0.75rem',
      },
    },
    inputtext: {
      root: {
        borderColor: '{content.border.color}',
        invalidBorderColor: '{content.border.color}',
        invalidPlaceholderColor: '{text.muted.color}',
      },
    },
    message: {
      root: {
        borderRadius: '{content.border.radius}',
      },
      colorScheme: {
        light: {
          error: {
            background: '{eea.white}',
            borderColor: '{eea.red.400}',
            color: '{eea.red.500}',
            shadow: 'none',
          },
          info: {
            background: '{eea.infoBackground}',
            borderColor: '{primary.500}',
            color: '{primary.800}',
            shadow: 'none',
          },
        },
      },
    },
    treetable: {
      headerCell: {
        background: '{surface.50}',
        padding: '0.625rem 0.875rem',
      },
      bodyCell: {
        padding: '0.625rem 0.875rem',
      },
      nodeToggleButton: {
        size: '1.5rem',
      },
    },
    tabs: {
      tab: {
        borderWidth: '0 0 0.25rem 0',
        borderColor: 'transparent',
        hoverBorderColor: 'transparent',
        color: '{text.color}',
        hoverColor: '{primary.color}',
        padding: '0 0 0.75rem 0',
        fontWeight: '400',
      },
      tabpanel: {
        padding: '2rem 0 0 0',
      },
      activeBar: {
        height: '0',
      },
      extend: {
        list: {
          rowGap: '0.75rem',
          columnGap: '1.75rem',
        },
        topics: {
          columnGap: '2.5rem',
          borderColor: '{eea.grey}',
          color: '{eea.silver}',
          fontSize: '1.75rem',
          fontWeight: '700',
          activeColor: '{primary.700}',
          activeBorderColor: '{primary.600}',
          panelPadding: '1rem 0 0 0',
        },
      },
      css: ({ dt }) => `
        .p-tablist-tab-list {
          flex-wrap: wrap;
          gap: ${dt('tabs.list.row.gap')} ${dt('tabs.list.column.gap')};
        }
        .p-tabs.topics-tabs .p-tablist-tab-list {
          column-gap: ${dt('tabs.topics.column.gap')};
          border-color: ${dt('tabs.topics.border.color')};
        }
        .p-tabs.topics-tabs .p-tab {
          color: ${dt('tabs.topics.color')};
          font-size: ${dt('tabs.topics.font.size')};
          font-weight: ${dt('tabs.topics.font.weight')};
        }
        .p-tabs.topics-tabs .p-tab-active {
          color: ${dt('tabs.topics.active.color')};
          border-color: ${dt('tabs.topics.active.border.color')};
        }
        .p-tabs.topics-tabs .p-tabpanel {
          padding: ${dt('tabs.topics.panel.padding')};
        }
      `,
    },
    tag: {
      root: {
        borderRadius: '{border.radius.sm}',
        fontSize: '{fontSize.label}',
        fontWeight: '400',
        padding: '0.25rem 0.5rem',
      },
      colorScheme: {
        light: {
          primary: {
            background: '{primary.50}',
            color: '{primary.color}',
          },
          secondary: {
            background: '{surface.100}',
            color: '{surface.500}',
          },
        },
      },
      extend: {
        secondary: {
          borderRadius: '{border.radius.md}',
          fontSize: '0.75rem',
          fontWeight: '600',
          padding: '0.0625rem 0.5rem',
        },
        outlined: {
          background: 'transparent',
          borderWidth: '1px',
        },
      },
      css: ({ dt }) => `
        .p-tag-secondary,
        .p-tag.p-tag-outlined {
          border-radius: ${dt('tag.secondary.border.radius')};
          font-size: ${dt('tag.secondary.font.size')};
          font-weight: ${dt('tag.secondary.font.weight')};
          padding: ${dt('tag.secondary.padding')};
        }
        .p-tag.p-tag-outlined {
          background: ${dt('tag.outlined.background')};
          border: ${dt('tag.outlined.border.width')} solid currentColor;
        }
      `,
    },
    toggleswitch: {
      root: {
        width: '2.25rem',
        height: '1.25rem',
        gap: '0.125rem',
      },
    },
  },
});

export default AppTheme;
