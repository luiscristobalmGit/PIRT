import { Component, OnInit, HostListener } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CatalogosService, Catalogo } from '../../services/catalogos.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AlertController } from '@ionic/angular';
import { Subscription } from 'rxjs';

import {
  CampoDisplay,
  UsuarioDTO,
  TipoRolDTO, 
  AccionesDTO,
  TipoCorreoDTO,
  ProyectoDTO,
  EstatusProyectoDTO,
  AreaSolicitanteDTO,
  NombreResponsablesDTO,
  EntornosDTO,
  PlataformasDTO
} from './catalogos-detalle.types';

import {
  esCampoUsuario,
  esCampoTipoRol,
  esCampoAcciones,
  esCampoTipoCorreo,
  esCampoRequerimientosPlataforma,
  esCampoEstatusProyecto,
  esCampoAreaSolicitante,
  esCampoNombreResponsables,
  esCampoEntornos,
  esCampoPlataformas,
  esCampoLenguajesProyecto,
  esCampoExterno,
  getNombreDisplay,
  getIconoCampo
} from './catalogos-detalle.utils';

@Component({
  selector: 'app-catalogos-detalle',
  templateUrl: './catalogos-detalle.page.html',
  styleUrls: ['./catalogos-detalle.page.scss'],
  standalone: false
})
export class CatalogosDetallePage implements OnInit {
  getNombreDisplay = getNombreDisplay;
  getIconoCampo = getIconoCampo;
  form!: FormGroup;
  catalogo: Catalogo | null = null;
  registros: Catalogo[] = [];
  cargandoRegistros = false;
  sinRegistros = false;
  indiceActual = 0;
  registroActual: Catalogo | null = null;
  camposParaMostrar: CampoDisplay[] = [];

  /** 🔥 campo cacheado para agrupar fechas */
  campoFechaMod?: CampoDisplay;
  cambiosPendientes: Partial<Catalogo> = {};
  hayCambios = false;
  readonlyFields: (keyof Catalogo)[] = ['FechaCreacion', 'FechaModificacion', 'Id'];
  camposEspeciales: (keyof Catalogo)[] = ['Activo', 'FechaCreacion', 'FechaModificacion'];
  catalogoNombre = '';
  nuevoRegistroPendiente = false;
  activoBloqueado = false;
  camposBloqueados: Set<string> = new Set();
  registroOriginal: Partial<Catalogo> = {};
  estructuraBaseCatalogo: string[] = [];
  usuariosCatalogo: UsuarioDTO[] = [];
  tipoRolCatalogo: TipoRolDTO[] = [];
  accionesCatalogo: AccionesDTO[] = [];
  tipoCorreoCatalogo: TipoCorreoDTO[] = [];
  proyectosCatalogo: ProyectoDTO[] = [];
  estatusProyectoCatalogo: EstatusProyectoDTO[] = [];
  areaSolicitanteCatalogo: AreaSolicitanteDTO[] = [];
  nombreResponsablesCatalogo: NombreResponsablesDTO[] = [];
  lenguajesProyectoCatalogo: any[] = [];
  entornosCatalogo: EntornosDTO[] = [];
  plataformasCatalogo: PlataformasDTO[] = [];
  private formSubs: Subscription[] = [];
  usuarioCuentaCampo?: CampoDisplay;
  bloquearNuevoRegistro = false;
  mensajeDependencia = '';

  constructor(
    private route: ActivatedRoute,
    private catalogosService: CatalogosService,
    private fb: FormBuilder,
    private alertController: AlertController
  ) { }

  esCampoUsuario = esCampoUsuario;
  esCampoTipoRol = esCampoTipoRol;
  esCampoAcciones = esCampoAcciones;
  esCampoTipoCorreo = esCampoTipoCorreo;
  esCampoRequerimientosPlataforma = esCampoRequerimientosPlataforma;
  esCampoExterno = esCampoExterno;
  esCampoEstatusProyecto = esCampoEstatusProyecto;
  esCampoAreaSolicitante = esCampoAreaSolicitante;
  esCampoNombreResponsables = esCampoNombreResponsables;
  esCampoEntornos = esCampoEntornos;  
  esCampoLenguajesProyecto = esCampoLenguajesProyecto;
  esCampoPlataformas = esCampoPlataformas;

  /** 🔥 trackBy CORREGIDO */
  trackCampo(_: number, c: CampoDisplay) {
    return c.claveEdicion;
  }

  @HostListener('document:keydown.escape')
  handleEscapeKey() {
    if (this.hayCambios) this.cancelarCambios();
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.route.queryParams.subscribe(params => {
      if (params['nombre']) this.catalogoNombre = params['nombre'];
    });

    if (id) this.cargarDetalle(id);
  }

  private limpiarSubs() {
    this.formSubs.forEach(s => s.unsubscribe());
    this.formSubs = [];
  }

