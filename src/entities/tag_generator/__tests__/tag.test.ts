import {
    describe,
    expect,
    test
} from "vitest";
import { Tag } from '../model/Tag.js';
import {
    attributes
} from './__mocks__.js'

describe('simple tag generator tests', () => {
    test('base work', () => {
        const tag = new Tag("abcde", attributes, 'content');
        expect(tag.tagName).toEqual('abcde');
        expect(tag.isSingle).toBe(false);
        expect(tag.attributes).toEqual(attributes);
        expect(tag.content).toEqual('content');
    })

    describe('single tags', () => {
        test('br', () => {
            const brTag = new Tag("br");
            expect(brTag.tagName).toEqual('br');
            expect(brTag.toString()).toEqual('<br>');
        });

        test('simple single tag', () => {
            const brTag = new Tag("br");
            expect(brTag.tagName).toEqual('br');
            expect(brTag.isSingle).toBe(true);
            expect(brTag.toString()).toEqual('<br>');
        });

        test('single tag with content', () => {
            const imgTag = new Tag("img", {}, 'content');
            expect(imgTag.tagName).toEqual('img');
            expect(imgTag.isSingle).toBe(true);
            expect(imgTag.content).toEqual('content');
            expect(imgTag.toString()).toEqual('<img>content');
        });

        test('single tag with attributes', () => {
            const inputTag = new Tag("input", attributes);
            expect(inputTag.tagName).toEqual('input');
            expect(inputTag.isSingle).toBe(true);
            expect(inputTag.attributes).toEqual(attributes);
            expect(inputTag.toString()).toEqual('<input type="submit" value="5">');
        });

        test('single tag with attributes and content', () => {
            const areaTag = new Tag("area", attributes, 'content')
            expect(areaTag.tagName).toEqual('area')
            expect(areaTag.isSingle).toBe(true);
            expect(areaTag.content).toEqual('content');
            expect(areaTag.toString()).toEqual('<area type="submit" value="5">content');
        })
    });

    describe('pair tags', () => {
        test('simple pair tag', () => {
            const divTag = new Tag("div");
            expect(divTag.tagName).toEqual('div');
            expect(divTag.isSingle).toBe(false);

            expect(divTag.toString()).toEqual('<div></div>');
        });

        test('pair tag with content', () => {
            const tag = new Tag("label", {}, "Email");
            expect(tag.tagName).toEqual('label');
            expect(tag.isSingle).toBe(false);
            expect(tag.toString()).toEqual('<label>Email</label>');
        });

        test('pair tag with attributes', () => {
            const tag = new Tag("label", { for: "email" });
            expect(tag.tagName).toEqual('label');
            expect(tag.isSingle).toBe(false);
            expect(tag.toString()).toEqual('<label for="email"></label>');
        })

        test('pair tag with attributes and content', () => {
            const tag = new Tag("label", { for: "email" }, "Email");
            expect(tag.tagName).toEqual('label');
            expect(tag.isSingle).toBe(false);
            expect(tag.toString()).toEqual('<label for="email">Email</label>');
        });
    });
});