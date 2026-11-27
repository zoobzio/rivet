# integrations

The project's code fitted to a framework: what `apps/*` build on. A package
in [`packages/`](../packages) runs anywhere; a package here wires those into
one framework's way of doing things, so every app on that framework starts
from the same place.

| package               | what it is                                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------------- |
| [`@rivet/nuxt`](nuxt) | the Nuxt layer both apps extend, over [`@zoobzio/nuxt`](https://github.com/zoobzio/foundation) |

What belongs here is what every app on the framework would otherwise
repeat; what only one app needs stays in that app.
