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

const materialIconsStylesheetId = 'angular-remote-material-icons';
const materialIconsStylesheetUrl = 'https://fonts.googleapis.com/icon?family=Material+Icons';
let materialIconsStylesheetPromise: Promise<void> | undefined;

export interface AngularProjectsRemoteHandle {
  setLanguage: (lang: Language) => void;
  unmount: () => void;
}

function ensureMaterialIconsStylesheet(): Promise<void> {
  if (!materialIconsStylesheetPromise) {
    materialIconsStylesheetPromise = new Promise<void>((resolve, reject) => {
      const stylesheet = document.createElement('link');
      stylesheet.id = materialIconsStylesheetId;
      stylesheet.rel = 'stylesheet';
      stylesheet.href = materialIconsStylesheetUrl;
      stylesheet.addEventListener('load', () => resolve(), { once: true });
      stylesheet.addEventListener(
        'error',
        () => reject(new Error('Failed to load the Material Icons stylesheet')),
        { once: true },
      );
      document.head.appendChild(stylesheet);
    }).then(async () => {
      const loadedFonts = await document.fonts.load('16px "Material Icons"', 'arrow_right');
      if (loadedFonts.length === 0) {
        throw new Error('Material Icons font did not load');
      }
    });
  }
  return materialIconsStylesheetPromise;
}

export async function mountAngularProjectsRemote(
  container: HTMLElement,
  initialLang: Language = 'DE',
): Promise<AngularProjectsRemoteHandle> {
  container.replaceChildren();
  await ensureMaterialIconsStylesheet();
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
  const shadowRoot = hostElement.shadowRoot;
  if (!shadowRoot) {
    componentRef.destroy();
    appRef.destroy();
    throw new Error('Angular projects panel did not create its Shadow DOM root');
  }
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
