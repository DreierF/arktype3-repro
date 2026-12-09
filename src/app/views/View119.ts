import { part0 } from './view119/Part0.ts';
import { part1 } from './view119/Part1.ts';
import { part2 } from './view119/Part2.ts';
import { part3 } from './view119/Part3.ts';
import { part4 } from './view119/Part4.ts';
import { part5 } from './view119/Part5.ts';
import { part6 } from './view119/Part6.ts';
import { part7 } from './view119/Part7.ts';

/** Renders the heatmap changed view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('changed'), part1('changed'), part2('changed'), part3('changed'), part4('changed'), part5('changed'), part6('changed'), part7('changed')].join('\n');
}
