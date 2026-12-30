import {
    describe,
    expect,
    test,
    beforeEach,
} from "vitest";
import {
    Form
} from '../model/form.js';

import {
    template,
    emptySubmit,
    submitWithValue
} from "./__mocks__.js";


describe('Form submit tests', () => {
    let form: Form;

    beforeEach(() => {
        form = new Form(template);
    });

    test('empty submit', () => {
        form.submit();
        expect(form.tags.length).toBe(1);
        const tag = form.tags[0];
        expect(tag).not.toBe(undefined);

        expect(tag?.toString()).toBe(emptySubmit);
    });

    test('submit with value', () => {
        const value = "Wow";
        form.submit(value);
        expect(form.tags.length).toBe(1);
        const tag = form.tags[0];
        expect(tag).not.toBe(undefined);

        expect(tag?.toString()).toBe(submitWithValue);
    });
});