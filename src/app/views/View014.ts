import { part0 } from './view014/Part0.ts';
import { part1 } from './view014/Part1.ts';
import { part2 } from './view014/Part2.ts';
import { part3 } from './view014/Part3.ts';
import { part4 } from './view014/Part4.ts';

/** Renders the admin backup-status view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('backup-status'), part1('backup-status'), part2('backup-status'), part3('backup-status'), part4('backup-status')].join('\n');
}
