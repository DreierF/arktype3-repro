import { part0 } from './view087/Part0.ts';
import { part1 } from './view087/Part1.ts';
import { part2 } from './view087/Part2.ts';
import { part3 } from './view087/Part3.ts';
import { part4 } from './view087/Part4.ts';
import { part5 } from './view087/Part5.ts';
import { part6 } from './view087/Part6.ts';
import { part7 } from './view087/Part7.ts';

/** Renders the workspace agents view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('agents'), part1('agents'), part2('agents'), part3('agents'), part4('agents'), part5('agents'), part6('agents'), part7('agents')].join('\n');
}
