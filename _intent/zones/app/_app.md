# App zone

The app zone holds code that runs on desktops and mobile devices by a user of the software.

Code run by authors lives in the [dev zone](../dev/_dev.md).

It includes:

- User-facing CLI
- Web apps
- Mobile apps

## Rules

### Local first

The app is [local-first](https://www.inkandswitch.com/essay/local-first/): a user's work lives on their own device, and the app is fully functional with no cloud and no internet connection, with no sign-up or setup before first use.

The cloud zone's [rules](../cloud/_cloud.md#rules) describe what the cloud adds and how sync behaves.

### Mobile first

Phones are a primary target: small screens, touch input, limited memory, and unreliable networks.

### Browser UI

The app's UI is browser-based, including inside a mobile or desktop harness, and so runs in a browser sandbox.

Any access to system resources goes through browser APIs, our simulation/test shims, or custom app harnesses that provide the functionality.

### Background sync

Bad network conditions do not affect the local user experience of the app where possible.

Changes are synced in the background, and loss of connection is handled gracefully and is non-disruptive.

Queuing, change identification, merging, conflicts and related issues are handled.

This is tested as the cloud zone's [Unreliable network](../cloud/_cloud.md#unreliable-network) rule describes.
