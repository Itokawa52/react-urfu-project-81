import {
    describe,
    expect,
    test
} from "vitest";
import {
    formFor
} from '../model/formFor.js';

import {
    template
} from './__mocks__.js';

describe("formFor", () => {
   test('return base form without properties', () => {
        const result = formFor(template, {}, (form) => {});
        expect(result).toEqual('<form action="#" method="post"></form>');
   });

   test('return base form with properties', () => {
       const result = formFor(template, { url: '/users' }, (form) => {});
       expect(result).toEqual('<form action="/users" method="post"></form>');
   });
});