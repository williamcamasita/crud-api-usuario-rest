 //define las funciones para cad URL
 import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity.js';
import { Repository } from 'typeorm';
 
 @Injectable()
 export class UsuarioService {
    
    //importar e provider
    constructor(
        @InjectRepository(Usuario)
        private userRepository: Repository<Usuario>
    ){}

    async listar() {
        const listarUsuario = await this.userRepository.find()
        return listarUsuario ;
    }
    guardar(datos: any) {
        const usuario = this.userRepository.create(datos);
        return this.userRepository.save(usuario);
    }
    async mostrar(id: number) {
        const usuario = await this.userRepository.findOne({where:{id} })
        return usuario;
    }
    modificar(id: number, datos: any) {
        //let usuario = await this.userRepository.findOne({where:{id}})
        //usuario?.nombre = datos.nombre;
        //return this.userRepository.save(usuario);
    }
    eliminar(id: number) {
        return "Eliminar usuario desde servicio";
    }
 }