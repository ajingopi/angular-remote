import {
  ApplicationRef,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideStore, Store } from '@ngrx/store';
import { ProjectsPanelComponent } from './app/components/projects-panel.component';
import { LOCALE_FEATURE_KEY, localeReducer, setLanguage } from './app/state/locale.store';
import { Language } from './app/state/projects.translations';

export interface AngularProjectsRemoteHandle {
  setLanguage: (lang: Language) => void;
  unmount: () => void;
}

export async function mountAngularProjectsRemote(
  container: HTMLElement,
  initialLang: Language = 'DE',
): Promise<AngularProjectsRemoteHandle> {
  container.replaceChildren();
  const hostElement = document.createElement('app-projects-panel');
  container.appendChild(hostElement);

  const appRef: ApplicationRef = await createApplication({
    providers: [
      provideBrowserGlobalErrorListeners(),
      provideZonelessChangeDetection(),
      provideAnimationsAsync(),
      provideStore({ [LOCALE_FEATURE_KEY]: localeReducer }),
    ],
  });

  const store = appRef.injector.get(Store);
  store.dispatch(setLanguage({ lang: initialLang }));

  const componentRef = appRef.bootstrap(ProjectsPanelComponent, hostElement);

  return {
    setLanguage: (lang: Language) => {
      store.dispatch(setLanguage({ lang }));
    },
    unmount: () => {
      componentRef.destroy();
      appRef.destroy();
      container.replaceChildren();
    },
  };
}
