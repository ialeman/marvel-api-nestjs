import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { CharactersService } from './characters.service';
import { MarvelCharacter } from './models/MarvelCharacter';

@Controller('characters')
export class CharactersController {

    constructor(private readonly charactersService: CharactersService) { }

    @Get('/:page/:limit')
    getAll(
        @Param('page') page?: number,
        @Param('limit') limit?: number,
    ) {
        return this.charactersService.findAll(page, limit);
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.charactersService.findOne(Number(id));
    }

    @Post()
    create(@Body() user: any) {
        return this.charactersService.create(user);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.charactersService.delete(Number(id));
    }
}
