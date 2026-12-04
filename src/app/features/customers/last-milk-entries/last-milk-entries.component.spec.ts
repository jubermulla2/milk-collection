import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LastMilkEntriesComponent } from './last-milk-entries.component';

describe('LastMilkEntriesComponent', () => {
  let component: LastMilkEntriesComponent;
  let fixture: ComponentFixture<LastMilkEntriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LastMilkEntriesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LastMilkEntriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
