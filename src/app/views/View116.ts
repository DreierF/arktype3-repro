import { part0 } from './view116/Part0.ts';
import { part1 } from './view116/Part1.ts';
import { part2 } from './view116/Part2.ts';
import { part3 } from './view116/Part3.ts';
import { part4 } from './view116/Part4.ts';
import { part5 } from './view116/Part5.ts';

/** Renders the system service-log view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('service-log'), part1('service-log'), part2('service-log'), part3('service-log'), part4('service-log'), part5('service-log')].join('\n');
}
