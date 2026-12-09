import { part0 } from './view043/Part0.ts';
import { part1 } from './view043/Part1.ts';
import { part2 } from './view043/Part2.ts';
import { part3 } from './view043/Part3.ts';
import { part4 } from './view043/Part4.ts';
import { part5 } from './view043/Part5.ts';
import { part6 } from './view043/Part6.ts';
import { part7 } from './view043/Part7.ts';
import { part8 } from './view043/Part8.ts';
import { part9 } from './view043/Part9.ts';
import { part10 } from './view043/Part10.ts';

/** Renders the diff input view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('input'), part1('input'), part2('input'), part3('input'), part4('input'), part5('input'), part6('input'), part7('input'), part8('input'), part9('input'), part10('input')].join('\n');
}
