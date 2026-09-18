export interface BitacoraItem {
  id?: number;
  idUsuarios?: number;
  cuenta?: string;
  idAcciones?: number;
  nombreAccion?: string;
  activo: number;
  fechaCreacion?: string;
  fechaModificacion?: string;
  usuarioNombre?: string;
  usuarioPaterno?: string;
  usuarioMaterno?: string;

  correoPrincipal?: string;
  correosUsuario?: CorreoUsuario[];
  rolesUsuario?: RolUsuario[];

  detalles?: string;
  ip?: string;
}

export interface BitacoraResponse {
  data: BitacoraItem[];
  total: number;
  page: number;
  limit: number;
}

export interface CorreoUsuario {
  Correos: string;
  Tipo: string;
  CorreoActivo: boolean | number;
}

export interface RolUsuario {
  idTipoRol: number;
  tipoRol: string;
}
