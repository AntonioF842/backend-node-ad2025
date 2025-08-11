import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import EmpleadoRepository from '../repositories/empleado.repository.js'
import EmpleadoModel from '../models/empleado.model.js'

export default{
    async createEmpleado(data) {
        const { nombre, apaterno, amaterno, usuario, password } = data

        // Validamos nombre completo

        const nombreDuplicado = await EmpleadoRepository.findByFullName(nombre, apaterno, amaterno)

        if (nombreDuplicado) {
            throw new Error('El nombre completo ya está en uso')
        }

        const usuarioDuplicado = await EmpleadoRepository.findByUsuario(usuario)
        if (usuarioDuplicado) {
            throw new Error('El usuario ya está en uso')
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const empleadoNuevo = await EmpleadoModel({
            ...data,
            password: hashedPassword
        })
        return await EmpleadoRepository.create({ ...empleadoNuevo })
    }
}




