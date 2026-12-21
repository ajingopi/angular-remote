import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { ProjectsPanelComponent } from './components/projects-panel.component';
import { selectLanguage, setLanguage } from './state/locale.store';
import { Language } from './state/projects.translations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatButtonToggleModule, ProjectsPanelComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="standalone-shell">
      <div class="lang-bar">
        <mat-button-toggle-group
          [value]="lang()"
          (change)="onLanguageChange($event.value)"
          aria-label="Language"
        >
          <mat-button-toggle value="EN">EN</mat-button-toggle>
          <mat-button-toggle value="DE">DE</mat-button-toggle>
        </mat-button-toggle-group>
      </div>

      <app-projects-panel />
    </main>
  `,
  styles: `
    .standalone-shell {
      max-width: 56rem;
      margin: 0 auto;
      padding: 2rem 1.5rem;
    }

    .lang-bar {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 1.5rem;
    }
  `,
})
export class App {
  private readonly store = inject(Store);
  protected readonly lang = this.store.selectSignal(selectLanguage);

  protected onLanguageChange(lang: Language): void {
    this.store.dispatch(setLanguage({ lang }));
  }
}
