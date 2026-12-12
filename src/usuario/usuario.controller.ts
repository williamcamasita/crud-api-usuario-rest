import {Body, Controller, Delete, Get, Param, Post, Put, Query} from '@nestjs/common';
import { UsuarioService } from './usuario.service.js';

@Controller()
export class UsuarioController {
     //Inyeccion de dependencias
    constructor(private usService: UsuarioService) {
        
    }

    @Get("/usuario")
    funListar(@Query("nombre") nombre: string) {
        console.log("Query nombre: ", nombre);
        return this.usService.listar();
    }

    @Post("/usuario")
    funGuardar(@Body() datos: any) {
        console.log("BODY", datos);
        return this.usService.guardar(datos);
    }

    @Get("/usuario/:id")
    funMostrar(@Param("id") id: number) {
        console.log("PARAM ", id);
        return this.usService.mostrar(id);
    }

    @Put("/usuario/:id")
        funModificar(@Param("id") id: number, @Body() datos: any) {
        console.log("PARAM ", id);
        console.log("BODY", datos);
        return this.usService.modificar(id, datos);
    }

    @Delete("/usuario/:id")
    funEliminar(@Param("id") id: number) { 
        console.log("PARAM ", id);
        return this.usService.eliminar(id);
    }
}