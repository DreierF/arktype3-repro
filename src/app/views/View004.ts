import { part0 } from './view004/Part0.ts';
import { part1 } from './view004/Part1.ts';
import { part2 } from './view004/Part2.ts';
import { part3 } from './view004/Part3.ts';
import { part4 } from './view004/Part4.ts';
import { part5 } from './view004/Part5.ts';
import { part6 } from './view004/Part6.ts';
import { part7 } from './view004/Part7.ts';
import { part8 } from './view004/Part8.ts';

/** Renders the events tickets view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('tickets'), part1('tickets'), part2('tickets'), part3('tickets'), part4('tickets'), part5('tickets'), part6('tickets'), part7('tickets'), part8('tickets')].join('\n');
}
