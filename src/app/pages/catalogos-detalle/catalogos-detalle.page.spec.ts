import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatalogosDetalle } from './catalogos-detalle';

describe('CatalogosDetalle', () => {
  let component: CatalogosDetalle;
  let fixture: ComponentFixture<CatalogosDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogosDetalle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CatalogosDetalle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
