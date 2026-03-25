import { Injectable, signal, computed } from '@angular/core';

export type SupportedLocale = 'en' | 'fr' | 'es' | 'ar';

type TranslationMap = Record<string, Record<string, string>>;

const TRANSLATIONS: TranslationMap = {
  en: {
    'nav.home':           'Home',
    'nav.tours':          'Tours',
    'nav.dashboard':      'Dashboard',
    'nav.logout':         'Log out',
    'auth.login':         'Sign in',
    'auth.register':      'Create account',
    'auth.email':         'Email address',
    'auth.password':      'Password',
    'auth.forgotPassword':'Forgot password?',
    'auth.noAccount':     "Don't have an account?",
    'auth.haveAccount':   'Already have an account?',
    'common.loading':     'Loading…',
    'common.error':       'Something went wrong.',
    'common.retry':       'Retry',
    'common.save':        'Save',
    'common.cancel':      'Cancel',
    'tour.featured':      'Featured Tours',
    'tour.explore':       'Explore Tours',
    'tour.duration':      'Duration',
    'tour.difficulty':    'Difficulty',
    'tour.price':         'Price',
  },
  fr: {
    'nav.home':           'Accueil',
    'nav.tours':          'Visites',
    'nav.dashboard':      'Tableau de bord',
    'nav.logout':         'Se déconnecter',
    'auth.login':         'Se connecter',
    'auth.register':      'Créer un compte',
    'auth.email':         'Adresse e-mail',
    'auth.password':      'Mot de passe',
    'auth.forgotPassword':'Mot de passe oublié\u00a0?',
    'auth.noAccount':     'Pas encore de compte\u00a0?',
    'auth.haveAccount':   'Vous avez déjà un compte\u00a0?',
    'common.loading':     'Chargement…',
    'common.error':       'Une erreur est survenue.',
    'common.retry':       'Réessayer',
    'common.save':        'Enregistrer',
    'common.cancel':      'Annuler',
    'tour.featured':      'Visites en vedette',
    'tour.explore':       'Explorer les visites',
    'tour.duration':      'Durée',
    'tour.difficulty':    'Difficulté',
    'tour.price':         'Prix',
  },
  es: {
    'nav.home':           'Inicio',
    'nav.tours':          'Tours',
    'nav.dashboard':      'Panel',
    'nav.logout':         'Cerrar sesión',
    'auth.login':         'Iniciar sesión',
    'auth.register':      'Crear cuenta',
    'auth.email':         'Correo electrónico',
    'auth.password':      'Contraseña',
    'auth.forgotPassword':'¿Olvidaste tu contraseña?',
    'auth.noAccount':     '¿No tienes cuenta?',
    'auth.haveAccount':   '¿Ya tienes una cuenta?',
    'common.loading':     'Cargando…',
    'common.error':       'Algo salió mal.',
    'common.retry':       'Reintentar',
    'common.save':        'Guardar',
    'common.cancel':      'Cancelar',
    'tour.featured':      'Tours Destacados',
    'tour.explore':       'Explorar Tours',
    'tour.duration':      'Duración',
    'tour.difficulty':    'Dificultad',
    'tour.price':         'Precio',
  },
};

const LOCALE_KEY = 'atg_locale';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  // ---- Signals ----
  readonly locale = signal<SupportedLocale>(this._loadLocale());

  // ---- Computed ----
  readonly isRtl = computed(() => this.locale() === 'ar');

  // ---- Methods ----
  t(key: string): string {
    const map = TRANSLATIONS[this.locale()] ?? TRANSLATIONS['en'];
    return map[key] ?? key;
  }

  setLocale(locale: SupportedLocale): void {
    localStorage.setItem(LOCALE_KEY, locale);
    this.locale.set(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir  = locale === 'ar' ? 'rtl' : 'ltr';
  }

  private _loadLocale(): SupportedLocale {
    const stored = localStorage.getItem(LOCALE_KEY) as SupportedLocale | null;
    if (stored && ['en', 'fr', 'es', 'ar'].includes(stored)) return stored;
    const browser = navigator.language.slice(0, 2) as SupportedLocale;
    if (['en', 'fr', 'es', 'ar'].includes(browser)) return browser;
    return 'en';
  }
}
