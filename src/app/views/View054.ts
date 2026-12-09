import { part0 } from './view054/Part0.ts';
import { part1 } from './view054/Part1.ts';
import { part2 } from './view054/Part2.ts';
import { part3 } from './view054/Part3.ts';
import { part4 } from './view054/Part4.ts';
import { part5 } from './view054/Part5.ts';
import { part6 } from './view054/Part6.ts';
import { part7 } from './view054/Part7.ts';
import { part8 } from './view054/Part8.ts';
import { part9 } from './view054/Part9.ts';

/** Renders the measures scopes view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('scopes'), part1('scopes'), part2('scopes'), part3('scopes'), part4('scopes'), part5('scopes'), part6('scopes'), part7('scopes'), part8('scopes'), part9('scopes')].join('\n');
}
