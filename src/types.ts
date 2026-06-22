/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MaskType = 'cursor' | 'split-h' | 'split-v' | 'fade';

export interface MaskConfig {
  type: MaskType;
  size: number;
  feather: number;
  invert: boolean;
  scaleOnHover: boolean;
  blendMode: string;
}

export interface VideoInfo {
  id: string;
  name: string;
  url: string;
  description: string;
}
