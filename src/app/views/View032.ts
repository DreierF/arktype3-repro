import { part0 } from './view032/Part0.ts';
import { part1 } from './view032/Part1.ts';
import { part2 } from './view032/Part2.ts';
import { part3 } from './view032/Part3.ts';
import { part4 } from './view032/Part4.ts';
import { part5 } from './view032/Part5.ts';
import { part6 } from './view032/Part6.ts';
import { part7 } from './view032/Part7.ts';
import { part8 } from './view032/Part8.ts';
import { part9 } from './view032/Part9.ts';

/** Renders the compare models view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('models'), part1('models'), part2('models'), part3('models'), part4('models'), part5('models'), part6('models'), part7('models'), part8('models'), part9('models')].join('\n');
}