  async cargarDetalle(id: number) {

    this.cargandoRegistros = true;

    /* 🔥 RESETEAR ESTADOS */
    this.bloquearNuevoRegistro = false;
    this.mensajeDependencia = '';
    this.sinRegistros = false;

    this.catalogosService.obtenerCatalogo(id).subscribe({
    next: async data => {

      this.registros = data || [];

      if (this.registros.length > 0 && this.estructuraBaseCatalogo.length === 0) {
        this.estructuraBaseCatalogo = Object.keys(this.registros[0]);
      }

      // 🔥 SI NO HAY REGISTROS
      const registrosValidos = this.registros.filter(r => r && r.Id && r.Id !== 0);

      if (!registrosValidos.length) {

        this.sinRegistros = true;
        this.registroActual = null;
        this.form = undefined as any;
        this.cargandoRegistros = false;

        const catalogoActual = id;

        /* ======================================
          VALIDAR DEPENDENCIAS SI NO HAY REGISTROS
        ====================================== */

        if (catalogoActual === 9) {

          const req = await this.catalogosService
            .obtenerCatalogo(17)
            .toPromise();

            const reqValidos = (req || []).filter(r => r && r.Id && r.Id !== 0);

            const proy = await this.catalogosService
              .obtenerCatalogo(15)
              .toPromise();

            if (!reqValidos.length){

              this.bloquearNuevoRegistro = true;
              this.mensajeDependencia =
                'Se requiere capturar registros en el catálogo "Requerimientos Plataforma".';

              return;
            }

          if (!proy || proy.length === 0) {

            this.bloquearNuevoRegistro = true;
            this.mensajeDependencia =
              'Se requiere capturar registros en el catálogo "Proyectos".';

            return;
          }

        }

        if (catalogoActual === 17) {

          const proy = await this.catalogosService
            .obtenerCatalogo(15)
            .toPromise();

          const proyValidos = (proy || []).filter(r => r && r.Id && r.Id !== 0);

          if (!proyValidos.length) {

            this.bloquearNuevoRegistro = true;
            this.mensajeDependencia =
              'Se requiere capturar registros en el catálogo "Proyectos".';

            return;
          }

        }

        return;
      }

      // 🔥 SÍ HAY REGISTROS
      this.sinRegistros = false;
      this.registros = registrosValidos;
      this.indiceActual = 0;
      this.registroActual = registrosValidos[0];

      this.guardarEstadoOriginal();
      this.prepararCamposParaMostrar();
      this.crearFormulario();

      // 🔥 CARGAS DE CATÁLOGOS RELACIONADOS
      if ('IdUsuario' in this.registroActual || 'IdUsuarios' in this.registroActual) {
        this.cargarUsuariosCatalogo();
      }

      if ('IdTipoRol' in this.registroActual) {
        this.cargarTipoRolCatalogo();
      }

      if ('IdAcciones' in this.registroActual) {
        this.cargarAccionesCatalogo();
      }

      if ('IdTipoCorreo' in this.registroActual) {
        this.cargarTipoCorreoCatalogo();
      }

      if (
        'IdRequerimientosPlataforma' in this.registroActual ||
        'IdProyectos' in this.registroActual
      ) {

        this.cargarProyectosCatalogo();

      }

      if ('IdLenguajesProyecto' in this.registroActual) {
        this.cargarLenguajesProyectoCatalogo();
      }

      if ('IdPlataformas' in this.registroActual) {
        this.cargarPlataformasCatalogo();
      }

      if (this.registroActual?.IdEstatusProyecto !== undefined) {
        this.cargarEstatusProyectoCatalogo();
      }

      if (this.registroActual?.IdAreaSolicitante !== undefined) {
        this.cargarAreaSolicitanteCatalogo();
      }

      if (this.registroActual?.IdNombreResponsables !== undefined) {
        this.cargarNombreResponsablesCatalogo();
      }

      if (this.registroActual?.IdEntornos !== undefined) {
        this.cargarEntornosCatalogo();
      }      

      this.cargandoRegistros = false;
    },
      error: err => {
        console.error('❌ Error cargando catálogo', err);
        this.cargandoRegistros = false;
      }
    });
  }

  cargarUsuariosCatalogo(): void {
    const ID_CATALOGO_USUARIOS = 23;

    this.catalogosService.obtenerCatalogo(ID_CATALOGO_USUARIOS).subscribe({
      next: (data: any[]) => {

        // 1️⃣ Mapear usuarios correctamente
        this.usuariosCatalogo = (data || []).map(u => ({
          Id: u.Id,
          Paterno: u.Usuarios_Paterno || u.Usuario_Paterno || u.Paterno || '',
          Materno: u.Usuarios_Materno || u.Usuario_Materno || u.Materno || '',
          Nombre: u.Usuarios_Nombre || u.Usuario_Nombre || u.Nombre || ''
        }));

        const idUsuarioActual =
          this.registroActual?.IdUsuario ??
          this.registroActual?.IdUsuarios ??
          null;

        if (this.form?.get('__usuarioSeleccionado')) {
          this.form.patchValue(
            { __usuarioSeleccionado: idUsuarioActual },
            { emitEvent: false }
          );
        }
      },
      error: () => this.usuariosCatalogo = []
    });
  }

