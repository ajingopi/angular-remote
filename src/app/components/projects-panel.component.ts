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
    <main class="ng-projects-page">
      <section id="projects-panel" role="tabpanel" class="ng-projects-panel">
        <header class="ng-projects-header">
          <div class="ng-projects-heading-wrap">
            <span class="ng-projects-kicker"
              ><span class="ng-projects-kicker-line"></span>Selected work</span
            >
            <h1 class="ng-projects-title">{{ content().projectsTitle }}</h1>
            <p class="ng-projects-desc">{{ content().projectsDesc }}</p>
          </div>
        </header>

        <div class="ng-projects-list">
          @for (project of content().projects; track project.title; let index = $index) {
            <article class="ng-project-card" [class.ng-project-card-featured]="index === 0">
              <div class="ng-project-card-bar"></div>
              <div class="ng-project-grid">
                <div class="ng-project-main">
                  <div class="ng-project-meta-block">
                    <span class="ng-project-index">0{{ index + 1 }}</span>
                    <div>
                      <h2 class="ng-project-title">{{ project.title }}</h2>
                      <div class="ng-project-meta">
                        <span class="ng-project-company">{{ project.company }}</span>
                        <span class="ng-dot">•</span>
                        <span class="ng-project-role">{{ project.role }}</span>
                      </div>
                    </div>
                  </div>
                  <p class="ng-project-desc">{{ project.desc }}</p>
                </div>

                <div class="ng-stack-column">
                  <div class="ng-stack-heading">
                    <span>Technology stack</span>
                    <span class="ng-stack-count">{{ formatStackCount(project.stack.length) }}</span>
                  </div>
                  <div class="ng-stack-list">
                    @for (item of project.stack; track item) {
                      <span class="ng-stack-item">
                        <span class="ng-stack-icon" aria-hidden="true">→</span>
                        <span class="ng-stack-label">{{ item }}</span>
                      </span>
                    }
                  </div>
                </div>
              </div>
            </article>
          }
        </div>

        <footer class="ng-projects-footer">
          <span>04 projects</span>
          <span>Architecture · Product · Frontend</span>
        </footer>
      </section>
    </main>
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

    * {
      box-sizing: border-box;
    }

    html {
      min-width: 320px;
      background: var(--ds-color-surface-subtle);
    }

    body {
      margin: 0;
      color: var(--ds-color-text);
      background: var(--ds-color-surface-subtle);
      font-family: var(--ds-font-sans);
      font-size: var(--ds-font-size-body);
      line-height: var(--ds-line-height-body);
      -webkit-font-smoothing: antialiased;
    }

    button {
      font: inherit;
    }
    button:focus-visible {
      outline: 2px solid var(--ds-color-focus-ring);
      outline-offset: 3px;
    }

    .ng-projects-page {
      min-height: 100vh;
      padding: 72px 24px 46px;
    }

    .ng-projects-panel {
      width: min(1120px, 100%);
      margin: 0 auto;
    }

    .ng-projects-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 48px;
      margin-bottom: 42px;
    }

    .ng-projects-heading-wrap {
      max-width: 790px;
    }

    .ng-projects-kicker {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
      color: var(--ds-color-primary);
      font-family: var(--ds-font-mono);
      font-size: 10px;
      letter-spacing: 0.13em;
      text-transform: uppercase;
    }

    .ng-projects-kicker-line {
      width: 28px;
      height: 1px;
      background: var(--ds-color-primary);
    }

    .ng-projects-title {
      margin: 0;
      color: var(--ds-color-text);
      font-size: clamp(32px, 4vw, 49px);
      font-weight: 700;
      letter-spacing: -0.055em;
      line-height: 1.08;
    }

    .ng-projects-desc {
      max-width: 760px;
      margin: 18px 0 0;
      color: var(--ds-color-text-muted);
      font-size: 15px;
      line-height: 1.75;
    }

    .ng-projects-actions {
      display: flex;
      align-items: center;
      gap: 12px;
      flex: 0 0 auto;
      padding-bottom: 4px;
    }

    .ng-projects-action-label {
      color: var(--ds-color-text-subtle);
      font-family: var(--ds-font-mono);
      font-size: 10px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .ng-language-toggle {
      display: inline-flex;
      overflow: hidden;
      border: 1px solid var(--ds-color-border);
      border-radius: 7px;
      background: var(--ds-color-surface);
      padding: 3px;
      box-shadow: var(--ds-shadow-card);
    }

    .ng-language-toggle button {
      min-width: 38px;
      padding: 6px 8px;
      border: 0;
      border-radius: 4px;
      color: var(--ds-color-text-muted);
      background: transparent;
      font-family: var(--ds-font-mono);
      font-size: 10px;
      cursor: pointer;
      transition:
        background-color var(--ds-transition-interactive),
        color var(--ds-transition-interactive);
    }

    .ng-language-toggle button:hover {
      color: var(--ds-color-primary-hover);
    }
    .ng-language-toggle button.is-active {
      color: var(--ds-color-surface);
      background: var(--ds-color-primary);
    }

    .ng-projects-list {
      display: flex;
      flex-direction: column;
      gap: 17px;
    }

    .ng-project-card {
      position: relative;
      overflow: hidden;
      padding: 26px 28px 28px;
      border: 1px solid var(--ds-color-border);
      border-radius: var(--ds-radius-card);
      background: var(--ds-color-surface-raised);
      box-shadow: var(--ds-shadow-card);
      transition:
        border-color var(--ds-transition-interactive),
        box-shadow var(--ds-transition-interactive),
        transform var(--ds-transition-interactive);
    }

    .ng-project-card:hover {
      border-color: var(--ds-color-primary);
      box-shadow: var(--ds-shadow-hover);
      transform: translateY(-3px);
    }

    .ng-project-card-featured {
      border-color: var(--ds-color-primary);
    }

    .ng-project-card-bar {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: linear-gradient(
        90deg,
        var(--ds-color-primary),
        var(--ds-color-primary-hover) 42%,
        transparent 90%
      );
      opacity: 0.85;
    }

    .ng-project-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.65fr) minmax(280px, 0.85fr);
      gap: 52px;
    }

    .ng-project-main {
      min-width: 0;
    }

    .ng-project-meta-block {
      display: flex;
      align-items: flex-start;
      gap: 18px;
      margin-bottom: 19px;
    }

    .ng-project-index {
      flex: 0 0 auto;
      padding-top: 4px;
      color: var(--ds-color-primary);
      font-family: var(--ds-font-mono);
      font-size: 11px;
      letter-spacing: 0.06em;
    }

    .ng-project-title {
      margin: 0 0 7px;
      color: var(--ds-color-text);
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.045em;
      line-height: 1.2;
    }

    .ng-project-meta {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      color: var(--ds-color-text-muted);
      font-size: 12px;
      line-height: 1.4;
    }

    .ng-project-company {
      color: var(--ds-color-primary);
      font-weight: 700;
    }
    .ng-dot {
      color: var(--ds-color-text-subtle);
    }
    .ng-project-role {
      color: var(--ds-color-text-muted);
    }

    .ng-project-desc {
      max-width: 720px;
      margin: 0;
      color: var(--ds-color-text-muted);
      font-size: 14px;
      line-height: 1.78;
    }

    .ng-stack-column {
      align-self: stretch;
      padding: 2px 0 0 27px;
      border-left: 1px solid var(--ds-color-border-subtle);
    }

    .ng-stack-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
      color: var(--ds-color-text-subtle);
      font-family: var(--ds-font-mono);
      font-size: 10px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .ng-stack-count {
      color: var(--ds-color-primary);
    }

    .ng-stack-list {
      display: flex;
      flex-wrap: wrap;
      align-content: flex-start;
      gap: 7px;
    }

    .ng-stack-item {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-height: 30px;
      padding: 5px 9px 5px 7px;
      border: 1px solid var(--ds-color-chip-border);
      border-radius: 6px;
      background: var(--ds-color-chip-bg);
      color: var(--ds-color-chip-text);
      transition:
        background-color var(--ds-transition-interactive),
        border-color var(--ds-transition-interactive),
        color var(--ds-transition-interactive),
        transform var(--ds-transition-interactive);
    }

    .ng-stack-item:hover {
      border-color: var(--ds-color-primary);
      color: var(--ds-color-primary-hover);
      background: var(--ds-color-primary-subtle);
      transform: translateY(-1px);
    }

    .ng-stack-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--ds-color-primary);
      font-size: 13px;
      line-height: 1;
    }

    .ng-stack-label {
      font-size: 12px;
      font-weight: 600;
      line-height: 1.2;
    }

    .ng-projects-footer {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      margin-top: 27px;
      padding-top: 16px;
      border-top: 1px solid var(--ds-color-border);
      color: var(--ds-color-text-subtle);
      font-family: var(--ds-font-mono);
      font-size: 9px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    @media (max-width: 760px) {
      .ng-projects-page {
        padding: 44px 18px 32px;
      }
      .ng-projects-header {
        align-items: flex-start;
        flex-direction: column;
        gap: 24px;
        margin-bottom: 30px;
      }
      .ng-projects-actions {
        align-self: flex-end;
      }
      .ng-projects-desc {
        font-size: 14px;
      }
      .ng-project-card {
        padding: 23px 19px 21px;
      }
      .ng-project-grid {
        display: block;
      }
      .ng-stack-column {
        margin-top: 25px;
        padding: 21px 0 0;
        border-top: 1px solid var(--ds-color-border-subtle);
        border-left: 0;
      }
      .ng-project-title {
        font-size: 20px;
      }
      .ng-project-desc {
        font-size: 13px;
      }
    }

    @media (max-width: 420px) {
      .ng-projects-title {
        font-size: 31px;
      }
      .ng-projects-footer {
        align-items: flex-start;
        flex-direction: column;
        gap: 7px;
      }
      .ng-project-meta-block {
        gap: 12px;
      }
      .ng-project-index {
        font-size: 10px;
      }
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

  formatStackCount(count: number): string {
    return count < 10 ? `0${count}` : `${count}`;
  }
}
