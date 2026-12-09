import { part0 } from './view133/Part0.ts';
import { part1 } from './view133/Part1.ts';
import { part2 } from './view133/Part2.ts';
import { part3 } from './view133/Part3.ts';
import { part4 } from './view133/Part4.ts';
import { part5 } from './view133/Part5.ts';
import { part6 } from './view133/Part6.ts';
import { part7 } from './view133/Part7.ts';
import { part8 } from './view133/Part8.ts';
import { part9 } from './view133/Part9.ts';

/** Renders the user access-keys view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('access-keys'), part1('access-keys'), part2('access-keys'), part3('access-keys'), part4('access-keys'), part5('access-keys'), part6('access-keys'), part7('access-keys'), part8('access-keys'), part9('access-keys')].join('\n');
}
