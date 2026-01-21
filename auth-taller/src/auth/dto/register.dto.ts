import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';

export class RegisterDto {
  /**
   * Nombre del usuario
   * Se valida como string y con una longitud razonable
   */
  @IsString({ message: 'El nombre es obligatorio' })
  @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
  @MaxLength(50, { message: 'El nombre no debe exceder 50 caracteres' })
  nombre: string;

  /**
   * Correo electrónico del usuario
   * Se valida que tenga formato de email
   */
  @IsEmail({}, { message: 'Debe proporcionar un email válido' })
  email: string;

  /**
   * Contraseña del usuario
   * Se valida longitud mínima por seguridad
   */
  @IsString({ message: 'La contraseña es obligatoria' })
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  @MaxLength(100, { message: 'La contraseña no debe exceder 100 caracteres' })
  password: string;
}
