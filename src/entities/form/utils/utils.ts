import { Tag } from '#entities';
import type {
    StringRecord,
    SymbolRecord,
    ObjectRecord,
    Nullable,
} from "#shared";
import {
    getWordWithCapitalLetter,
    breakObjectDownIntoFields
} from '#shared';
import type {
    LabelProps
} from '../types/types.js'


export const getLabel = (
    name: string,
    props?: Nullable<LabelProps>
): Tag => {
    const attrs = {
        "for": name,
        ...props?.labelHtml
    };
    const content = props?.label ? props.label : getWordWithCapitalLetter(name);
    return new Tag("label", attrs, content);
}

export const getInputTag = (
    field: string,
    name: string,
    content: string,
    props?: ObjectRecord
): Tag => {
    let tag: Tag;
    if (field === 'textarea') {
        tag = getTextArea(name, content, props);
    }
    else {
        tag = getInput(name, content, props);
    }
    return tag;
}

const getTextArea = (
    name: string,
    content: string,
    props?: ObjectRecord
): Tag => {
    const baseAttributes = {
        cols: 20,
        rows: 40,
        name: name,
        ...props
    };
    return new Tag("textarea", baseAttributes, content);
}

const getInput = (
    name: string,
    content: string,
    props?: ObjectRecord
): Tag => {
    const baseAttribute = {
        name: name,
        type: 'text',
        value: content,
        ...props
    };
    return new Tag("input", baseAttribute);
}
