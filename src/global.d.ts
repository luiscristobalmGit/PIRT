/// <reference types="@angular/core" />
/// <reference types="@angular/common" />
/// <reference types="@angular/router" />
/// <reference types="@ionic/angular" />
/// <reference types="@auth0/angular-jwt" />

// Declaraciones para modo desarrollo Angular
declare const ngDevMode: boolean;
declare const ngI18nClosureMode: boolean;
declare const ngJitMode: boolean;

// Tipos extendidos para @auth0/angular-jwt
declare module '@auth0/angular-jwt' {
  import { InjectionToken, ModuleWithProviders, Type } from '@angular/core';

  export interface JwtOptions {
    tokenGetter: () => string | null | Promise<string | null>;
    allowedDomains?: string[];
    disallowedRoutes?: string[];
    throwNoTokenError?: boolean;
    skipWhenExpired?: boolean;
    authScheme?: string | ((request: Request) => string);
  }

  export interface JwtToken {
    iss?: string;
    sub?: string;
    aud?: string[] | string;
    exp?: number;
    nbf?: number;
    iat?: number;
    jti?: string;
    [propName: string]: any;
  }

  export class JwtHelperService {
    constructor(config?: JwtOptions);
    
    isTokenExpired(token?: string | null, offsetSeconds?: number): boolean;
    
    decodeToken<T = JwtToken>(token?: string | null): T | null;
    
    getTokenExpirationDate(token?: string | null): Date | null;
    
    urlBase64Decode(str: string): string;
    
    getAuthScheme(request: Request): string;
  }

  export const JWT_OPTIONS: InjectionToken<JwtOptions>;
  
  export class JwtModule {
    static forRoot(config: JwtOptions): ModuleWithProviders<JwtModule>;
    static forRoot(options: JwtOptions): ModuleWithProviders<JwtModule>;
  }
}

// Extensiones para window
interface Window {
  ng: {
    devMode: boolean;
    probe?: <T>(element: HTMLElement) => T | undefined;
    getComponent?: <T>(element: HTMLElement) => T | undefined;
    applyChanges?: (component: any) => void;
  };
  __ngDevMode__: boolean;
  Ionic: {
    config?: any;
    getPlatforms?: () => string[];
    isPlatform?: (platform: string) => boolean;
  };
}

// Declaraciones para angularjs (si se usa junto con Angular)
declare namespace angular {
  interface IModule {
    component(name: string, options: ng.IComponentOptions): IModule;
    service(name: string, service: Function | any[]): IModule;
    factory(name: string, factoryFn: Function | any[]): IModule;
    directive(name: string, directiveFactory: Function | any[]): IModule;
    filter(name: string, filterFactory: Function): IModule;
    config(configFn: Function): IModule;
    run(initializationFn: Function): IModule;
  }
}

// Declaraciones para archivos de recursos
declare module '*.json' {
  const value: any;
  export default value;
}

declare module '*.png' {
  const value: string;
  export default value;
}

declare module '*.jpg' {
  const value: string;
  export default value;
}

declare module '*.jpeg' {
  const value: string;
  export default value;
}

declare module '*.svg' {
  const value: string;
  export default value;
}

declare module '*.scss' {
  const content: { [className: string]: string };
  export default content;
}

// Tipos para Ionic
declare module '@ionic/core' {
  import { Components } from '@ionic/core/components';
  export * from '@ionic/core/components';
}