export const MODE = import.meta.env.MODE;

export const DEVELOPMENT_ENV = MODE === 'development';
export const STAGING_ENV = MODE === 'staging';
export const PRODUCTION_ENV = MODE === 'production';
