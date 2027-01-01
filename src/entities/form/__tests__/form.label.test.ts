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
    labelName,
    labelWithCustomContent,
    labelWithCustomProps,
    labelJob
} from './__mocks__.js';
import {
    Tag
} from "#entities";


describe('Form label tests', () => {
    let form: Form;

    function baseLabelCheck(labelCounts: number = 1): Tag[] {
        expect(form.tags.length).toBe(2 * labelCounts);
        const labels: Tag[] = [];
        for (let localId = 0; localId < labelCounts; localId++) {
            const label = form.tags[localId * 2];
            expect(label).not.toBe(undefined);
            labels.push(label!);
        }
        return labels;
    }

    beforeEach(() => {
        form = new Form(template);
    });

    describe('label and input tests', () => {
        test('one input and label', () => {
            form.input('name');

            const label = baseLabelCheck()[0];
            expect(label!.toString()).toEqual(labelName);
        });

        test('label with custom content', () => {
            form.input('job', { label: 'Profession' });
            const label = baseLabelCheck()[0];
            expect(label!.toString()).toEqual(labelWithCustomContent);
        });

        test('label with custom props', () => {
            form.input('job', {
                label: 'Profession',
                labelHtml: { class: 'label-lg' }
            });

            const label = baseLabelCheck()[0];
            expect(label!.toString()).toEqual(labelWithCustomProps);
        });
    });

    describe('textarea and label tests', () => {
        test('one textarea and label', () => {
            form.input('name', { as: 'textarea' });

            const label = baseLabelCheck()[0];
            expect(label!.toString()).toEqual(labelName);
        });

        test('textarea label with custom content', () => {
            form.input('job', { label: 'Profession', as: 'textarea' });
            const label = baseLabelCheck()[0];
            expect(label!.toString()).toEqual(labelWithCustomContent);
        });

        test('textarea label with custom props', () => {
            form.input('job', {
                as: 'textarea',
                label: 'Profession',
                labelHtml: { class: 'label-lg' }
            });

            const label = baseLabelCheck()[0];
            expect(label!.toString()).toEqual(labelWithCustomProps);
        });
    });

    describe('label with inputs and textarea tests', () => {
        test('simple label with input and textarea', () => {
            form.input('name');
            form.input('job', { as: 'textarea' });

            const labels = baseLabelCheck(2);
            expect(labels[0]!.toString()).toEqual(labelName);
            expect(labels[1]!.toString()).toEqual(labelJob);
        });
    });
})