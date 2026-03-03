import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChaoFabrica } from './chao-fabrica';

describe('ChaoFabrica', () => {
  let component: ChaoFabrica;
  let fixture: ComponentFixture<ChaoFabrica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChaoFabrica],
    }).compileComponents();

    fixture = TestBed.createComponent(ChaoFabrica);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});