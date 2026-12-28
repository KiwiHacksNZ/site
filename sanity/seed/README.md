# Event seed data

The past KiwiHacks events that were hardcoded on `/events` before it moved to
Sanity. Import them once (needs `npx sanity login` or `SANITY_IMPORT_TOKEN`):

```bash
cd sanity/seed
sed "s#__DIR__#$PWD#g" events.ndjson | npx sanity dataset import - -p "$PUBLIC_SANITY_PROJECT_ID" -d production --replace
```

The IDs are fixed, so running it again replaces those four events instead of
duplicating them, and overwrites any edits made to them in Studio.

The dates come from each event's own site: nova.kiwihacks.org,
daydream.hackclub.com/auckland and scrapyard.hackclub.com/auckland.

Once imported, this folder can be deleted.
