import { part0 } from './view113/Part0.ts';
import { part1 } from './view113/Part1.ts';
import { part2 } from './view113/Part2.ts';
import { part3 } from './view113/Part3.ts';
import { part4 } from './view113/Part4.ts';
import { part5 } from './view113/Part5.ts';
import { part6 } from './view113/Part6.ts';
import { part7 } from './view113/Part7.ts';
import { part8 } from './view113/Part8.ts';
import { part9 } from './view113/Part9.ts';

/** Renders the system license view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('license'), part1('license'), part2('license'), part3('license'), part4('license'), part5('license'), part6('license'), part7('license'), part8('license'), part9('license')].join('\n');
}
