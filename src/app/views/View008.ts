import { part0 } from './view008/Part0.ts';
import { part1 } from './view008/Part1.ts';
import { part2 } from './view008/Part2.ts';
import { part3 } from './view008/Part3.ts';
import { part4 } from './view008/Part4.ts';
import { part5 } from './view008/Part5.ts';
import { part6 } from './view008/Part6.ts';
import { part7 } from './view008/Part7.ts';

/** Renders the admin users view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('users'), part1('users'), part2('users'), part3('users'), part4('users'), part5('users'), part6('users'), part7('users')].join('\n');
}
