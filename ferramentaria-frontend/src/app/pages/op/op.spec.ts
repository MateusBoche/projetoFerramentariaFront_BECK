import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Op } from './op';

describe('Op', () => {
  let component: Op;
  let fixture: ComponentFixture<Op>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Op]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Op);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
