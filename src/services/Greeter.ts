import chalk from 'chalk';

export class Greeter {
    private defaultName: string;

    constructor(defaultName: string = 'Suraj') {
        this.defaultName = defaultName;
    }

    greet(name?: string): string {
        const targetName = name || this.defaultName;
        return chalk.green.bold(`Hello, ${targetName}! Welcome to cli-sesd.`);
    }
}
