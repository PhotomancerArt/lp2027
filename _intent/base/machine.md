# Machine

A Machine is a place where code runs and shares storage.

Code on one Machine can reach the rest of it directly

A Machine can be:

- A desktop computer
- A server or docker container
- An embedded device, built on a [board](../controller/controllers/firmware/board.md)
- A web browser profile, for one [origin](https://developer.mozilla.org/en-US/docs/Glossary/Origin)

## In a browser

A browser keep each origin separate: its tabs and workers can reach each other and share storage, and nothing outside the origin can.

So every [Studio](../studio/_studio.md) tab opened at the same address, in the same browser profile, is one Machine and shares one [Browser Backend](../backend/backends/browser.md).

A different browser, profile, or a private window, is a different Machine.
