import { part0 } from './view131/Part0.ts';
import { part1 } from './view131/Part1.ts';
import { part2 } from './view131/Part2.ts';
import { part3 } from './view131/Part3.ts';
import { part4 } from './view131/Part4.ts';
import { part5 } from './view131/Part5.ts';
import { part6 } from './view131/Part6.ts';
import { part7 } from './view131/Part7.ts';
import { part8 } from './view131/Part8.ts';
import { part9 } from './view131/Part9.ts';

/** Renders the user sessions view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('sessions'), part1('sessions'), part2('sessions'), part3('sessions'), part4('sessions'), part5('sessions'), part6('sessions'), part7('sessions'), part8('sessions'), part9('sessions')].join('\n');
}
