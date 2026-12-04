import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllMilkCollectionComponent } from './all-milk-collection.component';

describe('AllMilkCollectionComponent', () => {
  let component: AllMilkCollectionComponent;
  let fixture: ComponentFixture<AllMilkCollectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AllMilkCollectionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AllMilkCollectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
