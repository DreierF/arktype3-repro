import { part0 } from './view045/Part0.ts';
import { part1 } from './view045/Part1.ts';
import { part2 } from './view045/Part2.ts';
import { part3 } from './view045/Part3.ts';
import { part4 } from './view045/Part4.ts';
import { part5 } from './view045/Part5.ts';
import { part6 } from './view045/Part6.ts';
import { part7 } from './view045/Part7.ts';
import { part8 } from './view045/Part8.ts';
import { part9 } from './view045/Part9.ts';

/** Renders the diff heatmap view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('heatmap'), part1('heatmap'), part2('heatmap'), part3('heatmap'), part4('heatmap'), part5('heatmap'), part6('heatmap'), part7('heatmap'), part8('heatmap'), part9('heatmap')].join('\n');
}
