# T-shirt Value Chain EPCIS Map

An evidence-backed, machine-readable map of the actors, product states and EPCIS 2.0 events in a t-shirt value chain. The model covers primary and recycled fibre inputs, textile and garment production, distribution, consumer use, collection, reuse, recycling and terminal waste routes.

## Current prototype

- 18 actor/product-state nodes arranged on a tier-and-lane grid
- 19 logical connections represented by 25 EPCIS 2.0 events
- ObjectEvent, AggregationEvent, TransactionEvent and TransformationEvent examples
- Placeholder identifiers such as `GTIN-1`, `GLN-1` and `SSCC-1`
- English-first web interface with optional Turkish UI controls
- Automatic deployment as a static GitHub Pages site

## Live site

Open the deployed map at <https://gs1turkiye.github.io/EPCIS-on-tshirt-value-chain/>.

The previous fixed three-file serverless loader has been removed. A future general-purpose import feature would require a versioned input schema, validation and actionable error reporting.

## Repository structure

- `web/` — static interactive grid interface
- `data/` — map nodes, logical edges, placeholder identifiers and EPCIS document
- `examples/` — focused EPCIS JSON-LD examples
- `research/` — paper selection, actor taxonomy, evidence matrix, gaps and validation report
- `sources/GS1/INDEX.md` — indexed official GS1 resources and their use in the project
- `AGENTS.md` — project scope, modelling rules and acceptance criteria

## Data model

A node represents:

`actor + role + facility/location + product/service state + lifecycle stage + tier`

Connections are EPCIS events rather than generic graph edges. Multi-input and multi-output transformations remain single semantic events and can be rendered as hyperedges.

## Validation status

`data/tshirt-lifecycle.jsonld` has been validated against the official GS1 EPCIS 2.0.1 JSON Schema. See `research/validation-report.md` for the validation result and the documented SHACL compatibility gap.

## Source documents

Academic PDFs and locally supplied standards are intentionally excluded from Git because their redistribution terms may differ. Their citations, evidence records and GS1 source index remain in the repository. Add locally held documents only after confirming redistribution permission.

## License

No open-source license has been selected yet. Until a license is added, copyright remains with the respective contributors and no reuse permission is implied.
