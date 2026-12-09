import { part0 } from './view122/Part0.ts';
import { part1 } from './view122/Part1.ts';
import { part2 } from './view122/Part2.ts';
import { part3 } from './view122/Part3.ts';
import { part4 } from './view122/Part4.ts';
import { part5 } from './view122/Part5.ts';
import { part6 } from './view122/Part6.ts';
import { part7 } from './view122/Part7.ts';

/** Renders the heatmap scopes view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('scopes'), part1('scopes'), part2('scopes'), part3('scopes'), part4('scopes'), part5('scopes'), part6('scopes'), part7('scopes')].join('\n');
}
