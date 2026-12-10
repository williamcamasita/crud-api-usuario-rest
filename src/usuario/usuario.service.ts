 import { Injectable } from '@nestjs/common';
 
 @Injectable()
 export class UsuarioService {
    
    listar() {
        return "Listar usuarios desde servicio";
    }
    guardar() {
        return "Guardar usuario desde servicio";
    }
    mostrar() {
        return "Mostrar usuario desde servicio";
    }
    modificar() {
        return "Modificar usuario desde servicio";
    }
    eliminar() {
        return "Eliminar usuario desde servicio";
    }
 }