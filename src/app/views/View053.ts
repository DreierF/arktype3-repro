import { part0 } from './view053/Part0.ts';
import { part1 } from './view053/Part1.ts';
import { part2 } from './view053/Part2.ts';
import { part3 } from './view053/Part3.ts';
import { part4 } from './view053/Part4.ts';
import { part5 } from './view053/Part5.ts';
import { part6 } from './view053/Part6.ts';
import { part7 } from './view053/Part7.ts';
import { part8 } from './view053/Part8.ts';
import { part9 } from './view053/Part9.ts';

/** Renders the measures document view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('document'), part1('document'), part2('document'), part3('document'), part4('document'), part5('document'), part6('document'), part7('document'), part8('document'), part9('document')].join('\n');
}
