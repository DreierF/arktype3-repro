import { part0 } from './view090/Part0.ts';
import { part1 } from './view090/Part1.ts';
import { part2 } from './view090/Part2.ts';
import { part3 } from './view090/Part3.ts';
import { part4 } from './view090/Part4.ts';
import { part5 } from './view090/Part5.ts';
import { part6 } from './view090/Part6.ts';
import { part7 } from './view090/Part7.ts';

/** Renders the workspace trigger view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('trigger'), part1('trigger'), part2('trigger'), part3('trigger'), part4('trigger'), part5('trigger'), part6('trigger'), part7('trigger')].join('\n');
}
