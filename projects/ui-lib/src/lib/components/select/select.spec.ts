import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Select, SelectOption } from './select';

describe('Select', () => {
  let component: Select;
  let fixture: ComponentFixture<Select>;

  const nativeSelect = (): HTMLSelectElement =>
    fixture.nativeElement.querySelector('select') as HTMLSelectElement;

  const nativeContainer = (): HTMLElement =>
    fixture.nativeElement as HTMLElement;

  const options: SelectOption[] = [
    { label: 'Opción uno', value: 'one' },
    { label: 'Opción dos', value: 'two' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Select],
    }).compileComponents();

    fixture = TestBed.createComponent(Select);
    component = fixture.componentInstance;
    fixture.detectChanges();

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the label when provided', async () => {
    fixture.componentRef.setInput('label', 'Selecciona un recurso');
    await fixture.whenStable();

    const label = nativeContainer().querySelector('label');

    expect(label?.textContent).toContain('Selecciona un recurso');
  });

  it('should not display a label when it is not provided', () => {
    expect(nativeContainer().querySelector('label')).toBeNull();
  });

  it('should display the default placeholder', () => {
    const placeholder = nativeSelect().options[0];

    expect(placeholder.textContent?.trim()).toBe('Selecciona una opción');
  });

  it('should display the options received as input', async () => {
    fixture.componentRef.setInput('options', options);
    await fixture.whenStable();

    const selectOptions = nativeSelect().options;

    expect(selectOptions.length).toBe(3);
    expect(selectOptions[1].textContent?.trim()).toBe('Opción uno');
    expect(selectOptions[2].textContent?.trim()).toBe('Opción dos');
  });

  it('should display the selected value received as input', async () => {
    fixture.componentRef.setInput('options', options);
    fixture.componentRef.setInput('value', 'two');
    await fixture.whenStable();

    expect(nativeSelect().value).toBe('two');
  });

  it('should update the value and emit selectionChange when an option is selected', async () => {
    fixture.componentRef.setInput('options', options);
    await fixture.whenStable();

    let emittedOption: SelectOption | undefined;

    component.selectionChange.subscribe((option) => {
      emittedOption = option;
    });

    nativeSelect().value = 'two';
    nativeSelect().dispatchEvent(new Event('change'));

    expect(component.value()).toBe('two');
    expect(emittedOption).toEqual(options[1]);
  });

  it('should disable the select when disabled is true', async () => {
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();

    expect(nativeSelect().disabled).toBe(true);
  });

  it('should display the loading indicator instead of the select', async () => {
    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();

    expect(nativeContainer().querySelector('[role="status"]')).not.toBeNull();
    expect(nativeContainer().querySelector('select')).toBeNull();
  });
});
