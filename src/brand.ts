/**
 * Stage Flow branding for this fork of EasySchematic.
 *
 * EasySchematic is licensed under AGPL-3.0. Section 13 requires that people
 * who use this modified version over a network can get its source code, so
 * SOURCE_URL must point to the public repository of THIS fork. Set
 * VITE_SOURCE_URL at build time once the fork is published.
 */
export const BRAND_NAME = "Stage Flow Esquemas";
export const BRAND_SHORT = "Esquemas";
export const BRAND_TAGLINE = "Diagramas de fluxo de sinal de áudio e vídeo";

export const SOURCE_URL: string =
  import.meta.env?.VITE_SOURCE_URL ?? "https://github.com/Erickheba/stageflow-esquemas";

export const UPSTREAM_NAME = "EasySchematic";
export const UPSTREAM_URL = "https://github.com/duremovich/EasySchematic";
export const UPSTREAM_AUTHOR = "duremovich";

/** Link back to the Stage Flow platform (shown in the menu bar). */
export const PLATFORM_URL: string | undefined = import.meta.env?.VITE_PLATFORM_URL || undefined;

/**
 * Accounts, cloud save and sharing talk to EasySchematic's own servers
 * (api.easyschematic.live). Off by default so Stage Flow users don't create
 * accounts on a third-party service without knowing it.
 */
export const CLOUD_ENABLED: boolean = import.meta.env?.VITE_CLOUD_ENABLED === "true";
