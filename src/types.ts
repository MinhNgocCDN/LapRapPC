/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type AssemblyStepId =
  | 'cpu_install'
  | 'cpu_lock'
  | 'thermal_paste'
  | 'cpu_fan_install'
  | 'cpu_fan_wire'
  | 'ram_1_install'
  | 'ram_2_install'
  | 'psu_install'
  | 'psu_screws'
  | 'motherboard_case_install'
  | 'motherboard_screws'
  | 'gpu_install'
  | 'gpu_screws'
  | 'wifi_card_install'
  | 'wifi_card_screws'
  | 'hdd_install'
  | 'hdd_screws'
  | 'power_24pin'
  | 'power_8pin_cpu'
  | 'power_sata_hdd'
  | 'sata_cable_motherboard'
  | 'sata_cable_hdd'
  | 'side_panels'
  | 'external_monitor'
  | 'external_keyboard'
  | 'external_mouse'
  | 'external_ethernet'
  | 'external_wifi_antenna'
  | 'external_power_cord';

export interface AssemblyStep {
  id: AssemblyStepId;
  title: string;
  module: 'motherboard' | 'psu_case' | 'adapters' | 'drives' | 'internal_cables' | 'external_cables';
  description: string;
  hint: string;
  partId: string;
  requiredRotation?: number; // Target rotation angle (e.g. 0, 90, 180, 270)
  completed: boolean;
}

export interface PCPart {
  id: string;
  name: string;
  category: string;
  imageSvg: string; // Dynamic drawing or placeholder
  description: string;
  specification: string;
  isCable?: boolean;
}

export type AppMode = 'tutorial' | 'free_build' | 'quiz' | 'components_library';

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface FreeBuildComponent {
  id: string;
  name: string;
  category: 'cpu' | 'motherboard' | 'ram' | 'gpu' | 'storage' | 'psu' | 'case' | 'cooler';
  price: number;
  specs: { [key: string]: string | number };
  score: number; // performance score
  wattage: number; // power usage
  brand: string;
  imageColor: string;
}
