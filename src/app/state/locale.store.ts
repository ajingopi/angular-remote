import {
  createAction,
  createFeatureSelector,
  createReducer,
  createSelector,
  on,
  props,
} from '@ngrx/store';
import { Language, PROJECTS_TRANSLATIONS } from './projects.translations';

export const LOCALE_FEATURE_KEY = 'locale';

export interface LocaleState {
  lang: Language;
}

export const initialLocaleState: LocaleState = {
  lang: 'DE',
};

export const setLanguage = createAction('[Host Bridge] Set Language', props<{ lang: Language }>());

export const localeReducer = createReducer(
  initialLocaleState,
  on(setLanguage, (state, { lang }) => (state.lang === lang ? state : { ...state, lang })),
);

export const selectLocaleState = createFeatureSelector<LocaleState>(LOCALE_FEATURE_KEY);
export const selectLanguage = createSelector(selectLocaleState, (state) => state.lang);
export const selectProjectsContent = createSelector(
  selectLanguage,
  (lang) => PROJECTS_TRANSLATIONS[lang],
);