  cargarTipoRolCatalogo(): void {
    const ID_CATALOGO_TIPO_ROL = 22;

    this.catalogosService.obtenerCatalogo(ID_CATALOGO_TIPO_ROL).subscribe({
      next: (data: any[]) => {
        this.tipoRolCatalogo = (data || []).map(u => ({
          Id: u.Id,
          TipoRol: u.TipoRol || ''
        }));
      },
      error: () => this.tipoRolCatalogo = []
    });
  }

  cargarAccionesCatalogo(): void {
    const ID_CATALOGO_ACCIONES = 1;

    this.catalogosService.obtenerCatalogo(ID_CATALOGO_ACCIONES).subscribe({
      next: (data: any[]) => {

        this.accionesCatalogo = (data || []).map(u => ({
          Id: u.Id,
          Acciones: u.Acciones || ''
        }));

        const idAccionesActual =
          this.registroActual?.IdAcciones ?? null;

        if (this.form?.get('__accionesSeleccionadas')) {
          this.form.patchValue(
            { __accionesSeleccionadas: idAccionesActual },
            { emitEvent: false }
          );
        }
      },
      error: () => this.accionesCatalogo = []
    });
  }

  cargarTipoCorreoCatalogo(): void {
    const ID_CATALOGO_TIPO_CORREO = 21;

    this.catalogosService.obtenerCatalogo(ID_CATALOGO_TIPO_CORREO).subscribe({
      next: (data: any[]) => {

        this.tipoCorreoCatalogo = (data || []).map(u => ({
          Id: u.Id,
          TipoCorreo: u.TipoCorreo || ''
        }));

        const idTipoCorreoActual =
          this.registroActual?.IdTipoCorreo ??
          null;

        if (this.form?.get('__tipoCorreoSeleccionado')) {
          this.form.patchValue(
            { __tipoCorreoSeleccionado: idTipoCorreoActual },
            { emitEvent: false }
          );
        }
      },
      error: () => this.tipoCorreoCatalogo = []
    });
  }

  cargarProyectosCatalogo() {

    const ID_PROYECTOS = 15;
    const ID_REQ_PLATAFORMA = 17;

    Promise.all([
      this.catalogosService.obtenerCatalogo(ID_PROYECTOS).toPromise(),
      this.catalogosService.obtenerCatalogo(ID_REQ_PLATAFORMA).toPromise()
    ]).then(([proyectos, requerimientos]) => {

      if (!proyectos) proyectos = [];
      if (!requerimientos) requerimientos = [];

      // 🔥 Obtener IDs de proyectos que tienen relación en RequerimientosPlataforma
      const proyectosValidos = new Set(
        requerimientos
          .map((r: any) => r.IdProyectos)
          .filter((id: any) => id !== null && id !== undefined)
      );

      // 🔥 Filtrar proyectos
      this.proyectosCatalogo = proyectos
        .filter((p: any) => proyectosValidos.has(p.Id))
        .map((p: any) => ({
          Id: p.Id,
          NombreProyecto:
            p.NombreProyecto ||
            p.Proyecto ||
            p.Nombre ||
            p.Descripcion ||
            p.Proyectos_NombreProyecto ||
            JSON.stringify(p)
        }));

      console.log("PROYECTOS FILTRADOS:", this.proyectosCatalogo);

    }).catch(() => {

      console.error("Error cargando proyectos");
      this.proyectosCatalogo = [];

    });

  }

  cargarEstatusProyectoCatalogo() {

    const ID = 8;

    this.catalogosService.obtenerCatalogo(ID).subscribe({

      next: (data: any[]) => {

        console.log('ESTATUS PROYECTO RAW:', data);

        this.estatusProyectoCatalogo = (data || []).map(e => ({
          Id: e.Id,
          Descripcion:
            e.Descripcion ||
            e.Nombre ||
            e.EstatusProyecto ||
            JSON.stringify(e)
        }));

        const idActual =
          this.registroActual?.IdEstatusProyecto ?? null;

        if (this.form?.get('__estatusProyectoSeleccionado')) {

          this.form.patchValue(
            { __estatusProyectoSeleccionado: idActual },
            { emitEvent: false }
          );

        }

      },

      error: () => this.estatusProyectoCatalogo = []

    });

  }

  cargarAreaSolicitanteCatalogo() {

    const ID = 2;

    this.catalogosService.obtenerCatalogo(ID).subscribe({

      next: (data: any[]) => {

        console.log('AREA SOLICITANTE RAW:', data);

        this.areaSolicitanteCatalogo = (data || []).map(e => ({
          Id: e.Id,
          Descripcion:
            e.Descripcion ||
            e.Nombre ||
            e.AreaSolicitante ||
            JSON.stringify(e)
        }));

        const idActual =
          this.registroActual?.IdAreaSolicitante ?? null;

        if (this.form?.get('__areaSolicitanteSeleccionado')) {

          this.form.patchValue(
            { __areaSolicitanteSeleccionado: idActual },
            { emitEvent: false }
          );

        }

      },

      error: () => this.areaSolicitanteCatalogo = []

    });

  }

