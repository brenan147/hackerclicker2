import { createClient } from '@base44/sdk';

const base44 = createClient({
  appId: "69ecd5592dbbf4cd36abe4b1",
  headers: {
    "api_key": "abc5aedc936c46058d3f9f7a979c1aff"
  }
});

export { base44 };