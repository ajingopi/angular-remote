import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { selectProjectsContent } from '../state/locale.store';

@Component({
  selector: 'app-projects-panel',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects-panel" role="tabpanel" class="ng-projects-panel">
      <div class="ng-projects-header">
        <h2 class="ng-projects-title">{{ content().projectsTitle }}</h2>
        <p class="ng-projects-desc">{{ content().projectsDesc }}</p>
      </div>

      <div class="ng-projects-list">
        @for (project of content().projects; track project.title) {
          <mat-card appearance="outlined" class="ng-project-card">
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
                    <mat-icon class="ng-stack-icon" aria-hidden="true">arrow_right</mat-icon>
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
    .ng-projects-panel {
      margin-bottom: 1rem;
    }

    .ng-projects-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .ng-projects-title {
      font-size: clamp(1.875rem, 3vw, 2.25rem);
      font-weight: 700;
      margin: 0 0 1rem;
    }

    .ng-projects-desc {
      color: #475569;
      padding: 0 2rem;
      margin: 0 auto;
    }

    .ng-projects-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .ng-project-card {
      padding: 1.25rem;
      border-radius: 0.5rem;
    }

    .ng-project-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }

    @media (min-width: 768px) {
      .ng-project-grid {
        grid-template-columns: 2fr 1fr;
      }
    }

    .ng-project-meta-block {
      margin-bottom: 0.75rem;
    }

    .ng-project-title {
      font-size: 1.125rem;
      font-weight: 600;
      margin: 0 0 0.25rem;
      text-align: left;
    }

    .ng-project-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.75rem;
    }

    .ng-project-company {
      font-weight: 600;
    }

    .ng-dot,
    .ng-project-role {
      color: #64748b;
    }

    .ng-project-desc {
      font-size: 0.875rem;
      line-height: 1.625;
      margin: 0;
      text-align: left;
    }

    .ng-stack-list {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .ng-stack-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .ng-stack-icon {
      color: #2563eb;
      font-size: 1.125rem;
      width: 1.125rem;
      height: 1.125rem;
    }

    .ng-stack-label {
      font-size: 0.875rem;
      font-weight: 700;
    }
  `,
})
export class ProjectsPanelComponent {
  private readonly store = inject(Store);
  protected readonly content = this.store.selectSignal(selectProjectsContent);
}
