/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MaskConfig } from '../types';

export interface Preset {
  name: string;
  description: string;
  config: MaskConfig;
  contrast1: number;
  contrast2: number;
  grayscale1: number;
  grayscale2: number;
  hueShift: number;
}

export const PRESETS: Preset[] = [
  {
    name: "Cinematic Lens",
    description: "A gorgeous cursor-following spotlights reveal exploring details underneath in ultra-crisp styling.",
    contrast1: 100,
    contrast2: 120,
    grayscale1: 10,
    grayscale2: 0,
    hueShift: 0,
    config: {
      type: 'cursor',
      size: 160,
      feather: 80,
      invert: false,
      scaleOnHover: true,
      blendMode: 'normal'
    }
  },
  {
    name: "Split Horizon",
    description: "A horizontal scanning curtain reveal where details of BOTH movies are combined on each side.",
    contrast1: 100,
    contrast2: 110,
    grayscale1: 0,
    grayscale2: 15,
    hueShift: 15,
    config: {
      type: 'split-h',
      size: 200,
      feather: 50,
      invert: false,
      scaleOnHover: false,
      blendMode: 'normal'
    }
  },
  {
    name: "Atmospheric Fade",
    description: "A luxurious visual transformation where the top video gently fades to reveal the rich background scene.",
    contrast1: 90,
    contrast2: 100,
    grayscale1: 20,
    grayscale2: 0,
    hueShift: -10,
    config: {
      type: 'fade',
      size: 250,
      feather: 100,
      invert: false,
      scaleOnHover: false,
      blendMode: 'normal'
    }
  },
  {
    name: "Dual X-Ray",
    description: "A dark inverted visual lens highlighting contrasted silhouettes for a dramatic digital aesthetic.",
    contrast1: 130,
    contrast2: 150,
    grayscale1: 100,
    grayscale2: 0,
    hueShift: 180,
    config: {
      type: 'cursor',
      size: 200,
      feather: 40,
      invert: true,
      scaleOnHover: true,
      blendMode: 'difference'
    }
  }
];
