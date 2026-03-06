import type { Config } from 'jest';
import nextJest from 'next/jest.js';

const createJestConfig = nextJest({ dir: './' });

const config: Config = {
  testEnvironment: 'jest-environment-jsdom',

  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },

  // Tell ts-jest to use the test-specific tsconfig, which includes
  // jest-dom types — this silences the toBeInTheDocument TS error
  globals: {
    'ts-jest': {
      tsconfig: '<rootDir>/tsconfig.test.json',
    },
  },

  collectCoverageFrom: [
    'src/app/**/*.{ts,tsx}',
    '!src/app/**/*.module.css',
    '!src/app/layout.tsx',
    '!src/app/globals.css',
  ],

  testEnvironmentOptions: {
    customExportConditions: [''],
  },

  testMatch: [
    '**/?(*.)+(spec|test).[jt]s?(x)',
  ],
};

export default createJestConfig(config);