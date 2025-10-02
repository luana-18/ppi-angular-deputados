import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscarDeputado } from './buscar-deputado';

describe('BuscarDeputado', () => {
  let component: BuscarDeputado;
  let fixture: ComponentFixture<BuscarDeputado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarDeputado]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuscarDeputado);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
