import { CampoDisplay } from './catalogos-detalle.types';

export function esCampoUsuario(campo: CampoDisplay) {
  return campo.nombre === 'IdUsuario' || campo.nombre === 'IdUsuarios';
}

export function esCampoTipoRol(campo: CampoDisplay) {
  return campo.nombre === 'IdTipoRol';
}

export function esCampoAcciones(campo: CampoDisplay) {
  return campo.nombre === 'IdAcciones';
}

export function esCampoTipoCorreo(campo: CampoDisplay) {
  return campo.nombre === 'IdTipoCorreo';
}

export function esCampoRequerimientosPlataforma(campo: CampoDisplay) {

  const nombre = campo.nombre?.toLowerCase() || '';
  const clave = campo.claveEdicion?.toLowerCase() || '';

  return (
    nombre === 'idrequerimientosplataforma' ||
    clave === 'idrequerimientosplataforma'
  );

}


export function esCampoProyecto(campo: CampoDisplay) {

  return (
    campo.nombre === 'Proyecto' ||
    campo.nombre === 'IdProyectos' ||
    campo.claveEdicion === 'IdProyectos'
  );

}

export function esCampoEstatusProyecto(campo: CampoDisplay) {
  return campo.nombre === 'IdEstatusProyecto';
}

export function esCampoAreaSolicitante(campo: CampoDisplay) {
  return campo.nombre === 'IdAreaSolicitante';
}

export function esCampoNombreResponsables(campo: CampoDisplay) {
  return campo.nombre === 'IdNombreResponsables';
}

export function esCampoEntornos(campo: CampoDisplay) {
  return campo.nombre === 'IdEntornos';
}

export function esCampoLenguajesProyecto(campo: CampoDisplay) {

  const nombre = campo.nombre?.toLowerCase() || '';
  const clave = campo.claveEdicion?.toLowerCase() || '';

  return (
    nombre === 'idlenguajesproyecto' ||
    clave === 'idlenguajesproyecto'
  );

}

export function esCampoPlataformas(campo: CampoDisplay) {

  const nombre = campo.nombre?.toLowerCase() || '';
  const clave = campo.claveEdicion?.toLowerCase() || '';

  return (
    nombre === 'idplataformas' ||
    clave === 'idplataformas'
  );

}

export function esCampoExterno(campo: CampoDisplay) {

  if (campo.nombre === 'Usuarios_Nombre') return false;

  return campo.nombre.startsWith('Usuario_') ||
    campo.nombre.startsWith('Usuarios_') ||
    campo.nombre === 'IdUsuario' ||
    campo.nombre === 'IdUsuarios';
}

export function getNombreDisplay(campo: CampoDisplay) {
  return campo.nombre.replace(/([A-Z])/g, ' $1').trim();
}

/* ==========================================
   ICONOS AUTOMÁTICOS PARA CAMPOS
========================================== */

export function getIconoCampo(campo: CampoDisplay): string {

  const nombre = campo.nombre.toLowerCase();

  // usuario
  if (nombre.includes('usuario')) {
    return 'person';
  }

  // cuenta
  if (nombre.includes('cuenta')) {
    return 'key';
  }

  // correo
  if (nombre.includes('correo')) {
    return 'mail';
  }

  // rol
  if (nombre.includes('rol')) {
    return 'shield-checkmark';
  }

  // acciones
  if (nombre.includes('accion')) {
    return 'settings';
  }

  // fechas
  if (nombre.includes('fecha')) {
    return 'calendar';
  }

  // activo
  if (nombre === 'activo') {
    return 'checkmark-circle';
  }

  // proyecto
  if (nombre.includes('proyecto')) {
    return 'briefcase';
  }

  // default
  return 'ellipse-outline';
}