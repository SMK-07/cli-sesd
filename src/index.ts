#!/usr/bin/env node
import { Command } from 'commander';
import { GreetCommand } from './commands/greet';
import { FileInfoCommand } from './commands/fileinfo';
import { WeatherCommand } from './commands/weather';
import { GitHubCommand } from './commands/github';
import { QuoteCommand } from './commands/quote';
import { JokeCommand } from './commands/joke';
import { CalcCommand } from './commands/calc';
import { ReadFileCommand } from './commands/readfile';
import { WriteFileCommand } from './commands/writefile';
import { IpCommand } from './commands/ip';

const program = new Command();

program
    .name('cli-sesd')
    .description('A fully functional CLI tool built with Node.js and TypeScript')
    .version('1.0.0', '-v, --version', 'Displays current CLI version');

program
    .command('version')
    .description('Displays current CLI version')
    .action(() => {
        console.log('1.0.0');
    });

program
    .command('greet [name]')
    .description('Greets a person by name with a styled message. Defaults to Suraj.')
    .action(async (name?: string) => {
        const cmd = new GreetCommand(name);
        await cmd.execute();
    });

program
    .command('fileinfo <filename>')
    .description('Shows file size, type, created/modified dates for the specified file')
    .option('--json', 'Output raw JSON')
    .action(async (filename: string, options: any) => {
        const cmd = new FileInfoCommand(filename, options);
        await cmd.execute();
    });

program
    .command('weather <city>')
    .description('Fetches current weather using OpenWeatherMap API')
    .option('--json', 'Output raw JSON')
    .action(async (city: string, options: any) => {
        const cmd = new WeatherCommand(city, options);
        await cmd.execute();
    });

program
    .command('github <username>')
    .description('Fetches GitHub user info (repos, followers, bio) using GitHub API')
    .option('--json', 'Output raw JSON')
    .action(async (username: string, options: any) => {
        const cmd = new GitHubCommand(username, options);
        await cmd.execute();
    });

program
    .command('quote')
    .description('Fetches a random quote using the Quotable API')
    .option('--json', 'Output raw JSON')
    .action(async (options: any) => {
        const cmd = new QuoteCommand(options);
        await cmd.execute();
    });

program
    .command('joke')
    .description('Fetches a random programming joke from JokeAPI')
    .option('--json', 'Output raw JSON')
    .action(async (options: any) => {
        const cmd = new JokeCommand(options);
        await cmd.execute();
    });

program
    .command('calc <expression>')
    .description('Evaluates a math expression (e.g., cli-sesd calc "3 * (4+2)")')
    .action(async (expression: string) => {
        const cmd = new CalcCommand(expression);
        await cmd.execute();
    });

program
    .command('readfile <filename>')
    .description('Reads and displays contents of a text file')
    .action(async (filename: string) => {
        const cmd = new ReadFileCommand(filename);
        await cmd.execute();
    });

program
    .command('writefile <filename> <content>')
    .description('Writes content to a file')
    .action(async (filename: string, content: string) => {
        const cmd = new WriteFileCommand(filename, content);
        await cmd.execute();
    });

program
    .command('ip')
    .description('Fetches and displays your current public IP info using ipify + ipapi')
    .option('--json', 'Output raw JSON')
    .action(async (options: any) => {
        const cmd = new IpCommand(options);
        await cmd.execute();
    });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
    program.outputHelp();
}
