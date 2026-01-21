import { IsEmail, IsString } from 'class-validator';

export class LoginDto {
  /**
   * Correo electrónico del usuario
   * Se utiliza como credencial principal para iniciar sesión
   */
  @IsEmail({}, { message: 'Debe proporcionar un email válido' })
  email: string;

  /**
   * Contraseña del usuario
   * Se valida que sea un string (la verificación real se hace en AuthService)
   */
  @IsString({ message: 'La contraseña es obligatoria' })
  password: string;
}
