# Changelog

## [16.7.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.7.0...v16.7.1) (2026-12-30)


### Bug Fixes

* **mcp:** stop pointing the execute parameter hint at search_docs ([a19576e](https://github.com/conductor-is/quickbooks-desktop-node/commit/a19576ef80c1857730f4d8f874ed019f94b6bcdb))

## [16.7.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.6.0...v16.7.0) (2026-12-30)


### Features

* **api:** state and return the order of lines and line groups ([b560996](https://github.com/conductor-is/quickbooks-desktop-node/commit/b5609968a7e958f649c001dfb1962c5bebf1db2c))


### Bug Fixes

* **api:** correct the texts on what an update's line arrays remove ([c32a477](https://github.com/conductor-is/quickbooks-desktop-node/commit/c32a477f175640940949034f5ffcae42ff81c346))


### Chores

* **api:** update documented OpenAPI spec for download ([88e37f5](https://github.com/conductor-is/quickbooks-desktop-node/commit/88e37f514c895830c4f883b62f6ec3bd52838958))
* **api:** update documented OpenAPI spec for download ([d13406a](https://github.com/conductor-is/quickbooks-desktop-node/commit/d13406a123efb62185fcac9cb22ed5033a627f38))

## [16.6.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.5.0...v16.6.0) (2026-12-28)


### Features

* **api:** count records through the passthrough endpoint ([6df5cc1](https://github.com/conductor-is/quickbooks-desktop-node/commit/6df5cc1e4334641389544a35f9b99652643938c8))
* **api:** limit the length of an end-user's text fields ([6929808](https://github.com/conductor-is/quickbooks-desktop-node/commit/69298083ec7ded8f0fb7855c3f7cb8f2bd94535e))


### Bug Fixes

* **api:** require firstName on additional contacts in updates ([6df5cc1](https://github.com/conductor-is/quickbooks-desktop-node/commit/6df5cc1e4334641389544a35f9b99652643938c8))
* **mcp-server:** run code without proxy or name resolver variables ([1a843df](https://github.com/conductor-is/quickbooks-desktop-node/commit/1a843df72d952a407f0f0ab1bc288505ad888a4f))


### Chores

* **api:** update documented OpenAPI spec for download ([62583c7](https://github.com/conductor-is/quickbooks-desktop-node/commit/62583c7e8aa2d81b7cb427884b3e5f7a385bb107))
* **api:** update documented OpenAPI spec for download ([0b6d920](https://github.com/conductor-is/quickbooks-desktop-node/commit/0b6d920a7d2e87e393118f6789c733acc5cb2160))

## [16.5.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.4.1...v16.5.0) (2026-12-27)


### Features

* **api:** count the records that match a list's filters ([6dc1464](https://github.com/conductor-is/quickbooks-desktop-node/commit/6dc1464a261dcd728423843c2bb529576534f39a))


### Chores

* **api:** update documented OpenAPI spec for download ([b1671f7](https://github.com/conductor-is/quickbooks-desktop-node/commit/b1671f7194e5e872a90a1a59fb0e66e7008f16cf))
* **api:** update documented OpenAPI spec for download ([73e60de](https://github.com/conductor-is/quickbooks-desktop-node/commit/73e60de98ada34716ee7cf279a86267180f46614))
* **api:** update documented OpenAPI spec for download ([a47f151](https://github.com/conductor-is/quickbooks-desktop-node/commit/a47f15186d78a40e969c9d07a28dc76a1e7b9ab1))


### Documentation

* **qbd:** bold every NOTE and IMPORTANT prefix the same way ([6033b8d](https://github.com/conductor-is/quickbooks-desktop-node/commit/6033b8dfb5d9e9f759ce39be7d1d16f0b9239a5a))
* **qbd:** complete the early payment sentence on discount items ([71879ae](https://github.com/conductor-is/quickbooks-desktop-node/commit/71879ae92d6cba29d539cf8a801a06a409254399))

## [16.4.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.4.0...v16.4.1) (2026-12-25)


### Bug Fixes

* **api:** name balance in the vendor total-balance filter docs ([6246d3f](https://github.com/conductor-is/quickbooks-desktop-node/commit/6246d3f8fc374b6d8fc0ee202db62aeeb9f7cb50))
* **api:** remove mail from customer preferredDeliveryMethod inputs ([b24c5a7](https://github.com/conductor-is/quickbooks-desktop-node/commit/b24c5a75d62ab47d17436174f52168f6c303f50d))
* **mcp-server:** install patched Node.js 24.24.0 in the Docker image ([b82a12e](https://github.com/conductor-is/quickbooks-desktop-node/commit/b82a12e7bbcc9e4b72a12dc502498436b99fea9d))
* **mcp-server:** leave npm out of the Docker image ([6a735cf](https://github.com/conductor-is/quickbooks-desktop-node/commit/6a735cfc7caa07b4b7b21a39765fd4db1f61f9a7))
* **mcp-server:** limit code worker reads to its folder and node_modules ([f109b1b](https://github.com/conductor-is/quickbooks-desktop-node/commit/f109b1b1641ef26ece19ad892754444a88fe0698))
* **mcp-server:** run code with empty web storage and disk-only modules ([414ec3f](https://github.com/conductor-is/quickbooks-desktop-node/commit/414ec3f86979b46403afcb6f4f1b7e666b081051))
* **mcp-server:** upgrade OpenSSL, zlib, and musl in the Docker image ([a0230a1](https://github.com/conductor-is/quickbooks-desktop-node/commit/a0230a18db8d9b516093a22e3e3fb8ac7f5d38ba))


### Chores

* **api:** update documented OpenAPI spec for download ([53eb2d0](https://github.com/conductor-is/quickbooks-desktop-node/commit/53eb2d0782861e2fa4031ab01335e9309875e6d2))
* **api:** update documented OpenAPI spec for download ([4c169e1](https://github.com/conductor-is/quickbooks-desktop-node/commit/4c169e17fd0eb9bc0a10441f111e4d9d16e70954))

## [16.4.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.3.5...v16.4.0) (2026-12-14)


### Features

* **api:** return Markdown error messages when a request asks ([26c39d0](https://github.com/conductor-is/quickbooks-desktop-node/commit/26c39d054b1dcee375fd54df9514a7132407c26e))


### Chores

* **api:** update documented OpenAPI spec for download ([3f7f0b0](https://github.com/conductor-is/quickbooks-desktop-node/commit/3f7f0b0278068117d0a0572993d0bb87f3ce1569))

## [16.3.5](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.3.4...v16.3.5) (2026-12-03)


### Bug Fixes

* **qbd:** handle discount items without accounts ([5700ad2](https://github.com/conductor-is/quickbooks-desktop-node/commit/5700ad2131730ff524af5797bcb5c0ffdd4a5a4e))


### Chores

* **api:** update documented OpenAPI spec for download ([318f19a](https://github.com/conductor-is/quickbooks-desktop-node/commit/318f19a684c0f22f73a7fb8edb33a211d0db6415))

## [16.3.4](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.3.3...v16.3.4) (2026-11-29)


### Bug Fixes

* **api:** give the deposit payment refusal its own code and safer advice ([d86c84a](https://github.com/conductor-is/quickbooks-desktop-node/commit/d86c84a4bd738cdee6eb1c890d761d2321e729b9))
* **api:** refuse a deposit update that adds a payment beside kept lines ([86f967f](https://github.com/conductor-is/quickbooks-desktop-node/commit/86f967f4ed896fe6d5149fa28f3761131d231e40))
* **api:** stop refusing a deposit update that adds a payment line ([99431a9](https://github.com/conductor-is/quickbooks-desktop-node/commit/99431a9357a0c4390fc17a7273cce4839199b9ae))


### Chores

* **api:** update documented OpenAPI spec for download ([9a59799](https://github.com/conductor-is/quickbooks-desktop-node/commit/9a597991acdcde53297085e7678175c3f421a2d1))
* **api:** update documented OpenAPI spec for download ([aa25e18](https://github.com/conductor-is/quickbooks-desktop-node/commit/aa25e18ae0d80cf6a67da6127e92db29fab0e7d6))
* **api:** update documented OpenAPI spec for download ([201dda7](https://github.com/conductor-is/quickbooks-desktop-node/commit/201dda7818abf9ca50b402170e5e791decb1fbda))

## [16.3.3](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.3.2...v16.3.3) (2026-11-28)


### Chores

* **api:** update documented OpenAPI spec for download ([da040f6](https://github.com/conductor-is/quickbooks-desktop-node/commit/da040f6f0c6a17537efc2ac01719e0b8628a873e))


### Documentation

* **api:** deprecate error.userFacingMessage in favor of error.message ([aa64f73](https://github.com/conductor-is/quickbooks-desktop-node/commit/aa64f7389287e4219ae932b16d6031e2e7b19a76))

## [16.3.2](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.3.1...v16.3.2) (2026-11-28)


### Bug Fixes

* **api:** accept more than 50 alternate shipping addresses per request ([266f66f](https://github.com/conductor-is/quickbooks-desktop-node/commit/266f66fd798065619b6d320aeabdf5774c6372e4))
* **api:** enforce QuickBooks count limits on three array fields ([d7905fe](https://github.com/conductor-is/quickbooks-desktop-node/commit/d7905fec3959649fb21441192565aac80bfa48d0))
* **api:** remove the sales-tax payment check void endpoint ([266f66f](https://github.com/conductor-is/quickbooks-desktop-node/commit/266f66fd798065619b6d320aeabdf5774c6372e4))


### Chores

* **api:** update documented OpenAPI spec for download ([e90dec7](https://github.com/conductor-is/quickbooks-desktop-node/commit/e90dec704e89129eb4712322980767bdead6dd2f))
* **api:** update documented OpenAPI spec for download ([d3e8cf4](https://github.com/conductor-is/quickbooks-desktop-node/commit/d3e8cf480c036e33b243cceb5656948593888ec2))

## [16.3.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.3.0...v16.3.1) (2026-11-23)


### Bug Fixes

* **api:** require customFields where set-custom-fields takes no lines ([7e7ddb9](https://github.com/conductor-is/quickbooks-desktop-node/commit/7e7ddb94a9651bc978a619a7f7e3bc2ff4e1a908))
* **api:** word multi-field rules the same way in errors and docs ([a06ccbb](https://github.com/conductor-is/quickbooks-desktop-node/commit/a06ccbb3f49d9b39b89fb34ed0e9faa569549f25))


### Chores

* **api:** update documented OpenAPI spec for download ([efccb59](https://github.com/conductor-is/quickbooks-desktop-node/commit/efccb59d61bd3bd72775bddbce9d912dbed7bdc4))
* **api:** update documented OpenAPI spec for download ([48e160c](https://github.com/conductor-is/quickbooks-desktop-node/commit/48e160c96920b8a10d3e7d4bd276c0d8cbe989fe))
* **api:** update documented OpenAPI spec for download ([e7a9b60](https://github.com/conductor-is/quickbooks-desktop-node/commit/e7a9b6009b5359a266fcb49a720f0134b6e23540))
* **api:** use one order for a resource's operations ([bad3984](https://github.com/conductor-is/quickbooks-desktop-node/commit/bad3984fd32019dc03d3fff9824fb8ef8cdc8035))


### Documentation

* **mcp:** describe the HTTP server as the private code runner ([33a47a9](https://github.com/conductor-is/quickbooks-desktop-node/commit/33a47a9a7d6d817a56d0b8e3c5251da437fd1e4a))


### Refactors

* **mcp:** remove CONDUCTOR_MCP_RESOURCE_URL and code.mcp references ([ef12b60](https://github.com/conductor-is/quickbooks-desktop-node/commit/ef12b60e8341a0e7f0ea28a4a3a8a5a66f7415f1))

## [16.3.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.2.0...v16.3.0) (2026-11-23)


### Features

* **api:** choose whose custom fields list and retrieve return ([ed12c1e](https://github.com/conductor-is/quickbooks-desktop-node/commit/ed12c1e4b27568b860abfc5fcceffee2747b13c2))
* **api:** set custom field values on records and their lines ([45422c6](https://github.com/conductor-is/quickbooks-desktop-node/commit/45422c6454e67a4e888f4382651e5cfa9eabbf18))


### Bug Fixes

* **api:** refuse over-long public custom field values on create ([51689e0](https://github.com/conductor-is/quickbooks-desktop-node/commit/51689e0dff4c269d9dc3c5f8faad4377199e8d8f))


### Chores

* **api:** update documented OpenAPI spec for download ([2037171](https://github.com/conductor-is/quickbooks-desktop-node/commit/2037171404f16bea1d1c3878f9033f61498b54c4))
* **api:** update documented OpenAPI spec for download ([d217ea6](https://github.com/conductor-is/quickbooks-desktop-node/commit/d217ea6d09e98040e01ed19e92f47444f300d8b1))
* **api:** update documented OpenAPI spec for download ([8f1625a](https://github.com/conductor-is/quickbooks-desktop-node/commit/8f1625a1c11d8fa24e536544d53d3c7633d3d752))

## [16.2.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.1.4...v16.2.0) (2026-11-23)


### Features

* **api:** manage custom field definitions ([b3f663f](https://github.com/conductor-is/quickbooks-desktop-node/commit/b3f663f827151123901440f6599fcacee8c06ed3))


### Chores

* **api:** update documented OpenAPI spec for download ([7d966aa](https://github.com/conductor-is/quickbooks-desktop-node/commit/7d966aa42845182165f06ab831e3572cff4e0a52))

## [16.1.4](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.1.3...v16.1.4) (2026-11-19)


### Bug Fixes

* **qbd:** handle estimates without a customer ([357ce35](https://github.com/conductor-is/quickbooks-desktop-node/commit/357ce3525349fb2dd5833815d7c20712d4dd47dd))
* **qbd:** refuse an estimate returned without its customer ([10da78e](https://github.com/conductor-is/quickbooks-desktop-node/commit/10da78e8f2879d2b6b4b543843bd4c1146e476f3))
* **qbd:** refuse responses that drop a record's customer or entity ([fe06013](https://github.com/conductor-is/quickbooks-desktop-node/commit/fe060138680f9fb0ef7c999dbd04bd4c48295257))


### Chores

* **api:** update documented OpenAPI spec for download ([7d23c10](https://github.com/conductor-is/quickbooks-desktop-node/commit/7d23c10329e1473fd31bc328838440f74015886a))
* **api:** update documented OpenAPI spec for download ([0dffe2d](https://github.com/conductor-is/quickbooks-desktop-node/commit/0dffe2d375c554c635d44e4eec1e28565842efba))
* **api:** update documented OpenAPI spec for download ([6f8ad52](https://github.com/conductor-is/quickbooks-desktop-node/commit/6f8ad52bd49790b80229253d3575134d3c12c8fd))

## [16.1.3](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.1.2...v16.1.3) (2026-11-17)


### Bug Fixes

* **api:** say an update keeps the address fields it omits ([f79d571](https://github.com/conductor-is/quickbooks-desktop-node/commit/f79d571a3ff619a2d1e6edcb1b39a58e5309918a))


### Chores

* **api:** update documented OpenAPI spec for download ([cbdca5b](https://github.com/conductor-is/quickbooks-desktop-node/commit/cbdca5b5118e883c744ccf5f540eac40f5280be4))

## [16.1.2](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.1.1...v16.1.2) (2026-11-16)


### Bug Fixes

* **api:** describe name filters as matching the full name ([17b590a](https://github.com/conductor-is/quickbooks-desktop-node/commit/17b590a87a23da32373c119091c09d96a0c49eef))
* **api:** describe name filters as matching the full name ([61d1708](https://github.com/conductor-is/quickbooks-desktop-node/commit/61d1708d842ccaf54bee167303697cd941bb19ca))


### Chores

* **api:** update documented OpenAPI spec for download ([d073bc7](https://github.com/conductor-is/quickbooks-desktop-node/commit/d073bc7d1e5b0e9d5916dc9501613fe176833013))
* **api:** update documented OpenAPI spec for download ([e5d7902](https://github.com/conductor-is/quickbooks-desktop-node/commit/e5d79024448ac9d9479342a7e1ce869d9766927a))

## [16.1.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.1.0...v16.1.1) (2026-11-16)


### Bug Fixes

* **mcp:** make the execute parameter hint right on every server ([633f010](https://github.com/conductor-is/quickbooks-desktop-node/commit/633f010eeaee55b43f3bb8b460f72756316e573c))
* **mcp:** point the execute parameter hint at describe_operation ([472a28d](https://github.com/conductor-is/quickbooks-desktop-node/commit/472a28defd5cd73500c8a751236b530175bb72f7))

## [16.1.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v16.0.0...v16.1.0) (2026-11-16)


### Features

* **api:** add hasMore and remainingCount to list pages ([69e42f0](https://github.com/conductor-is/quickbooks-desktop-node/commit/69e42f0331eff065342cde9180a143ad8fe7a227))
* **mcp:** name the MCP client in the bridge's User-Agent ([c5b2c3e](https://github.com/conductor-is/quickbooks-desktop-node/commit/c5b2c3ebae1edfc7d8f56022924050ab35f75c9e))


### Bug Fixes

* **mcp:** close the request an MCP client cancels through the bridge ([80f39c4](https://github.com/conductor-is/quickbooks-desktop-node/commit/80f39c41098d83725f0c907d2cf3a51c4cf814b2))


### Chores

* **mcp:** remove the code execution env overrides ([eb4261d](https://github.com/conductor-is/quickbooks-desktop-node/commit/eb4261d4fd703fdc1f00c9d56e9bd53e92586792))

## [16.0.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v15.2.0...v16.0.0) (2026-11-16)


### ⚠ BREAKING CHANGES

* **api:** list payroll wage items and templates without a cursor

### Bug Fixes

* **api:** list payroll wage items and templates without a cursor ([1a50595](https://github.com/conductor-is/quickbooks-desktop-node/commit/1a505954a92931cb1a7d48e19aa5e4b2fdaf1dac))


### Chores

* **api:** update documented OpenAPI spec for download ([99ffbca](https://github.com/conductor-is/quickbooks-desktop-node/commit/99ffbca5fd9e2316ed9a0478c5ca6dc19cdb79b7))

## [15.2.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v15.1.0...v15.2.0) (2026-11-15)


### Features

* **qbd:** keep a pagination cursor usable for 20 seconds ([9d390c6](https://github.com/conductor-is/quickbooks-desktop-node/commit/9d390c6c9d56c579c1b66b28f6d3e37c12e2a19a))


### Chores

* **api:** update documented OpenAPI spec for download ([dcfb611](https://github.com/conductor-is/quickbooks-desktop-node/commit/dcfb6115b1b61f0969703fe96198c2dbbdc0de58))
* **api:** update documented OpenAPI spec for download ([23c48a0](https://github.com/conductor-is/quickbooks-desktop-node/commit/23c48a0d5e1a0c779c74c20abf18a9b1bf72651b))

## [15.1.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v15.0.1...v15.1.0) (2026-11-12)


### Features

* **mcp:** make the OAuth resource URL configurable ([602befe](https://github.com/conductor-is/quickbooks-desktop-node/commit/602befe6b17d8d331eb7f7fdd888f9ad9647a999))


### Bug Fixes

* **mcp-server:** Deno 2.9.8 base image and patched nodejs ([496d1fa](https://github.com/conductor-is/quickbooks-desktop-node/commit/496d1fa8d98efdef9285861dc1c8bbfcc375dafc))
* **mcp:** log and memoize a rejected resource URL, document the variable ([d49732d](https://github.com/conductor-is/quickbooks-desktop-node/commit/d49732d2297fda8dd6025fe56641d47897454826))
* **qbd:** handle sales representatives without an entity ([3dddec0](https://github.com/conductor-is/quickbooks-desktop-node/commit/3dddec073a9eddb969f889df805f21d7e76408d3))


### Chores

* **api:** update documented OpenAPI spec for download ([f5c53d4](https://github.com/conductor-is/quickbooks-desktop-node/commit/f5c53d424363c7e5348237f00fb5be8bcb45891f))

## [15.0.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v15.0.0...v15.0.1) (2026-11-08)


### Documentation

* **readme:** describe the hosted MCP server ([170f33c](https://github.com/conductor-is/quickbooks-desktop-node/commit/170f33cd2afa71eac7c235f3ff6096d925a25e4a))

## [15.0.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.24.4...v15.0.0) (2026-11-06)


### ⚠ BREAKING CHANGES

* **api:** replace itemIds with itemId when listing price levels

### Features

* **mcp:** add the read-only connector URL for sign-in clients ([8e6aa7b](https://github.com/conductor-is/quickbooks-desktop-node/commit/8e6aa7bdda52f68bffa8be58d32f97d07af1b9ef))
* **mcp:** require a credential and serve protected resource metadata ([37e20cf](https://github.com/conductor-is/quickbooks-desktop-node/commit/37e20cf1b4b6490149d44c7819da9e7ce97dec5a))
* **mcp:** serve the root resource at /mcp for Copilot Studio ([1d6dd0c](https://github.com/conductor-is/quickbooks-desktop-node/commit/1d6dd0c16782149bcaef5969b302a0f3187de298))
* **mcp:** stop abandoned executes, trace each call, explain API errors ([82a82d3](https://github.com/conductor-is/quickbooks-desktop-node/commit/82a82d3a2fc2aeef5d6d5baeaec73f840c92860e))


### Bug Fixes

* **api:** replace itemIds with itemId when listing price levels ([eeeaa24](https://github.com/conductor-is/quickbooks-desktop-node/commit/eeeaa242b29eb17499288a73a387aef637b771f0))
* **mcp:** address the code review of the /mcp alias ([2120c0b](https://github.com/conductor-is/quickbooks-desktop-node/commit/2120c0bba718fbe33a10d7b6c43ff6aee92105aa))
* **mcp:** address the review of the execute patches ([b65f24a](https://github.com/conductor-is/quickbooks-desktop-node/commit/b65f24a235c7c61edfe64363aa52c6b9421fff5f))
* **mcp:** cache valid key checks and tighten the OAuth gate ([50bab9e](https://github.com/conductor-is/quickbooks-desktop-node/commit/50bab9e3476c47bf3a5ef29d93f48537d63f4a01))
* **mcp:** correct the instructions and add request pacing rules ([2b8c6b1](https://github.com/conductor-is/quickbooks-desktop-node/commit/2b8c6b118b8d4b64489e9e5a83725853e4a64d88))
* **mcp:** keep client blocked_methods on read-only and log probe causes ([25313fc](https://github.com/conductor-is/quickbooks-desktop-node/commit/25313fcee986442288ec5d1fa3c4c4238ef78224))
* **mcp:** keep client narrowing on read-only and refuse bad patterns ([b5e3986](https://github.com/conductor-is/quickbooks-desktop-node/commit/b5e398697c8ff84cd11e195759344a22c29859be))
* **mcp:** let Grok list tools and re-prompt sign-in on bad keys ([ed8fd48](https://github.com/conductor-is/quickbooks-desktop-node/commit/ed8fd482e06883ae520605dafcbf4033a22f0a22))
* **mcp:** log a shared key check under each session ([35dcc54](https://github.com/conductor-is/quickbooks-desktop-node/commit/35dcc549402ed4db31fe9990dc94ce11918aafa6))
* **mcp:** log the generated session id on OAuth gate rejections ([4aa8856](https://github.com/conductor-is/quickbooks-desktop-node/commit/4aa885643d69d253317f48fcbecef61a629e4fe5))
* **mcp:** revise paging, lookup, and health check rules from audit ([cb515ed](https://github.com/conductor-is/quickbooks-desktop-node/commit/cb515ed67f56241d90129641ff45598d030b28dc))
* **mcp:** say to await each request, in any language ([a428fa6](https://github.com/conductor-is/quickbooks-desktop-node/commit/a428fa6700f5d923edcda06e65e848f5e4fb15c0))
* **mcp:** say what to do in the sign-in errors ([c23b4b9](https://github.com/conductor-is/quickbooks-desktop-node/commit/c23b4b95abd9278fe68f27ea479e53e379582389))
* **mcp:** send a credential on the verify.sh post-timeout tools/list probe ([0f65009](https://github.com/conductor-is/quickbooks-desktop-node/commit/0f65009e9a8194e299c520b0851fd2553f960a9f))
* **mcp:** share in-flight key checks and treat a 2xx probe as unknown ([6c11a9a](https://github.com/conductor-is/quickbooks-desktop-node/commit/6c11a9aa2b3a0625f1f1f0c5c06a6f8ae0d932ef))
* **qbd:** explain error 3270 and require a credit card account type ([262895e](https://github.com/conductor-is/quickbooks-desktop-node/commit/262895e21e882092c28bd39455b2a0b74c2bacf9))


### Reverts

* **mcp:** drop the Grok keyless-discovery exception ([e7b1f24](https://github.com/conductor-is/quickbooks-desktop-node/commit/e7b1f24ed06d94a9523875e688d5502537063f53))


### Chores

* **api:** update documented OpenAPI spec for download ([c5a188c](https://github.com/conductor-is/quickbooks-desktop-node/commit/c5a188c329f6ed93a4dae23d5da5f11d7b65a170))
* **api:** update documented OpenAPI spec for download ([39c5487](https://github.com/conductor-is/quickbooks-desktop-node/commit/39c5487d713b24fec77b5ab4972f66d75e3908e0))
* **mcp:** drop the two execute kill switches ([8ad47c8](https://github.com/conductor-is/quickbooks-desktop-node/commit/8ad47c8cbc799cfbe63a3937e8d01ac68c83e2c4))
* **mcp:** shorten the dead-key 401 message and README wording ([e99920c](https://github.com/conductor-is/quickbooks-desktop-node/commit/e99920cdfb09e6603818599101ac90b58aed3dd2))
* **mcp:** update verify.sh and deploy notes for the OAuth gate ([3cda147](https://github.com/conductor-is/quickbooks-desktop-node/commit/3cda1476c0071e2df626161cd3812c734d5df669))
* **mcp:** verify.sh probes and deploy notes for the read-only URL ([6aaadc3](https://github.com/conductor-is/quickbooks-desktop-node/commit/6aaadc3be674262dfa414f695abc87b4502c13d4))


### Documentation

* **mcp:** correct the stuck Claude connector note in DEPLOYS.md ([84b435e](https://github.com/conductor-is/quickbooks-desktop-node/commit/84b435ec7c349938dba4355c102cc4694bf3c502))
* **mcp:** drop references to the deleted conductor plan document ([fe2e6fb](https://github.com/conductor-is/quickbooks-desktop-node/commit/fe2e6fbed78d63782496146cddffbac27b3e978d))
* **mcp:** group Claude Code with the sign-in clients in the README ([da06775](https://github.com/conductor-is/quickbooks-desktop-node/commit/da06775b149ca20f9a92a416a174ad26565b706c))
* **mcp:** keep the dashboard-first deploy order for the read-only URL ([2a2c7f3](https://github.com/conductor-is/quickbooks-desktop-node/commit/2a2c7f3f8b3b54596baf55eaeeeac2f3cd0f1f56))
* **mcp:** match the dashboard's tool order in the README ([1fa50b1](https://github.com/conductor-is/quickbooks-desktop-node/commit/1fa50b16b0a2f5ec179ec7f9dd74071485ac7064))
* **mcp:** point Claude users at the hosted connector sign-in ([8a65d0d](https://github.com/conductor-is/quickbooks-desktop-node/commit/8a65d0d2820ce2c5f5943739374000dc25e97d52))
* **mcp:** record the /mcp alias deploy in DEPLOYS.md ([0f05eee](https://github.com/conductor-is/quickbooks-desktop-node/commit/0f05eeeb986ff962a59db6c0b022eebca9be8b33))
* **mcp:** record the execute patches deploy in DEPLOYS.md ([03e4e0f](https://github.com/conductor-is/quickbooks-desktop-node/commit/03e4e0fe9c98e4154cf3dc8cb7515d21ebaa1bde))
* **mcp:** record the Grok and invalid_token deploy in DEPLOYS.md ([79ae635](https://github.com/conductor-is/quickbooks-desktop-node/commit/79ae6354c684777c52bc63847d90f1d321e398aa))
* **mcp:** record the Grok revert deploy and correct the invalid_token note ([cebfc5d](https://github.com/conductor-is/quickbooks-desktop-node/commit/cebfc5df82825aab04a7e3b488cf864559a47315))
* **mcp:** record the instructions deploy in DEPLOYS.md ([bcd1962](https://github.com/conductor-is/quickbooks-desktop-node/commit/bcd1962792bd101fa0ea1f76aa1eecbfb3a0b875))
* **mcp:** record the kill-switch removal deploy in DEPLOYS.md ([cc91c5c](https://github.com/conductor-is/quickbooks-desktop-node/commit/cc91c5cbfcd9b04261ea2d1d7f360ad67c0a026c))
* **mcp:** record the OAuth deploy in DEPLOYS.md ([2a51350](https://github.com/conductor-is/quickbooks-desktop-node/commit/2a5135084436aedf3329111ec4c9ca7ef91e17dd))
* **mcp:** record the revised instructions deploy in DEPLOYS.md ([872e577](https://github.com/conductor-is/quickbooks-desktop-node/commit/872e5775c3fc9a4f571c5b2f156454fff524b50e))


### Styles

* **mcp:** format the agent error formatter with the repo's prettier config ([effdca2](https://github.com/conductor-is/quickbooks-desktop-node/commit/effdca2c0b5374ac51b4169cda883ac0d28b9211))


### Refactors

* **mcp:** hardcode the OAuth server and resource URLs ([a344e70](https://github.com/conductor-is/quickbooks-desktop-node/commit/a344e706b5577163c3f7a5d89ec70b5be83cdc36))

## [14.24.4](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.24.3...v14.24.4) (2026-10-23)


### Chores

* **api:** update documented OpenAPI spec for download ([625dfde](https://github.com/conductor-is/quickbooks-desktop-node/commit/625dfde619d4ec52a4bb261fee62deee9216ad01))


### Documentation

* **api-ref:** explain paging by name and cursor lifetime ([49563a0](https://github.com/conductor-is/quickbooks-desktop-node/commit/49563a01e995abf626638fd3496b924b75e637bb))

## [14.24.3](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.24.2...v14.24.3) (2026-10-19)


### Bug Fixes

* **api:** reject name and refNumber range filters mixed with match filters ([9a4a8a2](https://github.com/conductor-is/quickbooks-desktop-node/commit/9a4a8a265db107ea49ab4280f4ba17486d601aa0))
* **mcp:** refuse malformed client permissions headers ([6baaddd](https://github.com/conductor-is/quickbooks-desktop-node/commit/6baadddcbbb7910f7d7bac069259f5674d442694))


### Chores

* **api:** tidy full-input access in list query param mappings ([be782c4](https://github.com/conductor-is/quickbooks-desktop-node/commit/be782c4c524074b72e7696e050f82a88ee2306f1))
* **api:** update documented OpenAPI spec for download ([a944f7f](https://github.com/conductor-is/quickbooks-desktop-node/commit/a944f7f5772492573a6235d92c2fd44326eabc39))
* **api:** update documented OpenAPI spec for download ([fc48326](https://github.com/conductor-is/quickbooks-desktop-node/commit/fc483264a31308fee5482628300f14a3cc2b53c1))

## [14.24.2](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.24.1...v14.24.2) (2026-10-15)


### Bug Fixes

* **mcp:** guard the bundle ignore rules instead of the manifest file ([e5bc9b5](https://github.com/conductor-is/quickbooks-desktop-node/commit/e5bc9b5f4f18cc0aa6cf554c4a08c86b27694278))


### Chores

* **mcp:** regenerate with the SKIP_MCPB-gated build template ([9c4706d](https://github.com/conductor-is/quickbooks-desktop-node/commit/9c4706dfaf4fa7b2c6cf9ac753f5932bf2f8a9f1))

## [14.24.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.24.0...v14.24.1) (2026-10-15)


### Chores

* **api:** update documented OpenAPI spec for download ([e34097b](https://github.com/conductor-is/quickbooks-desktop-node/commit/e34097bf00cea0cd0ad034e8bb619e82a2683606))
* **api:** update documented OpenAPI spec for download ([146f917](https://github.com/conductor-is/quickbooks-desktop-node/commit/146f917708d020302b06270d2d40401186ee7edf))
* **mcp:** ignore the generated mcpb bundle again ([8eadea6](https://github.com/conductor-is/quickbooks-desktop-node/commit/8eadea653e6c40be98f41f0272e64bedd156b5d5))
* **release:** bump the mcpb manifest version on release again ([aafdd88](https://github.com/conductor-is/quickbooks-desktop-node/commit/aafdd88b41920125e061858bf7a323152edef2d1))


### Documentation

* **qbd:** note alternate unit-of-measure set ids on item refs ([0172278](https://github.com/conductor-is/quickbooks-desktop-node/commit/01722787eebf40af06e5272f2af26132cddb14e8))

## [14.24.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.23.8...v14.24.0) (2026-10-08)


### Features

* **mcp:** bridge stdio to the hosted server, drop local Deno execution ([e0a8442](https://github.com/conductor-is/quickbooks-desktop-node/commit/e0a84429e36b9153b271287666f0b0fe9126d308))
* **qbd:** list known causes in the 3153 parameter-conflict error ([9f5ab18](https://github.com/conductor-is/quickbooks-desktop-node/commit/9f5ab183d867a04432b2e9736815eabc60af34ed))


### Chores

* **api:** update documented OpenAPI spec for download ([af9c5d7](https://github.com/conductor-is/quickbooks-desktop-node/commit/af9c5d7c74cf6afbd4500ab4c69af11ece368487))

## [14.23.8](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.23.7...v14.23.8) (2026-08-25)


### Documentation

* **readme:** link the QuickBooks Desktop comparison guide ([a9a2029](https://github.com/conductor-is/quickbooks-desktop-node/commit/a9a20291c918b0ed0de5617986f6b2c2a9edfae2))

## [14.23.7](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.23.6...v14.23.7) (2026-08-21)


### Bug Fixes

* **qbd:** handle item receipts without vendors ([b97582a](https://github.com/conductor-is/quickbooks-desktop-node/commit/b97582a852b80446d929b290df7d5f29127b19c4))


### Chores

* **api:** update documented OpenAPI spec for download ([932d42c](https://github.com/conductor-is/quickbooks-desktop-node/commit/932d42cbd317b3070f419fbbb335814aef0cbfed))

## [14.23.6](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.23.5...v14.23.6) (2026-08-21)


### Bug Fixes

* **mcp:** install git in the Docker builder stage for the git-pinned deno-http-worker fork ([bf9839d](https://github.com/conductor-is/quickbooks-desktop-node/commit/bf9839d99e572ab9fc4984a6b6b0229f3b2a1842))
* **qbd:** handle inventory items without COGS and asset accounts ([10d50cf](https://github.com/conductor-is/quickbooks-desktop-node/commit/10d50cf468123a38d1a61552a7cf1517d3c5b0be))


### Chores

* **api:** update documented OpenAPI spec for download ([e70f3b7](https://github.com/conductor-is/quickbooks-desktop-node/commit/e70f3b70eeb73dee9f1e7ce1891dd36d2e578ff9))

## [14.23.5](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.23.4...v14.23.5) (2026-08-20)


### Bug Fixes

* **mcp:** support Deno &lt; 2.9 again by probing the version before granting the IPC socket via --allow-net ([04671e4](https://github.com/conductor-is/quickbooks-desktop-node/commit/04671e4ca9d8a01327d15c7ecb7d26ffa009604c))
* **stlc:** make generated MCP serverInfo carry the release-please annotation natively ([fad5d1f](https://github.com/conductor-is/quickbooks-desktop-node/commit/fad5d1fa5ad003e7b89817b0e5273493a8d0298e))

## [14.23.4](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.23.3...v14.23.4) (2026-08-19)


### Bug Fixes

* **mcp:** work on Deno 2.9+ by granting the code-execution worker net access to its IPC socket ([ded8e25](https://github.com/conductor-is/quickbooks-desktop-node/commit/ded8e25178a8aaafb57def95b597c360b8bc7e82))


### Chores

* **api:** update documented OpenAPI spec for download ([59deb7e](https://github.com/conductor-is/quickbooks-desktop-node/commit/59deb7e44aa40856ea0741aacbd935ed33df9170))
* **mcp:** sync serverInfo version at release time ([9540bd0](https://github.com/conductor-is/quickbooks-desktop-node/commit/9540bd0467745006e11180e90a403aa6de924c49))


### Documentation

* **mcp:** replace vscode.stainless.com VS Code install links ([8cb460a](https://github.com/conductor-is/quickbooks-desktop-node/commit/8cb460abf7e139e536a5c7b8a7ace9e60da6cafc))
* **stlc:** point runbook at the transition archive repo; note local yarn requirement ([23575f5](https://github.com/conductor-is/quickbooks-desktop-node/commit/23575f5384db78c50e8d9bb0f5c033b62a751f07))

## [14.23.3](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.23.2...v14.23.3) (2026-08-18)


### Bug Fixes

* **api:** clarify health-check duration description ([9fbf55f](https://github.com/conductor-is/quickbooks-desktop-node/commit/9fbf55f688ebe61b59fb608c21946940bdd9ee6a))


### Chores

* **api:** update documented OpenAPI spec for download ([cbcea91](https://github.com/conductor-is/quickbooks-desktop-node/commit/cbcea91a20683a6e53306f0f2bd70ebbf8b593d0))
* **api:** update documented OpenAPI spec for download ([55bf078](https://github.com/conductor-is/quickbooks-desktop-node/commit/55bf078fcfff5632b4cde40b86cef96bc97d841c))
* **stlc:** self-run SDK generation with stlc ([3f3f901](https://github.com/conductor-is/quickbooks-desktop-node/commit/3f3f901a92e66865e8d79d92c5c8d523e2a71006))

## 14.23.2 (2026-08-18)

Full Changelog: [v14.23.1...v14.23.2](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.23.1...v14.23.2)

### Chores

* **docs:** commit documented OpenAPI spec for public download ([b0054ce](https://github.com/conductor-is/quickbooks-desktop-node/commit/b0054ce1c3e73e87a76c59f9175122a48f681042))
* **mcp:** add local code execution timeout and worker resource caps ([550611c](https://github.com/conductor-is/quickbooks-desktop-node/commit/550611c1a8cf3a5ddc9f004cb85d3211a7042c6b))
* **mcp:** add selfhost runbook, parity snapshots, and deploy log ([cab24b2](https://github.com/conductor-is/quickbooks-desktop-node/commit/cab24b24b1149658e6b14b3861d401eb27cecef7))
* **mcp:** bake hosted instructions snapshot into Docker image and add guard test ([2587ef8](https://github.com/conductor-is/quickbooks-desktop-node/commit/2587ef83deeb47642b9b03703e954c99af97c5ae))
* **mcp:** build local docs search index once per process ([bd0983d](https://github.com/conductor-is/quickbooks-desktop-node/commit/bd0983da1d939d3dafd38e4de30c6c658a9d30ac))
* **mcp:** record initial conductor-mcp deploy in DEPLOYS.md ([f27e7a4](https://github.com/conductor-is/quickbooks-desktop-node/commit/f27e7a443d7b1c69981d0cbb77451f611f52afeb))
* **mcp:** remove jq-web dep and vendor tsc-multi ([1affcc4](https://github.com/conductor-is/quickbooks-desktop-node/commit/1affcc4314e846293d8decddc161a21eee91d0d5))
* **mcp:** run MCP server tests in CI and point mock server at committed OpenAPI spec ([0dfc4c0](https://github.com/conductor-is/quickbooks-desktop-node/commit/0dfc4c0bcb633f3cf8152f7e3561ca9a25a16da8))
* **mcp:** skip mcpb bundle in Docker image builds ([a4a351a](https://github.com/conductor-is/quickbooks-desktop-node/commit/a4a351a9f6758f1a4e0f4755ac16fcc66b71c51a))

## 14.23.1 (2026-07-31)

Full Changelog: [v14.23.0...v14.23.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.23.0...v14.23.1)

### Bug Fixes

* **stlc:** stop hand-edited CI workflows from blocking seals and builds ([479c3a2](https://github.com/conductor-is/quickbooks-desktop-node/commit/479c3a28fc0b83e37cc5d99b3e40a60382235846))


### Chores

* **internal:** codegen related update ([32f1dcb](https://github.com/conductor-is/quickbooks-desktop-node/commit/32f1dcb6634c40b19a05b267bec6875b44630370))

## 14.23.0 (2026-07-20)

Full Changelog: [v14.22.0...v14.23.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.22.0...v14.23.0)

### Features

* **api:** api update ([031adc5](https://github.com/conductor-is/quickbooks-desktop-node/commit/031adc59d2d13855af08862d3718eb0b47a8fdeb))
* **api:** api update ([ea49eaa](https://github.com/conductor-is/quickbooks-desktop-node/commit/ea49eaa64f579ca5b1e070d8c697cb8accde9e94))
* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([44fdcae](https://github.com/conductor-is/quickbooks-desktop-node/commit/44fdcae329924fb611c12d19331696fa80265253))


### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([717344a](https://github.com/conductor-is/quickbooks-desktop-node/commit/717344a94cf3d329bd9b51924aad13f48e4aace8))


### Chores

* **internal:** codegen related update ([f3c8af1](https://github.com/conductor-is/quickbooks-desktop-node/commit/f3c8af1b325e38ad1a22cf333c01df495e693b2a))

## 14.22.0 (2026-07-02)

Full Changelog: [v14.21.0...v14.22.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.21.0...v14.22.0)

### Features

* **api:** api update ([9e007d9](https://github.com/conductor-is/quickbooks-desktop-node/commit/9e007d9f5cc51fcd474190fc4ef977ca80d170ba))

## 14.21.0 (2026-06-20)

Full Changelog: [v14.20.0...v14.21.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.20.0...v14.21.0)

### Features

* **api:** api update ([738d58b](https://github.com/conductor-is/quickbooks-desktop-node/commit/738d58b32ed9bc7981f7b44ed4522b99a2c45e9a))


### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([8af5a96](https://github.com/conductor-is/quickbooks-desktop-node/commit/8af5a96b2c6f9b151fb27a66e0dc728909cc5a13))

## 14.20.0 (2026-06-15)

Full Changelog: [v14.19.0...v14.20.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.19.0...v14.20.0)

### Features

* **api:** api update ([0c274ba](https://github.com/conductor-is/quickbooks-desktop-node/commit/0c274baeee66fa33d1be339880095aa18dc56720))
* **api:** api update ([239c96b](https://github.com/conductor-is/quickbooks-desktop-node/commit/239c96baf006005bdf95d712315b1ff5018cf32b))

## 14.19.0 (2026-06-15)

Full Changelog: [v14.18.0...v14.19.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.18.0...v14.19.0)

### Features

* **api:** api update ([6c580ae](https://github.com/conductor-is/quickbooks-desktop-node/commit/6c580aedc5e4c89485bec90d31eb7dab2ac63d25))

## 14.18.0 (2026-06-13)

Full Changelog: [v14.17.0...v14.18.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.17.0...v14.18.0)

### Features

* **api:** api update ([647daa3](https://github.com/conductor-is/quickbooks-desktop-node/commit/647daa36b9c30c00392d97be484cb51b8e8d3e37))
* **api:** api update ([98fa0f9](https://github.com/conductor-is/quickbooks-desktop-node/commit/98fa0f9a50ae3c4107e72e69229cd0fb3d2a4bf1))
* **api:** api update ([830bc05](https://github.com/conductor-is/quickbooks-desktop-node/commit/830bc050252d5a0c22f34edf9551bb508c2619ee))

## 14.17.0 (2026-06-03)

Full Changelog: [v14.16.0...v14.17.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.16.0...v14.17.0)

### Features

* **api:** api update ([d12ee39](https://github.com/conductor-is/quickbooks-desktop-node/commit/d12ee39252e4b3e82b99af8b867c729680c6be53))
* **api:** api update ([fa5f55b](https://github.com/conductor-is/quickbooks-desktop-node/commit/fa5f55b1d242cba93f28abfd1e8ad903482abb44))

## 14.16.0 (2026-05-29)

Full Changelog: [v14.15.0...v14.16.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.15.0...v14.16.0)

### Features

* **api:** api update ([77f2e94](https://github.com/conductor-is/quickbooks-desktop-node/commit/77f2e9400d8200bc8e4667715f3f62abb0f8443a))
* **api:** api update ([062c34e](https://github.com/conductor-is/quickbooks-desktop-node/commit/062c34e0eea9ed92bb642304a01781f97c848c7e))


### Bug Fixes

* **mcp:** use `pure-lockfile` when building mcp server ([316dd86](https://github.com/conductor-is/quickbooks-desktop-node/commit/316dd86a26fbaf3166d2e8a4f09bb144b71f0b44))
* **typescript:** upgrade tsc-multi so that it works with Node 26 ([c8d7674](https://github.com/conductor-is/quickbooks-desktop-node/commit/c8d7674952e214b0a34a15379207a965c8c19eaf))


### Chores

* **internal:** codegen related update ([8b0dcef](https://github.com/conductor-is/quickbooks-desktop-node/commit/8b0dcef463ffad3d9a9924f5405c1293b2ea4882))
* **tests:** remove redundant File import ([240cfd9](https://github.com/conductor-is/quickbooks-desktop-node/commit/240cfd940f330f3e2aa7790a03b61fe1985b0758))

## 14.15.0 (2026-05-18)

Full Changelog: [v14.14.0...v14.15.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.14.0...v14.15.0)

### Features

* **api:** api update ([9a95538](https://github.com/conductor-is/quickbooks-desktop-node/commit/9a9553832dfb3ad4932ec11d91d4816dc2eac678))

## 14.14.0 (2026-05-18)

Full Changelog: [v14.13.0...v14.14.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.13.0...v14.14.0)

### Features

* **api:** api update ([a8c76af](https://github.com/conductor-is/quickbooks-desktop-node/commit/a8c76af1cc33cc7c951b72b53810b96e6bad9f9f))

## 14.13.0 (2026-05-18)

Full Changelog: [v14.12.0...v14.13.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.12.0...v14.13.0)

### Features

* **api:** api update ([7a4c6b2](https://github.com/conductor-is/quickbooks-desktop-node/commit/7a4c6b20e17ad62b84dcbb213018a044d7c92d62))
* **api:** api update ([25d08e6](https://github.com/conductor-is/quickbooks-desktop-node/commit/25d08e63a9488d4e6fd276af37e4c80ece392fb7))
* **api:** api update ([d3e6529](https://github.com/conductor-is/quickbooks-desktop-node/commit/d3e6529d5a4d61cb17db399999baf2572669a4da))
* **api:** api update ([8494b38](https://github.com/conductor-is/quickbooks-desktop-node/commit/8494b38ca8b16fa4a9466113339efa577e2a0836))
* **api:** api update ([d3eba64](https://github.com/conductor-is/quickbooks-desktop-node/commit/d3eba64c51041c81be6851b8adfa074551f6973c))


### Chores

* redact api-key headers in debug logs ([58ad8fa](https://github.com/conductor-is/quickbooks-desktop-node/commit/58ad8faf88dee5b48eefcccac7b42613f0b7b516))


### Documentation

* update http mcp docs ([fc0eacc](https://github.com/conductor-is/quickbooks-desktop-node/commit/fc0eaccbad24a0498093002b7d67686779ff2665))

## 14.12.0 (2026-05-02)

Full Changelog: [v14.11.0...v14.12.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.11.0...v14.12.0)

### Features

* **api:** api update ([355aff6](https://github.com/conductor-is/quickbooks-desktop-node/commit/355aff60f66cdae9fc87e9c012d0f75ccbed4c4b))
* **api:** api update ([3c9679b](https://github.com/conductor-is/quickbooks-desktop-node/commit/3c9679bfbe72d0ee7819b1f4dcd26dd3ba3fb133))

## 14.11.0 (2026-05-01)

Full Changelog: [v14.10.0...v14.11.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.10.0...v14.11.0)

### Features

* **api:** api update ([5c4b3ec](https://github.com/conductor-is/quickbooks-desktop-node/commit/5c4b3ec7d35a320a67f4d8001b7a844c31a399fd))

## 14.10.0 (2026-05-01)

Full Changelog: [v14.9.0...v14.10.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.9.0...v14.10.0)

### Features

* **api:** api update ([8803c30](https://github.com/conductor-is/quickbooks-desktop-node/commit/8803c309a80879b19e484bb13312e5585613df2c))
* **api:** api update ([d487a9f](https://github.com/conductor-is/quickbooks-desktop-node/commit/d487a9fc53b7324935fffa7ebe4564f967a496ea))
* **api:** api update ([5fdd3fd](https://github.com/conductor-is/quickbooks-desktop-node/commit/5fdd3fd77d862d446e76dd01cae8f0619ce681eb))
* **api:** api update ([e276fe6](https://github.com/conductor-is/quickbooks-desktop-node/commit/e276fe6911f07e48486efcefbd99c254de3bc9b2))
* **api:** api update ([a8f4430](https://github.com/conductor-is/quickbooks-desktop-node/commit/a8f4430a6f4acb39081534b18386a6fb078cb65a))
* **api:** api update ([c55a021](https://github.com/conductor-is/quickbooks-desktop-node/commit/c55a021affb7981978bd4a1453e1e6dcd9c64692))
* **api:** api update ([7ce3705](https://github.com/conductor-is/quickbooks-desktop-node/commit/7ce3705194f280d775670b1ef715e75303eb24e6))
* support setting headers via env ([86baed8](https://github.com/conductor-is/quickbooks-desktop-node/commit/86baed8bf202ec434a23fde15452988e74d2d4f6))


### Chores

* avoid formatting file that gets changed during releases ([68e0fbe](https://github.com/conductor-is/quickbooks-desktop-node/commit/68e0fbe74df2a8d2478b2ced75be546e3c96d427))
* **format:** run eslint and prettier separately ([3fc3daf](https://github.com/conductor-is/quickbooks-desktop-node/commit/3fc3daf78d77b6a6edb91c019dc54d23b64627d2))
* **internal:** codegen related update ([59d3dbb](https://github.com/conductor-is/quickbooks-desktop-node/commit/59d3dbbf5380226d611858f935aebd2dcd674be7))
* **internal:** more robust bootstrap script ([6362171](https://github.com/conductor-is/quickbooks-desktop-node/commit/6362171962d328f11e94648d38665a22719ff2ad))
* restructure docs search code ([d7b5642](https://github.com/conductor-is/quickbooks-desktop-node/commit/d7b564275ca13face3441385a30ee42b7be2d210))

## 14.9.0 (2026-04-20)

Full Changelog: [v14.8.1...v14.9.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.8.1...v14.9.0)

### Features

* **api:** api update ([ccb78df](https://github.com/conductor-is/quickbooks-desktop-node/commit/ccb78df8b908b017103b198bdb2c4845afa646f8))

## 14.8.1 (2026-04-18)

Full Changelog: [v14.8.0...v14.8.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.8.0...v14.8.1)

### Chores

* **tests:** bump steady to v0.22.1 ([42175f6](https://github.com/conductor-is/quickbooks-desktop-node/commit/42175f661d0464e0f3a2c5c6fbae4f69959f8794))

## 14.8.0 (2026-04-15)

Full Changelog: [v14.7.0...v14.8.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.7.0...v14.8.0)

### Features

* **api:** api update ([17956a8](https://github.com/conductor-is/quickbooks-desktop-node/commit/17956a8ae30fabd064f4bf2398c0df9afcac14be))
* **api:** api update ([4cc6f71](https://github.com/conductor-is/quickbooks-desktop-node/commit/4cc6f718fa88a6a4668f158f91846ba24707143b))
* **api:** api update ([049f185](https://github.com/conductor-is/quickbooks-desktop-node/commit/049f185c498a2bf8e1451af360bb0da7a0f69300))


### Bug Fixes

* **internal:** gitignore generated `oidc` dir ([08fe51f](https://github.com/conductor-is/quickbooks-desktop-node/commit/08fe51f611dd1d67e4c58f224c367fe51b2814ea))


### Chores

* **ci:** escape input path in publish-npm workflow ([f030968](https://github.com/conductor-is/quickbooks-desktop-node/commit/f0309683c4ec6319301ebd34f69ddd04c54a1841))
* **ci:** skip lint on metadata-only changes ([ec291e5](https://github.com/conductor-is/quickbooks-desktop-node/commit/ec291e5cc4d5b08c06bb4c29bd4cdfb9967c9b7b))
* **internal:** codegen related update ([ef1652b](https://github.com/conductor-is/quickbooks-desktop-node/commit/ef1652b7f92a4b892ef91f4f1de6728622c25acf))
* **internal:** codegen related update ([0bafd31](https://github.com/conductor-is/quickbooks-desktop-node/commit/0bafd3132d8bd2d20dfd85832cf67326c4b78b04))
* **internal:** codegen related update ([c90b50d](https://github.com/conductor-is/quickbooks-desktop-node/commit/c90b50d63a7bc2b6c66db7ea7d5c98576eac076d))
* **internal:** fix MCP docker image builds in yarn projects ([b6d7ba4](https://github.com/conductor-is/quickbooks-desktop-node/commit/b6d7ba4a22400d930db8fedb561a122cf6072f6a))
* **internal:** fix MCP server import ordering ([0e6597e](https://github.com/conductor-is/quickbooks-desktop-node/commit/0e6597ed9abcdba08fbc102ff536c0e672a4fea5))
* **internal:** fix MCP server TS errors that occur with required client options ([70e7446](https://github.com/conductor-is/quickbooks-desktop-node/commit/70e7446afb5605a1efc80e5d6cb22bd0a7600c76))
* **internal:** improve local docs search for MCP servers ([314b6d3](https://github.com/conductor-is/quickbooks-desktop-node/commit/314b6d3bb844a581e85a2998c115d855cabec977))
* **internal:** improve local docs search for MCP servers ([477d18b](https://github.com/conductor-is/quickbooks-desktop-node/commit/477d18bff6cd05a3c4346728e99d50c880ac01ca))
* **internal:** show error causes in MCP servers when running in local mode ([dfab121](https://github.com/conductor-is/quickbooks-desktop-node/commit/dfab1212f2b91ba70bfa2e6015cbb2538cd4d1fd))
* **internal:** support custom-instructions-path flag in MCP servers ([4336070](https://github.com/conductor-is/quickbooks-desktop-node/commit/433607026e44191beabf657191a76955f452fc37))
* **internal:** support local docs search in MCP servers ([8701acf](https://github.com/conductor-is/quickbooks-desktop-node/commit/8701acf01773ac842ad82529a6898d0c2e6e45e5))
* **internal:** support type annotations when running MCP in local execution mode ([1b4bf0f](https://github.com/conductor-is/quickbooks-desktop-node/commit/1b4bf0f66cfe372dcf40533b3573805943841c63))
* **internal:** update gitignore ([4fb72d4](https://github.com/conductor-is/quickbooks-desktop-node/commit/4fb72d406561523c9ac1bb1a34f05eb8b38bf606))
* **internal:** update multipart form array serialization ([c717678](https://github.com/conductor-is/quickbooks-desktop-node/commit/c7176781ce92eb1badc16a4768b3690b613f3559))
* **internal:** use link instead of file in MCP server package.json files ([ac9b38d](https://github.com/conductor-is/quickbooks-desktop-node/commit/ac9b38d8d69cae69c634caad3da805f25f61e541))
* **mcp-server:** add support for session id, forward client info ([98b896d](https://github.com/conductor-is/quickbooks-desktop-node/commit/98b896dc991e920196a107f2fac1f4e0468d82ef))
* **mcp-server:** increase local docs search result count from 5 to 10 ([1bf8cc1](https://github.com/conductor-is/quickbooks-desktop-node/commit/1bf8cc19746aa22c4969064279249006d78c2cde))
* **mcp-server:** log client info ([523003e](https://github.com/conductor-is/quickbooks-desktop-node/commit/523003e23b94c653c4e946c7beaf3c8a0281bf4e))
* **tests:** bump steady to v0.19.4 ([a62f8c9](https://github.com/conductor-is/quickbooks-desktop-node/commit/a62f8c93e1a3b07c7c7948171b37e411f3f3a50a))
* **tests:** bump steady to v0.19.5 ([ffeea33](https://github.com/conductor-is/quickbooks-desktop-node/commit/ffeea33589f0cf2c5991b3760949865059d42d13))
* **tests:** bump steady to v0.19.6 ([d742ff5](https://github.com/conductor-is/quickbooks-desktop-node/commit/d742ff582f8a497ef411159e030f2a0fedcda94f))
* **tests:** bump steady to v0.19.7 ([5ea6c55](https://github.com/conductor-is/quickbooks-desktop-node/commit/5ea6c55e950032132e88fae3f7a096aa28bb33ea))
* **tests:** bump steady to v0.20.1 ([78cfb37](https://github.com/conductor-is/quickbooks-desktop-node/commit/78cfb37b3c7f041e3f232183568c62c479e5bb01))
* **tests:** bump steady to v0.20.2 ([a3f98bd](https://github.com/conductor-is/quickbooks-desktop-node/commit/a3f98bd1c22f44b9a5ab8fad47987338c695c9e3))

## 14.7.0 (2026-03-20)

Full Changelog: [v14.6.0...v14.7.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.6.0...v14.7.0)

### Features

* **api:** api update ([ce7367e](https://github.com/conductor-is/quickbooks-desktop-node/commit/ce7367e1581b9fed6c2747cb1ece1eee333e6f89))
* **api:** api update ([9499f9b](https://github.com/conductor-is/quickbooks-desktop-node/commit/9499f9bb5ff06610284c20250a7f5b231b1b4670))


### Chores

* **internal:** bump @modelcontextprotocol/sdk, @hono/node-server, and minimatch ([72e8e9f](https://github.com/conductor-is/quickbooks-desktop-node/commit/72e8e9faa489b2af6954802073a8d9040158baca))
* **internal:** make generated MCP servers compatible with Cloudflare worker environments ([7520482](https://github.com/conductor-is/quickbooks-desktop-node/commit/752048247be1a6f8f0d5b15f231f032bb15ba1ec))
* **internal:** support x-stainless-mcp-client-envs header in MCP servers ([3c74fb1](https://github.com/conductor-is/quickbooks-desktop-node/commit/3c74fb1ed0fe85857c7ca7e16d63f4e28c7d084b))
* **internal:** support x-stainless-mcp-client-permissions headers in MCP servers ([c7f49a3](https://github.com/conductor-is/quickbooks-desktop-node/commit/c7f49a34ebb443e22317b2894e40bb8aa1594dfd))
* **internal:** tweak CI branches ([530f891](https://github.com/conductor-is/quickbooks-desktop-node/commit/530f891be26be8cd7d969afdc01507d91992f2a7))


### Refactors

* **tests:** switch from prism to steady ([f8924d8](https://github.com/conductor-is/quickbooks-desktop-node/commit/f8924d879f6cb98848b659ed787a43116436abdb))

## 14.6.0 (2026-03-10)

Full Changelog: [v14.5.0...v14.6.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.5.0...v14.6.0)

### Features

* **api:** api update ([37c67c2](https://github.com/conductor-is/quickbooks-desktop-node/commit/37c67c22551b0860721fc420298b6a6acf177864))
* **api:** api update ([88bb3e3](https://github.com/conductor-is/quickbooks-desktop-node/commit/88bb3e35a92bbe08ef4ea3a85b8389087c47358b))
* **api:** api update ([41501e5](https://github.com/conductor-is/quickbooks-desktop-node/commit/41501e5022e1793cb7d36515bc268618130410d6))
* **mcp:** add an option to disable code tool ([bb05cd4](https://github.com/conductor-is/quickbooks-desktop-node/commit/bb05cd435b45dfff915f67bdff1ca1176ac1f8e0))
* **mcp:** add initial server instructions ([5f74578](https://github.com/conductor-is/quickbooks-desktop-node/commit/5f74578d5dbe787f25d2011e209b9d87f132937a))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([9a0ae30](https://github.com/conductor-is/quickbooks-desktop-node/commit/9a0ae30854381b1c3b07652bfb67ef029faa352c))
* **client:** avoid removing abort listener too early ([2e1b9c5](https://github.com/conductor-is/quickbooks-desktop-node/commit/2e1b9c5e93654917092150027d10a07b0e1603a6))
* **client:** preserve URL params already embedded in path ([fc998e0](https://github.com/conductor-is/quickbooks-desktop-node/commit/fc998e0d9b9a87116a7993da860f418e9f2d97b5))
* **docs/contributing:** correct pnpm link command ([6cc0ef4](https://github.com/conductor-is/quickbooks-desktop-node/commit/6cc0ef423bbf22ecc2e3464b7a78a7a7c0b79dab))
* **docs:** fix mcp installation instructions for remote servers ([2516f9e](https://github.com/conductor-is/quickbooks-desktop-node/commit/2516f9e33a560d6c924e6d774a4523e0f260c9c3))
* **mcp:** allow falling back for required env variables ([18bf436](https://github.com/conductor-is/quickbooks-desktop-node/commit/18bf436df5d8b92e6260aa9e6aef39aa1dd174b7))
* **mcp:** client reference in code tool ([dec4471](https://github.com/conductor-is/quickbooks-desktop-node/commit/dec4471f1c8f3766929b60fdda21bcca1e3310a3))
* **mcp:** initialize SDK lazily to avoid failing the connection on init errors ([ec71118](https://github.com/conductor-is/quickbooks-desktop-node/commit/ec71118bf28e76e50df980e38c6a02c52ca0845b))
* **mcp:** update prompt ([5e27ab5](https://github.com/conductor-is/quickbooks-desktop-node/commit/5e27ab57b831603fac3583139c2457086713d655))
* **publish:** use npm registry directly for trusted publishing support ([cc00939](https://github.com/conductor-is/quickbooks-desktop-node/commit/cc009396fa45f6e1d4928a8b5dffa16812879b34))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([7f9af1d](https://github.com/conductor-is/quickbooks-desktop-node/commit/7f9af1d4945071fee8e5deeec4335cdf9314d9bc))
* **client:** do not parse responses with empty content-length ([72b0e71](https://github.com/conductor-is/quickbooks-desktop-node/commit/72b0e710e3397f9905f6fc1c2aaf6eafdab11e6e))
* **client:** restructure abort controller binding ([5c034e0](https://github.com/conductor-is/quickbooks-desktop-node/commit/5c034e00d9864143df9bc2d75be9f6d2cb6d4909))
* **internal/client:** fix form-urlencoded requests ([e7dd36c](https://github.com/conductor-is/quickbooks-desktop-node/commit/e7dd36c5eca8347fc4b2e0c1c0e3c43dcaa41937))
* **internal:** add health check to MCP server when running in HTTP mode ([7eab85a](https://github.com/conductor-is/quickbooks-desktop-node/commit/7eab85a38a977eb1e4c951bd211d46fe7ebbc91f))
* **internal:** allow basic filtering of methods allowed for MCP code mode ([cf1f560](https://github.com/conductor-is/quickbooks-desktop-node/commit/cf1f560d72433ecac3f2b82e834e1e60e0b3c206))
* **internal:** allow setting x-stainless-api-key header on mcp server requests ([38a5872](https://github.com/conductor-is/quickbooks-desktop-node/commit/38a5872c71c622047249d87a6cfd390478d33714))
* **internal:** always generate MCP server dockerfiles and upgrade associated dependencies ([a8fe26a](https://github.com/conductor-is/quickbooks-desktop-node/commit/a8fe26aa9f863201cefb6215b20e70d98c044f0c))
* **internal:** avoid type checking errors with ts-reset ([4dc4e22](https://github.com/conductor-is/quickbooks-desktop-node/commit/4dc4e2262594f9dbcc5152a4b28284c9d2fd2392))
* **internal:** cache fetch instruction calls in MCP server ([0ef74ec](https://github.com/conductor-is/quickbooks-desktop-node/commit/0ef74ece179ec2d995707547ebdd5f7fb7747a9a))
* **internal:** codegen related update ([dae7eed](https://github.com/conductor-is/quickbooks-desktop-node/commit/dae7eed6b7cdcf1dae7a052f9c1feb750505ec58))
* **internal:** codegen related update ([89cb550](https://github.com/conductor-is/quickbooks-desktop-node/commit/89cb550127eba235f972011874340a9cef5530b9))
* **internal:** codegen related update ([eab895b](https://github.com/conductor-is/quickbooks-desktop-node/commit/eab895b51ed13a73b634fa6e09c3d14b2248a225))
* **internal:** codegen related update ([580f119](https://github.com/conductor-is/quickbooks-desktop-node/commit/580f11903dcdaf98c586992fea5f2299b0eb1093))
* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([a364483](https://github.com/conductor-is/quickbooks-desktop-node/commit/a36448357ba070f2f10581ef78ed2c90816c5067))
* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([4a035f2](https://github.com/conductor-is/quickbooks-desktop-node/commit/4a035f25d449844dd563301978a3e50cb5204805))
* **internal:** fix pagination internals not accepting option promises ([eecad0a](https://github.com/conductor-is/quickbooks-desktop-node/commit/eecad0af408fc55c6d9192bd84c8be85fa23739c))
* **internal:** improve layout of generated MCP server files ([9a6b8b6](https://github.com/conductor-is/quickbooks-desktop-node/commit/9a6b8b6e6b300903b2507e2a677b824b8ccd08c5))
* **internal:** make MCP code execution location configurable via a flag ([b162a64](https://github.com/conductor-is/quickbooks-desktop-node/commit/b162a640d84cf523e9e5ad3f9efb563a61e53fff))
* **internal:** move stringifyQuery implementation to internal function ([dda853c](https://github.com/conductor-is/quickbooks-desktop-node/commit/dda853ce5dbaa2ca677007cab4be11eae3aa45c8))
* **internal:** refactor flag parsing for MCP servers and add debug flag ([c5a7d72](https://github.com/conductor-is/quickbooks-desktop-node/commit/c5a7d722f04e6ac3646e17d1587ff481729b6964))
* **internal:** support oauth authorization code flow for MCP servers ([2a7bba1](https://github.com/conductor-is/quickbooks-desktop-node/commit/2a7bba1e7391fb78af3b9e5859e22a5e79100ef6))
* **internal:** update dependencies to address dependabot vulnerabilities ([f111f53](https://github.com/conductor-is/quickbooks-desktop-node/commit/f111f53aed77527a94575aa7bed51aeb4f604113))
* **internal:** upgrade @modelcontextprotocol/sdk and hono ([e71ee97](https://github.com/conductor-is/quickbooks-desktop-node/commit/e71ee974bec08c5e2d66ccd72d45868413a60615))
* **internal:** use x-stainless-mcp-client-envs header for MCP remote code tool calls ([e177d74](https://github.com/conductor-is/quickbooks-desktop-node/commit/e177d7475508f0c39405a02972fbf184821c6b09))
* **mcp-server:** improve instructions ([ee1a22c](https://github.com/conductor-is/quickbooks-desktop-node/commit/ee1a22cf6a368a9ed7460ae4b50390b6eb579db0))
* **mcp-server:** return access instructions for 404 without API key ([8bef7fd](https://github.com/conductor-is/quickbooks-desktop-node/commit/8bef7fd15e5febfcec14881adde61e12b77b0289))
* **mcp:** correctly update version in sync with sdk ([8315522](https://github.com/conductor-is/quickbooks-desktop-node/commit/8315522e05b22a897e85a30aaa8316806f8a9bcc))
* **mcp:** forward STAINLESS_API_KEY to docs search endpoint ([e4a0cf9](https://github.com/conductor-is/quickbooks-desktop-node/commit/e4a0cf94a7d3bfe9318585db54235c80722001fc))
* **mcp:** up tsconfig lib version to es2022 ([d6df377](https://github.com/conductor-is/quickbooks-desktop-node/commit/d6df37726aa33b46988d69c51d9da34a935af96e))
* **test:** do not count install time for mock server timeout ([0d7c313](https://github.com/conductor-is/quickbooks-desktop-node/commit/0d7c313ab62763af4365340c1ffafc6c8b80d8ff))
* update mock server docs ([0540ba0](https://github.com/conductor-is/quickbooks-desktop-node/commit/0540ba03f97a47bf731179d8758552034571fa30))

## 14.5.0 (2026-01-27)

Full Changelog: [v14.4.0...v14.5.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.4.0...v14.5.0)

### Features

* **api:** api update ([ec20a33](https://github.com/conductor-is/quickbooks-desktop-node/commit/ec20a33ae8c966d5ad13a1d1695b0d88db3c3b0c))

## 14.4.0 (2026-01-25)

Full Changelog: [v14.3.0...v14.4.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.3.0...v14.4.0)

### Features

* **api:** api update ([b1a5a9e](https://github.com/conductor-is/quickbooks-desktop-node/commit/b1a5a9eed2290b184c9712a6ea81eed9c976e1a6))


### Chores

* **ci:** upgrade `actions/github-script` ([61677f4](https://github.com/conductor-is/quickbooks-desktop-node/commit/61677f42c7456e92c55a1f5876366377af36cc18))
* **internal:** update lock file ([a9faf0e](https://github.com/conductor-is/quickbooks-desktop-node/commit/a9faf0efe20e69205348c426b7991c20d2f72925))

## 14.3.0 (2026-01-24)

Full Changelog: [v14.2.1...v14.3.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.2.1...v14.3.0)

### Features

* **api:** api update ([a71c88f](https://github.com/conductor-is/quickbooks-desktop-node/commit/a71c88ff5d5797069ad86e60f7dae2deba47a32a))

## 14.2.1 (2026-01-17)

Full Changelog: [v14.2.0...v14.2.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.2.0...v14.2.1)

### Bug Fixes

* **mcp:** fix env parsing ([b4d52cb](https://github.com/conductor-is/quickbooks-desktop-node/commit/b4d52cb7519f80cbcb5931fe9a1e1812c0676102))
* **mcp:** fix options parsing ([c9d91c6](https://github.com/conductor-is/quickbooks-desktop-node/commit/c9d91c617c2249a48890e4ac20d59122bfda8251))
* **mcp:** update code tool prompt ([0d274ac](https://github.com/conductor-is/quickbooks-desktop-node/commit/0d274ac86a1e3c2652e4927eee908e09cffbd01c))


### Chores

* break long lines in snippets into multiline ([4c41e15](https://github.com/conductor-is/quickbooks-desktop-node/commit/4c41e157bd478c3c5b9359d85f1f33ebed72675f))
* **internal:** codegen related update ([168c8da](https://github.com/conductor-is/quickbooks-desktop-node/commit/168c8dad7c3fa5eb71b35d335e389d421fc6971f))
* **internal:** codegen related update ([21a6421](https://github.com/conductor-is/quickbooks-desktop-node/commit/21a64217523899e14e696636c3a825d41cc8a084))
* **internal:** codegen related update ([641703e](https://github.com/conductor-is/quickbooks-desktop-node/commit/641703e19979fb22bc16bf01d76a0fe13cf0ce1c))
* **internal:** codegen related update ([66df36a](https://github.com/conductor-is/quickbooks-desktop-node/commit/66df36ad93e57c3c7a3d472faf074b354a9ba51e))
* **internal:** update `actions/checkout` version ([88a3222](https://github.com/conductor-is/quickbooks-desktop-node/commit/88a322229409deec4a6a172e83a3827bb460764d))
* **internal:** upgrade babel, qs, js-yaml ([a5ecfeb](https://github.com/conductor-is/quickbooks-desktop-node/commit/a5ecfebfcce858d6792385a99d51157e8d26fc22))
* **mcp:** add intent param to execute tool ([5e0d0a0](https://github.com/conductor-is/quickbooks-desktop-node/commit/5e0d0a0b61b025e60fda24796c5393ceb7f5ee29))
* **mcp:** pass intent param to execute handler ([c727325](https://github.com/conductor-is/quickbooks-desktop-node/commit/c727325da00e86422afc230cf77f965993acccc0))
* **mcp:** upgrade dependencies ([3b65553](https://github.com/conductor-is/quickbooks-desktop-node/commit/3b655534a0a965e21e6135f9f171df525ea4ec55))

## 14.2.0 (2026-01-07)

Full Changelog: [v14.1.0...v14.2.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.1.0...v14.2.0)

### Features

* **api:** api update ([1e8b26b](https://github.com/conductor-is/quickbooks-desktop-node/commit/1e8b26b055a7b69e0d7428a6ea3c2e0db0dfcd0c))
* **api:** api update ([d6557cb](https://github.com/conductor-is/quickbooks-desktop-node/commit/d6557cb6dd1ce6c261854528303e30c090272c10))


### Bug Fixes

* **mcp:** correct code tool api output types ([78dc5ef](https://github.com/conductor-is/quickbooks-desktop-node/commit/78dc5efe756643f9ea668636fc48684277a1c997))


### Documentation

* prominently feature MCP server setup in root SDK readmes ([5c05e5f](https://github.com/conductor-is/quickbooks-desktop-node/commit/5c05e5f0aa662da0cfcd54319377b0b7ea7f6f9a))

## 14.1.0 (2025-12-31)

Full Changelog: [v14.0.0...v14.1.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v14.0.0...v14.1.0)

### Features

* **api:** api update ([036eabc](https://github.com/conductor-is/quickbooks-desktop-node/commit/036eabca7390c428c2d8fde80d28965184f91b4c))

## 14.0.0 (2025-12-19)

Full Changelog: [v13.1.0...v14.0.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v13.1.0...v14.0.0)

### ⚠ BREAKING CHANGES

* **mcp:** remove deprecated tool schemes
* **mcp:** **Migration:** To migrate, simply modify the command used to invoke the MCP server. Currently, the only supported tool scheme is code mode. Now, starting the server with just `node /path/to/mcp/server` or `npx package-name` will invoke code tools: changing your command to one of these is likely all you will need to do.

### Bug Fixes

* **mcp:** pass base url to code tool ([c5d3e3f](https://github.com/conductor-is/quickbooks-desktop-node/commit/c5d3e3febca69e4693d46bf151c3196566c28344))


### Chores

* **mcp:** remove deprecated tool schemes ([0ffe90e](https://github.com/conductor-is/quickbooks-desktop-node/commit/0ffe90e523d530f1659c261d2c7bb3a686487b62))

## 13.1.0 (2025-12-17)

Full Changelog: [v13.0.0...v13.1.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v13.0.0...v13.1.0)

### Features

* **api:** api update ([58dc3bb](https://github.com/conductor-is/quickbooks-desktop-node/commit/58dc3bbc275f075ee1ea4efb932ec98edc73247c))
* **api:** api update ([9b3cf30](https://github.com/conductor-is/quickbooks-desktop-node/commit/9b3cf30895b809312d17a8065a5eab4bb5b26a57))

## 13.0.0 (2025-12-11)

Full Changelog: [v12.43.0...v13.0.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.43.0...v13.0.0)

### Features

* **api:** api update ([236b084](https://github.com/conductor-is/quickbooks-desktop-node/commit/236b0848a9f7fc8b7c5e044496d732768155fa80))
* **api:** api update ([3a2839a](https://github.com/conductor-is/quickbooks-desktop-node/commit/3a2839a83087ef3cca4f66d3bd4635b01e7deb9b))
* **client:** revert most aspects of client to generated code ([0820fd2](https://github.com/conductor-is/quickbooks-desktop-node/commit/0820fd21d1203d7c083de72edc679c65bdae3e45))


### Bug Fixes

* **mcp:** add client instantiation options to code tool ([2aecab2](https://github.com/conductor-is/quickbooks-desktop-node/commit/2aecab2706699d3d8e0ecf690f4f53cd7d4ab976))


### Chores

* **mcp:** update lockfile ([5a9942a](https://github.com/conductor-is/quickbooks-desktop-node/commit/5a9942a6ed8811b2b318b14311844772df1674df))

## 12.43.0 (2025-12-08)

Full Changelog: [v12.42.0...v12.43.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.42.0...v12.43.0)

### Features

* **api:** api update ([549da53](https://github.com/conductor-is/quickbooks-desktop-node/commit/549da53da83636a66223e7310eba1bff8f759492))
* **mcp:** handle code mode calls in the Stainless API ([3628618](https://github.com/conductor-is/quickbooks-desktop-node/commit/3628618d82b2d6ceeb6fd73f6993e99aa3988a37))


### Bug Fixes

* **mcp:** correct code tool API endpoint ([ebdf952](https://github.com/conductor-is/quickbooks-desktop-node/commit/ebdf952196947b8cda0b16717a7e3e4bcdadf49f))
* **mcp:** return correct lines on typescript errors ([5ce369d](https://github.com/conductor-is/quickbooks-desktop-node/commit/5ce369d8388c522e3bb37a69dd152fe552f9fb99))


### Chores

* **internal:** codegen related update ([76c8b35](https://github.com/conductor-is/quickbooks-desktop-node/commit/76c8b3530f7e546ef8c66b6e952d465f3f2d484f))
* **internal:** codegen related update ([995760f](https://github.com/conductor-is/quickbooks-desktop-node/commit/995760f024ec3e61ae9884c5232e78850e2f1739))

## 12.42.0 (2025-12-05)

Full Changelog: [v12.41.0...v12.42.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.41.0...v12.42.0)

### Features

* **mcp:** add typescript check to code execution tool ([021b2d0](https://github.com/conductor-is/quickbooks-desktop-node/commit/021b2d028684d1404227b12aad5b755a11cae43d))


### Chores

* use latest @modelcontextprotocol/sdk ([e357a25](https://github.com/conductor-is/quickbooks-desktop-node/commit/e357a2573f2a844f3d750dcccb35f769075ca90d))

## 12.41.0 (2025-12-02)

Full Changelog: [v12.40.0...v12.41.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.40.0...v12.41.0)

### Features

* **mcp:** add detail field to docs search tool ([1da6d2a](https://github.com/conductor-is/quickbooks-desktop-node/commit/1da6d2a2a4884b13d13e6341848f97335c6983b3))
* **mcp:** return logs on code tool errors ([977d876](https://github.com/conductor-is/quickbooks-desktop-node/commit/977d8760ee9fca5f03c94f64a5b66c2a5023dcd2))


### Bug Fixes

* **mcp:** return tool execution error on api error ([4571eae](https://github.com/conductor-is/quickbooks-desktop-node/commit/4571eaeacde7c53190913a377571499f46ae7c57))

## 12.40.0 (2025-11-13)

Full Changelog: [v12.39.0...v12.40.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.39.0...v12.40.0)

### Features

* **mcp:** enable optional code execution tool on http mcp servers ([d167a15](https://github.com/conductor-is/quickbooks-desktop-node/commit/d167a15597367f1eacf85bbc27d404a504adfeb3))


### Bug Fixes

* **mcpb:** pin @anthropic-ai/mcpb version ([50c12b7](https://github.com/conductor-is/quickbooks-desktop-node/commit/50c12b74dc41dd547c312f88fe80c89f454f8ee1))
* **mcp:** return tool execution error on jq failure ([6634cc0](https://github.com/conductor-is/quickbooks-desktop-node/commit/6634cc01f3f763608f6924c5198bba674ec0b8ae))


### Chores

* **internal:** codegen related update ([a93c332](https://github.com/conductor-is/quickbooks-desktop-node/commit/a93c332d88480010085fa2af8466c8665da25a5b))
* **internal:** codegen related update ([65e0bac](https://github.com/conductor-is/quickbooks-desktop-node/commit/65e0bacdb4ea33e7a7e1746a5ef8b8fe4b265dcc))
* **internal:** grammar fix (it's -&gt; its) ([1e1452d](https://github.com/conductor-is/quickbooks-desktop-node/commit/1e1452ddd35cb4f94e7f2aaffa9bac83f0bc911b))
* mcp code tool explicit error message when missing a run function ([45fa155](https://github.com/conductor-is/quickbooks-desktop-node/commit/45fa1553ec9a546e94b3f1a68da7479ec7be557e))
* **mcp:** add friendlier MCP code tool errors on incorrect method invocations ([0786aa6](https://github.com/conductor-is/quickbooks-desktop-node/commit/0786aa6120d2f7d47152b33854e2a01763bc2fa6))
* **mcp:** add line numbers to code tool errors ([678df34](https://github.com/conductor-is/quickbooks-desktop-node/commit/678df34dbfa86c0d61779d8073383ce8905091d8))
* **mcp:** clarify http auth error ([cc9ecd1](https://github.com/conductor-is/quickbooks-desktop-node/commit/cc9ecd1e8f7057c0693dbb0fc48da2f9f85ef551))
* **mcp:** upgrade jq-web ([197bd33](https://github.com/conductor-is/quickbooks-desktop-node/commit/197bd33848c693ea7510cda88c92c4f9300ae2fe))
* use structured error when code execution tool errors ([baedc1f](https://github.com/conductor-is/quickbooks-desktop-node/commit/baedc1f81e05dc19b30dc1f593c23793ae971cdb))


### Documentation

* **mcp:** add a README button for one-click add to Cursor ([947ee8e](https://github.com/conductor-is/quickbooks-desktop-node/commit/947ee8edd4133df6cb8563ba3e21085dfee59fff))
* **mcp:** add a README link to add server to VS Code or Claude Code ([d687756](https://github.com/conductor-is/quickbooks-desktop-node/commit/d687756499c7d7c466d53a84dcc5af0ef004d72d))

## 12.39.0 (2025-10-19)

Full Changelog: [v12.38.0...v12.39.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.38.0...v12.39.0)

### Features

* **api:** api update ([a328664](https://github.com/conductor-is/quickbooks-desktop-node/commit/a328664e8eafe2bade7a0092d3f106861383fd75))

## 12.38.0 (2025-10-14)

Full Changelog: [v12.37.0...v12.38.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.37.0...v12.38.0)

### Features

* **api:** api update ([15db0da](https://github.com/conductor-is/quickbooks-desktop-node/commit/15db0da368640aedf4562690f0365201a86e55e7))
* **api:** api update ([9dd99f0](https://github.com/conductor-is/quickbooks-desktop-node/commit/9dd99f0c9aa16724bb8b82dba0021332c51fd817))
* **api:** api update ([48a5743](https://github.com/conductor-is/quickbooks-desktop-node/commit/48a574383425999c493a03601202fccbfc63f3fe))
* **api:** api update ([29ae4d2](https://github.com/conductor-is/quickbooks-desktop-node/commit/29ae4d21a3c5687631a8eb5e431aef20cb35ff64))


### Chores

* extract some types in mcp docs ([8a6aa57](https://github.com/conductor-is/quickbooks-desktop-node/commit/8a6aa572c7e329852957555d583f168f44279621))
* **internal:** use npm pack for build uploads ([6611b4d](https://github.com/conductor-is/quickbooks-desktop-node/commit/6611b4d9463a6adc01caf20957095c00b5745786))

## 12.37.0 (2025-10-06)

Full Changelog: [v12.36.1...v12.37.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.36.1...v12.37.0)

### Features

* **api:** api update ([8c3d1cc](https://github.com/conductor-is/quickbooks-desktop-node/commit/8c3d1cc5c1c768c09e496c1788713142c2c23fc2))


### Chores

* **internal:** remove .eslintcache ([2384419](https://github.com/conductor-is/quickbooks-desktop-node/commit/23844190a8f395b158d039112043baf7cff80a47))

## 12.36.1 (2025-09-30)

Full Changelog: [v12.36.0...v12.36.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.36.0...v12.36.1)

### Bug Fixes

* **mcp:** fix cli argument parsing logic ([2e49f0c](https://github.com/conductor-is/quickbooks-desktop-node/commit/2e49f0ca193e4a58818453946f090dbac061a57b))
* **mcp:** resolve a linting issue in server code ([2f9c47f](https://github.com/conductor-is/quickbooks-desktop-node/commit/2f9c47f73b52bf6172459bbeace145711fcc9895))


### Performance Improvements

* faster formatting ([82b7a6d](https://github.com/conductor-is/quickbooks-desktop-node/commit/82b7a6dd1d06b2685636ffcb1017d051accde9aa))


### Chores

* **internal:** codegen related update ([3b69b19](https://github.com/conductor-is/quickbooks-desktop-node/commit/3b69b194b8a4c40a04ef5ff369133701d9984253))
* **internal:** fix incremental formatting in some cases ([ccc30c2](https://github.com/conductor-is/quickbooks-desktop-node/commit/ccc30c25c0357b25843c64ac64a83309ee083004))
* **internal:** ignore .eslintcache ([aa64e62](https://github.com/conductor-is/quickbooks-desktop-node/commit/aa64e627d6b7d52612bb1d15d486a1de5a2d6649))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([841cfea](https://github.com/conductor-is/quickbooks-desktop-node/commit/841cfeaab384e81885dd2a4c7710c4c3ce46ad8b))
* **mcp:** allow pointing `docs_search` tool at other URLs ([cbc2d89](https://github.com/conductor-is/quickbooks-desktop-node/commit/cbc2d8951983215cab6ac6d20cb48583127998fb))
* update lockfile ([8b76186](https://github.com/conductor-is/quickbooks-desktop-node/commit/8b76186e92e42a4b2c1f85a7fb8bc5e3f77a2c35))

## 12.36.0 (2025-09-24)

Full Changelog: [v12.35.0...v12.36.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.35.0...v12.36.0)

### Features

* **mcp:** add option for including docs tools ([a8ec8dc](https://github.com/conductor-is/quickbooks-desktop-node/commit/a8ec8dceb7c5fd0fbbbec98902a7435ed4048a6f))
* **mcp:** enable experimental docs search tool ([4039789](https://github.com/conductor-is/quickbooks-desktop-node/commit/4039789ae43e24a83e0082e3ee70019288195091))


### Chores

* do not install brew dependencies in ./scripts/bootstrap by default ([844274b](https://github.com/conductor-is/quickbooks-desktop-node/commit/844274b89d129598b9eba6d15e4def6034441b9c))

## 12.35.0 (2025-09-19)

Full Changelog: [v12.34.0...v12.35.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.34.0...v12.35.0)

### Features

* **mcp:** add docs search tool ([08b0a42](https://github.com/conductor-is/quickbooks-desktop-node/commit/08b0a428e8f8244f488b1e7abaeaefdda71d5fb0))


### Chores

* **codegen:** internal codegen update ([6a83300](https://github.com/conductor-is/quickbooks-desktop-node/commit/6a833009b877656caa60348b54f60916cb10ff3b))
* **internal:** gitignore .mcpb files ([deaeba4](https://github.com/conductor-is/quickbooks-desktop-node/commit/deaeba4e54ff996818f28d5ce13ecd9fcc0c4049))

## 12.34.0 (2025-09-18)

Full Changelog: [v12.33.0...v12.34.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.33.0...v12.34.0)

### Features

* **api:** api update ([886901a](https://github.com/conductor-is/quickbooks-desktop-node/commit/886901a6ccb88823f1e752b64312ff5ab99009ef))


### Chores

* **mcp:** rename dxt to mcpb ([5bd72f8](https://github.com/conductor-is/quickbooks-desktop-node/commit/5bd72f8df7952104a0f08628b2bf240c4f38e567))

## 12.33.0 (2025-09-17)

Full Changelog: [v12.32.0...v12.33.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.32.0...v12.33.0)

### Features

* **api:** api update ([7a93ab6](https://github.com/conductor-is/quickbooks-desktop-node/commit/7a93ab638483e744d09a60042b7d67d13ef86ecb))


### Bug Fixes

* **ci:** set permissions for DXT publish action ([91974a0](https://github.com/conductor-is/quickbooks-desktop-node/commit/91974a0ade920a844fd5de7da42ffc7b56467c1b))

## 12.32.0 (2025-09-16)

Full Changelog: [v12.31.1...v12.32.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.31.1...v12.32.0)

### Features

* **api:** api update ([f119b09](https://github.com/conductor-is/quickbooks-desktop-node/commit/f119b0992bf357215a16289efdcb23c4a57dad29))

## 12.31.1 (2025-09-12)

Full Changelog: [v12.31.0...v12.31.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.31.0...v12.31.1)

### Bug Fixes

* coerce nullable values to undefined ([e308428](https://github.com/conductor-is/quickbooks-desktop-node/commit/e3084284be693103d3bf2f33afa039d8237e5068))


### Chores

* **internal:** codegen related update ([a58c26e](https://github.com/conductor-is/quickbooks-desktop-node/commit/a58c26e7e83522052668f2f01f157c8be4ee06a0))
* **internal:** codegen related update ([5ad6ea8](https://github.com/conductor-is/quickbooks-desktop-node/commit/5ad6ea8517a0ec18bc0249e0a6c671ee90df4068))

## 12.31.0 (2025-09-05)

Full Changelog: [v12.30.0...v12.31.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.30.0...v12.31.0)

### Features

* **api:** api update ([2bf3d17](https://github.com/conductor-is/quickbooks-desktop-node/commit/2bf3d17a29074fd5cbbdbbc05f26a7d0b4c108fb))
* **mcp:** add mcp bundles to build script ([2d26370](https://github.com/conductor-is/quickbooks-desktop-node/commit/2d26370c6be8be16afbf899f575bf282dd305a19))
* **mcp:** allow setting logging level ([8aee864](https://github.com/conductor-is/quickbooks-desktop-node/commit/8aee864a595e780518f3c89948f4e3f444af538b))
* **mcp:** expose client options in `streamableHTTPApp` ([cf599f0](https://github.com/conductor-is/quickbooks-desktop-node/commit/cf599f05d730027b3761fc019ff589ac8d329242))


### Bug Fixes

* **mcp:** fix query options parsing ([2d72025](https://github.com/conductor-is/quickbooks-desktop-node/commit/2d7202575d5ccf54ec40c85ca547b0c4ad6d5bbb))


### Chores

* ci build action ([364d10b](https://github.com/conductor-is/quickbooks-desktop-node/commit/364d10bc14527498e97a4a52b5712b81d3846e0f))
* **internal:** codegen related update ([a63bce0](https://github.com/conductor-is/quickbooks-desktop-node/commit/a63bce01884e6d235b1d191831396ba1821f615a))
* **internal:** codegen related update ([e410a90](https://github.com/conductor-is/quickbooks-desktop-node/commit/e410a90e1702a2a8459369e395993e0a998a0fea))

## 12.30.0 (2025-08-27)

Full Changelog: [v12.29.0...v12.30.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.29.0...v12.30.0)

### Features

* **api:** api update ([9f81445](https://github.com/conductor-is/quickbooks-desktop-node/commit/9f814453c75d54172f8beae2c54daf23b19f4194))
* **api:** api update ([3f89bfb](https://github.com/conductor-is/quickbooks-desktop-node/commit/3f89bfb07ac3b60cca923b3906289accbaf4c923))
* **api:** api update ([96663ad](https://github.com/conductor-is/quickbooks-desktop-node/commit/96663adc38034dc1cd1b0a0dc8580e0c91c88803))

## 12.29.0 (2025-08-27)

Full Changelog: [v12.28.0...v12.29.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.28.0...v12.29.0)

### Features

* **api:** api update ([3703fb4](https://github.com/conductor-is/quickbooks-desktop-node/commit/3703fb43793f1e023043ccaa858119d1447efca1))
* **api:** api update ([1ddc619](https://github.com/conductor-is/quickbooks-desktop-node/commit/1ddc6191b9ea2f320b91a9886980b20178a4525a))
* **api:** api update ([4a4b0ce](https://github.com/conductor-is/quickbooks-desktop-node/commit/4a4b0ceef265ead222b4eaa2d91ef7b9394cd464))
* **api:** api update ([94bc373](https://github.com/conductor-is/quickbooks-desktop-node/commit/94bc37346561ab11f54c6658d338cc132db1690d))
* **mcp:** add option to infer mcp client ([3a65daa](https://github.com/conductor-is/quickbooks-desktop-node/commit/3a65daae0164c0c6a7d95686f6e694ea8988e95f))


### Chores

* **internal:** codegen related update ([8d4c583](https://github.com/conductor-is/quickbooks-desktop-node/commit/8d4c583e919d0b1bd72a0ea5b5e36e80093af61c))
* **internal:** make mcp-server publishing public by defaut ([acc69ba](https://github.com/conductor-is/quickbooks-desktop-node/commit/acc69babc182c7e8d7e3bc524b3f1d4801ea1293))
* **mcp:** update package.json ([d912aa7](https://github.com/conductor-is/quickbooks-desktop-node/commit/d912aa79287b90ab4cdadd9e6677eb9062915c6d))
* **mcp:** update types ([dc6be3e](https://github.com/conductor-is/quickbooks-desktop-node/commit/dc6be3e0d5cba5b901aafd01bf19dd1a450c4f2a))
* update CI script ([30c820d](https://github.com/conductor-is/quickbooks-desktop-node/commit/30c820d74b4af4bce5b198e8474b3febabfaea99))

## 12.28.0 (2025-08-20)

Full Changelog: [v12.27.0...v12.28.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.27.0...v12.28.0)

### Features

* **api:** api update ([7857fef](https://github.com/conductor-is/quickbooks-desktop-node/commit/7857fef883d0ee8dd6a10d94ffb42bc260f180fa))

## 12.27.0 (2025-08-20)

Full Changelog: [v12.26.0...v12.27.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.26.0...v12.27.0)

### Features

* **mcp:** add code execution tool ([7b01353](https://github.com/conductor-is/quickbooks-desktop-node/commit/7b0135365dd0dc2d9f91fa7d122421f37d42ef2f))


### Chores

* **mcp:** add cors to oauth metadata route ([6385ee1](https://github.com/conductor-is/quickbooks-desktop-node/commit/6385ee194bb0dd513a7a6db182353e5eb18d3ef6))

## 12.26.0 (2025-08-19)

Full Changelog: [v12.25.0...v12.26.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.25.0...v12.26.0)

### Features

* **mcp:** parse query string as mcp client options in mcp server ([acefbd7](https://github.com/conductor-is/quickbooks-desktop-node/commit/acefbd7484bc15ebfd2a31b347611d4dc527e826))


### Chores

* **internal:** refactor array check ([a4cc9e1](https://github.com/conductor-is/quickbooks-desktop-node/commit/a4cc9e103c4c10ec6d836186af6e662b3add0a14))

## 12.25.0 (2025-08-16)

Full Changelog: [v12.24.0...v12.25.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.24.0...v12.25.0)

### Features

* **api:** api update ([7d09a12](https://github.com/conductor-is/quickbooks-desktop-node/commit/7d09a122539dcf3bbffdf043b3092226a5deb5c8))
* **api:** api update ([e476309](https://github.com/conductor-is/quickbooks-desktop-node/commit/e476309857de6063334128bab36becf04de7f7da))
* **api:** api update ([eb21c5d](https://github.com/conductor-is/quickbooks-desktop-node/commit/eb21c5d12ef2f710760dd3a07bc75e09422839a9))
* **api:** api update ([3c961a8](https://github.com/conductor-is/quickbooks-desktop-node/commit/3c961a87b5043c1fddfdd41a183dd712fab23d39))
* **api:** api update ([62084ae](https://github.com/conductor-is/quickbooks-desktop-node/commit/62084aea02b48742ba492cdcea81bed042401043))


### Chores

* **internal:** formatting change ([400ef30](https://github.com/conductor-is/quickbooks-desktop-node/commit/400ef301ad4ad30b21f8edb99b7372d6811dd162))
* **mcp:** update README ([e5f31bc](https://github.com/conductor-is/quickbooks-desktop-node/commit/e5f31bc2c6d5718376897b723e4ef51283e38af6))

## 12.24.0 (2025-08-15)

Full Changelog: [v12.23.1...v12.24.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.23.1...v12.24.0)

### Features

* **api:** api update ([39ed5ec](https://github.com/conductor-is/quickbooks-desktop-node/commit/39ed5ec545a97b3fff93b2390ab74a1824e35421))

## 12.23.1 (2025-08-15)

Full Changelog: [v12.23.0...v12.23.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.23.0...v12.23.1)

### Chores

* **internal:** codegen related update ([396eaab](https://github.com/conductor-is/quickbooks-desktop-node/commit/396eaabbc520c992266c8b7d095c92cffc61d5d8))

## 12.23.0 (2025-08-15)

Full Changelog: [v12.22.0...v12.23.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.22.0...v12.23.0)

### Features

* **api:** api update ([70c807c](https://github.com/conductor-is/quickbooks-desktop-node/commit/70c807c4c63ca6061ca98482f5baae6e22a145a2))
* **api:** api update ([410d0e3](https://github.com/conductor-is/quickbooks-desktop-node/commit/410d0e3823fc4101a48e5542d6df64ef9433c0bb))
* **api:** api update ([86a807c](https://github.com/conductor-is/quickbooks-desktop-node/commit/86a807cb07d8a55dc75e497c275e5046219870ca))
* **api:** api update ([70e460c](https://github.com/conductor-is/quickbooks-desktop-node/commit/70e460cea461a80fe057c6d184febe88ebc23b40))

## 12.22.0 (2025-08-12)

Full Changelog: [v12.21.0...v12.22.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.21.0...v12.22.0)

### Features

* **api:** api update ([8ebe451](https://github.com/conductor-is/quickbooks-desktop-node/commit/8ebe4518d97b3f82ddb12b619efe45dade947457))

## 12.21.0 (2025-08-04)

Full Changelog: [v12.20.0...v12.21.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.20.0...v12.21.0)

### Features

* **api:** api update ([7078afa](https://github.com/conductor-is/quickbooks-desktop-node/commit/7078afab7899b70674c089ebc16b996429db9db2))
* **api:** api update ([d2a918d](https://github.com/conductor-is/quickbooks-desktop-node/commit/d2a918d2c5f18e95f89c0ce989d4a10c7df6a8d7))
* **mcp:** add logging when environment variable is set ([67ecdc8](https://github.com/conductor-is/quickbooks-desktop-node/commit/67ecdc8701f2cf5aa998fd215ec60dc026121d81))

## 12.20.0 (2025-08-01)

Full Changelog: [v12.19.0...v12.20.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.19.0...v12.20.0)

### Features

* **api:** api update ([02803dc](https://github.com/conductor-is/quickbooks-desktop-node/commit/02803dcd83e2982a7d648a4ce5bb34193d59d23e))
* **api:** api update ([8070972](https://github.com/conductor-is/quickbooks-desktop-node/commit/80709722c53dda66b72507a27c74dbd8689042f0))

## 12.19.0 (2025-08-01)

Full Changelog: [v12.18.2...v12.19.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.18.2...v12.19.0)

### Features

* **api:** api update ([1ccd1f6](https://github.com/conductor-is/quickbooks-desktop-node/commit/1ccd1f6db5ee47e6960f11f03fb2e390781e9619))

## 12.18.2 (2025-08-01)

Full Changelog: [v12.18.1...v12.18.2](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.18.1...v12.18.2)

### Bug Fixes

* **mcp:** avoid sending `jq_filter` to base API ([fac3d68](https://github.com/conductor-is/quickbooks-desktop-node/commit/fac3d68b0cf1a3c5efdb3bc6aea4e72705871be5))
* **mcp:** fix tool description of jq_filter ([74a9c5a](https://github.com/conductor-is/quickbooks-desktop-node/commit/74a9c5acd6c12b4a5f6bcdfe961b14a8889364cd))
* **mcp:** reverse validJson capability option and limit scope ([523b818](https://github.com/conductor-is/quickbooks-desktop-node/commit/523b818b04ad4ec622f0f91a446f854cca06482f))


### Chores

* **internal:** remove redundant imports config ([86d1e55](https://github.com/conductor-is/quickbooks-desktop-node/commit/86d1e550d1c7d517c0872126cdfa22de842cb180))

## 12.18.1 (2025-07-24)

Full Changelog: [v12.18.0...v12.18.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.18.0...v12.18.1)

### Chores

* **internal:** codegen related update ([a414ede](https://github.com/conductor-is/quickbooks-desktop-node/commit/a414eded634b791ccc0bbc0e9a2cb043027ee6ae))

## 12.18.0 (2025-07-23)

Full Changelog: [v12.17.0...v12.18.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.17.0...v12.18.0)

### Features

* **api:** api update ([19998e0](https://github.com/conductor-is/quickbooks-desktop-node/commit/19998e065e6f16fcf6ccab254348a6e7e6fbc821))

## 12.17.0 (2025-07-21)

Full Changelog: [v12.16.0...v12.17.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.16.0...v12.17.0)

### Features

* **api:** api update ([8484c10](https://github.com/conductor-is/quickbooks-desktop-node/commit/8484c1086f36e3f5cd734dabe7b3edbe5d37cf57))

## 12.16.0 (2025-07-19)

Full Changelog: [v12.15.1...v12.16.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.15.1...v12.16.0)

### Features

* **api:** api update ([0ba3124](https://github.com/conductor-is/quickbooks-desktop-node/commit/0ba3124587805865a45fb97f37eae3a1976314ed))


### Bug Fixes

* **mcp:** include required section for top-level properties and support naming transformations ([6a09f0c](https://github.com/conductor-is/quickbooks-desktop-node/commit/6a09f0c57aba769fc07efb34ff73f9c072761d8f))


### Chores

* **mcp:** formatting ([76d8f5d](https://github.com/conductor-is/quickbooks-desktop-node/commit/76d8f5d877b1bccb475857abbdbebc22c53930ac))

## 12.15.1 (2025-07-16)

Full Changelog: [v12.15.0...v12.15.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.15.0...v12.15.1)

### Bug Fixes

* **client:** use correct alias for conductorEndUserId ([cdc4ca9](https://github.com/conductor-is/quickbooks-desktop-node/commit/cdc4ca938e662abf153a79408b74669a5eca5599))
* **mcp:** support jq filtering on cloudflare workers ([bbf333b](https://github.com/conductor-is/quickbooks-desktop-node/commit/bbf333b9c7e4d54398a8a04c60c462e50c1e01a7))


### Chores

* **mcp:** rework imports in tools ([500e8f5](https://github.com/conductor-is/quickbooks-desktop-node/commit/500e8f583b23b0f6dd092a2fe3f10945267c9c57))

## 12.15.0 (2025-07-11)

Full Changelog: [v12.14.0...v12.15.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.14.0...v12.15.0)

### Features

* **mcp:** support filtering tool results by a jq expression ([da4b1fc](https://github.com/conductor-is/quickbooks-desktop-node/commit/da4b1fcb30c2ba4c05a1b324171d636d8213fe71))


### Bug Fixes

* **mcp:** relax input type for asTextContextResult ([b200650](https://github.com/conductor-is/quickbooks-desktop-node/commit/b200650b5e917b26f0309c29bb5d090f1841c729))


### Chores

* make some internal functions async ([6abccc5](https://github.com/conductor-is/quickbooks-desktop-node/commit/6abccc50c10ba291d49bc8292d75a7bf0c1a2f87))

## 12.14.0 (2025-07-08)

Full Changelog: [v12.13.0...v12.14.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.13.0...v12.14.0)

### Features

* **api:** api update ([fd43535](https://github.com/conductor-is/quickbooks-desktop-node/commit/fd435352f7c64549b5a30f83e5e6326c6f4df936))


### Bug Fixes

* **build:** bump node version in CI build to 20 to be compatible with MCP package ([61506ab](https://github.com/conductor-is/quickbooks-desktop-node/commit/61506abbd8ea5e18c9b729c63e63667da9e73574))
* **client:** don't send `Content-Type` for bodyless methods ([a0a0201](https://github.com/conductor-is/quickbooks-desktop-node/commit/a0a0201b8418f9fcfe2784a80534ff96e259c940))


### Chores

* **ci:** only run for pushes and fork pull requests ([ac6a16d](https://github.com/conductor-is/quickbooks-desktop-node/commit/ac6a16d0060edeee06cb5c3c8bc4fb05451f987f))
* mention unit type in timeout docs ([fbaa38d](https://github.com/conductor-is/quickbooks-desktop-node/commit/fbaa38dd0ad2e1a95ec7862470212af338a42364))

## 12.13.0 (2025-06-27)

Full Changelog: [v12.12.0...v12.13.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.12.0...v12.13.0)

### Features

* **api:** api update ([431d5df](https://github.com/conductor-is/quickbooks-desktop-node/commit/431d5df44eb8de9edd3c38f551be791066e797a9))


### Bug Fixes

* **ci:** release-doctor — report correct token name ([8de56f9](https://github.com/conductor-is/quickbooks-desktop-node/commit/8de56f990ba27ec66969257f8ecd863ab0b81fef))


### Refactors

* **types:** replace Record with mapped types ([db9abc3](https://github.com/conductor-is/quickbooks-desktop-node/commit/db9abc39cd9f66cc9f41e9eb580268879d4683f0))

## 12.12.0 (2025-06-17)

Full Changelog: [v12.11.0...v12.12.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.11.0...v12.12.0)

### Features

* **api:** api update ([3cdca37](https://github.com/conductor-is/quickbooks-desktop-node/commit/3cdca3781a5499d2c9d6c5179f1b89b4c21ecea0))
* **client:** add support for endpoint-specific base URLs ([6d01197](https://github.com/conductor-is/quickbooks-desktop-node/commit/6d011975f83dbb3f7a1d0445e1594c50a5caf71e))


### Chores

* **ci:** enable for pull requests ([5a0335f](https://github.com/conductor-is/quickbooks-desktop-node/commit/5a0335fa6e632abffec5760944d5dc29f1a62826))

## 12.11.0 (2025-06-14)

Full Changelog: [v12.10.0...v12.11.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.10.0...v12.11.0)

### Features

* **mcp:** set X-Stainless-MCP header ([3030dbb](https://github.com/conductor-is/quickbooks-desktop-node/commit/3030dbbe329445f6341b8893e3407d97e80dda94))


### Bug Fixes

* publish script — handle NPM errors correctly ([5b293a3](https://github.com/conductor-is/quickbooks-desktop-node/commit/5b293a31fbcd50d8022d1bffc549d8690096f571))


### Chores

* **internal:** make base APIResource abstract ([88bf90e](https://github.com/conductor-is/quickbooks-desktop-node/commit/88bf90e8f2612438059236b2ff18ec2ec93aa328))
* **mcp:** provides high-level initMcpServer function and exports known clients ([23068ef](https://github.com/conductor-is/quickbooks-desktop-node/commit/23068ef9c6fb86cd9ad82991b11505d09dd47f19))

## 12.10.0 (2025-06-10)

Full Changelog: [v12.9.0...v12.10.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.9.0...v12.10.0)

### Features

* **api:** api update ([e933b41](https://github.com/conductor-is/quickbooks-desktop-node/commit/e933b411d299a33c6968aa89b0ac5ec546415ee7))

## 12.9.0 (2025-06-06)

Full Changelog: [v12.8.1...v12.9.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.8.1...v12.9.0)

### Features

* **mcp:** implement support for binary responses ([e5261e6](https://github.com/conductor-is/quickbooks-desktop-node/commit/e5261e6e4aaf89d7a06aeed09214e18a84d1a83c))


### Chores

* **docs:** use top-level-await in example snippets ([1b9e6e3](https://github.com/conductor-is/quickbooks-desktop-node/commit/1b9e6e39772f0bc760599e41fd20d674338dd90c))

## 12.8.1 (2025-06-03)

Full Changelog: [v12.8.0...v12.8.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.8.0...v12.8.1)

### Chores

* configure new SDK language ([d234759](https://github.com/conductor-is/quickbooks-desktop-node/commit/d23475905e81078975eeaff672679256b904c632))
* **docs:** grammar improvements ([9bee3cb](https://github.com/conductor-is/quickbooks-desktop-node/commit/9bee3cb5a034e7ecd7591147e98f3b87b040213c))
* improve publish-npm script --latest tag logic ([ac1f4d7](https://github.com/conductor-is/quickbooks-desktop-node/commit/ac1f4d73e44a970360a0a5a24993719a90e958a4))


### Documentation

* **pagination:** improve naming ([e1acccb](https://github.com/conductor-is/quickbooks-desktop-node/commit/e1acccbecbb0a602a6291be5beff32f93238d704))

## 12.8.0 (2025-05-16)

Full Changelog: [v12.7.0...v12.8.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.7.0...v12.8.0)

### Features

* **api:** api update ([1cc1ab0](https://github.com/conductor-is/quickbooks-desktop-node/commit/1cc1ab035ae761c9e3c173fc2082093c84a3808d))

## 12.7.0 (2025-05-08)

Full Changelog: [v12.6.0...v12.7.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.6.0...v12.7.0)

### Features

* **api:** api update ([34599ea](https://github.com/conductor-is/quickbooks-desktop-node/commit/34599eaac3866929c4b22a40d75fe6eaa3e018d9))

## 12.6.0 (2025-05-08)

Full Changelog: [v12.5.1...v12.6.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.5.1...v12.6.0)

### Features

* **api:** api update ([c8466b1](https://github.com/conductor-is/quickbooks-desktop-node/commit/c8466b11b9cd8e78488bcd5ce618f9769eb2747b))

## 12.5.1 (2025-05-07)

Full Changelog: [v12.5.0...v12.5.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.5.0...v12.5.1)

### Chores

* **ci:** bump node version for release workflows ([6e37f80](https://github.com/conductor-is/quickbooks-desktop-node/commit/6e37f8029c7922b4a49f4bb19967d587d9227e2a))


### Documentation

* add examples to tsdocs ([b012bf4](https://github.com/conductor-is/quickbooks-desktop-node/commit/b012bf49747351a33fa348ea601119e6f9dfacd1))

## 12.5.0 (2025-05-07)

Full Changelog: [v12.4.0...v12.5.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.4.0...v12.5.0)

### Features

* **api:** api update ([f671790](https://github.com/conductor-is/quickbooks-desktop-node/commit/f671790ebda0783620ce1eadc6e0a0b274b8f08b))

## 12.4.0 (2025-05-06)

Full Changelog: [v12.3.0...v12.4.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.3.0...v12.4.0)

### Features

* **api:** api update ([481e1d4](https://github.com/conductor-is/quickbooks-desktop-node/commit/481e1d4697f863a64f4fe0168b0c7d7dc60fa61f))

## 12.3.0 (2025-05-05)

Full Changelog: [v12.2.0...v12.3.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.2.0...v12.3.0)

### Features

* **api:** api update ([208ef03](https://github.com/conductor-is/quickbooks-desktop-node/commit/208ef037d3ace5e942abc9867ce085425fe7c345))


### Chores

* **ci:** add timeout thresholds for CI jobs ([37df6af](https://github.com/conductor-is/quickbooks-desktop-node/commit/37df6af010bb35c044ede41a75516672130e5afb))
* **ci:** only use depot for staging repos ([8ec95c0](https://github.com/conductor-is/quickbooks-desktop-node/commit/8ec95c04d01d933b9cbe500f8f1760fc7236c1f5))
* **internal:** codegen related update ([2defb28](https://github.com/conductor-is/quickbooks-desktop-node/commit/2defb2820fae0a40471305f5a707322ff4e6fba0))


### Documentation

* **readme:** fix typo ([21ab326](https://github.com/conductor-is/quickbooks-desktop-node/commit/21ab326aabf848ac936e8ead821f6e1f0f0d49a8))

## 12.2.0 (2025-04-23)

Full Changelog: [v12.1.0...v12.2.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.1.0...v12.2.0)

### Features

* **api:** api update ([a6cb55e](https://github.com/conductor-is/quickbooks-desktop-node/commit/a6cb55e7ffbd700ba9f4e52242a6a2fea6da7a2e))

## 12.1.0 (2025-04-18)

Full Changelog: [v12.0.2...v12.1.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.2...v12.1.0)

### Features

* **api:** api update ([569bff2](https://github.com/conductor-is/quickbooks-desktop-node/commit/569bff2f3b727dce08db4b5ac94354f6787ed033))

## 12.0.2 (2025-04-15)

Full Changelog: [v12.0.1...v12.0.2](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.1...v12.0.2)

### Bug Fixes

* **api:** improve type resolution when importing as a package ([#150](https://github.com/conductor-is/quickbooks-desktop-node/issues/150)) ([310dcea](https://github.com/conductor-is/quickbooks-desktop-node/commit/310dcea025e50e810e5429ca2668ee253a8bdc9b))
* **mcp:** remove unused tools.ts ([#151](https://github.com/conductor-is/quickbooks-desktop-node/issues/151)) ([8e0710f](https://github.com/conductor-is/quickbooks-desktop-node/commit/8e0710fa839a67d551a70192d478cb2839639029))


### Chores

* **client:** minor internal fixes ([f153ff1](https://github.com/conductor-is/quickbooks-desktop-node/commit/f153ff1db61cc2f8c9abe68535f58980f6aeaf01))
* **internal:** add aliases for Record and Array ([#149](https://github.com/conductor-is/quickbooks-desktop-node/issues/149)) ([c33b1e1](https://github.com/conductor-is/quickbooks-desktop-node/commit/c33b1e112787c0e814927c05d458a0107abb6499))
* **internal:** codegen related update ([#147](https://github.com/conductor-is/quickbooks-desktop-node/issues/147)) ([b6512ac](https://github.com/conductor-is/quickbooks-desktop-node/commit/b6512acb7ef3523ec8af64366387c54d2fcb92af))
* **internal:** reduce CI branch coverage ([8b848c1](https://github.com/conductor-is/quickbooks-desktop-node/commit/8b848c16a8ff197621c4165f0d851d6a40cf54da))
* **internal:** upload builds and expand CI branch coverage ([a1133a2](https://github.com/conductor-is/quickbooks-desktop-node/commit/a1133a29c60d7d954b756b80a0c3ffbf4331b9fb))
* **tests:** improve enum examples ([#152](https://github.com/conductor-is/quickbooks-desktop-node/issues/152)) ([0f6c39e](https://github.com/conductor-is/quickbooks-desktop-node/commit/0f6c39e589cd20e8f1ab33f9eb21bbeb636067ce))

## 12.0.1 (2025-04-03)

Full Changelog: [v12.0.0...v12.0.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0...v12.0.1)

### Documentation

* update migration note in README ([7061f8f](https://github.com/conductor-is/quickbooks-desktop-node/commit/7061f8fa032fd1beada1f9a6608596d293f85cf3))

## 12.0.0 (2025-04-03)

Full Changelog: [v12.0.0-beta.24...v12.0.0](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.24...v12.0.0)

### Features

* **api:** api update ([#142](https://github.com/conductor-is/quickbooks-desktop-node/issues/142)) ([e530dfd](https://github.com/conductor-is/quickbooks-desktop-node/commit/e530dfd0e3d00dc153839c6c98b679aa9312520b))

## 12.0.0-beta.24 (2025-04-02)

Full Changelog: [v12.0.0-beta.23...v12.0.0-beta.24](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.23...v12.0.0-beta.24)

### Bug Fixes

* **client:** send `X-Stainless-Timeout` in seconds ([#140](https://github.com/conductor-is/quickbooks-desktop-node/issues/140)) ([c7665c5](https://github.com/conductor-is/quickbooks-desktop-node/commit/c7665c522cfc7ca0624c95767d76f7f1e67a4687))
* **internal:** work around https://github.com/vercel/next.js/issues/76881 ([#138](https://github.com/conductor-is/quickbooks-desktop-node/issues/138)) ([28de41a](https://github.com/conductor-is/quickbooks-desktop-node/commit/28de41a915e9ed3ff9e01de6f51120c68cadf50b))

## 12.0.0-beta.23 (2025-03-27)

Full Changelog: [v12.0.0-beta.22...v12.0.0-beta.23](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.22...v12.0.0-beta.23)

### Features

* **api:** api update ([#135](https://github.com/conductor-is/quickbooks-desktop-node/issues/135)) ([ad39d6c](https://github.com/conductor-is/quickbooks-desktop-node/commit/ad39d6c98a029e4da6d367aed76dfbe7f07e1456))

## 12.0.0-beta.22 (2025-03-25)

Full Changelog: [v12.0.0-beta.21...v12.0.0-beta.22](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.21...v12.0.0-beta.22)

### Features

* **api:** api update ([#132](https://github.com/conductor-is/quickbooks-desktop-node/issues/132)) ([bb01fab](https://github.com/conductor-is/quickbooks-desktop-node/commit/bb01fabe63597ae5d0ceb6280360f14d83d66e0d))

## 12.0.0-beta.21 (2025-03-24)

Full Changelog: [v12.0.0-beta.20...v12.0.0-beta.21](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.20...v12.0.0-beta.21)

### Features

* **api:** api update ([#129](https://github.com/conductor-is/quickbooks-desktop-node/issues/129)) ([77d7950](https://github.com/conductor-is/quickbooks-desktop-node/commit/77d79507452968662aed3b7f51048cfb27e31055))

## 12.0.0-beta.20 (2025-03-23)

Full Changelog: [v12.0.0-beta.19...v12.0.0-beta.20](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.19...v12.0.0-beta.20)

### Features

* **api:** api update ([#126](https://github.com/conductor-is/quickbooks-desktop-node/issues/126)) ([657c0ab](https://github.com/conductor-is/quickbooks-desktop-node/commit/657c0abb6ad9d5d1024be5b37469ac737e641a90))

## 12.0.0-beta.19 (2025-03-23)

Full Changelog: [v12.0.0-beta.18...v12.0.0-beta.19](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.18...v12.0.0-beta.19)

### Features

* **api:** api update ([#124](https://github.com/conductor-is/quickbooks-desktop-node/issues/124)) ([3b40805](https://github.com/conductor-is/quickbooks-desktop-node/commit/3b40805bf831e42aa202c37e8b78cf3c3880bb0c))


### Bug Fixes

* avoid type error in certain environments ([#122](https://github.com/conductor-is/quickbooks-desktop-node/issues/122)) ([4859a1b](https://github.com/conductor-is/quickbooks-desktop-node/commit/4859a1b714452ff835cd6357b0fc015ddab6c831))

## 12.0.0-beta.18 (2025-03-20)

Full Changelog: [v12.0.0-beta.17...v12.0.0-beta.18](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.17...v12.0.0-beta.18)

### Features

* **api:** api update ([#101](https://github.com/conductor-is/quickbooks-desktop-node/issues/101)) ([370b88a](https://github.com/conductor-is/quickbooks-desktop-node/commit/370b88aa793ef9e9ee88c22777859eeb061806db))
* **api:** api update ([#103](https://github.com/conductor-is/quickbooks-desktop-node/issues/103)) ([9389a16](https://github.com/conductor-is/quickbooks-desktop-node/commit/9389a1686ff4a08b81f578627c7ddcf623f8a999))
* **api:** api update ([#104](https://github.com/conductor-is/quickbooks-desktop-node/issues/104)) ([f1b266f](https://github.com/conductor-is/quickbooks-desktop-node/commit/f1b266fc5bb1d01f89d215502bb7293800379ed7))
* **api:** api update ([#105](https://github.com/conductor-is/quickbooks-desktop-node/issues/105)) ([2f45315](https://github.com/conductor-is/quickbooks-desktop-node/commit/2f45315667957c9df8fb9cd9f2dd20fe610499db))
* **api:** api update ([#106](https://github.com/conductor-is/quickbooks-desktop-node/issues/106)) ([3f4e8a3](https://github.com/conductor-is/quickbooks-desktop-node/commit/3f4e8a384bebc48647db28eec1c56dbf79ac72d2))
* **api:** api update ([#107](https://github.com/conductor-is/quickbooks-desktop-node/issues/107)) ([ebfb468](https://github.com/conductor-is/quickbooks-desktop-node/commit/ebfb468119faf4d8d4737936e3c56415d965f9f8))
* **api:** api update ([#108](https://github.com/conductor-is/quickbooks-desktop-node/issues/108)) ([a6ea6e1](https://github.com/conductor-is/quickbooks-desktop-node/commit/a6ea6e1ca29a589f5e1c18ff9f201b19619a922d))
* **api:** api update ([#109](https://github.com/conductor-is/quickbooks-desktop-node/issues/109)) ([53fb55e](https://github.com/conductor-is/quickbooks-desktop-node/commit/53fb55e0754f8162e619533b9b47f6e3cd528a64))
* **api:** api update ([#110](https://github.com/conductor-is/quickbooks-desktop-node/issues/110)) ([25fb3a5](https://github.com/conductor-is/quickbooks-desktop-node/commit/25fb3a57ba09a6d7052a93fa93d0bb01200ceea0))
* **api:** api update ([#111](https://github.com/conductor-is/quickbooks-desktop-node/issues/111)) ([537ef68](https://github.com/conductor-is/quickbooks-desktop-node/commit/537ef680b0d331c0c364bba67949ef392d50f519))
* **api:** api update ([#112](https://github.com/conductor-is/quickbooks-desktop-node/issues/112)) ([7fe413c](https://github.com/conductor-is/quickbooks-desktop-node/commit/7fe413c4af22e638beefa3e0a3b4b74874326f8f))
* **api:** api update ([#113](https://github.com/conductor-is/quickbooks-desktop-node/issues/113)) ([a8b0491](https://github.com/conductor-is/quickbooks-desktop-node/commit/a8b04917eadc1e2d0d6d148df2a2f5a487bc951a))
* **api:** api update ([#114](https://github.com/conductor-is/quickbooks-desktop-node/issues/114)) ([52a1b76](https://github.com/conductor-is/quickbooks-desktop-node/commit/52a1b76782e2320c4a117874e70a816c99e11f14))
* **api:** api update ([#117](https://github.com/conductor-is/quickbooks-desktop-node/issues/117)) ([cd716db](https://github.com/conductor-is/quickbooks-desktop-node/commit/cd716db68fdf0731a2148d6e530433fc741e2df2))
* **api:** api update ([#118](https://github.com/conductor-is/quickbooks-desktop-node/issues/118)) ([7316e07](https://github.com/conductor-is/quickbooks-desktop-node/commit/7316e071f6946ab2f347c57d12c5768b03a08046))
* **api:** api update ([#119](https://github.com/conductor-is/quickbooks-desktop-node/issues/119)) ([00ec6c5](https://github.com/conductor-is/quickbooks-desktop-node/commit/00ec6c5aa74a6f5e3dfdbf4396c25942f8d90ce3))
* **api:** api update ([#120](https://github.com/conductor-is/quickbooks-desktop-node/issues/120)) ([ac07ada](https://github.com/conductor-is/quickbooks-desktop-node/commit/ac07ada847306773b7928e9075e1c0f6a06124c4))


### Chores

* **exports:** cleaner resource index imports ([#115](https://github.com/conductor-is/quickbooks-desktop-node/issues/115)) ([39278ad](https://github.com/conductor-is/quickbooks-desktop-node/commit/39278ade488ea141215ff99a39dd638c6ec39bc2))
* **exports:** stop using path fallbacks ([#116](https://github.com/conductor-is/quickbooks-desktop-node/issues/116)) ([2c8f7ee](https://github.com/conductor-is/quickbooks-desktop-node/commit/2c8f7ee968174a1adf8067e7f2f76a6cc5894509))

## 12.0.0-beta.17 (2025-03-17)

Full Changelog: [v12.0.0-beta.16...v12.0.0-beta.17](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.16...v12.0.0-beta.17)

### Features

* **api:** api update ([#98](https://github.com/conductor-is/quickbooks-desktop-node/issues/98)) ([a5c5ef6](https://github.com/conductor-is/quickbooks-desktop-node/commit/a5c5ef66414621451e751b54d25b2a63cc58b086))

## 12.0.0-beta.16 (2025-03-15)

Full Changelog: [v12.0.0-beta.15...v12.0.0-beta.16](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.15...v12.0.0-beta.16)

### Features

* **api:** api update ([#95](https://github.com/conductor-is/quickbooks-desktop-node/issues/95)) ([616aa58](https://github.com/conductor-is/quickbooks-desktop-node/commit/616aa58a0e1745b446048ac66974675efbf3df95))

## 12.0.0-beta.15 (2025-03-14)

Full Changelog: [v12.0.0-beta.14...v12.0.0-beta.15](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.14...v12.0.0-beta.15)

### Bug Fixes

* **exports:** ensure resource imports don't require /index ([#93](https://github.com/conductor-is/quickbooks-desktop-node/issues/93)) ([d5a7a04](https://github.com/conductor-is/quickbooks-desktop-node/commit/d5a7a049695f5d02ecd205c0579ad88c9726d680))


### Chores

* **internal:** remove extra empty newlines ([#91](https://github.com/conductor-is/quickbooks-desktop-node/issues/91)) ([3829e01](https://github.com/conductor-is/quickbooks-desktop-node/commit/3829e0110f527a7f1ebf7248b4066af098369126))

## 12.0.0-beta.14 (2025-03-12)

Full Changelog: [v12.0.0-beta.13...v12.0.0-beta.14](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.13...v12.0.0-beta.14)

### Features

* add SKIP_BREW env var to ./scripts/bootstrap ([#87](https://github.com/conductor-is/quickbooks-desktop-node/issues/87)) ([e98884e](https://github.com/conductor-is/quickbooks-desktop-node/commit/e98884ed6ef44f24e40d434a5e762ccf10f2421d))
* **api:** api update ([#83](https://github.com/conductor-is/quickbooks-desktop-node/issues/83)) ([89f3a70](https://github.com/conductor-is/quickbooks-desktop-node/commit/89f3a7075b22c248de31e89475827398a7b223dd))
* **api:** api update ([#86](https://github.com/conductor-is/quickbooks-desktop-node/issues/86)) ([9d5acc7](https://github.com/conductor-is/quickbooks-desktop-node/commit/9d5acc7a1f7ac06a3c39197d02e156a0c5f8ebcd))
* **api:** api update ([#89](https://github.com/conductor-is/quickbooks-desktop-node/issues/89)) ([472234a](https://github.com/conductor-is/quickbooks-desktop-node/commit/472234a01ef2d0fdde92204933d22904158b7758))
* **client:** accept RFC6838 JSON content types ([#88](https://github.com/conductor-is/quickbooks-desktop-node/issues/88)) ([ce6ae46](https://github.com/conductor-is/quickbooks-desktop-node/commit/ce6ae4679fb078601f989f94788e78fd000d5585))


### Chores

* **internal:** codegen related update ([#85](https://github.com/conductor-is/quickbooks-desktop-node/issues/85)) ([ef8af4e](https://github.com/conductor-is/quickbooks-desktop-node/commit/ef8af4ea23c8a637a969c94432ccc9552208f323))

## 12.0.0-beta.13 (2025-03-06)

Full Changelog: [v12.0.0-beta.12...v12.0.0-beta.13](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.12...v12.0.0-beta.13)

### Features

* **api:** api update ([#80](https://github.com/conductor-is/quickbooks-desktop-node/issues/80)) ([3eea3ba](https://github.com/conductor-is/quickbooks-desktop-node/commit/3eea3ba349665eb14729a65dec2c08cce7f0b47e))

## 12.0.0-beta.12 (2025-03-06)

Full Changelog: [v12.0.0-beta.11...v12.0.0-beta.12](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.11...v12.0.0-beta.12)

### Features

* **api:** api update ([#75](https://github.com/conductor-is/quickbooks-desktop-node/issues/75)) ([203bdf8](https://github.com/conductor-is/quickbooks-desktop-node/commit/203bdf84896138359cdbb3ee27c9d6e13020b2be))
* **api:** api update ([#77](https://github.com/conductor-is/quickbooks-desktop-node/issues/77)) ([165a587](https://github.com/conductor-is/quickbooks-desktop-node/commit/165a587cf8157548426eeae27448640ed18d19fc))
* **api:** api update ([#78](https://github.com/conductor-is/quickbooks-desktop-node/issues/78)) ([37a1019](https://github.com/conductor-is/quickbooks-desktop-node/commit/37a101918f3598c3489cada5b6f108afe2c3f2e1))

## 12.0.0-beta.11 (2025-03-05)

Full Changelog: [v12.0.0-beta.10...v12.0.0-beta.11](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.10...v12.0.0-beta.11)

### Features

* **api:** api update ([#67](https://github.com/conductor-is/quickbooks-desktop-node/issues/67)) ([57eff6f](https://github.com/conductor-is/quickbooks-desktop-node/commit/57eff6f2f1f50dd239dff2caab088acb0904a670))
* **api:** api update ([#68](https://github.com/conductor-is/quickbooks-desktop-node/issues/68)) ([89a10fe](https://github.com/conductor-is/quickbooks-desktop-node/commit/89a10fe7257d423bbf291580ad4e5ec7a3ae1efb))
* **api:** api update ([#69](https://github.com/conductor-is/quickbooks-desktop-node/issues/69)) ([ee19438](https://github.com/conductor-is/quickbooks-desktop-node/commit/ee194388b3e9a79007de8608d6d78fa15677949f))
* **api:** api update ([#70](https://github.com/conductor-is/quickbooks-desktop-node/issues/70)) ([5f8eb11](https://github.com/conductor-is/quickbooks-desktop-node/commit/5f8eb11599684f962bd9f596727c552667d7dfbc))
* **api:** api update ([#71](https://github.com/conductor-is/quickbooks-desktop-node/issues/71)) ([3366574](https://github.com/conductor-is/quickbooks-desktop-node/commit/33665749f70db71a6b2b99b9d8385e1fdff024ed))
* **api:** api update ([#72](https://github.com/conductor-is/quickbooks-desktop-node/issues/72)) ([593e339](https://github.com/conductor-is/quickbooks-desktop-node/commit/593e3392ec9f411ef5018d7630da24667dab0918))
* **api:** api update ([#73](https://github.com/conductor-is/quickbooks-desktop-node/issues/73)) ([865944c](https://github.com/conductor-is/quickbooks-desktop-node/commit/865944c917d89a7379f19ee8dbfdd49c80761c3c))


### Chores

* **internal:** codegen related update ([#65](https://github.com/conductor-is/quickbooks-desktop-node/issues/65)) ([67a702f](https://github.com/conductor-is/quickbooks-desktop-node/commit/67a702f1ba6d1603db597e7e4df094ee7042f75d))

## 12.0.0-beta.10 (2025-02-27)

Full Changelog: [v12.0.0-beta.9...v12.0.0-beta.10](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.9...v12.0.0-beta.10)

### Features

* **api:** api update ([#60](https://github.com/conductor-is/quickbooks-desktop-node/issues/60)) ([a064331](https://github.com/conductor-is/quickbooks-desktop-node/commit/a064331a99ac20e3fde0669d09ec369a3bf929d2))
* **api:** api update ([#62](https://github.com/conductor-is/quickbooks-desktop-node/issues/62)) ([30c55c2](https://github.com/conductor-is/quickbooks-desktop-node/commit/30c55c2f2f88c390f4fb7dd65fdb0ae741d6b609))
* **api:** api update ([#63](https://github.com/conductor-is/quickbooks-desktop-node/issues/63)) ([e9d35b2](https://github.com/conductor-is/quickbooks-desktop-node/commit/e9d35b2d757eb838993d10aed1a968f5ce135f83))

## 12.0.0-beta.9 (2025-02-24)

Full Changelog: [v12.0.0-beta.8...v12.0.0-beta.9](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.8...v12.0.0-beta.9)

### Features

* **api:** api update ([#56](https://github.com/conductor-is/quickbooks-desktop-node/issues/56)) ([5ae43e7](https://github.com/conductor-is/quickbooks-desktop-node/commit/5ae43e734811448f8be026adc3a083987db14a56))
* **api:** api update ([#58](https://github.com/conductor-is/quickbooks-desktop-node/issues/58)) ([19059e8](https://github.com/conductor-is/quickbooks-desktop-node/commit/19059e8441810fe594960dbf3af995ea6ac9e4ca))

## 12.0.0-beta.8 (2025-02-24)

Full Changelog: [v12.0.0-beta.7...v12.0.0-beta.8](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.7...v12.0.0-beta.8)

### Features

* **api:** api update ([#52](https://github.com/conductor-is/quickbooks-desktop-node/issues/52)) ([da93300](https://github.com/conductor-is/quickbooks-desktop-node/commit/da9330019d5f88069dfb3fef452ee8d49b3dbc68))
* **api:** api update ([#54](https://github.com/conductor-is/quickbooks-desktop-node/issues/54)) ([e1a287d](https://github.com/conductor-is/quickbooks-desktop-node/commit/e1a287d2f4264cf229c20ee3db0399e568f00b9a))

## 12.0.0-beta.7 (2025-02-23)

Full Changelog: [v12.0.0-beta.6...v12.0.0-beta.7](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.6...v12.0.0-beta.7)

### Features

* **api:** api update ([#49](https://github.com/conductor-is/quickbooks-desktop-node/issues/49)) ([22bf279](https://github.com/conductor-is/quickbooks-desktop-node/commit/22bf27956d568b34ad22916c069f91d7eaea3556))

## 12.0.0-beta.6 (2025-02-23)

Full Changelog: [v12.0.0-beta.5...v12.0.0-beta.6](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.5...v12.0.0-beta.6)

### Features

* **api:** api update ([#46](https://github.com/conductor-is/quickbooks-desktop-node/issues/46)) ([e135bb5](https://github.com/conductor-is/quickbooks-desktop-node/commit/e135bb5465037e64f2f86229d6db7393c923a72b))

## 12.0.0-beta.5 (2025-02-23)

Full Changelog: [v12.0.0-beta.4...v12.0.0-beta.5](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.4...v12.0.0-beta.5)

### Features

* **api:** api update ([#39](https://github.com/conductor-is/quickbooks-desktop-node/issues/39)) ([2b02cbc](https://github.com/conductor-is/quickbooks-desktop-node/commit/2b02cbc118423a1e65e254eaab43c2cfa8750826))
* **api:** api update ([#42](https://github.com/conductor-is/quickbooks-desktop-node/issues/42)) ([f4724e0](https://github.com/conductor-is/quickbooks-desktop-node/commit/f4724e09acfcb2567a63510bd6e0b348599aa7f4))
* **api:** api update ([#43](https://github.com/conductor-is/quickbooks-desktop-node/issues/43)) ([886e7ad](https://github.com/conductor-is/quickbooks-desktop-node/commit/886e7ada0c9f6163dd61386b509bf2e7e8ee228d))
* **api:** api update ([#44](https://github.com/conductor-is/quickbooks-desktop-node/issues/44)) ([31e96e5](https://github.com/conductor-is/quickbooks-desktop-node/commit/31e96e50ab6042840c48c51d1f88844f8f4e78a2))


### Chores

* **internal:** fix devcontainers setup ([#41](https://github.com/conductor-is/quickbooks-desktop-node/issues/41)) ([5a94758](https://github.com/conductor-is/quickbooks-desktop-node/commit/5a9475838ba0e5550e2bac06cd5085c2b89f024d))

## 12.0.0-beta.4 (2025-02-21)

Full Changelog: [v12.0.0-beta.3...v12.0.0-beta.4](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.3...v12.0.0-beta.4)

### Features

* **api:** api update ([#37](https://github.com/conductor-is/quickbooks-desktop-node/issues/37)) ([2b224de](https://github.com/conductor-is/quickbooks-desktop-node/commit/2b224dee48abe7ccf2a7e251a643341f2fbd40f2))


### Bug Fixes

* **client:** mark some request bodies as optional ([#35](https://github.com/conductor-is/quickbooks-desktop-node/issues/35)) ([7173672](https://github.com/conductor-is/quickbooks-desktop-node/commit/7173672326b1e32040ac18455fb086583ae0b3d8))

## 12.0.0-beta.3 (2025-02-19)

Full Changelog: [v12.0.0-beta.2...v12.0.0-beta.3](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.2...v12.0.0-beta.3)

### Features

* **api:** api update ([#32](https://github.com/conductor-is/quickbooks-desktop-node/issues/32)) ([56e5df2](https://github.com/conductor-is/quickbooks-desktop-node/commit/56e5df25621608a7dfc1cd16bb2561f6a82e1b80))

## 12.0.0-beta.2 (2025-02-18)

Full Changelog: [v12.0.0-beta.1...v12.0.0-beta.2](https://github.com/conductor-is/quickbooks-desktop-node/compare/v12.0.0-beta.1...v12.0.0-beta.2)

### Chores

* **internal:** codegen related update ([#29](https://github.com/conductor-is/quickbooks-desktop-node/issues/29)) ([8e1d695](https://github.com/conductor-is/quickbooks-desktop-node/commit/8e1d695f94114cd8e494a59f649eaf2e6b2f4779))

## 12.0.0-beta.1 (2025-02-15)

Full Changelog: [v11.9.0...v12.0.0-beta.1](https://github.com/conductor-is/quickbooks-desktop-node/compare/v11.9.0...v12.0.0-beta.1)

### Features

* **api:** api update ([#24](https://github.com/conductor-is/quickbooks-desktop-node/issues/24)) ([0a4fbd1](https://github.com/conductor-is/quickbooks-desktop-node/commit/0a4fbd176f400cd29a42630ab02e79d07320ded2))


### Chores

* **internal:** codegen related update ([#27](https://github.com/conductor-is/quickbooks-desktop-node/issues/27)) ([135aef4](https://github.com/conductor-is/quickbooks-desktop-node/commit/135aef4f844ec7d7dc126fb2be70197fd670ed3b))
* update SDK settings ([#26](https://github.com/conductor-is/quickbooks-desktop-node/issues/26)) ([1a6863e](https://github.com/conductor-is/quickbooks-desktop-node/commit/1a6863e06d3257feef733b46d5b34066e644c0b6))


### Documentation

* Add logo to `README.md` ([d3116e5](https://github.com/conductor-is/quickbooks-desktop-node/commit/d3116e575b7137c24d123d7d9ed37fd7cd72a96a))
* Change `README.md` example to invoices with `MaxReturned` ([186568e](https://github.com/conductor-is/quickbooks-desktop-node/commit/186568e3d343410cff5b3b26ba94e12b19f6055b))
* Fix docs link in `README.md` ([1b2abb7](https://github.com/conductor-is/quickbooks-desktop-node/commit/1b2abb75beed068b47b2309648ead7eb515234bc))
* Fix typo in quickstart ([1d0284f](https://github.com/conductor-is/quickbooks-desktop-node/commit/1d0284f2908fe0165dd4a2ca316152d0983bddf3))
* Revert to TypeForm for beta signup ([ec74b93](https://github.com/conductor-is/quickbooks-desktop-node/commit/ec74b93e52969b8604cc33fdb34f9b2c064ea063))
* Tweak ([4324788](https://github.com/conductor-is/quickbooks-desktop-node/commit/4324788e61160dc90346219bd414d75904179a93))
* Tweak `README.md` ([47f7479](https://github.com/conductor-is/quickbooks-desktop-node/commit/47f74795c5ac03a784f4ddff5f7b72a56d5e60d9))
* Tweak `README.md` ([eb2cd58](https://github.com/conductor-is/quickbooks-desktop-node/commit/eb2cd5879f527a1e62ed3ca9264828d5588bf112))
* Tweak beta signup form prompt in `README.md` ([76a354d](https://github.com/conductor-is/quickbooks-desktop-node/commit/76a354dd44c6390cd14f597c4f2747d19d47e558))
* Tweak styling in `README.md` ([049c3f8](https://github.com/conductor-is/quickbooks-desktop-node/commit/049c3f816f32d291bff400f671cdcbd62a8dcfff))
* Update `README.md` ([816c5ea](https://github.com/conductor-is/quickbooks-desktop-node/commit/816c5eaf10fb2c8bd85b1cfc941588ade90eab7a))
* Update `README.md` ([22e6ced](https://github.com/conductor-is/quickbooks-desktop-node/commit/22e6ced8fc63080be2ef2393b395ed2eb0aae8a9))
* Update `README.md` ([cc61af7](https://github.com/conductor-is/quickbooks-desktop-node/commit/cc61af7ee833f41c586efe8c4f7337cfd84de282))
* Update `README.md` ([d6fa24f](https://github.com/conductor-is/quickbooks-desktop-node/commit/d6fa24f9f3b53738c12c4b87429a9de98764b4ba))
* Update `README.md` ([33c4c67](https://github.com/conductor-is/quickbooks-desktop-node/commit/33c4c678363ddab0bb6bcade0c6a26c7fa507aca))
* Update link in `README.md` ([8416c6f](https://github.com/conductor-is/quickbooks-desktop-node/commit/8416c6ffad639ffa00ae8095641ee1796a23810a))
* Update links in `README.md` ([0222537](https://github.com/conductor-is/quickbooks-desktop-node/commit/0222537a9498165b39cb23e23a8eb6c1dfeba342))


### Build System

* Add `LICENSE` ([4d06960](https://github.com/conductor-is/quickbooks-desktop-node/commit/4d0696004f37a94c92562fef6318a37a0ca8ae8b))
* Add `repository` and `author` to `package.json` ([9a0bd0d](https://github.com/conductor-is/quickbooks-desktop-node/commit/9a0bd0ddef5a5a94e985cf12b1891cc3c0bd167c))
* Copy files from monorepo ([48fd4b5](https://github.com/conductor-is/quickbooks-desktop-node/commit/48fd4b528c489ac21727f44e7c6051effcca7fdf))
* Migrate from `yarn` to `pnpm` ([0c42044](https://github.com/conductor-is/quickbooks-desktop-node/commit/0c42044e8d0e99d06dca69954b2eaabf089e2627))
* Rebuild `pnpm-lock.yaml` ([fdbcf6e](https://github.com/conductor-is/quickbooks-desktop-node/commit/fdbcf6ed10c2c1a5dee75dcbbd44626e44981d26))
* Update `package.json` ([fed2aa9](https://github.com/conductor-is/quickbooks-desktop-node/commit/fed2aa9b597e60e2cf3f606a5aaf637741f64386))
