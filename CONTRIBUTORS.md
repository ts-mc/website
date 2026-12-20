# Contributors and configuration

## Contributors

Git history currently credits these contributors:

- `mihaiu`
- `talhamolla777`
- `ro-mihaiu`

## Environment variable graph

This project does not read environment variables. Site content and settings are
maintained in the source files and data under `src/`.

```mermaid
flowchart TD
  A[No environment variables] --> B[Next.js app]
  B --> C[Site routes and pages]
  B --> D[Farm, news, log, and wiki data]
```

The graph covers runtime environment variables (`process.env` and
`import.meta.env`), not ordinary local variables or every property in the farm
and content data. There are no variables to configure in `.env.local`.
