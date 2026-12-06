import type { CSSProperties } from "react";

type Rgb = [number, number, number];

function parseHexColor(value: string | null | undefined): Rgb | null {
  const valueHex = value?.trim();
  if (!valueHex || !/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(valueHex)) return null;
  const hexValue = valueHex.slice(1);
  const expanded = hexValue.length === 3 ? [...hexValue].map((digit) => digit + digit).join("") : hexValue;
  return [0, 2, 4].map((index) => parseInt(expanded.slice(index, index + 2), 16)) as Rgb;
}

function mix(from: Rgb, to: Rgb, amount: number): Rgb {
  return from.map((channel, index) => Math.round(channel * (1 - amount) + to[index] * amount)) as Rgb;
}

function hex([red, green, blue]: Rgb) {
  return `#${[red, green, blue].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function rgba([red, green, blue]: Rgb, alpha: number) {
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function luminance(color: Rgb) {
  const [red, green, blue] = color.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function getTenantTheme(primaryColor: string | null | undefined) {
  const color = parseHexColor(primaryColor);
  if (!color) return null;

  // Keep filled buttons readable even when the chosen color is very light.
  let primary = color;
  while (luminance(primary) > 0.17) primary = mix(primary, [0, 0, 0], 0.08);

  const deep = mix(primary, [0, 0, 0], 0.32);
  const accent = mix(color, [255, 255, 255], 0.48);
  const style = {
    "--primary": hex(primary),
    "--forest": hex(primary),
    "--forest-deep": hex(deep),
    "--theme-darkest": hex(mix(deep, [0, 0, 0], 0.28)),
    "--forest-hover": hex(mix(primary, [0, 0, 0], 0.08)),
    "--primary-foreground": "#ffffff",
    "--accent-foreground": "#ffffff",
    "--secondary-foreground": hex(deep),
    "--accent": hex(primary),
    "--saffron": hex(primary),
    "--accent-hover": hex(mix(primary, [0, 0, 0], 0.08)),
    "--theme-accent-light": hex(accent),
    "--hero-accent": hex(accent),
    "--selection-color": hex(accent),
    "--warm-label": hex(accent),
    "--discovery-accent": hex(accent),
    "--theme-on-accent": "#ffffff",
    "--sage": hex(mix(primary, [255, 255, 255], 0.46)),
    "--ring": hex(primary),
    "--background": hex(mix(color, [255, 255, 255], 0.965)),
    "--cream": hex(mix(color, [255, 255, 255], 0.965)),
    "--paper": hex(mix(color, [255, 255, 255], 0.99)),
    "--card": hex(mix(color, [255, 255, 255], 0.99)),
    "--popover": hex(mix(color, [255, 255, 255], 0.99)),
    "--secondary": hex(mix(color, [255, 255, 255], 0.91)),
    "--muted": hex(mix(color, [255, 255, 255], 0.94)),
    "--theme-soft": hex(mix(color, [255, 255, 255], 0.88)),
    "--accent-soft": hex(mix(color, [255, 255, 255], 0.9)),
    "--trust-background": hex(mix(color, [255, 255, 255], 0.93)),
    "--unit-background": hex(mix(color, [255, 255, 255], 0.87)),
    "--contact-background": hex(mix(color, [255, 255, 255], 0.89)),
    "--discovery-start": hex(deep),
    "--discovery-middle": hex(primary),
    "--discovery-end": hex(mix(primary, [255, 255, 255], 0.1)),
    "--mobile-footer-start": hex(deep),
    "--mobile-footer-end": hex(primary),
    "--hero-overlay-start": rgba(deep, 0.93),
    "--hero-overlay-middle": rgba(deep, 0.72),
    "--hero-overlay-end": rgba(deep, 0.16),
    "--hero-overlay-far": rgba(deep, 0.18),
    "--hero-overlay-bottom": rgba(deep, 0.55),
    "--hero-fact-background": rgba(deep, 0.58),
    "--hero-marquee-background": rgba(deep, 0.5),
    "--hill-overlay-start": rgba(primary, 0.88),
    "--hill-overlay-end": rgba(deep, 0.98),
    "--outer-overlay-start": rgba(primary, 0.58),
    "--outer-overlay-end": rgba(deep, 0.94),
    "--footer-glow": rgba(mix(primary, [255, 255, 255], 0.34), 0.16),
    "--sell-step-label": hex(accent),
    "--border": hex(mix(color, [255, 255, 255], 0.8)),
    "--input": hex(mix(color, [255, 255, 255], 0.77)),
    "--property-image-backdrop": hex(mix(color, [255, 255, 255], 0.9)),
    "--gallery-background": hex(mix(color, [255, 255, 255], 0.92)),
    "--thumbnail-background": hex(deep),
    "--thumbnail-item-background": hex(primary),
  } as CSSProperties;

  return {
    color: hex(color),
    primary: hex(primary),
    background: hex(mix(color, [255, 255, 255], 0.965)),
    placeholder: {
      background: hex(mix(color, [255, 255, 255], 0.9)),
      house: hex(mix(primary, [255, 255, 255], 0.58)),
      outline: hex(mix(primary, [255, 255, 255], 0.1)),
    },
    style,
  };
}
