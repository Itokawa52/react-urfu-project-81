import {expect} from "vitest";
import type {
    Nullable,
    StringRecord
} from "#shared";


export const template = { name: 'rob', job: 'hexlet', gender: 'm' };

export const errorMessage = (message: string) =>
    `Field "${message}" does not exist in the template.`;

export const getInputSelector = (name: string): string => (
    `form > input[name="${name}"]`
);

export const getTextareaSelector = (name: string): string => (
    `form > textarea[name="${name}"]`
);

const checkElement = <T extends Element>(
    element: Nullable<T>,
    attributes: StringRecord) => {
    expect(element).not.toBeNull();
    for (const [key, value] of Object.entries(attributes)) {
        expect(element?.getAttribute(key)).toBe(value);
    }
}

export const checkBaseInput = (
    input: Nullable<Element>,
    attributes: StringRecord) => {
    const attrs = {
        type: 'text',
        ...attributes,
    }
    checkElement(input, attrs);
}

export const checkBaseTextArea = (
    textarea: Nullable<HTMLTextAreaElement>,
    value: string,
    attributes?: StringRecord
) => {
    const attrs = {
        cols: "20",
        rows: "40",
        ...attributes,
    }
    checkElement(textarea, attrs);
    expect(textarea?.value).toBe(value);
}

export const checkForm = (
    form: Nullable<HTMLFormElement>,
    method: string,
    action: string,
) => {
    const attrs = {
        method,
        action,
    }
    checkElement(form, attrs);
}