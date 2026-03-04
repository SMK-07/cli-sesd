import { BaseCommand } from "./BaseCommand";
import { Logger } from "../utils/Logger";
import fs from 'fs/promises';

export class WriteFileCommand extends BaseCommand {
    private filename: string;
    private content: string;

    constructor(filename: string, content: string) {
        super();
        this.filename = filename;
        this.content = content;
    }

    async execute(): Promise<void> {
        try {
            await fs.writeFile(this.filename, this.content, 'utf-8');
            Logger.success(`Successfully wrote to ${this.filename}`);
        } catch (error: any) {
            Logger.error(`Error writing file: ${error.message}`);
        }
    }
}
