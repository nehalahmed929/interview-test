import '@testing-library/jest-dom';

import { TextEncoder, TextDecoder } from 'util';

// @ts-expect-error — Node util.TextEncoder has ArrayBufferLike type mismatch
global.TextEncoder = TextEncoder;
// @ts-expect-error — TextDecoder type mismatch between node and lib.dom
global.TextDecoder = TextDecoder;

// localStorage mock
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    }
  };
})();

// @ts-expect-error — Assigning to global
global.localStorage = localStorageMock;

// Mock next/server to provide Response and Request
jest.mock('next/server', () => ({
  NextRequest: class {
    method: string;
    headers: any;
    private _body?: any;

    constructor(url: string, init?: any) {
      this.method = init?.method || 'GET';
      this._body = init?.body;
      this.headers = {
        get: (key: string) => {
          if (init?.headers && key in init.headers) {
            return init.headers[key];
          }
          return null;
        }
      };
    }

    async json() {
      if (typeof this._body === 'string') {
        return JSON.parse(this._body);
      }
      return this._body;
    }
  },

  NextResponse: {
    json: (body: any, init?: any) => ({
      status: init?.status || 200,
      body,
      async json() {
        return this.body;
      }
    })
  }
}));
