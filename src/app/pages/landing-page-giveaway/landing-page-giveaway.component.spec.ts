import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LandingPageGiveawayComponent } from './landing-page-giveaway.component';

describe('LandingPageGiveawayComponent', () => {
  let component: LandingPageGiveawayComponent;
  let fixture: ComponentFixture<LandingPageGiveawayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingPageGiveawayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LandingPageGiveawayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