  cargarNombreResponsablesCatalogo() {

    const ID = 12;

    this.catalogosService.obtenerCatalogo(ID).subscribe({

      next: (data: any[]) => {

      this.nombreResponsablesCatalogo = (data || []).map(e => ({
        Id: e.Id,
        Descripcion: e.NombreResponsables
      }));

      console.log("RESPONSABLE MAP:", this.nombreResponsablesCatalogo);

        const idActual =
          this.registroActual?.IdNombreResponsables ?? null;

        if (this.form?.get('__nombreResponsablesSeleccionado')) {

          this.form.patchValue(
            { __nombreResponsablesSeleccionado: idActual },
            { emitEvent: false }
          );

        }

      },

      error: () => this.nombreResponsablesCatalogo = []

    });

  }

  cargarEntornosCatalogo() {

    const ID = 7;

    this.catalogosService.obtenerCatalogo(ID).subscribe({

      next: (data: any[]) => {

        console.log('ENTORNOS RAW:', data);

        this.entornosCatalogo = (data || []).map(e => ({
          Id: e.Id,
          Descripcion: e.Entornos
        }));

        console.log("ENTORNOS MAP:", this.entornosCatalogo);

        const idActual =
          this.registroActual?.IdEntornos ?? null;

        if (this.form?.get('__entornosSeleccionado')) {

          this.form.patchValue(
            { __entornosSeleccionado: idActual },
            { emitEvent: false }
          );

        }

      },

      error: () => this.entornosCatalogo = []

    });

  }

  cargarLenguajesProyectoCatalogo() {

    const ID = 10;

    this.catalogosService.obtenerCatalogo(ID).subscribe({

      next: (data: any[]) => {

        this.lenguajesProyectoCatalogo = (data || []).map(e => ({
          Id: e.Id,
          Descripcion:
            e.Descripcion ||
            e.Nombre ||
            e.LenguajesProyecto ||
            JSON.stringify(e)
        }));

        const idActual =
          this.registroActual?.IdLenguajesProyecto ?? null;

        if (this.form?.get('__lenguajeProyectoSeleccionado')) {

          this.form.patchValue(
            { __lenguajeProyectoSeleccionado: idActual },
            { emitEvent: false }
          );

        }

      },

      error: () => this.lenguajesProyectoCatalogo = []

    });

  }

  cargarPlataformasCatalogo() {
    const ID = 14;
    this.catalogosService.obtenerCatalogo(ID).subscribe({
      next: (data: any[]) => {
        console.log('PLATAFORMAS RAW:', data);
        this.plataformasCatalogo = (data || []).map(e => ({
          Id: e.Id,
          Descripcion: e.Plataformas
        }));
        console.log("PLATAFORMAS MAP:", this.plataformasCatalogo);
        const idActual =
          this.registroActual?.IdPlataformas ?? null;
        if (this.form?.get('__plataformasSeleccionadas')) {
          this.form.patchValue(
            { __plataformasSeleccionadas: idActual },
            { emitEvent: false }
          );
        }
      },
      error: () => this.plataformasCatalogo = []
    });
  }

