import chalk from 'chalk';

export class Logger {
    static success(msg: string): void {
        console.log(chalk.green(msg));
    }

    static info(msg: string): void {
        console.log(chalk.cyan(msg));
    }

    static error(msg: string): void {
        console.log(chalk.red(msg));
    }

    static warn(msg: string): void {
        console.log(chalk.yellow(msg));
    }
}
