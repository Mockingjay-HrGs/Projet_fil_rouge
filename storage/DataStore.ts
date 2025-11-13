import * as fs from "fs";
import * as path from "path";

export class DataStore<T extends { id: number }> {
    private filePath: string;

    constructor(fileName: string) {
        const dataDir = path.join(process.cwd(), "data");

        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }

        this.filePath = path.join(dataDir, fileName);

        if (!fs.existsSync(this.filePath)) {
            fs.writeFileSync(this.filePath, "[]", "utf-8");
        }
    }

    private readFile(): T[] {
        return JSON.parse(fs.readFileSync(this.filePath, "utf-8"));
    }

    private writeFile(data: T[]): void {
        fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    }

    readAll(): T[] {
        return this.readFile();
    }

    findById(id: number): T | undefined {
        return this.readFile().find(item => item.id === id);
    }

    create(item: Omit<T, "id">): T {
        const data = this.readFile();
        const id = data.length > 0 ? data[data.length - 1].id + 1 : 1;
        const newItem = { ...item, id } as T;
        data.push(newItem);
        this.writeFile(data);
        return newItem;
    }

    update(id: number, partial: Partial<T>): T | undefined {
        const data = this.readFile();
        const index = data.findIndex(item => item.id === id);
        if (index === -1) return undefined;

        data[index] = { ...data[index], ...partial };
        this.writeFile(data);
        return data[index];
    }

    delete(id: number): boolean {
        const data = this.readFile();
        const newData = data.filter(item => item.id !== id);
        const deleted = newData.length !== data.length;
        if (deleted) this.writeFile(newData);
        return deleted;
    }
}
