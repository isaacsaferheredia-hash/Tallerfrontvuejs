/**
 * Entidad User
 * Representa a un usuario del sistema para procesos de
 * registro, autenticación y protección de rutas con JWT.
 */
export class User {
  /**
   * Identificador único del usuario
   * Se genera automáticamente al momento de crear el usuario
   */
  id: number;

  /**
   * Nombre del usuario
   * Se utiliza para mostrar información básica
   * y dentro del payload del token JWT
   */
  nombre: string;

  /**
   * Correo electrónico del usuario
   * Debe ser único y se utiliza como credencial de inicio de sesión
   */
  email: string;

  /**
   * Contraseña del usuario
   * Se almacena de forma segura utilizando hashing (bcrypt)
   * Nunca debe ser retornada en las respuestas de la API
   */
  password: string;

  /**
   * Fecha y hora de creación del usuario
   * Permite llevar control y auditoría básica
   */
  createdAt: Date;
}
