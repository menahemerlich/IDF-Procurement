import { readFileSync, writeFileSync } from "fs";
import { join } from "path";



export async function readFile() {
    let data: any

    try {
        const filePath = join(process.cwd(), 'data', 'budger.json');
        const rawData = readFileSync(filePath, 'utf8');
        data = await JSON.parse(rawData);
    } catch (error) {
        console.error('Error reading JSON file:', error);
    }
    return data
}

export async function writrFile(amunt: number) {
    try {
        const newData = { currentBudget: amunt }
        const filePath = join(process.cwd(), 'data', 'budger.json');

        const jsonData = JSON.stringify(newData, null, 2);

        writeFileSync(filePath, jsonData, 'utf8');
        console.log('Data written to users.json file');

    } catch (error) {
        console.error('Error writing to file', error);
        throw new Error('Failed to save user data');
    }
}

export function isEnough(budger:number, anunt: number) {
    if ((budger - anunt) > 0){
        return true
    }
    return false
}