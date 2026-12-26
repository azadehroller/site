/** Limits and defaults for Open Positions. Used by the block and by the Studio schema. */
export const OPEN_POSITIONS_LIMITS = { tabsMax: 8, labelMax: 30, jobsMin: 1, jobsMax: 50 } as const;

export const OPEN_POSITIONS_DEFAULTS = { boardToken: 'roller', jobsPerTab: 6 } as const;

/** The board name in a Greenhouse address: job-boards.greenhouse.io/<board>. */
export const GREENHOUSE_BOARD_PATTERN = /^[a-z0-9]+$/;
