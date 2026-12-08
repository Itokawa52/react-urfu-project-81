import {
    TagOptions,
    TagAttributes,
    SingleTags
} from "./TagGeneratorTypes";


class Tag {
    readonly tagName: string;
    attributes: TagAttributes;
    content: string;
    readonly isSingle: boolean;

    constructor(
        tagName: string,
        attributes?: {},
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

function inline(...strings: string[]): string {
    return strings
        .join('')
        .trim();
}

export default Tag;
