import { part0 } from './view067/Part0.ts';
import { part1 } from './view067/Part1.ts';
import { part2 } from './view067/Part2.ts';
import { part3 } from './view067/Part3.ts';
import { part4 } from './view067/Part4.ts';
import { part5 } from './view067/Part5.ts';
import { part6 } from './view067/Part6.ts';
import { part7 } from './view067/Part7.ts';

/** Renders the workspace presets view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('presets'), part1('presets'), part2('presets'), part3('presets'), part4('presets'), part5('presets'), part6('presets'), part7('presets')].join('\n');
}
