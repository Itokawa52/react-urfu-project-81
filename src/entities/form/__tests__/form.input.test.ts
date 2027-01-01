// @vitest-environment jsdom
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
    asTextArea,
    inputName,
    inputJob,
    errorMessage,
    textareaJob,
    textareaGender,
    textareaWithAttribute,
} from './__mocks__.js';


describe('Form input tests', () => {
    let form: Form;

    beforeEach(() => {
        form = new Form(template);
    });

    describe('input', () => {
        test('simple input', () => {
            form.input("name");
            const tag = form.tags[1];
            expect(tag).not.toBe(undefined);
            expect(tag!.toString())
                .toEqual(inputName);
        });

        test('add few inputs', () => {
            form.input("name");
            form.input("job");

            const nameTag = form.tags[1];
            const jobTag = form.tags[3];
            expect(nameTag).not.toBe(undefined);
            expect(jobTag).not.toBe(undefined);

            expect(nameTag!.toString())
                .toEqual(inputName);

            expect(jobTag!.toString()).toEqual(inputJob);
        });

        test('input with extra props', () => {
            form.input('name', { class: 'user-input' });
            const nameTag = form.tags[1];
            expect(nameTag).not.toBe(undefined);

            expect(nameTag!.toString())
                .toEqual('<input name="name" type="text" value="rob" class="user-input">');
        });

        test('throw error if field does not exist in the object', () => {
            expect(() => form.input('age'))
                .toThrow(errorMessage("age"));
        });
    });

    describe('textarea', () => {
        test('simple textarea', () => {
            form.input('job', asTextArea);

            const tag = form.tags[1];
            expect(tag).not.toBe(undefined);
            expect(tag!.toString())
                .toEqual(textareaJob);
        });

        test('add few textarea', () => {
            form.input('job', asTextArea);
            form.input('gender', asTextArea);

            const jobTag = form.tags[1];
            expect(jobTag).not.toBe(undefined);

            const genderTag = form.tags[3];
            expect(genderTag).not.toBe(undefined);

            expect(jobTag!.toString()).toEqual(textareaJob);
            expect(genderTag!.toString()).toEqual(textareaGender);
        });

        test('add textarea with attributes', () => {
            form.input('job', { as: 'textarea', rows: 50, cols: 50});
            const jobTag = form.tags[1];
            expect(jobTag).not.toBe(undefined);

            expect(jobTag!.toString()).toEqual(textareaWithAttribute);
        });

        test('throw error if field does not exist in the object', () => {
            expect(() => form.input('age', asTextArea))
                .toThrow(errorMessage("age"));
        });
    });

    describe('input and textarea', () => {
        test('add input and textarea', () => {
            form.input('name');
            expect(form.tags.length).toBe(2);
            form.input('job', asTextArea);
            expect(form.tags.length).toBe(4);

            const nameTag = form.tags[1];
            const jobTag = form.tags[3];

            expect(nameTag).not.toBe(undefined);
            expect(jobTag).not.toBe(undefined);

            expect(nameTag!.toString()).toEqual(inputName);
            expect(jobTag!.toString()).toEqual(textareaJob);
        });

        test('throw error after adding few elements', () => {
            form.input('name');
            form.input('job', asTextArea);
            expect(() => form.input('age'))
                .toThrow(errorMessage("age"));
        });
    });
});