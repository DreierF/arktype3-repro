import { part0 } from './view016/Part0.ts';
import { part1 } from './view016/Part1.ts';
import { part2 } from './view016/Part2.ts';
import { part3 } from './view016/Part3.ts';
import { part4 } from './view016/Part4.ts';
import { part5 } from './view016/Part5.ts';
import { part6 } from './view016/Part6.ts';
import { part7 } from './view016/Part7.ts';

/** Renders the admin accounts view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('accounts'), part1('accounts'), part2('accounts'), part3('accounts'), part4('accounts'), part5('accounts'), part6('accounts'), part7('accounts')].join('\n');
}
