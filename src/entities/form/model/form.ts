import type {
    StringRecord,
    SymbolRecord,
    Nullable,
} from "#shared";
import {
    getValueWithoutField,
} from '#shared'
import { Tag } from '#entities';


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
        let tag;
        if (field === 'textarea') {
            tag = this.getTextArea(name, content, value);
        }
        else {
            tag = this.getInput(name, content, value);
        }

        this.tags.push(tag);
    }

    submit(value: string = "Save") {
        const tag = new Tag("input", {
            type: "submit",
            value,
        });

        this.tags.push(tag);
    }

    private getTextArea(name: string, content: string, props?: SymbolRecord): Tag {
        const baseAttributes = {
            cols: 20,
            rows: 40,
            name: name,
            ...props
        };
        return new Tag("textarea", baseAttributes, content);
    }

    private getInput(name: string, content: string, props?: SymbolRecord): Tag {
        const baseAttribute = {
          name: name,
          type: 'text',
          value: content,
            ...props
        };
        return new Tag("input", baseAttribute);
    }
}