/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VideoProject {
  id: string;
  title: string;
  client: string;
  year: string;
  category: string;
  type: 'youtube' | 'reels' | 'motion';
  youtubeId: string;
  synopsis: string;
  aspectRatio: string;
  frameRate: string;
  camera: string;
  lens: string;
  software: string;
  thumbnailUrl: string;
}

export interface SocialLink {
  name: string;
  url: string;
  iconName: string;
  label: string;
  glowColor: string;
}