  private crearFormulario() {
    this.limpiarSubs();
    const group: any = {};

    Object.keys(this.registroActual || {}).forEach(key => {

      const esCampoJoin = key.includes('_');
      const esReadonly = this.readonlyFields.includes(key as keyof Catalogo);

      group[key] = [{
        value: (this.registroActual as any)[key],
        disabled: esCampoJoin || esReadonly
      }];
    });

    // 🔥 AGREGAR CONTROL PARA USUARIO
    if (
      this.registroActual &&
      ('IdUsuario' in this.registroActual ||
      'IdUsuarios' in this.registroActual)
    ) {
      const idUsuarioActual =
        this.registroActual.IdUsuario ??
        this.registroActual.IdUsuarios ??
        null;

      group['__usuarioSeleccionado'] = [idUsuarioActual];
    }

    // 🔥 AGREGAR CONTROL PARA TIPO ROL
    if (this.registroActual?.IdTipoRol !== undefined) {
      const idTipoRolActual =
        this.registroActual.IdTipoRol ?? null;

      group['__tipoRolSeleccionado'] = [idTipoRolActual];
    }

    // 🔥 AGREGAR CONTROL PARA ACCIONES
    if (this.registroActual?.IdAcciones !== undefined) {
      const idAccionesActual =
        this.registroActual.IdAcciones ?? null;

      group['__accionesSeleccionadas'] = [idAccionesActual];
    }

    // 🔥 AGREGAR CONTROL PARA TIPO CORREO
    if (this.registroActual?.IdTipoCorreo !== undefined) {
      const idTipoCorreoActual =
        this.registroActual.IdTipoCorreo ?? null;

      group['__tipoCorreoSeleccionado'] = [idTipoCorreoActual];
    }

    // 🔥 AGREGAR CONTROL PARA LENGUAJES PROYECTO (CATÁLOGO 9)
    if (
      this.getCatalogoId() === 9 &&
      'IdLenguajesProyecto' in this.registroActual!
    ) {

      group['__lenguajeProyectoSeleccionado'] = [
        this.registroActual.IdLenguajesProyecto ?? null
      ];

    }

    // 🔥 AGREGAR CONTROL PARA PLATAFORMAS
    if (this.registroActual?.IdPlataformas !== undefined) {
      const idPlataformasActual =
        this.registroActual.IdPlataformas ?? null;

      group['__plataformasSeleccionadas'] = [idPlataformasActual];
    }
    
    if (
      this.registroActual &&
      (
        'IdProyectos' in this.registroActual ||
        this.getCatalogoId() === 9
      )
    ) {
      group['__proyectoSeleccionado'] = [
        this.registroActual.IdProyectos ?? null
      ];
    }

    if (this.registroActual?.IdEstatusProyecto !== undefined) {
      group['__estatusProyectoSeleccionado'] =
        [this.registroActual.IdEstatusProyecto ?? null];
    }

    if (this.registroActual?.IdAreaSolicitante !== undefined) {
      group['__areaSolicitanteSeleccionado'] =
        [this.registroActual.IdAreaSolicitante ?? null];
    }

    if (this.registroActual?.IdNombreResponsables !== undefined) {
      group['__nombreResponsablesSeleccionado'] =
        [this.registroActual.IdNombreResponsables ?? null];
    }

    if (this.registroActual?.IdEntornos !== undefined) {
      group['__entornosSeleccionado'] =
        [this.registroActual.IdEntornos ?? null];
    }    

    this.form = this.fb.group(group);

    // 🔥 SUSCRIPCIONES CONTROLADAS

    // USUARIO
    if (this.form.get('__usuarioSeleccionado')) {
      const sub = this.form.get('__usuarioSeleccionado')!
        .valueChanges.subscribe(value => {

          if ('IdUsuario' in this.registroActual!) {
            this.form.patchValue({ IdUsuario: value }, { emitEvent: false });
          }

          if ('IdUsuarios' in this.registroActual!) {
            this.form.patchValue({ IdUsuarios: value }, { emitEvent: false });
          }
        });

      this.formSubs.push(sub);
    }

    // TIPO ROL
    if (this.form.get('__tipoRolSeleccionado')) {
      const sub = this.form.get('__tipoRolSeleccionado')!
        .valueChanges.subscribe(value => {

          if ('IdTipoRol' in this.registroActual!) {
            this.form.patchValue({ IdTipoRol: value }, { emitEvent: false });
          }
        });

      this.formSubs.push(sub);
    }

    // ACCIONES
    if (this.form.get('__accionesSeleccionadas')) {
      const sub = this.form.get('__accionesSeleccionadas')!
        .valueChanges.subscribe(value => {

          if ('IdAcciones' in this.registroActual!) {
            this.form.patchValue({ IdAcciones: value }, { emitEvent: false });
          }
        });

      this.formSubs.push(sub);
    }

    // TIPO CORREO
    if (this.form.get('__tipoCorreoSeleccionado')) {
      const sub = this.form.get('__tipoCorreoSeleccionado')!
        .valueChanges.subscribe(value => {

          if ('IdTipoCorreo' in this.registroActual!) {
            this.form.patchValue({ IdTipoCorreo: value }, { emitEvent: false });
          }
        });

      this.formSubs.push(sub);
    }

    // PROYECTO
    if (this.form.get('__proyectoSeleccionado')) {

      const sub =
        this.form.get('__proyectoSeleccionado')!
          .valueChanges
          .subscribe(value => {

            if ('IdProyectos' in this.registroActual!) {

              this.form.patchValue(
                { IdProyectos: value },
                { emitEvent: false }
              );

            }

          });

      this.formSubs.push(sub);

    }

    // LENGUAJE PROYECTO
    if (this.form.get('__lenguajeProyectoSeleccionado')) {

      const sub =
        this.form.get('__lenguajeProyectoSeleccionado')!
          .valueChanges
          .subscribe(value => {

            if ('IdLenguajesProyecto' in this.registroActual!) {

              this.form.patchValue(
                { IdLenguajesProyecto: value },
                { emitEvent: false }
              );

            }

          });

      this.formSubs.push(sub);

    }

    // ESTATUS PROYECTO
    if (this.form.get('__estatusProyectoSeleccionado')) {

      const sub =
        this.form.get('__estatusProyectoSeleccionado')!
          .valueChanges
          .subscribe(value => {

            if ('IdEstatusProyecto' in this.registroActual!) {

              this.form.patchValue(
                { IdEstatusProyecto: value },
                { emitEvent: false }
              );

            }

          });

      this.formSubs.push(sub);

    }

    // AREA SOLICITANTE
    if (this.form.get('__areaSolicitanteSeleccionado')) {

      const sub =
        this.form.get('__areaSolicitanteSeleccionado')!
          .valueChanges
          .subscribe(value => {

            if ('IdAreaSolicitante' in this.registroActual!) {

              this.form.patchValue(
                { IdAreaSolicitante: value },
                { emitEvent: false }
              );

            }

          });

      this.formSubs.push(sub);

    }

    // RESPONSABLE
    if (this.form.get('__nombreResponsablesSeleccionado')) {

      const sub =
        this.form.get('__nombreResponsablesSeleccionado')!
          .valueChanges
          .subscribe(value => {

            if ('IdNombreResponsables' in this.registroActual!) {

              this.form.patchValue(
                { IdNombreResponsables: value },
                { emitEvent: false }
              );

            }

          });

      this.formSubs.push(sub);

    }

    // ENTORNOS
    if (this.form.get('__entornosSeleccionado')) {

      const sub =
        this.form.get('__entornosSeleccionado')!
          .valueChanges
          .subscribe(value => {

            if ('IdEntornos' in this.registroActual!) {

              this.form.patchValue(
                { IdEntornos: value },
                { emitEvent: false }
              );

            }

          });

      this.formSubs.push(sub);

    }    

    // PLATAFORMAS
    if (this.form.get('__plataformasSeleccionadas')) {

      const sub =
        this.form.get('__plataformasSeleccionadas')!
          .valueChanges
          .subscribe(value => {

            if ('IdPlataformas' in this.registroActual!) {

              this.form.patchValue(
                { IdPlataformas: value },
                { emitEvent: false }
              );

            }

          });

      this.formSubs.push(sub);

    }

    // FORM GENERAL
    const subForm = this.form.valueChanges.subscribe(values => {

      this.camposBloqueados.clear();

      Object.keys(values).forEach(key => {

        if (key.startsWith('__')) return;

        const nuevo = values[key];
        const original = this.registroOriginal[key as keyof Catalogo];

        if (JSON.stringify(nuevo) !== JSON.stringify(original)) {
          this.cambiosPendientes[key as keyof Catalogo] = nuevo;
        } else {
          delete this.cambiosPendientes[key as keyof Catalogo];
        }
      });

      this.hayCambios = Object.keys(this.cambiosPendientes).length > 0;
    });

    this.formSubs.push(subForm);    

    // 🔥 AGREGAR CONTROL PARA NOMBRE COMPLETO DE USUARIO (SI EXISTE)
    const paterno =
      (this.registroActual as any).Usuarios_Paterno ??
      (this.registroActual as any).Usuario_Paterno ??
      (this.registroActual as any).Paterno ??
      null;

    const materno =
      (this.registroActual as any).Usuarios_Materno ??
      (this.registroActual as any).Usuario_Materno ??
      (this.registroActual as any).Materno ??
      null;

    const nombre =
      (this.registroActual as any).Usuarios_Nombre ??
      (this.registroActual as any).Usuario_Nombre ??
      (this.registroActual as any).Nombre ??
      null;

    if (paterno || materno || nombre) {

      const nombreCompleto =
        `${paterno || ''} ${materno || ''} ${nombre || ''}`.trim();

      this.form.addControl(
        'UsuarioNombreCompleto',
        this.fb.control({ value: nombreCompleto, disabled: true })
      );
    }

  }

