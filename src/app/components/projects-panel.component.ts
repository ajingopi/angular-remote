import { ChangeDetectionStrategy, Component, ViewEncapsulation, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { selectProjectsContent } from '../state/locale.store';

@Component({
  selector: 'app-projects-panel',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.ShadowDom,
  template: `
    <section id="projects-panel" role="tabpanel" class="ng-projects-panel">
      <div class="ng-projects-header">
        <h2 class="ng-projects-title">{{ content().projectsTitle }}</h2>
        <p class="ng-projects-desc">{{ content().projectsDesc }}</p>
      </div>

      <div class="ng-projects-list">
        @for (project of content().projects; track project.title) {
          <mat-card class="ng-project-card">
            <div class="ng-project-grid">
              <div class="ng-project-main">
                <div class="ng-project-meta-block">
                  <h3 class="ng-project-title">{{ project.title }}</h3>
                  <div class="ng-project-meta">
                    <span class="ng-project-company">{{ project.company }}</span>
                    <span class="ng-dot">•</span>
                    <span class="ng-project-role">{{ project.role }}</span>
                  </div>
                </div>
                <p class="ng-project-desc">{{ project.desc }}</p>
              </div>

              <div class="ng-stack-list">
                @for (item of project.stack; track item) {
                  <div class="ng-stack-item">
                    <mat-icon class="ng-stack-icon" fontSet="material-icons" aria-hidden="true"
                      >arrow_right</mat-icon
                    >
                    <span class="ng-stack-label">{{ item }}</span>
                  </div>
                }
              </div>
            </div>
          </mat-card>
        }
      </div>
    </section>
  `,
  styles: `
    :host {
      display: block;
      font-family: var(
        --ds-font-sans,
        ui-sans-serif,
        system-ui,
        -apple-system,
        BlinkMacSystemFont,
        'Segoe UI',
        sans-serif
      );
      font-size: var(--ds-font-size-body, 18px);
      line-height: var(--ds-line-height-body, 1.45);
      color: var(--ds-color-text, light-dark(#0f172a, #f8fafc));
    }

    :host,
    :host * {
      box-sizing: border-box;
    }

    .ng-projects-panel {
      margin-bottom: 16px;
    }

    .ng-projects-header {
      text-align: center;
      margin-bottom: 48px;
    }

    .ng-projects-title {
      font-size: 30px;
      line-height: 36px;
      font-weight: 700;
      margin: 0 0 16px;
      color: var(--ds-color-text, light-dark(#0f172a, #f8fafc));
    }

    .ng-projects-desc {
      color: var(--ds-color-text-muted, light-dark(#475569, #cbd5e1));
      padding: 0 32px;
      margin: 0 auto;
    }

    .ng-projects-list {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    mat-card.ng-project-card {
      padding: 20px;
      border-radius: var(--ds-radius-card, 0.5rem);
      border: 1px solid var(--ds-color-border, light-dark(#cbd5e1, #334155));
      background-color: var(--ds-color-surface-raised, light-dark(#fff, #1e293b));
      box-shadow: var(--ds-shadow-card, 0 1px 2px 0 rgb(15 23 42 / 0.05));
      transition: box-shadow var(--ds-transition-interactive, 200ms ease);
    }

    mat-card.ng-project-card:hover {
      box-shadow: var(
        --ds-shadow-hover,
        0 4px 6px -1px rgb(0 0 0 / 0.1),
        0 2px 4px -2px rgb(0 0 0 / 0.1)
      );
    }

    mat-card.ng-project-card:focus-within {
      outline: 2px solid var(--ds-color-focus-ring, light-dark(#3b82f6, #60a5fa));
      outline-offset: 2px;
    }

    .ng-project-grid {
      display: grid;
      grid-template-columns: repeat(1, minmax(0, 1fr));
      gap: 24px;
    }

    @media (min-width: 768px) {
      .ng-projects-title {
        font-size: 36px;
        line-height: 40px;
      }

      .ng-project-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }

      .ng-project-main {
        grid-column: span 2 / span 2;
      }
    }

    .ng-project-meta-block {
      margin-bottom: 12px;
    }

    .ng-project-title {
      font-size: 18px;
      font-weight: 600;
      margin: 0 0 4px;
      text-align: left;
      color: var(--ds-color-text, light-dark(#0f172a, #f8fafc));
      line-height: 28px;
    }

    .ng-project-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      line-height: 16px;
    }

    .ng-project-company {
      font-weight: 600;
      color: var(--ds-color-text-muted, light-dark(#475569, #cbd5e1));
    }

    .ng-dot {
      color: var(--ds-color-text-subtle, light-dark(#64748b, #94a3b8));
    }

    .ng-project-role {
      color: var(--ds-color-text-muted, light-dark(#475569, #cbd5e1));
    }

    .ng-project-desc {
      font-size: 14px;
      line-height: 1.625;
      margin: 0;
      text-align: left;
      color: var(--ds-color-text-muted, light-dark(#475569, #cbd5e1));
    }

    .ng-stack-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .ng-stack-item {
      display: flex;
      align-items: center;
      gap: 8px;
      width: fit-content;
      padding: 4px 8px;
      border: 1px solid var(--ds-color-chip-border, light-dark(#cbd5e1, #475569));
      border-radius: 0.25rem;
      background-color: var(--ds-color-chip-bg, light-dark(#e2e8f0, #334155));
      color: var(--ds-color-chip-text, light-dark(#334155, #cbd5e1));
      transition:
        background-color var(--ds-transition-interactive, 200ms ease),
        color var(--ds-transition-interactive, 200ms ease);
    }

    .ng-stack-item:hover {
      background-color: var(--ds-color-primary-subtle, light-dark(#eff6ff, #172554));
      color: var(--ds-color-primary-hover, light-dark(#1d4ed8, #93c5fd));
    }

    .ng-stack-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 16px;
      width: 16px;
      height: 16px;
      color: var(--ds-color-primary, light-dark(#2563eb, #60a5fa));
      font-family: 'Material Icons';
      font-size: 16px;
      font-style: normal;
      font-weight: normal;
      line-height: 1;
      letter-spacing: normal;
      text-transform: none;
      white-space: nowrap;
      word-wrap: normal;
      direction: ltr;
      font-feature-settings: 'liga';
      -webkit-font-feature-settings: 'liga';
      -webkit-font-smoothing: antialiased;
    }

    .ng-stack-label {
      font-size: 14px;
      font-weight: 700;
      line-height: 20px;
    }

    .ng-projects-panel a,
    .ng-projects-panel button {
      color: var(--ds-color-primary, light-dark(#2563eb, #60a5fa));
      transition: color var(--ds-transition-interactive, 200ms ease);
    }

    .ng-projects-panel a:hover,
    .ng-projects-panel button:hover {
      color: var(--ds-color-primary-hover, light-dark(#1d4ed8, #93c5fd));
    }

    .ng-projects-panel a:focus-visible,
    .ng-projects-panel button:focus-visible {
      outline: 2px solid var(--ds-color-focus-ring, light-dark(#3b82f6, #60a5fa));
      outline-offset: 2px;
    }

    @media (max-width: 1024px) {
      :host {
        font-size: 16px;
      }
    }
  `,
})
export class ProjectsPanelComponent {
  private readonly store = inject(Store);
  protected readonly content = this.store.selectSignal(selectProjectsContent);
}
