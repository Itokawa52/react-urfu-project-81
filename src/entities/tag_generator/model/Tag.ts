import type {
    Nullable
} from './../../shared/index.js';
import {
    type TagAttributes,
    SingleTags
} from '../index.js';


export class Tag {
    readonly tagName: string;
    attributes: Nullable<TagAttributes>;
    content: string;
    readonly isSingle: boolean;

    constructor(
        tagName: string,
        attributes?: TagAttributes,
        content?: string
    ) {
        this.tagName = tagName;
        this.attributes = attributes;
        this.content = content ? content : '';
        this.isSingle = SingleTags.includes(tagName);
    }

    toString(): string {
        let attributesString = this.attributes ? Object
            .entries(this.attributes)
            .map(([key, value]) => `${key}="${value}"`).join(' ')
        : undefined;
        attributesString = attributesString ? ' ' + attributesString : attributesString;
        const close = this.isSingle ? ''
            : `</${this.tagName}>`;

        return inline(`<${this.tagName}`, attributesString, '>', this.content, close);
    }
}

function inline(...strings: Array<string | undefined>): string {
    return strings
        .join('')
        .trim();
}

