"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_registro-app_registro-app_module_ts"],{

/***/ 2425:
/*!*********************************************************!*\
  !*** ./src/app/pages/registro-app/registro-app.page.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RegistroAppPage: () => (/* binding */ RegistroAppPage)
/* harmony export */ });
/* harmony import */ var D_xampp_htdocs_Proyectos_PIRT_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _services_auth_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../services/auth.service */ 4796);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 7401);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 3683);











const _c0 = () => [0, 0.3];
function RegistroAppPage_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-datetime", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ionChange", function RegistroAppPage_ng_template_18_Template_ion_datetime_ionChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.updateDate($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", ctx_r1.formatoForm.value.fecha);
  }
}
function RegistroAppPage_ng_template_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-datetime", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ionChange", function RegistroAppPage_ng_template_26_Template_ion_datetime_ionChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.updateTime($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", ctx_r1.formatoForm.value.hora);
  }
}
class RegistroAppPage {
  constructor(fb, router, authService, toastController) {
    this.fb = fb;
    this.router = router;
    this.authService = authService;
    this.toastController = toastController;
    this.showDatePicker = false;
    this.showTimePicker = false;
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
  }
  ngOnInit() {
    this.initializeForm();
  }
  initializeForm() {
    this.formatoForm = this.fb.group({
      fecha: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      hora: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      estatus: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      nombreProyecto: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      areaSolicitante: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      responsable: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      justificacion: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      entorno: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      tamanoArchivosGB: [''],
      lenguajeProgramacion: [''],
      plataformaFrontend: [''],
      plataformaBackend: [''],
      migraVersionPlataformaActual: [''],
      migraNuevaTecnologiaSoftware: [''],
      migraNuevaTecnologiaHardware: [''],
      especificarSoftware: [''],
      especificarHardware: [''],
      bdManejador: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      bdVersion: [''],
      bdMigrarVersionReciente: [''],
      bdNombre: [''],
      bdTamanoInicial: [''],
      bdUsuariosConcurrentes: [''],
      bdTamanoActual: [''],
      bdCrecimiento12Meses: [''],
      bdCriticidad: [''],
      bdTipo: [''],
      bdRespaldo: [''],
      bdDuracionRespaldo: ['']
    });
  }
  openDatePicker() {
    this.showDatePicker = true;
  }
  updateDate(event) {
    const selectedDate = event?.detail?.value;
    if (selectedDate) {
      this.formatoForm.patchValue({
        fecha: selectedDate
      });
    }
    this.showDatePicker = false;
  }
  cancelDatePicker() {
    this.showDatePicker = false;
  }
  openTimePicker() {
    this.showTimePicker = true;
  }
  updateTime(event) {
    const selectedTime = event?.detail?.value;
    if (selectedTime) {
      this.formatoForm.patchValue({
        hora: selectedTime
      });
    }
    this.showTimePicker = false;
  }
  cancelTimePicker() {
    this.showTimePicker = false;
  }
  onSubmit() {
    var _this = this;
    return (0,D_xampp_htdocs_Proyectos_PIRT_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.formatoForm.valid) {
        try {
          console.log('Datos del formulario:', _this.formatoForm.value);
          yield _this.mostrarToast('Registro guardado exitosamente', 'success');
          _this.router.navigate(['/home']);
        } catch (error) {
          console.error('Error al guardar:', error);
          yield _this.mostrarToast('Error al guardar el registro', 'danger');
        }
      } else {
        console.warn('El formulario no es válido');
        _this.markAllAsTouched();
        yield _this.mostrarToast('Por favor complete todos los campos requeridos', 'warning');
      }
    })();
  }
  markAllAsTouched() {
    Object.values(this.formatoForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }
  mostrarToast(_x) {
    var _this2 = this;
    return (0,D_xampp_htdocs_Proyectos_PIRT_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (mensaje, color = 'primary') {
      const toast = yield _this2.toastController.create({
        message: mensaje,
        duration: 3000,
        position: 'top',
        color: color,
        buttons: [{
          text: 'OK',
          role: 'cancel',
          handler: () => {
            toast.dismiss();
          }
        }]
      });
      yield toast.present();
    }).apply(this, arguments);
  }
  onReset() {
    this.formatoForm.reset();
    this.markAllAsTouched();
  }
  static {
    this.ɵfac = function RegistroAppPage_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || RegistroAppPage)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_services_auth_service__WEBPACK_IMPORTED_MODULE_1__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ToastController));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: RegistroAppPage,
      selectors: [["app-registro-app"]],
      standalone: false,
      decls: 130,
      vars: 14,
      consts: [["color", "secondary"], ["slot", "start"], ["defaultHref", "/home"], ["fullscreen", "true", 1, "ion-padding"], [3, "ngSubmit", "formGroup"], [1, "form-grid"], [1, "empty-column"], [1, "form-column"], ["id", "open-date-picker", "button", ""], ["slot", "end"], ["trigger", "open-date-picker", 3, "didDismiss", "isOpen"], ["button", "", 3, "click"], ["handleBehavior", "none", 3, "didDismiss", "isOpen", "breakpoints", "initialBreakpoint"], ["formControlName", "estatus", "position", "stacked", "label", "Estatus", "labelPlacement", "floating"], ["value", "Nuevo"], ["value", "Existente"], ["formControlName", "nombreProyecto", "position", "stacked", "label", "Nombre del Proyecto", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], ["formControlName", "areaSolicitante", "position", "stacked", "label", "\u00C1rea Solicitante", "labelPlacement", "floating"], ["value", "Gestion"], ["value", "DIT"], ["formControlName", "responsable", "position", "stacked", "label", "Responsable", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], ["formControlName", "justificacion", "position", "stacked", "label", "Justificaci\u00F3n del Proyecto", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], ["formControlName", "entorno", "position", "stacked", "label", "Entorno", "labelPlacement", "floating"], ["value", "Producci\u00F3n"], ["value", "Desarrollo"], ["formControlName", "tamanoArchivosGB", "position", "stacked", "label", "Tama\u00F1o Anual de Archivos (GB)", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n", "type", "number"], ["formControlName", "lenguajeProgramacion", "position", "stacked", "label", "Lenguaje de Programaci\u00F3n", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], ["formControlName", "plataformaFrontend", "position", "stacked", "label", "Plataforma Frontend", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], ["formControlName", "plataformaBackend", "position", "stacked", "label", "Plataforma Backend", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], ["formControlName", "migraVersionPlataformaActual", "position", "stacked", "label", "Migrar a versi\u00F3n m\u00E1s reciente", "labelPlacement", "floating"], ["value", "S\u00ED"], ["value", "No"], ["formControlName", "migraNuevaTecnologiaHardware", "position", "stacked", "label", "Migrar a nueva tecnolog\u00EDa de hardware", "labelPlacement", "floating"], ["formControlName", "especificarSoftware", "position", "stacked", "label", "Especificar Software", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], ["formControlName", "especificarHardware", "position", "stacked", "label", "Especificar Hardware", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], ["formControlName", "bdManejador", "position", "stacked", "label", "Manejador de Base de Datos", "labelPlacement", "floating"], ["value", "SQL Server"], ["value", "MySQL"], ["formControlName", "bdVersion", "position", "stacked", "label", "Versi\u00F3n de Base de Datos", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], ["formControlName", "bdMigrarVersionReciente", "position", "stacked", "label", "Migrar a versi\u00F3n reciente", "labelPlacement", "floating"], ["formControlName", "bdNombre", "position", "stacked", "label", "Nombre de Base de Datos", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], ["formControlName", "bdTamanoInicial", "position", "stacked", "label", "Tama\u00F1o Inicial (MB)", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n", "type", "number"], ["formControlName", "bdUsuariosConcurrentes", "position", "stacked", "label", "Cantidad de Usuarios Concurrentes", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n", "type", "number"], ["formControlName", "bdTamanoActual", "position", "stacked", "label", "Tama\u00F1o Actual (MB)", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n", "type", "number"], ["formControlName", "bdCrecimiento12Meses", "position", "stacked", "label", "Crecimiento Promedio 12 meses (GB)", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n", "type", "number"], ["formControlName", "bdCriticidad", "position", "stacked", "label", "Criticidad de la Base de Datos", "labelPlacement", "floating"], ["value", "Alta"], ["value", "Media"], ["value", "Baja"], ["formControlName", "bdTipo", "position", "stacked", "label", "Tipo de Base de Datos", "labelPlacement", "floating"], ["value", "Consulta"], ["value", "Transaccional"], ["value", "Mixta"], ["formControlName", "bdRespaldo", "position", "stacked", "label", "Tiempo de Conservaci\u00F3n de Respaldo", "labelPlacement", "floating"], ["value", "Indefinido"], ["value", "Temporal"], ["formControlName", "bdDuracionRespaldo", "position", "stacked", "label", "Duraci\u00F3n del respaldo (si es temporal)", "labelPlacement", "floating", "placeholder", "Ingrese la informaci\u00F3n"], [1, "form-column", 2, "grid-column", "span 2", "text-align", "center"], ["expand", "block", "type", "submit", 2, "margin-top", "20px", "width", "100%"], ["presentation", "date", 3, "ionChange", "value"], ["presentation", "time", 3, "ionChange", "value"]],
      template: function RegistroAppPage_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar", 0)(2, "ion-buttons", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "ion-back-button", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "ion-title");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Registro de APP's");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "ion-content", 3)(7, "form", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngSubmit", function RegistroAppPage_Template_form_ngSubmit_7_listener() {
            return ctx.onSubmit();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "div", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](9, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "div", 7)(11, "ion-item", 8)(12, "ion-label");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13, "Fecha");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](14, "ion-note", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](16, "date");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "ion-popover", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("didDismiss", function RegistroAppPage_Template_ion_popover_didDismiss_17_listener() {
            return ctx.showDatePicker = false;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](18, RegistroAppPage_ng_template_18_Template, 1, 1, "ng-template");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "ion-item", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function RegistroAppPage_Template_ion_item_click_19_listener() {
            return ctx.openTimePicker();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "ion-label");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](21, "Hora");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](22, "ion-note", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](23);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](24, "date");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "ion-modal", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("didDismiss", function RegistroAppPage_Template_ion_modal_didDismiss_25_listener() {
            return ctx.showTimePicker = false;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](26, RegistroAppPage_ng_template_26_Template, 1, 1, "ng-template");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](27, "ion-item")(28, "ion-select", 13)(29, "ion-select-option", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](30, "Nuevo");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](31, "ion-select-option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](32, "Existente");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](34, "ion-input", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](35, "ion-item")(36, "ion-select", 17)(37, "ion-select-option", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](38, "Oficina de Gesti\u00F3n");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](39, "ion-select-option", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](40, "Departamento de Infraestructura Tecnol\u00F3gica (DTI)");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](41, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](42, "ion-input", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](43, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](44, "ion-input", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](45, "ion-item")(46, "ion-select", 22)(47, "ion-select-option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](48, "Producci\u00F3n");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](49, "ion-select-option", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](50, "Desarrollo");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](51, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](52, "ion-input", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](53, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](54, "ion-input", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](55, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](56, "ion-input", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](57, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](58, "ion-input", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](59, "ion-item")(60, "ion-select", 29)(61, "ion-select-option", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](62, "S\u00ED");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](63, "ion-select-option", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](64, "No");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](65, "ion-item")(66, "ion-select", 32)(67, "ion-select-option", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](68, "S\u00ED");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](69, "ion-select-option", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](70, "No");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](71, "div", 7)(72, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](73, "ion-input", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](74, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](75, "ion-input", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](76, "ion-item")(77, "ion-select", 35)(78, "ion-select-option", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](79, "SQL Server");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](80, "ion-select-option", 37);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](81, "MySQL");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](82, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](83, "ion-input", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](84, "ion-item")(85, "ion-select", 39)(86, "ion-select-option", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](87, "S\u00ED");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](88, "ion-select-option", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](89, "No");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](90, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](91, "ion-input", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](92, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](93, "ion-input", 41);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](94, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](95, "ion-input", 42);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](96, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](97, "ion-input", 43);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](98, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](99, "ion-input", 44);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](100, "ion-item")(101, "ion-select", 45)(102, "ion-select-option", 46);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](103, "Alta");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](104, "ion-select-option", 47);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](105, "Media");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](106, "ion-select-option", 48);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](107, "Baja");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](108, "ion-item")(109, "ion-select", 49)(110, "ion-select-option", 50);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](111, "Consulta");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](112, "ion-select-option", 51);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](113, "Transaccional");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](114, "ion-select-option", 52);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](115, "Mixta");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](116, "ion-item")(117, "ion-select", 53)(118, "ion-select-option", 54);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](119, "Indefinido");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](120, "ion-select-option", 55);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](121, "Temporal");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](122, "ion-item");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](123, "ion-input", 56);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](124, "div", 6)(125, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](126, "div", 57)(127, "ion-button", 58);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](128, " Guardar ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](129, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx.formatoForm);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx.formatoForm.value.fecha ? _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](16, 7, ctx.formatoForm.value.fecha, "dd/MM/yyyy") : "Seleccionar", " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("isOpen", ctx.showDatePicker);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx.formatoForm.value.hora ? _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind2"](24, 10, ctx.formatoForm.value.hora, "HH:mm") : "Seleccionar", " ");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("isOpen", ctx.showTimePicker)("breakpoints", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction0"](13, _c0))("initialBreakpoint", 0.3);
        }
      },
      dependencies: [_angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonBackButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonDatetime, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonNote, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonModal, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonPopover, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.NumericValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.TextValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonBackButtonDelegate, _angular_common__WEBPACK_IMPORTED_MODULE_7__.DatePipe],
      styles: ["@charset \"UTF-8\";\n.form-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 2fr 2fr 1fr;\n  gap: 20px;\n  width: 100%;\n}\n\n.form-column[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n}\n\n.empty-column[_ngcontent-%COMP%] {\n  \n\n}\n\nion-item[_ngcontent-%COMP%] {\n  --padding-start: 0;\n  --inner-padding-end: 0;\n}\n\nion-input[_ngcontent-%COMP%], ion-select[_ngcontent-%COMP%] {\n  background-color: var(--ion-color-light);\n  border-radius: 8px;\n  --padding-start: 10px !important;\n  --padding-end: 10px !important;\n}\n\nion-note[_ngcontent-%COMP%] {\n  color: var(--ion-color-primary);\n  font-size: 0.9rem;\n}\n\n@media (max-width: 768px) {\n  .form-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .form-column[_ngcontent-%COMP%] {\n    grid-column: span 1;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvcmVnaXN0cm8tYXBwL3JlZ2lzdHJvLWFwcC5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsZ0JBQWdCO0FBQWhCO0VBQ0UsYUFBQTtFQUNBLHNDQUFBO0VBQ0EsU0FBQTtFQUNBLFdBQUE7QUFFRjs7QUFDQTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFNBQUE7QUFFRjs7QUFDQTtFQUNFLGlDQUFBO0FBRUY7O0FBQ0E7RUFDRSxrQkFBQTtFQUNBLHNCQUFBO0FBRUY7O0FBQ0E7RUFDRSx3Q0FBQTtFQUNBLGtCQUFBO0VBQ0EsZ0NBQUE7RUFDQSw4QkFBQTtBQUVGOztBQUNBO0VBQ0UsK0JBQUE7RUFDQSxpQkFBQTtBQUVGOztBQUNBO0VBQ0U7SUFDRSwwQkFBQTtFQUVGO0VBQ0E7SUFDRSxtQkFBQTtFQUNGO0FBQ0YiLCJzb3VyY2VzQ29udGVudCI6WyIuZm9ybS1ncmlkIHtcclxuICBkaXNwbGF5OiBncmlkO1xyXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIDJmciAyZnIgMWZyO1xyXG4gIGdhcDogMjBweDtcclxuICB3aWR0aDogMTAwJTtcclxufVxyXG5cclxuLmZvcm0tY29sdW1uIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgZ2FwOiAxNXB4O1xyXG59XHJcblxyXG4uZW1wdHktY29sdW1uIHtcclxuICAvKiBDb2x1bW5hIHZhY8ODwq1hIHBhcmEgZXNwYWNpYWRvICovXHJcbn1cclxuXHJcbmlvbi1pdGVtIHtcclxuICAtLXBhZGRpbmctc3RhcnQ6IDA7XHJcbiAgLS1pbm5lci1wYWRkaW5nLWVuZDogMDtcclxufVxyXG5cclxuaW9uLWlucHV0LCBpb24tc2VsZWN0IHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1pb24tY29sb3ItbGlnaHQpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDhweDtcclxuICAtLXBhZGRpbmctc3RhcnQ6IDEwcHggIWltcG9ydGFudDtcclxuICAtLXBhZGRpbmctZW5kOiAxMHB4ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcbmlvbi1ub3RlIHtcclxuICBjb2xvcjogdmFyKC0taW9uLWNvbG9yLXByaW1hcnkpO1xyXG4gIGZvbnQtc2l6ZTogMC45cmVtO1xyXG59XHJcblxyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAuZm9ybS1ncmlkIHtcclxuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyO1xyXG4gIH1cclxuICBcclxuICAuZm9ybS1jb2x1bW4ge1xyXG4gICAgZ3JpZC1jb2x1bW46IHNwYW4gMTtcclxuICB9XHJcbn0iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ }),

/***/ 9782:
/*!***********************************************************!*\
  !*** ./src/app/pages/registro-app/registro-app.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RegistroAppPageModule: () => (/* binding */ RegistroAppPageModule)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 7401);
/* harmony import */ var _registro_app_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./registro-app.page */ 2425);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);





class RegistroAppPageModule {
  static {
    this.ɵfac = function RegistroAppPageModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || RegistroAppPageModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({
      type: RegistroAppPageModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({
      imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonicModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](RegistroAppPageModule, {
    declarations: [_registro_app_page__WEBPACK_IMPORTED_MODULE_0__.RegistroAppPage],
    imports: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonicModule]
  });
})();

/***/ })

}]);
//# sourceMappingURL=src_app_pages_registro-app_registro-app_module_ts.js.map