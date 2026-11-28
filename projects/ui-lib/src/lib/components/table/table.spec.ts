import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Table, TableAction, TableColumn } from './table';

interface TestRow {
  id: number;
  name: string;
  description?: string | null;
}

describe('Table', () => {
  let component: Table<TestRow>;
  let fixture: ComponentFixture<Table<TestRow>>;

  const columns: TableColumn<TestRow>[] = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Nombre' },
  ];

  const rows: TestRow[] = [
    { id: 1, name: 'Rick Sanchez' },
    { id: 2, name: 'Morty Smith' },
  ];

  const nativeTable = (): HTMLTableElement =>
    fixture.nativeElement.querySelector('table') as HTMLTableElement;

  const nativeContainer = (): HTMLElement =>
    fixture.nativeElement as HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Table],
    }).compileComponents();

    fixture = TestBed.createComponent(Table<TestRow>);
    component = fixture.componentInstance;
    fixture.detectChanges();

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the column headers received as input', async () => {
    fixture.componentRef.setInput('columns', columns);
    await fixture.whenStable();

    const headers = nativeTable().querySelectorAll('thead th');

    expect(headers[0].textContent).toContain('ID');
    expect(headers[1].textContent).toContain('Nombre');
    expect(headers[2].textContent).toContain('Acciones');
  });

  it('should display the rows received as input', async () => {
    fixture.componentRef.setInput('columns', columns);
    fixture.componentRef.setInput('rows', rows);
    await fixture.whenStable();

    const tableRows = nativeTable().querySelectorAll('tbody tr');

    expect(tableRows.length).toBe(2);
    expect(tableRows[0].textContent).toContain('Rick Sanchez');
    expect(tableRows[1].textContent).toContain('Morty Smith');
  });

  it('should display a formatted value when a column has a format function', async () => {
    const formattedColumns: TableColumn<TestRow>[] = [
      {
        key: 'name',
        header: 'Nombre',
        format: (row) => `Personaje: ${row.name}`,
      },
    ];

    fixture.componentRef.setInput('columns', formattedColumns);
    fixture.componentRef.setInput('rows', rows);
    await fixture.whenStable();

    expect(nativeTable().textContent).toContain('Personaje: Rick Sanchez');
  });

  it('should display a dash when a cell value is empty', async () => {
    const testRows: TestRow[] = [
      { id: 1, name: 'Rick Sanchez', description: null },
    ];

    const testColumns: TableColumn<TestRow>[] = [
      { key: 'description', header: 'Descripción' },
    ];

    fixture.componentRef.setInput('columns', testColumns);
    fixture.componentRef.setInput('rows', testRows);
    await fixture.whenStable();

    expect(nativeTable().textContent).toContain('—');
  });

  it('should display the default empty message when there are no rows', () => {
    expect(nativeTable().textContent).toContain('No hay resultados para mostrar');
  });

  it('should display a custom empty message when provided', async () => {
    fixture.componentRef.setInput('emptyMessage', 'No se encontraron personajes');
    await fixture.whenStable();

    expect(nativeTable().textContent).toContain('No se encontraron personajes');
  });

  it('should display skeleton rows when loading', async () => {
    fixture.componentRef.setInput('columns', columns);
    fixture.componentRef.setInput('loading', true);
    await fixture.whenStable();

    const tableRows = nativeTable().querySelectorAll('tbody tr');

    expect(tableRows.length).toBe(5);
    expect(nativeTable().getAttribute('aria-busy')).toBe('true');
    expect(tableRows[0].getAttribute('aria-hidden')).toBe('true');
  });

  it('should display the error message when an error occurs', async () => {
    fixture.componentRef.setInput('errorMessage', 'Error al cargar los personajes');
    await fixture.whenStable();

    expect(nativeContainer().querySelector('[role="alert"]')).not.toBeNull();
    expect(nativeTable().textContent).toContain('Error al cargar los personajes');
  });

  it('should emit a view action with the selected row', async () => {
    fixture.componentRef.setInput('columns', columns);
    fixture.componentRef.setInput('rows', rows);
    await fixture.whenStable();

    let emittedAction: TableAction<TestRow> | undefined;

    component.actionTriggered.subscribe((event) => {
      emittedAction = event;
    });

    const firstRow = nativeTable().querySelector('tbody tr') as HTMLTableRowElement;
    const viewButton = Array.from(firstRow.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'Ver',
    );

    expect(viewButton).toBeTruthy();

    viewButton?.click();

    expect(emittedAction).toEqual({
      action: 'view',
      row: rows[0],
    });
  });

  it('should emit a delete action with the selected row', async () => {
    fixture.componentRef.setInput('columns', columns);
    fixture.componentRef.setInput('rows', rows);
    await fixture.whenStable();

    let emittedAction: TableAction<TestRow> | undefined;

    component.actionTriggered.subscribe((event) => {
      emittedAction = event;
    });

    const firstRow = nativeTable().querySelector('tbody tr') as HTMLTableRowElement;
    const deleteButton = Array.from(firstRow.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'Eliminar',
    );

    expect(deleteButton).toBeTruthy();

    deleteButton?.click();

    expect(emittedAction).toEqual({
      action: 'delete',
      row: rows[0],
    });
  });
});
