import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { MarvelCharacter } from './models/MarvelCharacter';

@Injectable()
export class CharactersService {

	private readonly filePath = path.resolve(process.cwd(), 'src/database/db.json');

	private readData() {
		const data = fs.readFileSync(this.filePath, 'utf-8');
		return JSON.parse(data);
	}

	private writeData(data: MarvelCharacter[]) {
		fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
	}

	findAll(page: number = 1, limit: number = 5) {
		const characters = this.readData();

		let total: number = characters.length;
		let start: any = (page - 1) * limit;
		let end: number = Number.parseInt(start) + limit;
		const data = characters.slice(start, end);

		console.log("total", total, "start: ", start, "end", end);

		return {
			page,
			limit,
			total,
			totalPages: Math.ceil(total / limit),
			data
		}
	}

	findOne(id: number) {
		const characters: MarvelCharacter[] = this.readData();
		return characters.find(item => item.id == id);
	}

	create(marvelCharacter: any) {
		const characters: MarvelCharacter[] = this.readData();
		const newId: number = characters[characters.length - 1].id + 1;
		const newCharacter = { id: newId, ...marvelCharacter }

		characters.push(newCharacter);
		this.writeData(characters);
		return newCharacter;
	}

	delete(id: number) {
		const characters: MarvelCharacter[] = this.readData();
		characters.filter(item => item.id !== id);
		this.writeData(characters);
		return { deleted: true };
	}


}
