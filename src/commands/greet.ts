import { BaseCommand } from "./BaseCommand";
import { Logger } from "../utils/Logger";

export class GreetCommand extends BaseCommand {
    private name?: string;
    private defaultName: string;

    constructor(name?: string, defaultName: string = 'Suraj') {
        super();
        this.name = name;
        this.defaultName = defaultName;
    }

    execute(): void {
        const targetName = this.name || this.defaultName;
        Logger.success(`Hello, ${targetName}! Welcome to cli-sesd.`);
    }
}
