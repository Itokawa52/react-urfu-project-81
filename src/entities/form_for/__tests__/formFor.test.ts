// @vitest-environment jsdom
import {
    describe,
    expect,
    test,
    beforeEach
} from "vitest";
import {
    formFor
} from '../model/formFor.js';

import {
    template,
    errorMessage,
    getInputSelector,
    getTextareaSelector,
    checkBaseTextArea,
    checkBaseInput,
    checkForm
} from './__mocks__.js';


describe("formFor", () => {
    let container: HTMLElement;
    beforeEach(() => {
        container = document.createElement('div');
    })

    describe('without fields', () => {
        test('return base form without properties', () => {
            container.innerHTML = formFor(template, {}, (form) => {});

            const form = container.querySelector('form');
            checkForm(form, 'post', '#');
        });

        test('return base form with properties', () => {
            container.innerHTML = formFor(template, { url: '/users', method: 'get' }, (form) => {});

            const form = container.querySelector('form');
            checkForm(form, 'get', '/users');
        });
    });

    describe('with fields', () => {
        test('form with one input field', () => {
            container.innerHTML = formFor(template, {}, (form) => {
                form.input(('name'));
            });

            const input = container.querySelector(getInputSelector('name'));
            checkBaseInput(input, {
                value: 'rob'
            });
        });

        test('form with one textarea field', () => {
            container.innerHTML = formFor(template, {}, (form) => {
                form.input('job', { as: 'textarea' });
            });

            const textarea = container
                .querySelector<HTMLTextAreaElement>('form > textarea[name="job"]');

            checkBaseTextArea(textarea, 'hexlet');
        });

        test('form with few input fields', () => {
            container.innerHTML = formFor(template, {}, (form) => {
                form.input('name', {class: 'user-input'});
                form.input('job');
            });

            const name = container.querySelector(getInputSelector('name'));
            checkBaseInput(name, {
                value: 'rob',
                class: 'user-input'
            });

            const job = container.querySelector(getInputSelector('job'));
            checkBaseInput(job, {
                value: 'hexlet',
            });
        });

        test('form with few textarea fields', () => {
            container.innerHTML = formFor(template, {}, (form) => {
                form.input('job', { as: 'textarea' });
                form.input('gender', { as: 'textarea', rows: 50, cols: 50});
            });

            const job = container
                .querySelector<HTMLTextAreaElement>(getTextareaSelector('job'));
            checkBaseTextArea(job, 'hexlet');

            const gender = container
                .querySelector<HTMLTextAreaElement>(getTextareaSelector('gender'));

            checkBaseTextArea(gender, 'm', {
                rows: '50',
                cols: '50'
            });
        });

        test('form with inputs and textarea fields', () => {
            container.innerHTML = formFor(template, {}, (form) => {
                form.input('name');
                form.input('job', { as: 'textarea' });
                form.input('gender', { bender: 'air' });
            });

            const name = container.querySelector(getInputSelector('name'));
            checkBaseInput(name, {
                value: 'rob'
            });

            const job = container
                .querySelector<HTMLTextAreaElement>(getTextareaSelector('job'));
            checkBaseTextArea(job, 'hexlet');

            const gender = container.querySelector(getInputSelector('gender'));
            checkBaseInput(gender, {
                value: 'm',
                bender: 'air'
            });
        });

        test('throw error when no such field in template', () => {
            const func = () => formFor(template, {}, (form) => {
                form.input('name');
                form.input('job', { as: 'textarea' });
                form.input('age');
            });

            expect(func).toThrow(errorMessage("age"));
        });
    })
});