  prepararCamposParaMostrar() {

    if (!this.registroActual) return;

    console.log('🔎 BITACORA registroActual:', this.registroActual);
    console.log(Object.keys(this.registroActual));

    this.camposParaMostrar = [];

    let orden = 1;

    // 🔥 Detectar primero si existe campo Usuario
    const existeUsuarioCombinado =
      Object.keys(this.registroActual).some(k =>
        k.startsWith('Usuario') &&
        ![
          'Usuarios_Paterno',
          'Usuarios_Materno',
          'Usuarios_Nombre',
          'Usuario_Paterno',
          'Usuario_Materno',
          'Usuario_Nombre'
        ].includes(k)
      );

    // 🔥 Preparar nombre completo solo si NO existe Usuario combinado
    let nombreCompleto = '';

    if (!existeUsuarioCombinado) {

      const paterno =
        (this.registroActual as any).Usuarios_Paterno ??
        (this.registroActual as any).Usuario_Paterno ??
        (this.registroActual as any).Paterno ??
        '';

      const materno =
        (this.registroActual as any).Usuarios_Materno ??
        (this.registroActual as any).Usuario_Materno ??
        (this.registroActual as any).Materno ??
        '';

      const nombre =
        (this.registroActual as any).Usuarios_Nombre ??
        (this.registroActual as any).Usuario_Nombre ??
        (this.registroActual as any).Nombre ??
        '';

      nombreCompleto =
        `${paterno} ${materno} ${nombre}`.replace(/\s+/g, ' ').trim();
    }

    Object.keys(this.registroActual).forEach(key => {

      // 🔥 OCULTAR IdProyectos en catálogo 9
      if (
        this.getCatalogoId() === 9 &&
        key === 'IdProyectos'
      ) {
        return;
      }
      
      if (key === 'Id') return;

      // 🔥 OCULTAR FECHAS CUANDO ES NUEVO REGISTRO
      if (
        this.nuevoRegistroPendiente &&
        (key === 'FechaCreacion' || key === 'FechaModificacion')
      ) {
        return;
      }

      // 🔥 OMITIR CAMPOS INDIVIDUALES
      if (
        key === 'Usuarios_Paterno' ||
        key === 'Usuarios_Materno' ||
        key === 'Usuario_Paterno' ||
        key === 'Usuario_Materno' ||
        key === 'Paterno' ||
        key === 'Materno'
      ) return;

      // Ocultar descripciones cuando existe su ID relacionado
      if (
        (key === 'Acciones_Descripcion' && this.registroActual?.hasOwnProperty('IdAcciones')) ||
        (key === 'LenguajesProyecto_Descripcion' && this.registroActual?.hasOwnProperty('IdLenguajesProyecto')) ||
        (key === 'TipoRol_Descripcion' && this.registroActual?.hasOwnProperty('IdTipoRol')) ||
        (key === 'TipoCorreo_Descripcion' && this.registroActual?.hasOwnProperty('IdTipoCorreo')) ||
        (key === 'EstatusProyecto_Descripcion' && this.registroActual?.hasOwnProperty('IdEstatusProyecto')) ||
        (key === 'AreaSolicitante_Descripcion' && this.registroActual?.hasOwnProperty('IdAreaSolicitante')) ||
        (key === 'NombreResponsables_Descripcion' && this.registroActual?.hasOwnProperty('IdNombreResponsables')) ||
        (key === 'Entornos_Descripcion' && this.registroActual?.hasOwnProperty('IdEntornos')) ||
        (key === 'Plataformas_Descripcion' && this.registroActual?.hasOwnProperty('IdPlataformas'))
      ) return;

      // 🔥 Si existe campo Usuario, ocultar cualquier variante de Nombre
      if (
        existeUsuarioCombinado &&
        (
          key === 'Usuarios_Nombre' ||
          key === 'Usuario_Nombre'
        )
      ) return;

      const esCampoJoin = key.includes('_');
      const esReadonly = this.readonlyFields.includes(key as keyof Catalogo);

      let valor = this.registroActual![key as keyof Catalogo];

      // 🔥 SOLO combinar si NO existe campo Usuario
      if (
        !existeUsuarioCombinado &&
        nombreCompleto &&
        key === 'Usuarios_Nombre'
      ) {
        valor = nombreCompleto;
      }

      const campo: CampoDisplay = {
        nombre: key,
        valor: valor,
        esReadonly: esReadonly || esCampoJoin,
        claveEdicion: key,
        orden: orden++
      };

      console.log("Campo detectado:", key);

      // 🔥 FORZAR VISUALIZACIÓN EN NUEVO REGISTRO
      if (
        this.nuevoRegistroPendiente &&
        this.getCatalogoId() === 9 &&
        key === 'IdLenguajesProyecto'
      ) {
        // asegurar que el campo se muestre
      }

      this.camposParaMostrar.push(campo);

      if (this.getCatalogoId() === 9) {

        const ordenDeseado = [
          'IdRequerimientosPlataforma',
          'IdProyectos',
          'IdLenguajesProyecto',
          'Activo'
        ];

        this.camposParaMostrar.sort((a, b) => {

          const indexA = ordenDeseado.indexOf(a.nombre);
          const indexB = ordenDeseado.indexOf(b.nombre);

          if (indexA === -1 && indexB === -1) return 0;
          if (indexA === -1) return 1;
          if (indexB === -1) return -1;

          return indexA - indexB;
        });
      }      

    });

    // 🔥 Reordenar Usuarios_Cuenta después de Cuenta si ambos existen
    const indexCuenta = this.camposParaMostrar.findIndex(c => c.nombre === 'Cuenta');
    const indexUsuariosCuenta = this.camposParaMostrar.findIndex(c => c.nombre === 'Usuarios_Cuenta');

    if (indexCuenta !== -1 && indexUsuariosCuenta !== -1) {

      const campoUsuariosCuenta =
        this.camposParaMostrar.splice(indexUsuariosCuenta, 1)[0];

      this.camposParaMostrar.splice(indexCuenta + 1, 0, campoUsuariosCuenta);
    }

    // ✅ AHORA SÍ guardar referencia final
    this.usuarioCuentaCampo =
      this.camposParaMostrar.find(c => c.nombre === 'Usuarios_Cuenta');

    this.campoFechaMod =
      this.camposParaMostrar.find(x => x.nombre === 'FechaModificacion');
  }

