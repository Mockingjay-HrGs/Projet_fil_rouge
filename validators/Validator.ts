export interface ValidationStrategy {
    validate(value: any): boolean;
    getErrorMessage(): string;
}

export class FieldValidator {
    constructor(private strategies: ValidationStrategy[]) {}

    validate(value: any): string[] {
        const errors: string[] = [];
        for (const strategy of this.strategies) {
            if (!strategy.validate(value)) {
                errors.push(strategy.getErrorMessage());
            }
        }
        return errors;
    }
}
