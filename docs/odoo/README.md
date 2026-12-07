# Website forms → Odoo

| Document | For | Contents |
|---|---|---|
| **Dolmen-Forms-API-Guide.pdf** | the client (send this) | Complete guide in one file: API, every field, sample requests and JSON, errors, Odoo setup, Postman steps, going live, troubleshooting. Source: `Dolmen-Forms-API-Guide.html` |
| [WEBSITE-FORMS-API.md](WEBSITE-FORMS-API.md) | anyone testing the API | Endpoint, request fields, responses, errors, dry run, Postman |
| [ODOO-INTEGRATION.md](ODOO-INTEGRATION.md) | the Odoo team | Odoo webhook setup, code for each form, the JSON Odoo receives |
| `Dolmen-Forms-Odoo.postman_collection.json` | Postman | Ready-made requests for all three forms |
| `Dolmen-Local.postman_environment.json` / `Dolmen-Live.postman_environment.json` | Postman | Local or live server |
| `sample-cv.pdf` | Postman | Test CV for the career form |

**To send to the client:** this whole folder (`docs/odoo/`).

**To run the API locally:** see [dev/local-api/README.md](../../dev/local-api/README.md).
