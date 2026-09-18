export interface CampoDisplay {
  nombre: string;
  valor: any;
  esReadonly: boolean;
  esId?: boolean;
  esUsuarioCombinado?: boolean;
  claveEdicion: string;
  orden?: number;
  tipo?: 'string' | 'number' | 'boolean' | 'date';
}

export interface UsuarioDTO {
  Id: number;
  Paterno: string;
  Materno: string;
  Nombre: string;
}

export interface TipoRolDTO {
  Id: number;
  TipoRol: string;
}

export interface AccionesDTO {
  Id: number;
  Acciones: string;
}

export interface TipoCorreoDTO {
  Id: number;
  TipoCorreo: string;
}

export interface ProyectoDTO {
  Id: number;
  NombreProyecto: string;
}

export interface EstatusProyectoDTO {
  Id: number;
  Descripcion: string;
}

export interface AreaSolicitanteDTO {
  Id: number;
  Descripcion: string;
}

export interface NombreResponsablesDTO {
  Id: number;
  Descripcion: string;
}

export interface EntornosDTO {
  Id: number;
  Descripcion: string;
}

export interface RequerimientosPlataformaDTO {
  Id: number;
  IdProyectos: number;
  Proyecto?: string;        // nombre que mostraremos en el combo
}

export interface PlataformasDTO {
  Id: number;
  Descripcion: string;
}
