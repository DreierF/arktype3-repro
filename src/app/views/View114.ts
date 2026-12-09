import { part0 } from './view114/Part0.ts';
import { part1 } from './view114/Part1.ts';
import { part2 } from './view114/Part2.ts';
import { part3 } from './view114/Part3.ts';
import { part4 } from './view114/Part4.ts';
import { part5 } from './view114/Part5.ts';

/** Renders the system import-log view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('import-log'), part1('import-log'), part2('import-log'), part3('import-log'), part4('import-log'), part5('import-log')].join('\n');
}
