import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TestData } from '../interface/Module1TestData.interface.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function loadTestData(): Promise<TestData> {
    const environment = process.env.TEST_EXECUTION_ENV || 'qa';

    const directoryPath = path.resolve(
        __dirname,
        '../../test-data',
        environment
    );

    const jsonData: TestData = {};

    fs.readdirSync(directoryPath).forEach(file => {
        if (path.extname(file) === '.json') {
            const filePath = path.join(directoryPath, file);

            const fileContent: TestData = JSON.parse(
                fs.readFileSync(filePath, 'utf-8')
            );

            Object.assign(jsonData, fileContent);
        }
    });

    return jsonData;
}

export function readJSONFile<T>(filePath: string): T {
    const absolutePath = path.resolve(filePath);

    const content = fs.readFileSync(absolutePath, 'utf-8');

    return JSON.parse(content) as T;
}