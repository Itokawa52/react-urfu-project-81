export type TagOptions = {
    tagName: string;
    attributes?: {},
    content?: string;
}

export type TagAttributes = Record<string, string | number | boolean>;

export const SingleTags = [
    '!doctype', 'area', 'base', 'br', 'col', 'embed',
    'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr',
];

