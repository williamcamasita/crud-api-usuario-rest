import {Controller, Delete, Get, Post, Put} from '@nestjs/common';
import { UsuarioService } from './usuario.service.js';

@Controller()
export class UsuarioController {
     //Inyeccion de dependencias
    constructor(private usService: UsuarioService) {
        
    }

    @Get("/usuario")
    funListar() {
        return this.usService.listar();
    }

    @Post("/usuario")
    funGuardar() {
        return this.usService.guardar();
    }

    @Get("/usuario/:id")
    funMostrar() {
        return this.usService.mostrar();
    }

    @Put("/usuario/:id")
        funModificar() {
        return this.usService.modificar();
    }

    @Delete("/usuario/:id")
    funEliminar() { 
        return this.usService.eliminar();
    }
}