# Changelog

## [4.0.2](https://github.com/MapColonies/config/compare/v4.0.1...v4.0.2) (2026-12-21)


### Bug Fixes

* import lodash GetFieldType explicitly in public types ([#151](https://github.com/MapColonies/config/issues/151)) ([df7d63f](https://github.com/MapColonies/config/commit/df7d63f362531cab46a0097b41f8596f8161b67b))


### Dependency Updates

* bump @apideck/better-ajv-errors ([#115](https://github.com/MapColonies/config/issues/115)) ([2718f25](https://github.com/MapColonies/config/commit/2718f2594ca14cfec207ebeabb6620e8229389ed))
* bump @apidevtools/json-schema-ref-parser from 11.6.4 to 15.3.5 ([#90](https://github.com/MapColonies/config/issues/90)) ([e3ea9b2](https://github.com/MapColonies/config/commit/e3ea9b2d07e565a5388fee406b61d758c622d07e))
* bump config and @types/config ([#124](https://github.com/MapColonies/config/issues/124)) ([f01bb4b](https://github.com/MapColonies/config/commit/f01bb4bceb94bc7718799d872d4b5b157361a119))

## [4.0.1](https://github.com/MapColonies/config/compare/v4.0.0...v4.0.1) (2026-02-03)


### Build System

* fixed broken tsconfig ([#108](https://github.com/MapColonies/config/issues/108)) ([0047528](https://github.com/MapColonies/config/commit/0047528300ad82b761622634fa641da60b51cc68))

## [4.0.0](https://github.com/MapColonies/config/compare/v3.0.2...v4.0.0) (2026-01-27)


### ⚠ BREAKING CHANGES

* modernized deps and moved to node 24 ([#105](https://github.com/MapColonies/config/issues/105))

### Features

* modernized deps and moved to node 24 ([#105](https://github.com/MapColonies/config/issues/105)) ([755d8e1](https://github.com/MapColonies/config/commit/755d8e1f64abb4a019d5d695fa2cf2fb708c9707))


### Dependency Updates

* bump ajv from 8.16.0 to 8.17.1 ([#44](https://github.com/MapColonies/config/issues/44)) ([fc4c3ba](https://github.com/MapColonies/config/commit/fc4c3baed5aa8e431c2c4db5446c00f2df52b168))

## [3.0.2](https://github.com/MapColonies/config/compare/v3.0.1...v3.0.2) (2025-07-28)


### Build System

* removed cz-con-changelog and npm run build steps ([#84](https://github.com/MapColonies/config/issues/84)) ([8b4c3de](https://github.com/MapColonies/config/commit/8b4c3deed4542936a480f3da1dce8c38a5d1d5d6))

## [3.0.1](https://github.com/MapColonies/config/compare/v3.0.0...v3.0.1) (2025-07-10)


### Bug Fixes

* set the proper schema query according to config-server ([#82](https://github.com/MapColonies/config/issues/82)) ([0866abb](https://github.com/MapColonies/config/commit/0866abb5f47987095ad5a3461228a4d59c0b02ce))

## [3.0.0](https://github.com/MapColonies/config/compare/v2.3.0...v3.0.0) (2025-07-07)


### ⚠ BREAKING CHANGES

* changed request for new version ([#79](https://github.com/MapColonies/config/issues/79))

### Features

* changed request for new version ([#79](https://github.com/MapColonies/config/issues/79)) ([5bdb411](https://github.com/MapColonies/config/commit/5bdb411890632f90819824fc089504fe1a5ffb28))

## [2.3.0](https://github.com/MapColonies/config/compare/v2.2.1...v2.3.0) (2025-07-07)


### Features

* added a check for valid server version for the package ([#78](https://github.com/MapColonies/config/issues/78)) ([a51d6ae](https://github.com/MapColonies/config/commit/a51d6ae03f8aa88226badb64c16ed74e16279cdc))

## [2.2.1](https://github.com/MapColonies/config/compare/v2.2.0...v2.2.1) (2025-06-15)


### Bug Fixes

* resolved handling of empty objects with x-env-value and enum without type string [MAPCO-7951] ([#76](https://github.com/MapColonies/config/issues/76)) ([678a2d1](https://github.com/MapColonies/config/commit/678a2d10f68f343f6d0925c5486b7237a550d78a))

## [2.2.0](https://github.com/MapColonies/config/compare/v2.1.0...v2.2.0) (2025-06-04)


### Features

* **validator:** enrich error handling for unevaluatedProperties by adding the property ([#63](https://github.com/MapColonies/config/issues/63)) ([2aa2bb5](https://github.com/MapColonies/config/commit/2aa2bb5092f880a96b418aa123b5bb9dac8613eb))


### Bug Fixes

* added missing export declaration ([#74](https://github.com/MapColonies/config/issues/74)) ([11da6c7](https://github.com/MapColonies/config/commit/11da6c7700d8ce8ca064aff5ec3943afba6db479))
* use path.sep for schema base path resolution ([#73](https://github.com/MapColonies/config/issues/73)) ([c466f8a](https://github.com/MapColonies/config/commit/c466f8a9fc5d629b7eb3eae902959ab479ef1633))

## [2.1.0](https://github.com/MapColonies/config/compare/v2.0.0...v2.1.0) (2025-04-05)


### Features

* added support for json env format ([#59](https://github.com/MapColonies/config/issues/59)) ([1b082e6](https://github.com/MapColonies/config/commit/1b082e6c39c0143967f06ca829db515c748de3f2))

## [2.0.0](https://github.com/MapColonies/config/compare/v1.3.2...v2.0.0) (2025-02-03)


### ⚠ BREAKING CHANGES

* update node engine requirement to >=20.18.1 in package.json
* added engine setting to package.json ([#24](https://github.com/MapColonies/config/issues/24))

### Features

* moved to common tsconfig package ([#26](https://github.com/MapColonies/config/issues/26)) ([f26ea3a](https://github.com/MapColonies/config/commit/f26ea3a2d2c7c64a2b32870b54295be7ba88d6a1))


### Dependency Updates

* add typedoc as a dependency in package.json and package-lock.json ([47a1b8a](https://github.com/MapColonies/config/commit/47a1b8ab9edf32cff84915b2f9ba782fa74681f5))
* bump the patch group across 1 directory with 3 updates ([#38](https://github.com/MapColonies/config/issues/38)) ([805a967](https://github.com/MapColonies/config/commit/805a967148f51526d1a6f4745fe124ae917517d0))
* bump undici from 6.18.2 to 7.3.0 ([#29](https://github.com/MapColonies/config/issues/29)) ([ab407fb](https://github.com/MapColonies/config/commit/ab407fbf900dde1d301f998a3350f5670c12f07d))
* update node engine requirement to &gt;=20.18.1 in package.json ([40289a0](https://github.com/MapColonies/config/commit/40289a0b0fbf6fba4522b3571059e61da78ed7d1))


### Build System

* added engine setting to package.json ([#24](https://github.com/MapColonies/config/issues/24)) ([521ebb4](https://github.com/MapColonies/config/commit/521ebb4df4ae5c91c5c5789f4fa8fa38567e93ff))

## [1.3.2](https://github.com/MapColonies/config/compare/v1.3.1...v1.3.2) (2024-12-11)


### Bug Fixes

* support null valued config attributes ([a8fabad](https://github.com/MapColonies/config/commit/a8fabad30160e542dfc3c25862fb40db54c9cde6))

## [1.3.1](https://github.com/MapColonies/config/compare/v1.3.0...v1.3.1) (2024-12-05)


### Bug Fixes

* changed so the gauge is not registered on the default metrics ([#20](https://github.com/MapColonies/config/issues/20)) ([3e86838](https://github.com/MapColonies/config/commit/3e86838999aca5b366de4f997862df8da4734890))
* support sub configuration to be immutable to ([#19](https://github.com/MapColonies/config/issues/19)) ([7609fa3](https://github.com/MapColonies/config/commit/7609fa3b1394bac06ad59fdc698ce83c26083814))

## [1.3.0](https://github.com/MapColonies/config/compare/v1.2.0...v1.3.0) (2024-11-13)


### Features

* added metrics ([#15](https://github.com/MapColonies/config/issues/15)) ([94286d3](https://github.com/MapColonies/config/commit/94286d31ab62545ca6cda36ff8d57f8164454dd3))

## [1.2.0](https://github.com/MapColonies/config/compare/v1.1.0...v1.2.0) (2024-10-13)


### Features

* changed all options except schema to be optional ([#10](https://github.com/MapColonies/config/issues/10)) ([26a47e2](https://github.com/MapColonies/config/commit/26a47e265854db8d7b61e6e6602ef3224b50122a))

## [1.1.0](https://github.com/MapColonies/config/compare/v1.0.0...v1.1.0) (2024-10-03)


### Features

* upgraded json schema version to 2019-09 ([#6](https://github.com/MapColonies/config/issues/6)) ([289a3aa](https://github.com/MapColonies/config/commit/289a3aa30c0d1492ecd957df284e045710305d16))

## 1.0.0 (2024-09-08)


### Features

* initial api ([#2](https://github.com/MapColonies/config/issues/2)) ([3d04ca0](https://github.com/MapColonies/config/commit/3d04ca0c01560219a1c00d6a41168446e3bf3809))


### Bug Fixes

* removed id from loaded schema to resolve the ref more than once error ([#5](https://github.com/MapColonies/config/issues/5)) ([6fa4373](https://github.com/MapColonies/config/commit/6fa43732ce98e908d7676125c311d71554e2b9d9))
