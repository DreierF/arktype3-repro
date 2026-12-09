import { part0 } from './view071/Part0.ts';
import { part1 } from './view071/Part1.ts';
import { part2 } from './view071/Part2.ts';
import { part3 } from './view071/Part3.ts';
import { part4 } from './view071/Part4.ts';
import { part5 } from './view071/Part5.ts';
import { part6 } from './view071/Part6.ts';
import { part7 } from './view071/Part7.ts';
import { part8 } from './view071/Part8.ts';
import { part9 } from './view071/Part9.ts';
import { part10 } from './view071/Part10.ts';

/** Renders the workspace edit view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('edit'), part1('edit'), part2('edit'), part3('edit'), part4('edit'), part5('edit'), part6('edit'), part7('edit'), part8('edit'), part9('edit'), part10('edit')].join('\n');
}
