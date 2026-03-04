import { BaseCommand } from "./BaseCommand";
import { Logger } from "../utils/Logger";

export class CalcCommand extends BaseCommand {
    private expression: string;

    constructor(expression: string) {
        super();
        this.expression = expression;
    }

    execute(): void {
        try {
            const result = new Function(`return ${this.expression}`)();
            Logger.success(`Result: ${result}`);
        } catch (error: any) {
            Logger.error('Error evaluating expression: Invalid math expression');
        }
    }
}