  cancelarCambios() {
    Object.assign(this.registroActual!, this.registroOriginal);
    this.cambiosPendientes = {};
    this.hayCambios = false;
    this.prepararCamposParaMostrar();
    this.crearFormulario();
  }

  guardarEstadoOriginal() {
    this.registroOriginal = { ...this.registroActual };
  }

  async salvarRegistro() {

    if (!this.hayCambios || !this.registroActual) return;

    const catalogoId = this.getCatalogoId();

    if (this.nuevoRegistroPendiente) {

      const payload = { ...this.form.getRawValue() };
      delete payload.Id;

      const result = await this.catalogosService
        .insertarRegistro(catalogoId, payload)
        .toPromise();

      if (result?.exito === 1) {
        this.nuevoRegistroPendiente = false;
        this.cargarDetalle(catalogoId);
      }

    } else {

      const payload = { Id: this.registroActual.Id, ...this.cambiosPendientes };

      const result = await this.catalogosService
        .actualizarRegistro(catalogoId, payload)
        .toPromise();

      if (result?.exito === 1) {
        this.cargarDetalle(catalogoId);
      }
    }
  }

  getCatalogoId(): number {
    return Number(this.route.snapshot.paramMap.get('id'));
  }

  async mostrarMensajeDependencia(mensaje: string) {

    const alert = await this.alertController.create({
      header: 'Catálogo requerido',
      message: mensaje,
      buttons: ['Aceptar']
    });

    await alert.present();

  }

