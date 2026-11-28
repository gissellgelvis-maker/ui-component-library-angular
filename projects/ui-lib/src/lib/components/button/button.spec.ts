import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Button } from './button';

describe('Button', () => {
  let component: Button;
  let fixture: ComponentFixture<Button>;

  const nativeButton = (): HTMLButtonElement =>
    (fixture.nativeElement as HTMLElement).querySelector('button') as HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Button],
    }).compileComponents();

    fixture = TestBed.createComponent(Button);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the label received as input', async () => {
    fixture.componentRef.setInput('label', 'Guardar');
    await fixture.whenStable();

    expect(nativeButton().textContent).toContain('Guardar');
  });

  it('should emit clicked once when clicked while enabled', async () => {
    let emitted = 0;
    component.clicked.subscribe(() => emitted++);

    nativeButton().click();

    expect(emitted).toBe(1);
  });

  it('should not emit clicked when disabled', async () => {
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    let emitted = 0;
    component.clicked.subscribe(() => emitted++);

    nativeButton().click();

    expect(nativeButton().disabled).toBe(true);
    expect(emitted).toBe(0);
  });

  it('should not emit clicked when loading', async () => {
    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();

    let emitted = 0;
    component.clicked.subscribe(() => emitted++);

    nativeButton().click();

    expect(nativeButton().disabled).toBe(true);
    expect(emitted).toBe(0);
  });

  it('should show the loading indicator and aria-busy when loading is true', async () => {
    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();

    const button = nativeButton();
    const spinner = button.querySelector('svg');

    expect(spinner).toBeTruthy();
    expect(button.getAttribute('aria-busy')).toBe('true');
  });
});
