import fs from 'fs/promises';
import path from 'path';

export class FileManager {
    async getFileInfo(filepath: string) {
        const stats = await fs.stat(filepath);
        const ext = path.extname(filepath) || 'none';
        return {
            size: stats.size,
            type: ext,
            created: stats.birthtime,
            modified: stats.mtime
        };
    }

    async readFile(filepath: string): Promise<string> {
        return await fs.readFile(filepath, 'utf-8');
    }

    async writeFile(filepath: string, content: string): Promise<void> {
        await fs.writeFile(filepath, content, 'utf-8');
    }
}
