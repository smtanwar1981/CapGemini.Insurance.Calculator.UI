import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetailsForm } from './user-details-form.component';

describe('UserDetailsForm', () => {
  let component: UserDetailsForm;
  let fixture: ComponentFixture<UserDetailsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDetailsForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDetailsForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
