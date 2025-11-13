import { ValidationStrategy } from "../Validator";

export class LengthStrategy implements ValidationStrategy {
    constructor(private min: number, private max: number) {}

    validate(value: any): boolean {
        return (
            typeof value === "string" &&
            value.length >= this.min &&
            value.length <= this.max
        );
    }

    getErrorMessage(): string {
        return `La longueur doit être entre ${this.min} et ${this.max} caractères.`;
    }
}
