import type {
    StringRecord,
    SymbolRecord,
    Nullable,
} from "#shared";
import {
    getValueWithoutField,
} from '#shared'
import { Tag } from '#entities';

import {
    getLabel,
    getInputTag
} from '../utils/utils.js'


export class Form {
    template: StringRecord;
    tags: Tag[];
    constructor(template: StringRecord) {
        this.template = template;
        this.tags = [];
    }

    input(name: string, props?: Nullable<SymbolRecord>) {
        const content = this.template[name];
        if (content === undefined) {
            throw new Error(`Field "${name}" does not exist in the template.`);
        }
        const { field, value } = getValueWithoutField(props, "as");
        const label = getLabel(name);
        //this.tags.push(label);
        const tag = getInputTag(field, name, content, value);

        this.tags.push(tag);
    }

    submit(value: string = "Save") {
        const tag = new Tag("input", {
            type: "submit",
            value,
        });

        this.tags.push(tag);
    }
}