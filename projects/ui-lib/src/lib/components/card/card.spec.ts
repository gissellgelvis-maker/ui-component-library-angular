import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Card } from './card';
import { Component } from '@angular/core';

@Component({
  standalone: true,
  imports: [Card],
  template: `
    <ui-card title="Projected Card">
      <p>Projected content</p>
    </ui-card>
  `,
})
class CardHost {}

describe('Card', () => {
  let component: Card;
  let fixture: ComponentFixture<Card>;

  const nativeCard = (): HTMLElement =>
    fixture.nativeElement as HTMLElement;

  const headerButton = (): HTMLButtonElement =>
    nativeCard().querySelector('header button') as HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Card],
    }).compileComponents();

    fixture = TestBed.createComponent(Card);

    fixture.componentRef.setInput('title', 'Test Card');

    component = fixture.componentInstance;
    fixture.detectChanges();

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the title received as input', () => {
    expect(headerButton().textContent).toContain('Test Card');
  });

  it('should display the subtitle when provided', async () => {
    fixture.componentRef.setInput('subtitle', 'Test Subtitle');
    await fixture.whenStable();

    expect(headerButton().textContent).toContain('Test Subtitle');
  });

  it('should not display a subtitle when it is not provided', () => {
    expect(headerButton().textContent).not.toContain('Test Subtitle');
  });

  it('should apply the flat elevation classes', async () => {
    fixture.componentRef.setInput('elevation', 'flat');
    await fixture.whenStable();

    expect(nativeCard().querySelector('article')?.className).toContain('bg-surface');
    expect(nativeCard().querySelector('article')?.className).not.toContain('shadow-lg');
  });

  it('should apply the raised elevation classes by default', () => {
    const article = nativeCard().querySelector('article');

    expect(article?.className).toContain('shadow-lg');
  });

  it('should apply the outlined elevation classes', async () => {
    fixture.componentRef.setInput('elevation', 'outlined');
    await fixture.whenStable();

    const article = nativeCard().querySelector('article');

    expect(article?.className).toContain('border-2');
    expect(article?.className).toContain('border-primary/60');
  });

  it('should emit headerClicked when the header button is clicked', () => {
    let emitted = 0;
    component.headerClicked.subscribe(() => emitted++);

    headerButton().click();

    expect(emitted).toBe(1);
  });

  it('should project content inside the card body', async () => {
  const hostFixture = TestBed.createComponent(CardHost);
  hostFixture.detectChanges();
  await hostFixture.whenStable();

  const cardBody = hostFixture.nativeElement.querySelector(
  'ui-card article > div.px-5.py-4'
  );

  expect(cardBody?.textContent).toContain('Projected content');

  hostFixture.destroy();

  });
});