import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { Produto } from '../entities/produto.entity';
import { ProdutoService } from '../services/produto.service';
import { get } from 'http';
import { identity } from 'rxjs';

@Controller('/produtos')
export class ProdutoController {
    constructor(private readonly produtoService: ProdutoService) { }

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Produto[]> {
        return this.produtoService.findAll();
    }

    @Get('/:id')
    @HttpCode(HttpStatus.OK)
    findById(@Param('id', ParseIntPipe) id: number): Promise<Produto> {
        return this.produtoService.findById(id);
    }

    @Get('/genero/:genero')
    @HttpCode(HttpStatus.OK)
    findAllByGenero(@Param('genero') genero: string): Promise<Produto[]> {
        return this.produtoService.findAllByGenero(genero);
    }

    @Get('/plataforma/:plataforma')
    @HttpCode(HttpStatus.OK)
    findAllByPlataforma(@Param('plataforma') plataforma: string): Promise<Produto[]> {
        return this.produtoService.findAllByPlataforma(plataforma);
    }

    @Get('/nome/:nome')
    @HttpCode(HttpStatus.OK)
    findAllByNome(@Param('nome') nome: string): Promise<Produto[]> {
        return this.produtoService.findAllByNome(nome);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.create(produto);
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() produto: Produto): Promise<Produto> {
        return this.produtoService.update(produto);
    }

    @Delete('/:id')
    @HttpCode(HttpStatus.OK)
    delete(@Param('id', ParseIntPipe) id: number){
        return this.produtoService.delete(id);
    }
}