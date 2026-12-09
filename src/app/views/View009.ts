import { part0 } from './view009/Part0.ts';
import { part1 } from './view009/Part1.ts';
import { part2 } from './view009/Part2.ts';
import { part3 } from './view009/Part3.ts';
import { part4 } from './view009/Part4.ts';
import { part5 } from './view009/Part5.ts';
import { part6 } from './view009/Part6.ts';
import { part7 } from './view009/Part7.ts';
import { part8 } from './view009/Part8.ts';

/** Renders the admin groups view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('groups'), part1('groups'), part2('groups'), part3('groups'), part4('groups'), part5('groups'), part6('groups'), part7('groups'), part8('groups')].join('\n');
}
