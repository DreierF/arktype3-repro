import { part0 } from './view055/Part0.ts';
import { part1 } from './view055/Part1.ts';
import { part2 } from './view055/Part2.ts';
import { part3 } from './view055/Part3.ts';
import { part4 } from './view055/Part4.ts';
import { part5 } from './view055/Part5.ts';
import { part6 } from './view055/Part6.ts';
import { part7 } from './view055/Part7.ts';
import { part8 } from './view055/Part8.ts';
import { part9 } from './view055/Part9.ts';
import { part10 } from './view055/Part10.ts';

/** Renders the measures tickets view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('tickets'), part1('tickets'), part2('tickets'), part3('tickets'), part4('tickets'), part5('tickets'), part6('tickets'), part7('tickets'), part8('tickets'), part9('tickets'), part10('tickets')].join('\n');
}
