# 📦 Changelog
[![conventional commits](https://img.shields.io/badge/conventional%20commits-1.0.0-yellow.svg)](https://conventionalcommits.org)
[![semantic versioning](https://img.shields.io/badge/semantic%20versioning-2.0.0-green.svg)](https://semver.org)
> All notable changes to this project will be documented in this file


## [0.12.0](https://github.com/humlab-swedeb/swedeb_frontend/compare/v0.11.0...v0.12.0) (2026-12-15)

### 🍕 Features

* **metadata:** read data versions from the API ([7baf2b1](https://github.com/humlab-swedeb/swedeb_frontend/commit/7baf2b174a96143fdac5462741c879e9b2937ee2)), closes [#259](https://github.com/humlab-swedeb/swedeb_frontend/issues/259)

### 🔁 Continuous Integration

* **release:** run only on main and publish no tarball ([381d9de](https://github.com/humlab-swedeb/swedeb_frontend/commit/381d9de0c411c2ae44b8bd56d9b5101547d270fb))

## [0.11.0](https://github.com/humlab-swedeb/swedeb_frontend/compare/v0.10.2...v0.11.0) (2026-12-15)

### 🍕 Features

* add API connection test page ([2032e81](https://github.com/humlab-swedeb/swedeb_frontend/commit/2032e81019146cbbbbea597d2ce434f1a6d3a3d3))
* add API proxy configuration based on environment variable ([62a0dcf](https://github.com/humlab-swedeb/swedeb_frontend/commit/62a0dcf22b09bd175137fdd3971575034cc3f5e7))
* **settings:** add attribution section for commit and PR tracking ([35437d3](https://github.com/humlab-swedeb/swedeb_frontend/commit/35437d30583af23042d792fcc4b5b1c3fe365875))
* **speeches:** add client-side pagination with ticket workflow ([6cda1fd](https://github.com/humlab-swedeb/swedeb_frontend/commit/6cda1fd53dca2f36ea4354966d9e0b2bc29298e7)), closes [#166](https://github.com/humlab-swedeb/swedeb_frontend/issues/166)
* add comprehensive AI coding instructions for frontend and GitHub workflow ([5684b0b](https://github.com/humlab-swedeb/swedeb_frontend/commit/5684b0b0fc67c500aa1e1879194f06e2b950e49e))
* **kwic:** add configurable cut-off selector to KWIC filter ([14e65e2](https://github.com/humlab-swedeb/swedeb_frontend/commit/14e65e21c6da553e6f7342cb64e7207781f760f0)), closes [humlab-swedeb/swedeb-api#39](https://github.com/humlab-swedeb/swedeb-api/issues/39) [humlab-swedeb/swedeb-api#60](https://github.com/humlab-swedeb/swedeb-api/issues/60)
* add error handling for too many requests in data stores. Resolves https://github.com/humlab-swedeb/swedeb_frontend/issues/226 ([092eb14](https://github.com/humlab-swedeb/swedeb_frontend/commit/092eb144edd62b6c14c30157188d5b1e75dc82da))
* **kwic:** add estimated hits and vocabulary checks in KWIC data store ([0d2fc47](https://github.com/humlab-swedeb/swedeb_frontend/commit/0d2fc4718a7e10f3075f716f87a7b13a0c4c11f7))
* **word-trends:** add jsonl.gz and csv.gz speech archive download options ([bcf939f](https://github.com/humlab-swedeb/swedeb_frontend/commit/bcf939fdaf8ed438c260fd9f013e203c2c6d6541)), closes [#196](https://github.com/humlab-swedeb/swedeb_frontend/issues/196)
* add KWIC speech archive formats ([1ffec54](https://github.com/humlab-swedeb/swedeb_frontend/commit/1ffec54576f0c6544140d60c918b66826768f043)), closes [humlab-swedeb/swedeb-api#382](https://github.com/humlab-swedeb/swedeb-api/issues/382)
* add launch configuration for frontend development with API proxy ([75e2638](https://github.com/humlab-swedeb/swedeb_frontend/commit/75e263817c5492eba9cf7c3f1d1c64e7df458449))
* **kwicDataStore:** add multiple download options for KWIC data in various formats ([84fe3b0](https://github.com/humlab-swedeb/swedeb_frontend/commit/84fe3b07d4f3529e2f8c9105a018bc8d6f765730))
* add n-gram speech archive downloads ([4e34fc9](https://github.com/humlab-swedeb/swedeb_frontend/commit/4e34fc9ce7bbbfe8e7aae36dd99abf7f03f1b757)), closes [humlab-swedeb/swedeb-api#378](https://github.com/humlab-swedeb/swedeb-api/issues/378)
* **download:** add non-blocking feedback ([2dab456](https://github.com/humlab-swedeb/swedeb_frontend/commit/2dab456b0157f89405615d4b1503e4723312f2bf))
* **ngrams:** add paged n-gram results with partial polling and estimate support ([38b92bd](https://github.com/humlab-swedeb/swedeb_frontend/commit/38b92bd011c583c2a3b5e20eb8766f5823c0830d))
* add PdfPageWise component and route for pagewise PDF viewing ([0aa8630](https://github.com/humlab-swedeb/swedeb_frontend/commit/0aa86300abbc76db9941b2ef5581b644e508ac7a))
* **word-trends:** add per-tab loading indicators ([0f1e876](https://github.com/humlab-swedeb/swedeb_frontend/commit/0f1e8764cc4e480ac541a331b1831d75207655ab)), closes [#165](https://github.com/humlab-swedeb/swedeb_frontend/issues/165)
* **downloads:** add retrieval page, copy-link buttons, and i18n keys ([bfafdcd](https://github.com/humlab-swedeb/swedeb_frontend/commit/bfafdcd9d311aa60bf493e31492ad24bea65c0d6))
* **kwic:** add shard progress tracking and update loading behavior ([541dde9](https://github.com/humlab-swedeb/swedeb_frontend/commit/541dde98f1de29921c709454fe64bb4929612368))
* **nGramsTable, nGramDataStore, i18n:** add shard progress tracking and update UI components ([3b2957c](https://github.com/humlab-swedeb/swedeb_frontend/commit/3b2957c1b31fc1a0e9e61125d9a232a0700966dc))
* **kwic:** add ticketed pagination flow ([cee72b1](https://github.com/humlab-swedeb/swedeb_frontend/commit/cee72b1b7f5f89ce76b21d6a42eec4bed247667f))
* **i18n, WordTrendsPage:** add word trends result info and update UI for better clarity ([8db89f9](https://github.com/humlab-swedeb/swedeb_frontend/commit/8db89f928e873016e2009aa9a53446be4630dadd))
* **word-trends:** add ZIP speech archive download to word trends speeches table ([cb184dc](https://github.com/humlab-swedeb/swedeb_frontend/commit/cb184dc4839def67ddf5f3d9bd4feea28d8a3102))
* **kwic:** adjust rowsNumber calculation to respect display limit when applicable ([df19551](https://github.com/humlab-swedeb/swedeb_frontend/commit/df19551b5af04007489d28342ea2b810a675ef0f))
* Adjusted page counting for zero-indexed, four-digit padded pages, and tmp range fixes ([d85cef5](https://github.com/humlab-swedeb/swedeb_frontend/commit/d85cef5ccc7fed241cccb8762c65aca978067959))
* clarify download labels ([9e75284](https://github.com/humlab-swedeb/swedeb_frontend/commit/9e752844c4c676be3980c1d3984b997abb1accd8))
* **kwic:** consume display cap fields and show banner for large result sets ([a0da7d9](https://github.com/humlab-swedeb/swedeb_frontend/commit/a0da7d9e229a2c9c7ce800036a5c15114a741b7f)), closes [#204](https://github.com/humlab-swedeb/swedeb_frontend/issues/204)
* **dev:** enable API proxy by default in dev mode via USE_API_PROXY ([0dcf8c7](https://github.com/humlab-swedeb/swedeb_frontend/commit/0dcf8c70bef3aaad17ba45df20647ad590b93a5f))
* **dev:** enable API proxy by default in dev mode via USE_API_PROXY ([0028ee6](https://github.com/humlab-swedeb/swedeb_frontend/commit/0028ee6ffae3af1ccdb6cf11e3bc9742681b7eb5))
* **speeches:** enable CSV/JSON download buttons ([a4a9983](https://github.com/humlab-swedeb/swedeb_frontend/commit/a4a9983cd289d259d812286604886df60711bfdd))
* **nGramsTable:** enhance loading indicator and improve no results message ([639cbb4](https://github.com/humlab-swedeb/swedeb_frontend/commit/639cbb4bbb11deb6054d19c93a571131ea18127e))
* **kwic:** enhance pre-search hit estimation with improved state management and user feedback ([5c1ae6f](https://github.com/humlab-swedeb/swedeb_frontend/commit/5c1ae6f4f13bf8a18c698b72eee8655da1ff64a0))
* fallback to first page on mounted if page not found. Assumed cause is requested page out-of-range ([920d56f](https://github.com/humlab-swedeb/swedeb_frontend/commit/920d56fbed1a5fa58ee55cc7767f1f066bed329d))
* **download:** gix review issues ([5b6711d](https://github.com/humlab-swedeb/swedeb_frontend/commit/5b6711d79c6463f20ff27e97f5feafc281e10e25))
* image downloads as zips of image and metadata ([bf486b4](https://github.com/humlab-swedeb/swedeb_frontend/commit/bf486b45b1219c48397c4eb0b22d1d7781e83076))
* **clipboard:** implement useClipboardCopy composable for clipboard functionality ([521bd85](https://github.com/humlab-swedeb/swedeb_frontend/commit/521bd852438208e3d9daa8000556889164cd3cfe))
* kwic does not estimate hit count for phrases (same functionality as ngrams) ([9989a4d](https://github.com/humlab-swedeb/swedeb_frontend/commit/9989a4d7f13ba9967eda415e802c3f52ec5fd8d9))
* migrate downloadSpeechesZip to POST /speeches/download with JSON body ([ead7656](https://github.com/humlab-swedeb/swedeb_frontend/commit/ead7656e978b439a7b571d1e421a17428e8b67cf)), closes [humlab-swedeb/swedeb-api#263](https://github.com/humlab-swedeb/swedeb-api/issues/263)
* new datastore for inner n-gram speeches table ([d42ffbf](https://github.com/humlab-swedeb/swedeb_frontend/commit/d42ffbf525b9f8c8cfec527c6b48873a7285278a))
* pass selection filters when downloading speech ZIP ([#265](https://github.com/humlab-swedeb/swedeb_frontend/issues/265)) ([b18fb76](https://github.com/humlab-swedeb/swedeb_frontend/commit/b18fb76eb7836e9d518085456ef5075982a14a66))
* PdfPageWise assumes first page of protocol is one and uses page number from API + compensates for zero-indexing of pdf-files. Fixes [#219](https://github.com/humlab-swedeb/swedeb_frontend/issues/219) ([fd51f56](https://github.com/humlab-swedeb/swedeb_frontend/commit/fd51f56371f70e3691e5399a987dd6e344009c64))
* remove  inner n-gram-speeches deprecated endpoint, replaced with kwic-like results and download ([e324c06](https://github.com/humlab-swedeb/swedeb_frontend/commit/e324c06fb96d8a5ef02ff25a3b9251085274aee3))
* **kwic:** replace client-side export with async archive ([a5cf3f4](https://github.com/humlab-swedeb/swedeb_frontend/commit/a5cf3f4a6216340b50d1c2c51d0a8681ee359db9)), closes [#191](https://github.com/humlab-swedeb/swedeb_frontend/issues/191)
* resolves [#380](https://github.com/humlab-swedeb/swedeb_frontend/issues/380) ([00161cf](https://github.com/humlab-swedeb/swedeb_frontend/commit/00161cf599f252f98b19851373b27f2c0e388ad6))
* **tooling:** set up graphify code graph for coding agents ([a8c493e](https://github.com/humlab-swedeb/swedeb_frontend/commit/a8c493eed50d9b52bd22ba1d501fbe1124755cdb)), closes [#239](https://github.com/humlab-swedeb/swedeb_frontend/issues/239)
* setting link in pdf to mitigate wt pages being 001 ([5a154fa](https://github.com/humlab-swedeb/swedeb_frontend/commit/5a154fa188a4d8077ecd83b772db2388508c2eef))
* Show current page number as 1/x when pdf page is 0/x ([a0c1528](https://github.com/humlab-swedeb/swedeb_frontend/commit/a0c15281faec9ac1d4f5412a40d9d8dec9af5018))
* **kwic:** show pre-search hit estimate as user types (Phase 1) ([3a9fc5d](https://github.com/humlab-swedeb/swedeb_frontend/commit/3a9fc5d0958b5d8ba905ee4fc4d167dfa6980097)), closes [#202](https://github.com/humlab-swedeb/swedeb_frontend/issues/202)
* **word-trends:** show retrieval link immediately when building speech archive ([306c5bd](https://github.com/humlab-swedeb/swedeb_frontend/commit/306c5bd0100d38010fa2e3ed1c37d386a505fac0)), closes [#198](https://github.com/humlab-swedeb/swedeb_frontend/issues/198)
* **kwic+speeches:** show retrieval link on archive build, add csv.gz and jsonl.gz options ([a84cb3b](https://github.com/humlab-swedeb/swedeb_frontend/commit/a84cb3b4c404c611cab1aaeef0294cc14a6d46e5)), closes [#200](https://github.com/humlab-swedeb/swedeb_frontend/issues/200)
* **kwic:** update display of total hits and limit in KWIC table, removing old banner ([27c93ff](https://github.com/humlab-swedeb/swedeb_frontend/commit/27c93ff7baf0f9f005fe271c5b92ac132fa6f384))
* **kwic:** update estimated hits when filters change ([c94f8ab](https://github.com/humlab-swedeb/swedeb_frontend/commit/c94f8aba6fd70bc5ff6c219701082b838391db9d)), closes [#211](https://github.com/humlab-swedeb/swedeb_frontend/issues/211)
* **kwic:** update KWIC table display and remove unused estimates ([0bdb4c5](https://github.com/humlab-swedeb/swedeb_frontend/commit/0bdb4c518ef71c7d85746e300486def894823895))
* update references from Swerik to Huminfra in i18n and IndexPage ([56aa8d9](https://github.com/humlab-swedeb/swedeb_frontend/commit/56aa8d9fa3ed5ccc8833f559fa783bf79a7b03cd))
* update search result messages to use i18n components ([505d634](https://github.com/humlab-swedeb/swedeb_frontend/commit/505d6347c4e52b4bfb79ab4e1cd93a6dc7ac1e9e))
* **kwic:** use computed properties for formatted total hits and display limit in banner ([e042e9a](https://github.com/humlab-swedeb/swedeb_frontend/commit/e042e9ace2e1954cb468304ef1f47263ed2831bd))
* **stores:** wire archive downloads to ticket-based POST→poll→GET flow ([6bfca6d](https://github.com/humlab-swedeb/swedeb_frontend/commit/6bfca6dde21cb7ad7495229276b1a34c9ed2bbfb))
* **wordtrends:** wire up server-side pagination for speeches table ([e11f144](https://github.com/humlab-swedeb/swedeb_frontend/commit/e11f144a3517d58a6f34e519b9fa31e24fae7aa4))

### 🐛 Bug Fixes

* **stores:** add error handling for expired tickets during pagination ([79aff4c](https://github.com/humlab-swedeb/swedeb_frontend/commit/79aff4c4cc18deb14231dfe350e911813c9d77c8)), closes [#166](https://github.com/humlab-swedeb/swedeb_frontend/issues/166)
* add metadata.txt to Excel download of WT-speech hit list ([1689649](https://github.com/humlab-swedeb/swedeb_frontend/commit/1689649d78e589feb5301c10913ced3565f859d7))
* **deps:** add missing autoprefixer dependency ([5222f0f](https://github.com/humlab-swedeb/swedeb_frontend/commit/5222f0f5c21b71ae081a98acf699bd12e480f1e1))
* **deps:** add missing globals dependency for ESLint ([f1ea9a5](https://github.com/humlab-swedeb/swedeb_frontend/commit/f1ea9a56a5ed9f3124c9f4f193763a102f0f52a3))
* **deps:** add missing globals dependency for ESLint ([092dc98](https://github.com/humlab-swedeb/swedeb_frontend/commit/092dc988a4058ea42d628163b37b022be0df2ab8))
* **jsconfig:** add missing newline at end of file ([7c00c07](https://github.com/humlab-swedeb/swedeb_frontend/commit/7c00c0730676c02812b26b75e271caaf488f46e1))
* **ticket-polling:** add shared backoff coverage ([655f773](https://github.com/humlab-swedeb/swedeb_frontend/commit/655f7739507c272f19a331e57309834299325fbd)), closes [humlab-swedeb/swedeb-api#329](https://github.com/humlab-swedeb/swedeb-api/issues/329)
* adding reference to DHNB paper. Fixing [#143](https://github.com/humlab-swedeb/swedeb_frontend/issues/143) ([edebc68](https://github.com/humlab-swedeb/swedeb_frontend/commit/edebc684ca6a037d249a7e5b1af9bb415f8c4c47))
* **download:** address frontend review feedback ([e2e0f0e](https://github.com/humlab-swedeb/swedeb_frontend/commit/e2e0f0e88a5a0c6113e9bfd80ad8771744d7d21c))
* **downloads:** build copy-link from archiveTicketId as frontend page URL ([c597508](https://github.com/humlab-swedeb/swedeb_frontend/commit/c59750878a92292e89ad00d433da084a20e14c68)), closes [#195](https://github.com/humlab-swedeb/swedeb_frontend/issues/195)
* **DownloadRetrievalPage:** change download button color from primary to accent ([efa03b4](https://github.com/humlab-swedeb/swedeb_frontend/commit/efa03b400ae15f9c7e498bf2672cb4e0425ffdec))
* **word-trends:** check for 'ready' status instead of 'completed' ([d7bf61f](https://github.com/humlab-swedeb/swedeb_frontend/commit/d7bf61f6f295aa88715361bd328e373cf82d2a7c))
* clarified info text for ngram hits. Fixes [#148](https://github.com/humlab-swedeb/swedeb_frontend/issues/148) ([993df00](https://github.com/humlab-swedeb/swedeb_frontend/commit/993df00e6fa309c40a7465e297118de0abd8e168))
* correct button labels for zoom in and zoom out actions in PdfPage and PdfPageWise. Resolves [#220](https://github.com/humlab-swedeb/swedeb_frontend/issues/220) ([a491de8](https://github.com/humlab-swedeb/swedeb_frontend/commit/a491de8acd64ce9274349be87cf6ccd4731ff00f))
* correct variable name from docWith to docWidth in PdfPageWise.vue ([53d2d02](https://github.com/humlab-swedeb/swedeb_frontend/commit/53d2d02726c57e6fe7ed2d432d7b470a48d732e0))
* download all speeches, not just current page ([#265](https://github.com/humlab-swedeb/swedeb_frontend/issues/265)) ([c2a7cbc](https://github.com/humlab-swedeb/swedeb_frontend/commit/c2a7cbc301cb33b75c99305b96d3419098740bdf))
* **downloads:** encode archiveTicketId for proper URL handling ([6473ba2](https://github.com/humlab-swedeb/swedeb_frontend/commit/6473ba26fd0d714607db82196a555fbdafe346f7))
* **speeches:** enhance download options and improve loading indicators in speeches table ([3f60778](https://github.com/humlab-swedeb/swedeb_frontend/commit/3f607787fac1c0c1920ea4ab64d037f4c75a0eb3))
* error reporting without protocol nr. Fixes [#46](https://github.com/humlab-swedeb/swedeb_frontend/issues/46) ([9fd28df](https://github.com/humlab-swedeb/swedeb_frontend/commit/9fd28dfaf195e59aae0d0f4a843bb1bc6fd35041))
* **expandingTableRow:** fix PDF viewer link for history routing mode ([27a38a9](https://github.com/humlab-swedeb/swedeb_frontend/commit/27a38a92b821ce216c075e1fea75dbf9362d2da3)), closes [#214](https://github.com/humlab-swedeb/swedeb_frontend/issues/214)
* fixed sync issues ([a856c35](https://github.com/humlab-swedeb/swedeb_frontend/commit/a856c3518f0a2dc674f26ca26162fb77929aaa2c))
* for I18n legacy use warning ([eb6dc1d](https://github.com/humlab-swedeb/swedeb_frontend/commit/eb6dc1d9087bcf036a1a5bbe4fb51e3f8a968a22))
* full party name in expanded row, without party year ([a8f93d2](https://github.com/humlab-swedeb/swedeb_frontend/commit/a8f93d2679825fdcc9520c20b14a809267902f69))
* **download:** improve download feedback handling and code formatting ([67ccbd3](https://github.com/humlab-swedeb/swedeb_frontend/commit/67ccbd3f0d2a3154fdae168efce75a7bb269e9bf))
* improve kwic loading feedback ([6b13883](https://github.com/humlab-swedeb/swedeb_frontend/commit/6b138837df6b4369a7ed6c6f573ccd1d903ef95b)), closes [#184](https://github.com/humlab-swedeb/swedeb_frontend/issues/184)
* **downloads:** improve polling mechanism for download status updates ([4ae800b](https://github.com/humlab-swedeb/swedeb_frontend/commit/4ae800bfc3136e6ae39e0b71ddf2b747b589ad16))
* **downloads:** keep copy-link button visible after download completes ([4ed55a9](https://github.com/humlab-swedeb/swedeb_frontend/commit/4ed55a91560a46bdf20b77f4913cec5a315fdca2)), closes [#193](https://github.com/humlab-swedeb/swedeb_frontend/issues/193)
* **ngrams:** keep polling a running search after a failed request ([c16e6cb](https://github.com/humlab-swedeb/swedeb_frontend/commit/c16e6cb1feb1aead34a6072c08bb456c40fb843f)), closes [humlab-swedeb/swedeb-api#466](https://github.com/humlab-swedeb/swedeb-api/issues/466)
* **components:** keep ticketed tables loading until ready ([c947aa1](https://github.com/humlab-swedeb/swedeb_frontend/commit/c947aa1bd4ce82f6f92caf282112a8254c684941)), closes [#170](https://github.com/humlab-swedeb/swedeb_frontend/issues/170)
* köndata saknas -> data om kön saknas ([911b671](https://github.com/humlab-swedeb/swedeb_frontend/commit/911b6716a23c61fa6d07ec7aae6fda8955b3cade))
* old download link now unavailble after new search ([815e250](https://github.com/humlab-swedeb/swedeb_frontend/commit/815e25020fab7dd422bd50871b28083003a5f30f))
* package upgrade issue ([dd61559](https://github.com/humlab-swedeb/swedeb_frontend/commit/dd615595a6e9c543b4fedf65661822e572b9b7fc))
* party abbreviation instead of full party in expanded table row. Fixes [#147](https://github.com/humlab-swedeb/swedeb_frontend/issues/147) ([25373ea](https://github.com/humlab-swedeb/swedeb_frontend/commit/25373ea96818ca437400a5090f2e1eb67d0ca712))
* **ci:** pass separate version and environment args to build-assets.sh ([27a142d](https://github.com/humlab-swedeb/swedeb_frontend/commit/27a142dfdb5dac90a6a790183b00e5de256b75bb))
* **ci:** pass separate version and environment args to build-assets.sh ([03a3f4d](https://github.com/humlab-swedeb/swedeb_frontend/commit/03a3f4d09b97261199c2ffb19ddef4ca352f5b23))
* **stores:** preserve error messages when ticket expires ([cbce01c](https://github.com/humlab-swedeb/swedeb_frontend/commit/cbce01cfb991638498fd410b37c370910e4b26ba)), closes [#167](https://github.com/humlab-swedeb/swedeb_frontend/issues/167)
* quoted name display ([0de8721](https://github.com/humlab-swedeb/swedeb_frontend/commit/0de87212c0942b3b5dabb3cd8903787e4415fa8d))
* **kwic:** refactor archive download, fix filename extensions, add i18n error strings ([d39bf3e](https://github.com/humlab-swedeb/swedeb_frontend/commit/d39bf3e9a0b92cf8c4742b91359042dd6f577318))
* **downloads:** refactor download handling to use downloadDataStore for filename retrieval ([ca34b6a](https://github.com/humlab-swedeb/swedeb_frontend/commit/ca34b6a5ece809da63279435dd427df382de76f4))
* **kwic:** refine loading state and data display logic in KWIC page ([1496f48](https://github.com/humlab-swedeb/swedeb_frontend/commit/1496f483882cd894d36ffedc610d6287f7bf204a))
* **nGramsTable:** refine total hits display condition to include ticket status check ([e36d4df](https://github.com/humlab-swedeb/swedeb_frontend/commit/e36d4dfb4f5ab4ac2a06ed732cb34ceee8f694e2))
* **download:** register Notify plugin and guard Notify.create inside try ([35392d9](https://github.com/humlab-swedeb/swedeb_frontend/commit/35392d9b36fcd20f4ce2b2da70e7c82578ae51fb))
* **about:** remove /public prefix from financier image paths ([5332eed](https://github.com/humlab-swedeb/swedeb_frontend/commit/5332eed36c9ce4189a56eace534f0c3ccb0d1a9e)), closes [#213](https://github.com/humlab-swedeb/swedeb_frontend/issues/213)
* remove empty result before search in speeches fixes [#225](https://github.com/humlab-swedeb/swedeb_frontend/issues/225) ([adf3b3f](https://github.com/humlab-swedeb/swedeb_frontend/commit/adf3b3ff861987fa439d23febf5c0c63691984fc))
* **kwic:** remove hard-coded cutOff that capped results to 800k rows ([1ca947b](https://github.com/humlab-swedeb/swedeb_frontend/commit/1ca947bd3f8b90b2b8f5dd4e928e2695d5932043)), closes [#209](https://github.com/humlab-swedeb/swedeb_frontend/issues/209)
* **download:** replace Notify import with useQuasar() in store action ([9c2b628](https://github.com/humlab-swedeb/swedeb_frontend/commit/9c2b62875219f0e8ce2323b4013e816a0dd6814d))
* **download:** replace useQuasar() with Notify for notification handling ([5005034](https://github.com/humlab-swedeb/swedeb_frontend/commit/5005034b0e04a6e7551f5bb181e505d7cc228c34))
* **ngrams:** request n-gram pages without speech ids ([2d56790](https://github.com/humlab-swedeb/swedeb_frontend/commit/2d56790da57a4532ba227de8832a985dd872802c)), closes [humlab-swedeb/swedeb-api#470](https://github.com/humlab-swedeb/swedeb-api/issues/470)
* **speeches:** restore speech text archive download option in download menu ([0503cef](https://github.com/humlab-swedeb/swedeb_frontend/commit/0503cef4b5065f6e81bd92739220611afa8c91e6)), closes [#186](https://github.com/humlab-swedeb/swedeb_frontend/issues/186)
* retain copied archive links ([9fb1d3c](https://github.com/humlab-swedeb/swedeb_frontend/commit/9fb1d3cfbf3db880696cc4056e434b03081f85a2)), closes [humlab-swedeb/swedeb-api#386](https://github.com/humlab-swedeb/swedeb-api/issues/386)
* riskdagen -> riksdagen ([0c67f1a](https://github.com/humlab-swedeb/swedeb_frontend/commit/0c67f1a77fd64dde86aa16ff0ca32afcc55e657e))
* rounding numbers when normalising word trend results ([c114748](https://github.com/humlab-swedeb/swedeb_frontend/commit/c1147485988f9ec1b26545a2d39c38a70c36babb))
* route KWIC speech downloads to speech archives ([ecd0a0e](https://github.com/humlab-swedeb/swedeb_frontend/commit/ecd0a0e13e78645bdabe883f86c73121d9a92c9f)), closes [#218](https://github.com/humlab-swedeb/swedeb_frontend/issues/218)
* **ux:** show result tabs immediately instead of waiting for speeches data ([905d52b](https://github.com/humlab-swedeb/swedeb_frontend/commit/905d52b0bfc5f4945ba1cc41fd51b50c69b106db))
* **kwic:** simplify error message display in KWIC banner ([5ca1a8f](https://github.com/humlab-swedeb/swedeb_frontend/commit/5ca1a8f458648e2428257c9166713d87450b82fb))
* **routing:** switch to history mode and serve from root ([c7a34cf](https://github.com/humlab-swedeb/swedeb_frontend/commit/c7a34cf31fb773305375b363be2ca5e370b4494a)), closes [humlab-swedeb/swedeb-api#196](https://github.com/humlab-swedeb/swedeb-api/issues/196)
* **download:** throw error on ticket download fetch failure ([629817f](https://github.com/humlab-swedeb/swedeb_frontend/commit/629817f0418551f10d2db6fc868d79e170bbb945))
* two typos and a simplification ([acc3b47](https://github.com/humlab-swedeb/swedeb_frontend/commit/acc3b475ba9c2ee499b0be7bc430442742422b21))
* typo in archiveBuilding hint ([1f5a196](https://github.com/humlab-swedeb/swedeb_frontend/commit/1f5a1963e55e4a5dd85a0493ddf2921df7a38ccc))
* typo in metadata references ([3a574b1](https://github.com/humlab-swedeb/swedeb_frontend/commit/3a574b1c1dd128855a4a04a2c27861b688e0a08c))
* typo in string concat ([a793077](https://github.com/humlab-swedeb/swedeb_frontend/commit/a7930771b9b661d0bcc25d04d9ef008639932137))
* **i18n:** update downloadSpeech translation in English and remove in Swedish ([633c2c0](https://github.com/humlab-swedeb/swedeb_frontend/commit/633c2c0af831ed9ad6c844cb63e0d55e2bda3f2a))
* **i18n:** update KWIC estimate messages for clarity and consistency ([a699815](https://github.com/humlab-swedeb/swedeb_frontend/commit/a69981585c35618e1a6bba13bf0941e104e076f7))
* **kwic:** update loading state logic in KWIC table to remove redundant loading condition ([53b2db9](https://github.com/humlab-swedeb/swedeb_frontend/commit/53b2db9fd942f5366dda6680aa7c67a5ce2d43da))
* **i18n:** update n-gram estimation messages for clarity in English and Swedish ([e7b3d81](https://github.com/humlab-swedeb/swedeb_frontend/commit/e7b3d818cb9c1b93fd18e01fcc6dfdb42f8c6401))
* **nGramsTable:** update no results template condition to check for submitted query ([2fcaee2](https://github.com/humlab-swedeb/swedeb_frontend/commit/2fcaee28433f46ae4a9c27e1679ad4143e7a14db))
* **word-trends:** update notification color for archive building and link copied messages ([1414ec1](https://github.com/humlab-swedeb/swedeb_frontend/commit/1414ec15e05840a658aa9618af5a3508711f17b4))
* **word-trends:** update notification color for archive building and link copied messages ([71c84cf](https://github.com/humlab-swedeb/swedeb_frontend/commit/71c84cf6bcbd2fc81d4334f87c6e927c57d359f0))
* update staging container build script to use pnpm for version retrieval ([e52c631](https://github.com/humlab-swedeb/swedeb_frontend/commit/e52c6314a4047793a784ca91dbd8ddf0099d0f03))
* updated info text for n-grams. Fixes [#146](https://github.com/humlab-swedeb/swedeb_frontend/issues/146) ([550b293](https://github.com/humlab-swedeb/swedeb_frontend/commit/550b2936177d4d6c7ebaaf424bf4c803b24677dc))
* updated link text form here to här. Fixes [#150](https://github.com/humlab-swedeb/swedeb_frontend/issues/150) ([df50acb](https://github.com/humlab-swedeb/swedeb_frontend/commit/df50acb7bb1ee281861a9508ae8825948e20f5ee))
* updated path to party-image. Fixes [#145](https://github.com/humlab-swedeb/swedeb_frontend/issues/145) ([5efa447](https://github.com/humlab-swedeb/swedeb_frontend/commit/5efa447dab570996dd219c52ee1f71e2f883655d))
* updated tool info texts about large results. Fixes 149 ([74311d2](https://github.com/humlab-swedeb/swedeb_frontend/commit/74311d28d2a423024e445ac0a9b3b1f4500aa93a))
* **word-trends:** use .zip extension for ticket speech CSV download ([e74f391](https://github.com/humlab-swedeb/swedeb_frontend/commit/e74f3912c4eb33f0a91ad3dfe9fc0bfe8f250ef4)), closes [#175](https://github.com/humlab-swedeb/swedeb_frontend/issues/175)
* use fixed ticket polling interval ([03f3818](https://github.com/humlab-swedeb/swedeb_frontend/commit/03f38183e30d1899e6639603ab13098b9f1ddb71)), closes [#185](https://github.com/humlab-swedeb/swedeb_frontend/issues/185)
* **word-trends:** use ticket-based pagination for word trend speeches ([eff205d](https://github.com/humlab-swedeb/swedeb_frontend/commit/eff205d63b53f842eae1c512194aecbe29ac78f4))
* **download:** use ticketed frontend download flows ([9c37a47](https://github.com/humlab-swedeb/swedeb_frontend/commit/9c37a473433f9f449321f1c32e277ed78a3fb438)), closes [humlab-swedeb/swedeb-api#331](https://github.com/humlab-swedeb/swedeb-api/issues/331)
* **store:** wrap metadata fetch actions in try/catch ([7dc7a20](https://github.com/humlab-swedeb/swedeb_frontend/commit/7dc7a20113135664cada59be007e048ae6489481)), closes [#162](https://github.com/humlab-swedeb/swedeb_frontend/issues/162)
* year range bug ([4a04052](https://github.com/humlab-swedeb/swedeb_frontend/commit/4a04052aa043e0f4413108053ca59c8cb4017c12))

### 🔥 Performance Improvements

* **word-trends:** optimize loading with parallel requests and progressive rendering ([0a3cdc0](https://github.com/humlab-swedeb/swedeb_frontend/commit/0a3cdc0f9ed4cbd81c43866f91fbf8dbc4c254af)), closes [#164](https://github.com/humlab-swedeb/swedeb_frontend/issues/164)
* send speech_id instead of document_name for speech_download ([4cb5694](https://github.com/humlab-swedeb/swedeb_frontend/commit/4cb5694ea106a10f3c92c9937a6cf899224b838d))
* use speech_id as row id in speech table components ([b0949d8](https://github.com/humlab-swedeb/swedeb_frontend/commit/b0949d8177bd196415ea1415a981771ef5628a2c))

### 📝 Documentation

* add AI Coding Agent Guide for Swedeb Frontend ([d067ed9](https://github.com/humlab-swedeb/swedeb_frontend/commit/d067ed91d38016fd3e48dbd1a29bb297aa940af7))
* add change proposal for speeches tool server-side pagination ([4195ca3](https://github.com/humlab-swedeb/swedeb_frontend/commit/4195ca39a4429a38559f1b284ec78488b4f56122))
* add license notice to README ([5486b2b](https://github.com/humlab-swedeb/swedeb_frontend/commit/5486b2bd4e634b215fc66d6a1c39bf38f9646078))
* comprehensive README improvements ([6b7c642](https://github.com/humlab-swedeb/swedeb_frontend/commit/6b7c6426f7a82773fbf41e0caca4dd2d75bba31f))
* cover cypress tests and vitest config in ai instructions ([5346971](https://github.com/humlab-swedeb/swedeb_frontend/commit/5346971ed3448b221706c407f907306db250e488))
* drop the test branch from the promotion order ([7918ce6](https://github.com/humlab-swedeb/swedeb_frontend/commit/7918ce6396978ff92ca79f41685f874105c612fb))
* move  progress docs and and recent improvements summary ([4ba35ff](https://github.com/humlab-swedeb/swedeb_frontend/commit/4ba35ff571f095772d048a3ad5fbc258df62afb1))
* move sliding-window-ticket-ttl change request to swedeb-api ([760ea3f](https://github.com/humlab-swedeb/swedeb_frontend/commit/760ea3fa34b491517ee907afb451c2eecd13534b))
* moved doces to archived ([8782884](https://github.com/humlab-swedeb/swedeb_frontend/commit/87828841dfa4baf0e5eb019554cb221959eed966))
* **ci:** remove generic Common Issues and Troubleshooting section ([3914b1d](https://github.com/humlab-swedeb/swedeb_frontend/commit/3914b1d00cb0daf766d7c31ccddcf64ad32ab790))
* **ci:** remove generic Common Issues and Troubleshooting section ([75372a8](https://github.com/humlab-swedeb/swedeb_frontend/commit/75372a810c75485cb7e14060359c4eeec4a45144))
* **ci:** remove Technical Considerations and Workflow Execution Analysis sections ([33f4ecc](https://github.com/humlab-swedeb/swedeb_frontend/commit/33f4ecca02183ca514575bbbcc49655fe8b64a09))
* **ci:** remove Technical Considerations and Workflow Execution Analysis sections ([0eca87e](https://github.com/humlab-swedeb/swedeb_frontend/commit/0eca87e2f3e49d01fa6f912ad8307a6ae4a97167))
* reorganize docs and add pr review skill ([e9e8e91](https://github.com/humlab-swedeb/swedeb_frontend/commit/e9e8e91237e49e1dece910418b9c805e96e05659))
* simplify README and reference CI-CD.md for workflow details ([31141c6](https://github.com/humlab-swedeb/swedeb_frontend/commit/31141c6bc0616a7eeb51d9da0c18f29a9544bec5))
* **agents:** tell agents to read rules when repo is an added folder ([d2ffd10](https://github.com/humlab-swedeb/swedeb_frontend/commit/d2ffd10fc6fe0c2d483f4b04024ec7a381e611b6)), closes [humlab-swedeb/swedeb-api#400](https://github.com/humlab-swedeb/swedeb-api/issues/400)
* **ci:** update CI-CD documentation for simplified tarball naming ([03ab66b](https://github.com/humlab-swedeb/swedeb_frontend/commit/03ab66bf455915a47bf9156f02e503f5f3f86372))
* **ci:** update CI-CD documentation for simplified tarball naming ([aafe1b1](https://github.com/humlab-swedeb/swedeb_frontend/commit/aafe1b1882bf132bfb7d2d54f934ecc6c8d40f5f))
* update project description to include the years covered by the debates ([29bb05d](https://github.com/humlab-swedeb/swedeb_frontend/commit/29bb05d91a6171963f43c33bad8df5a53319f3d7))
* **speeches:** update proposal with download implementation completion ([504ea9f](https://github.com/humlab-swedeb/swedeb_frontend/commit/504ea9f97a4d679d1bc94988c7a17e255f313e65))
* update README to include instructions for starting dev server with API proxy ([48ff1cf](https://github.com/humlab-swedeb/swedeb_frontend/commit/48ff1cfec929b9208448a753da2611681981c803))
* update README to reflect use of testing with cypress ([6331084](https://github.com/humlab-swedeb/swedeb_frontend/commit/6331084bebc8926a3c25fec2157e241785284e27))
* update speeches pagination proposal with implementation status ([79320ac](https://github.com/humlab-swedeb/swedeb_frontend/commit/79320ac16111c258c39fa5f76057395b91d95490))

### 🎨 Styles

* fix displacement caused by PDF zoooming (resolves [#220](https://github.com/humlab-swedeb/swedeb_frontend/issues/220)) ([1a900e8](https://github.com/humlab-swedeb/swedeb_frontend/commit/1a900e83386c7baf2fb0cf99bb2095ebb27e7154))
* separator in download dropdown ([fe211e6](https://github.com/humlab-swedeb/swedeb_frontend/commit/fe211e6f2a2408eb8679230f7a015d0f9f40fdbb))

### 🧑‍💻 Code Refactoring

* api call moved to pdfstore ([511d4ee](https://github.com/humlab-swedeb/swedeb_frontend/commit/511d4ee2993aa49a2b9147069c80f4483f180222))
* clean-up ([e330471](https://github.com/humlab-swedeb/swedeb_frontend/commit/e33047171ce59016162dcc8ab8a506cc02193a89))
* enhance build-and-push script for staging environment and update CI workflow ([c27daa6](https://github.com/humlab-swedeb/swedeb_frontend/commit/c27daa61282cb71aa9905f639ea8c4956b619229))
* **nGramDataStore:** enhance search estimation logic and clear estimates on invalid input ([477a5e4](https://github.com/humlab-swedeb/swedeb_frontend/commit/477a5e42c32ca3361713ee96b2c01c150c18a4ab))
* **analytics:** extract gtag resolution into useGtagEvent composable ([d0ba2b0](https://github.com/humlab-swedeb/swedeb_frontend/commit/d0ba2b0de22943fbd9f3a66e5ea6de2fabff31fd)), closes [#161](https://github.com/humlab-swedeb/swedeb_frontend/issues/161)
* **components:** extract word trends speech table component ([b269495](https://github.com/humlab-swedeb/swedeb_frontend/commit/b269495beb89e97fd03be90a1dad59b5e7c51493))
* improve error handling during Docker login and fix image size reporting ([8be4d9f](https://github.com/humlab-swedeb/swedeb_frontend/commit/8be4d9fdda8c0aee944b053229b769e4ec58c091))
* **word-trends:** improve formatting and readability in _downloadSpeechesArchive method ([8750c5a](https://github.com/humlab-swedeb/swedeb_frontend/commit/8750c5a7dcb0f38d96c4b5b86794aca74ad3ba3c))
* **word-trends:** improve formatting and readability in _downloadSpeechesArchive method ([d1bd912](https://github.com/humlab-swedeb/swedeb_frontend/commit/d1bd912bea548d8a30dba91551a6527647fc0823))
* **nGramsTable:** improve loading and no results handling logic ([95932f7](https://github.com/humlab-swedeb/swedeb_frontend/commit/95932f76764c986bb9c61830af92d0ff2234ff8e))
* modify workflow to include "staging" build ([3c3a2f5](https://github.com/humlab-swedeb/swedeb_frontend/commit/3c3a2f5e597fabe0dee6a7569b547bb5fbe7d039))
* **i18n:** move ticket expiration message to translation files ([814fd33](https://github.com/humlab-swedeb/swedeb_frontend/commit/814fd332ee430b78b9737822e42a49f8387da3ae))
* remove client-side metadata.txt injection from speech ZIP ([#265](https://github.com/humlab-swedeb/swedeb_frontend/issues/265)) ([33e8860](https://github.com/humlab-swedeb/swedeb_frontend/commit/33e8860f1383bff9d10f928ee6d6b66bec04a9f8))
* **kwic:** remove cut-off options and related logic from inputNrOfWords component ([2f99514](https://github.com/humlab-swedeb/swedeb_frontend/commit/2f99514cae63577d1de78926f67346319f4da924))
* remove KWIC legacy frontend fallback ([9ea492a](https://github.com/humlab-swedeb/swedeb_frontend/commit/9ea492a4fee4dd8a4a99ddcdc7980fa25c762886)), closes [humlab-swedeb/swedeb-api#387](https://github.com/humlab-swedeb/swedeb-api/issues/387)
* **kwic:** remove loading icon and related logic from KWIC page ([5e475ed](https://github.com/humlab-swedeb/swedeb_frontend/commit/5e475edbebba2dcd68e3ed3d6367951970ab8742))
* remove unused cancelFetch for kwic ([2073e10](https://github.com/humlab-swedeb/swedeb_frontend/commit/2073e103bb9bf568063617705569ef624e8211fd))
* remove unused code in metaDataFilter ([bed6beb](https://github.com/humlab-swedeb/swedeb_frontend/commit/bed6beba025ee0049290149210a897e4120bfce8))
* **kwic:** remove unused export data fetching methods and improve archive download handling ([0b7a45a](https://github.com/humlab-swedeb/swedeb_frontend/commit/0b7a45a698969a46c8ed9ed802987a0edeeb9d99))
* remove unused imports ([fb66f9e](https://github.com/humlab-swedeb/swedeb_frontend/commit/fb66f9e6690a1a950a0ad521957e201bc9dbcd4d))
* removed unused import ([ac820c6](https://github.com/humlab-swedeb/swedeb_frontend/commit/ac820c69641a77eeea77f582b5149f890ecd1965))
* simplified i18n string to use interpolated strings ([e481135](https://github.com/humlab-swedeb/swedeb_frontend/commit/e48113557d77c12e86e99345ba4c9f4b51efa570))
* **nGramsTable:** simplify pagination handling and enhance search formatting ([f53c631](https://github.com/humlab-swedeb/swedeb_frontend/commit/f53c631beee36fdff3d39cb5e439827d4a24b46c))
* **ci:** simplify staging/test tarball naming (remove version number) ([7c6391a](https://github.com/humlab-swedeb/swedeb_frontend/commit/7c6391a9524868e4734d79e2455392f796d80a75))
* **kwic:** simplify template structure in kwicEstimate component ([e2720eb](https://github.com/humlab-swedeb/swedeb_frontend/commit/e2720ebeb8d4402c299de28d6ebd917b8a4d6406))
* streamline image tagging logic and remove redundant logging ([fc01eca](https://github.com/humlab-swedeb/swedeb_frontend/commit/fc01eca1f9bb83146bce8060ca5a3541efc11d99))
* update CI workflow to build and push production container based on semantic-release output ([46f9ed7](https://github.com/humlab-swedeb/swedeb_frontend/commit/46f9ed733bf0a22c46d94855ed16f7ebafec9549))
* update CI/CD workflow to use tarball releases and deprecate container builds ([a41191f](https://github.com/humlab-swedeb/swedeb_frontend/commit/a41191f0a9dc60858f195d79a419c1598bf0d121))
* update staging image tag handling to avoid duplicates ([ec8dfea](https://github.com/humlab-swedeb/swedeb_frontend/commit/ec8dfea4341cda2dde3252ea2ecffec80d22d3cb))
* update use of i18n ([407f5fd](https://github.com/humlab-swedeb/swedeb_frontend/commit/407f5fdff6d060447124cfc6ee039444eb124bb1))

### ✅ Tests

* add file for testing n-grams ([1d5a3a3](https://github.com/humlab-swedeb/swedeb_frontend/commit/1d5a3a33742a1775d0ad1637fe737e728d80b89b))
* adding tag for testing search bar ([6a134e3](https://github.com/humlab-swedeb/swedeb_frontend/commit/6a134e300c2b851ca54e0cc4d335869ee9328462))
* additional cypress testing of kwic ([a4ab530](https://github.com/humlab-swedeb/swedeb_frontend/commit/a4ab530902c3cd1e8743e6f3e93ab34297607e23))
* **ngrams:** cover n-gram speech archive download in store spec ([2a521c8](https://github.com/humlab-swedeb/swedeb_frontend/commit/2a521c83d14c9713c177417bd76224a10af57822))
* resolve quasar import aliases in vitest ([5b0f5a3](https://github.com/humlab-swedeb/swedeb_frontend/commit/5b0f5a348b73c5ea40ffbab4ea717005a0a992b2))
* setup of cypress testing with a few inital test tests ([520030b](https://github.com/humlab-swedeb/swedeb_frontend/commit/520030b309ce0a6e990fd0a28b0d5a5891086316))
* test ngram_search searches ngram ([8f94c29](https://github.com/humlab-swedeb/swedeb_frontend/commit/8f94c29899ae41cd22a03932b6e975e6cd19cb87))
* update ticket polling limit to 300 attempts ([c40b3a3](https://github.com/humlab-swedeb/swedeb_frontend/commit/c40b3a34fd57e350f77c0bd0d6a886a2866ba861))

### 🔁 Continuous Integration

* **release:** deprecate docker builds and centralize release creation ([c3ba582](https://github.com/humlab-swedeb/swedeb_frontend/commit/c3ba582112106bbf48541b3123da0474613ff6db)), closes [#158](https://github.com/humlab-swedeb/swedeb_frontend/issues/158)
* namespace frontend prerelease tags ([6ac4450](https://github.com/humlab-swedeb/swedeb_frontend/commit/6ac445048780b1c8cd556b7b98d2f88946b56dd1)), closes [#172](https://github.com/humlab-swedeb/swedeb_frontend/issues/172)
* **release:** publish version tags from main without a tarball ([168c1cf](https://github.com/humlab-swedeb/swedeb_frontend/commit/168c1cf686c26e8551e202c682afe378253f8929)), closes [#251](https://github.com/humlab-swedeb/swedeb_frontend/issues/251)

## [0.10.2](https://github.com/humlab-swedeb/swedeb_frontend/compare/v0.10.1...v0.10.2) (2025-11-07)

### 🐛 Bug Fixes

* adding link to riksdagen on pdfPage. Fixes [#133](https://github.com/humlab-swedeb/swedeb_frontend/issues/133) ([5aa3bd3](https://github.com/humlab-swedeb/swedeb_frontend/commit/5aa3bd3dfebbda31dddffd19a1d76327ae45f292))
* **i18n:** correct Swedish translation in aboutPageIntroText ([ae690d7](https://github.com/humlab-swedeb/swedeb_frontend/commit/ae690d7a02827485001aaaec8728cac9303da3e3))
* format values in word trends table for better display ([41d8644](https://github.com/humlab-swedeb/swedeb_frontend/commit/41d8644dfa6e9cffc86b05e054a35ad8b7b85945)), closes [#131](https://github.com/humlab-swedeb/swedeb_frontend/issues/131)
* min 1 words as keyword context, solves issue [#121](https://github.com/humlab-swedeb/swedeb_frontend/issues/121) ([eb1b126](https://github.com/humlab-swedeb/swedeb_frontend/commit/eb1b1266a9584ef2d1d9bbb7f2e6f4c69fbd9237))
* show error message for searches with no results instead of empty table ([20a5913](https://github.com/humlab-swedeb/swedeb_frontend/commit/20a59130a7bf30a5fbc6fce86ca0ebd34d787fc0))
* updated logobox paths and removed text ([0a7e6a5](https://github.com/humlab-swedeb/swedeb_frontend/commit/0a7e6a5416a91a5bbe840038a10a794372ac2f0f))

### 🎨 Styles

* make info text about pages red on pdf page ([b8115c1](https://github.com/humlab-swedeb/swedeb_frontend/commit/b8115c1a30e962a35e577151a76d32529bb44d54))

## [0.10.1](https://github.com/humlab-swedeb/swedeb_frontend/compare/v0.10.0...v0.10.1) (2025-10-23)

### 🐛 Bug Fixes

* avoid reload after consent banner ([5ef3771](https://github.com/humlab-swedeb/swedeb_frontend/commit/5ef3771c9634a3ff2d5aad6789277efe5d1329c2))
* updated image paths ([684463e](https://github.com/humlab-swedeb/swedeb_frontend/commit/684463e5350118f9d913b3492d2d613931007ed0))

### 📝 Documentation

* add CI/CD workflow documentation for swedeb_frontend ([d4e3e74](https://github.com/humlab-swedeb/swedeb_frontend/commit/d4e3e741856fde12dd7eaa110498341767a42633))

### 🔁 Continuous Integration

* enhance logging and error handling in build-and-push script ([0f90449](https://github.com/humlab-swedeb/swedeb_frontend/commit/0f904497b98b9fbb999aa545cc1f1b026857fbfe))
* format permissions section and add caching for pnpm store ([23d1f68](https://github.com/humlab-swedeb/swedeb_frontend/commit/23d1f68d29773e05de3effe31195c74275ea30d7))
* improve logging and error handling in build-assets script ([66d8f3a](https://github.com/humlab-swedeb/swedeb_frontend/commit/66d8f3ade79715ca66ff28780a706a33f07c23ec))
* initialize analytics directly upon cookie acceptance without page reload ([5a38fd9](https://github.com/humlab-swedeb/swedeb_frontend/commit/5a38fd9e7e05d4b026abfb1127dc4b974457e6e9))
* locked dependencies ([bd1415f](https://github.com/humlab-swedeb/swedeb_frontend/commit/bd1415f0c8189c9e0485e51f5e378b451bf39747))
* remove major and minor version tagging from build-and-push script ([29ac7ba](https://github.com/humlab-swedeb/swedeb_frontend/commit/29ac7ba36236af653ff0261e16a739c53bf87a5a))

## [0.10.0](https://github.com/humlab-swedeb/swedeb_frontend/compare/v0.9.0...v0.10.0) (2025-06-06)

### 🍕 Features

* add build and push scripts for container images and assets ([6d7b5dc](https://github.com/humlab-swedeb/swedeb_frontend/commit/6d7b5dcc078caef504c4ab851bf92e72228d7f97))
* update README to reflect project details and automated release process ([1762452](https://github.com/humlab-swedeb/swedeb_frontend/commit/1762452a445286d2b35964b84d62cfdfe3268e08))
* update semantic-release configuration and dependencies ([22bfeeb](https://github.com/humlab-swedeb/swedeb_frontend/commit/22bfeebad76e3fed34e3d1217bfefa2530314989))

### 📝 Documentation

* bootstrap initial changelog [skip ci] ([c9555bd](https://github.com/humlab-swedeb/swedeb_frontend/commit/c9555bdfcb5dd6d32787016fffeb2b0847c8e3ea))

## 0.0.1 (2025-06-06)

### Features

* add build and push scripts for container images and assets ([6d7b5dc](https://github.com/humlab-swedeb/swedeb_frontend/commit/6d7b5dcc078caef504c4ab851bf92e72228d7f97))
* add semantic-release configuration (resolves [#109](https://github.com/humlab-swedeb/swedeb_frontend/issues/109)) ([fb77f3c](https://github.com/humlab-swedeb/swedeb_frontend/commit/fb77f3c41690dd00a4923ff06e5704f6249d9430))
* initial semantic-release bootstrap ([4e7ad61](https://github.com/humlab-swedeb/swedeb_frontend/commit/4e7ad61c855a81cf21c9bb1cf1e314ba51099874))
* update README to reflect project details and automated release process ([1762452](https://github.com/humlab-swedeb/swedeb_frontend/commit/1762452a445286d2b35964b84d62cfdfe3268e08))
* update semantic-release configuration and dependencies ([22bfeeb](https://github.com/humlab-swedeb/swedeb_frontend/commit/22bfeebad76e3fed34e3d1217bfefa2530314989))

### Bug Fixes

* Alla Parti -> Alla Partier ([b2bbbb3](https://github.com/humlab-swedeb/swedeb_frontend/commit/b2bbbb3e321d200ad79e3cfa1c038d4741054069))
* pdfs rendered with pdf embed ([5d65bf6](https://github.com/humlab-swedeb/swedeb_frontend/commit/5d65bf656cd2bd0c7d56eff7fccc11350fa46226))
* remove tailing `/` in publicPath in quasar.config.js ([d2f6260](https://github.com/humlab-swedeb/swedeb_frontend/commit/d2f62605a99c97dfb54bf9f5d2da8e222bcb132d))
* revised URL create logic for PDF viewer (openPdf) ([46ec2e3](https://github.com/humlab-swedeb/swedeb_frontend/commit/46ec2e349b3df8c2ed8c5c7cbcfd645abada596e))
* rollback temporary fix for faulty start page redirect since root cause identified as wrongly assigned createHistoryFunction ([3b202ac](https://github.com/humlab-swedeb/swedeb_frontend/commit/3b202acb755b5f41582a4398d16afae66a102db5))
* start page of pdf according to api ([b9d162c](https://github.com/humlab-swedeb/swedeb_frontend/commit/b9d162c17dded76cfd145c629e76d3c9b10288d3))
* temporary warning about wrong page ([dae24f4](https://github.com/humlab-swedeb/swedeb_frontend/commit/dae24f4794444ceac454fa4f5f04be2a57727970))
* update API path and publicPath in quasar.config.js ([d0ea0c0](https://github.com/humlab-swedeb/swedeb_frontend/commit/d0ea0c0157bb2eaa383ca4d0bbf18b3de6c6d65e))
* update incorrectly assigned createHistory function (terniary operator reversed) ([6428bd3](https://github.com/humlab-swedeb/swedeb_frontend/commit/6428bd3d9b16fa875637c83f72d6d30f87c17c7f))
* update version texts in Swedish localization ([742202a](https://github.com/humlab-swedeb/swedeb_frontend/commit/742202a517a77581461e8b8de54c7a65a66630c4))
* wild card search for kwic and ngram ([cb1a179](https://github.com/humlab-swedeb/swedeb_frontend/commit/cb1a17976ebdc67e9a2fe37bcc4bf131cbf23000))
* zoom pdfs ([c0d01db](https://github.com/humlab-swedeb/swedeb_frontend/commit/c0d01db19d9ff6d6b7b43b3954771add3d5a76a9))
## 0.0.1 (2025-04-19)

### Features

* initial semantic-release bootstrap ([4e7ad61](https://github.com/humlab-swedeb/swedeb_frontend/commit/4e7ad61c855a81cf21c9bb1cf1e314ba51099874))
