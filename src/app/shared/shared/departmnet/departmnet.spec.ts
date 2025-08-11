import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Departmnet } from './departmnet';

describe('Departmnet', () => {
  let component: Departmnet;
  let fixture: ComponentFixture<Departmnet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Departmnet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Departmnet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
