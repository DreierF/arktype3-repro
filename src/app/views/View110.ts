import { part0 } from './view110/Part0.ts';
import { part1 } from './view110/Part1.ts';
import { part2 } from './view110/Part2.ts';
import { part3 } from './view110/Part3.ts';
import { part4 } from './view110/Part4.ts';
import { part5 } from './view110/Part5.ts';
import { part6 } from './view110/Part6.ts';
import { part7 } from './view110/Part7.ts';

/** Renders the search search view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('search'), part1('search'), part2('search'), part3('search'), part4('search'), part5('search'), part6('search'), part7('search')].join('\n');
}
