import { part0 } from './view030/Part0.ts';
import { part1 } from './view030/Part1.ts';
import { part2 } from './view030/Part2.ts';
import { part3 } from './view030/Part3.ts';
import { part4 } from './view030/Part4.ts';
import { part5 } from './view030/Part5.ts';
import { part6 } from './view030/Part6.ts';
import { part7 } from './view030/Part7.ts';
import { part8 } from './view030/Part8.ts';
import { part9 } from './view030/Part9.ts';
import { part10 } from './view030/Part10.ts';

/** Renders the compare annotations view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('annotations'), part1('annotations'), part2('annotations'), part3('annotations'), part4('annotations'), part5('annotations'), part6('annotations'), part7('annotations'), part8('annotations'), part9('annotations'), part10('annotations')].join('\n');
}
