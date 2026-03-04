export abstract class BaseCommand {
    abstract execute(): Promise<void> | void;
}
