import { BaseCommand } from "./BaseCommand";
import { Logger } from "../utils/Logger";
import fs from 'fs/promises';

export class ReadFileCommand extends BaseCommand {
    private filename: string;

    constructor(filename: string) {
        super();
        this.filename = filename;
    }

    async execute(): Promise<void> {
        try {
            const content = await fs.readFile(this.filename, 'utf-8');
            Logger.info(`--- Contents of ${this.filename} ---`);
            console.log(content);
            Logger.info(`-------------------------------`);
        } catch (error: any) {
            Logger.error(`Error reading file: ${error.message}`);
        }
    }
}
