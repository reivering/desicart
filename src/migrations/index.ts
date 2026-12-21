import * as migration_20261221_214321_initial from './20261221_214321_initial';

export const migrations = [
  {
    up: migration_20261221_214321_initial.up,
    down: migration_20261221_214321_initial.down,
    name: '20261221_214321_initial'
  },
];
