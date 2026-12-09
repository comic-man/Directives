import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('applies the configured highlight when the pointer enters and restores it when it leaves', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const example: HTMLElement = fixture.nativeElement.querySelector('p:last-of-type');
    expect(example.style.backgroundColor).toBe('yellow');

    example.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    expect(example.style.backgroundColor).toBe('red');

    example.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    expect(example.style.backgroundColor).toBe('yellow');
  });
});
