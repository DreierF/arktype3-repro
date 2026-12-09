import { part0 } from './view106/Part0.ts';
import { part1 } from './view106/Part1.ts';
import { part2 } from './view106/Part2.ts';
import { part3 } from './view106/Part3.ts';
import { part4 } from './view106/Part4.ts';
import { part5 } from './view106/Part5.ts';
import { part6 } from './view106/Part6.ts';
import { part7 } from './view106/Part7.ts';
import { part8 } from './view106/Part8.ts';
import { part9 } from './view106/Part9.ts';

/** Renders the planning goals view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('goals'), part1('goals'), part2('goals'), part3('goals'), part4('goals'), part5('goals'), part6('goals'), part7('goals'), part8('goals'), part9('goals')].join('\n');
}
