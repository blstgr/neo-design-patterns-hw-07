import { BaseRenderer } from "./BaseRenderer";

export class PlainTextRenderer extends BaseRenderer {
    renderHeader(level: number, text: string): string {
        const prefix = "=".repeat(level);
        return `\n${prefix} ${text} ${prefix}\n`;
    }

    renderParagraph(text: string): string {
        return `\n${text}\n`;
    }

    renderList(items: string[]): string {
        return `\n${items.map((item) => `- ${item}`).join("\n")}\n`;
    }
}