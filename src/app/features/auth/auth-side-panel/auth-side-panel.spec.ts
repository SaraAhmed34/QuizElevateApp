import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthSidePanelComponent } from './auth-side-panel';

describe('AuthSidePanel', () => {
  let component: AuthSidePanelComponent;
  let fixture: ComponentFixture<AuthSidePanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthSidePanelComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthSidePanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