  estaBloqueado(campo: CampoDisplay) {
    return this.camposBloqueados.has(campo.claveEdicion);
  }

  debugDatos() { 
    console.log('Registro actual:', this.registroActual); 
    console.log('Formulario:', this.form.value); 
    console.log('Cambios pendientes:', this.cambiosPendientes); 
  }

  anteriorRegistro() {
    if (this.indiceActual <= 0) return;
    this.indiceActual--;
    this.registroActual = this.registros[this.indiceActual];
    this.guardarEstadoOriginal();
    this.prepararCamposParaMostrar();
    this.crearFormulario();
  }

  siguienteRegistro() {
    if (this.indiceActual >= this.registros.length - 1) return;
    this.indiceActual++;
    this.registroActual = this.registros[this.indiceActual];
    this.guardarEstadoOriginal();
    this.prepararCamposParaMostrar();
    this.crearFormulario();
  }

  async nuevoRegistro() {
    if (this.bloquearNuevoRegistro) {
      return;
    }    

    if (this.nuevoRegistroPendiente) return;

    const catalogoActual = this.getCatalogoId();

    /* ======================================
      VALIDACIONES DE DEPENDENCIAS
    ====================================== */

    // LenguajesProgramacion
    if (catalogoActual === 9) {

      const req = await this.catalogosService
        .obtenerCatalogo(17)
        .toPromise();

      const proy = await this.catalogosService
        .obtenerCatalogo(15)
        .toPromise();

      if (!req || req.length === 0) {

        await this.mostrarMensajeDependencia(
          'Primero debe capturar registros en el catálogo RequerimientosPlataforma.'
        );

        return;
      }

      if (!proy || proy.length === 0) {

        await this.mostrarMensajeDependencia(
          'Primero debe capturar registros en el catálogo Proyectos.'
        );

        return;
      }

    }

    // RequerimientosPlataforma
    if (catalogoActual === 17) {

      const proy = await this.catalogosService
        .obtenerCatalogo(15)
        .toPromise();

      if (!proy || proy.length === 0) {

        await this.mostrarMensajeDependencia(
          'Primero debe capturar registros en el catálogo Proyectos.'
        );

        return;
      }

    }

    this.nuevoRegistroPendiente = true;
    this.hayCambios = false;
    this.cambiosPendientes = {};
    this.activoBloqueado = false;
    this.camposBloqueados.clear();

    const nuevo: any = {};

    // 🔥 Usar estructura base guardada
    const estructura =
      this.estructuraBaseCatalogo.length > 0
        ? this.estructuraBaseCatalogo
        : (this.registros.length > 0 ? Object.keys(this.registros[0]) : []);

    estructura.forEach(key => {

      if (key === 'Id') {
        nuevo[key] = 0;
      }
      else if (key === 'Activo') {
        nuevo[key] = 1;
      }
      else {
        nuevo[key] = null;
      }

    });

    // 🔥 FORZAR CAMPOS NECESARIOS PARA FORM DINÁMICO
    if (this.getCatalogoId() === 9) { // LenguajesProyecto
      nuevo['IdLenguajesProyecto'] = null;
      nuevo['IdProyectos'] = null;
      nuevo['IdRequerimientosPlataforma'] = null;
    }

    this.registroActual = nuevo as Catalogo;

    this.guardarEstadoOriginal();
    this.prepararCamposParaMostrar();
    this.crearFormulario();
    // 🔥 CARGAR CATÁLOGOS EN NUEVO REGISTRO
    this.cargarProyectosCatalogo();
    this.cargarLenguajesProyectoCatalogo();
    this.cargarPlataformasCatalogo();
  } 
  
  deshacerNuevoRegistro() { 
    if (!this.nuevoRegistroPendiente) 
      return; 
    this.nuevoRegistroPendiente = false; 
    this.hayCambios = false; this.cambiosPendientes = {}; 
    this.activoBloqueado = false; this.camposBloqueados.clear(); 
    // Regresar al registro original del índice 
    this.registroActual = this.registros[this.indiceActual] || null; 
    if (this.registroActual) { 
      this.guardarEstadoOriginal(); 
      this.prepararCamposParaMostrar(); 
      this.crearFormulario(); 
    } 
  }

  esFechaCreacion(c: CampoDisplay) { return c.nombre === 'FechaCreacion'; }
  esFechaModificacion(c: CampoDisplay) { return c.nombre === 'FechaModificacion'; }

  trackProyecto(_: number, p: any) {
    return p.Id;
  }
}