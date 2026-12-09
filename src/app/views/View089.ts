import { part0 } from './view089/Part0.ts';
import { part1 } from './view089/Part1.ts';
import { part2 } from './view089/Part2.ts';
import { part3 } from './view089/Part3.ts';
import { part4 } from './view089/Part4.ts';
import { part5 } from './view089/Part5.ts';
import { part6 } from './view089/Part6.ts';
import { part7 } from './view089/Part7.ts';
import { part8 } from './view089/Part8.ts';

/** Renders the workspace roles view. */
export default function render(element: HTMLElement): void {
	element.textContent = [part0('roles'), part1('roles'), part2('roles'), part3('roles'), part4('roles'), part5('roles'), part6('roles'), part7('roles'), part8('roles')].join('\n');
}
