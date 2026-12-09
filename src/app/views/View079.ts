import { part0 } from './view079/Part0.ts';
import { part1 } from './view079/Part1.ts';
import { part2 } from './view079/Part2.ts';
import { part3 } from './view079/Part3.ts';
import { part4 } from './view079/Part4.ts';
import { part5 } from './view079/Part5.ts';
import { part6 } from './view079/Part6.ts';
import { part7 } from './view079/Part7.ts';

/** Renders the workspace ratings view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('ratings'), part1('ratings'), part2('ratings'), part3('ratings'), part4('ratings'), part5('ratings'), part6('ratings'), part7('ratings')].join('\n');
}
