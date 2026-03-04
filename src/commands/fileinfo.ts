import { BaseCommand } from "./BaseCommand";
import { Logger } from "../utils/Logger";
import fs from 'fs/promises';
import path from 'path';

export class FileInfoCommand extends BaseCommand {
    private filename: string;
    private options: any;

    constructor(filename: string, options: any) {
        super();
        this.filename = filename;
        this.options = options;
    }

    async execute(): Promise<void> {
        try {
            const stats = await fs.stat(this.filename);
            const ext = path.extname(this.filename) || 'none';
            const info = {
                size: stats.size,
                type: ext,
                created: stats.birthtime,
                modified: stats.mtime
            };

            if (this.options.json) {
                console.log(JSON.stringify(info, null, 2));
            } else {
                Logger.info(`File Info for ${this.filename}:`);
                Logger.warn(`Size: ${info.size} bytes`);
                Logger.warn(`Type: ${info.type}`);
                Logger.warn(`Created: ${info.created}`);
                Logger.warn(`Modified: ${info.modified}`);
            }
        } catch (error: any) {
            Logger.error(`Error getting file info: ${error.message}`);
        }
    }
}
