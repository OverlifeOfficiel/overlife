"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/lives/route";
exports.ids = ["app/api/lives/route"];
exports.modules = {

/***/ "@prisma/client":
/*!*********************************!*\
  !*** external "@prisma/client" ***!
  \*********************************/
/***/ ((module) => {

module.exports = require("@prisma/client");

/***/ }),

/***/ "../../client/components/action-async-storage.external":
/*!*******************************************************************************!*\
  !*** external "next/dist/client/components/action-async-storage.external.js" ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/action-async-storage.external.js");

/***/ }),

/***/ "../../client/components/request-async-storage.external":
/*!********************************************************************************!*\
  !*** external "next/dist/client/components/request-async-storage.external.js" ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/request-async-storage.external.js");

/***/ }),

/***/ "../../client/components/static-generation-async-storage.external":
/*!******************************************************************************************!*\
  !*** external "next/dist/client/components/static-generation-async-storage.external.js" ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/static-generation-async-storage.external.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "assert":
/*!*************************!*\
  !*** external "assert" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("assert");

/***/ }),

/***/ "buffer":
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("buffer");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("events");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("http");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

module.exports = require("https");

/***/ }),

/***/ "querystring":
/*!******************************!*\
  !*** external "querystring" ***!
  \******************************/
/***/ ((module) => {

module.exports = require("querystring");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("util");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("zlib");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Flives%2Froute&page=%2Fapi%2Flives%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Flives%2Froute.ts&appDir=C%3A%5CUsers%5Coverl%5CDesktop%5Ctikkkk%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Coverl%5CDesktop%5Ctikkkk&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Flives%2Froute&page=%2Fapi%2Flives%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Flives%2Froute.ts&appDir=C%3A%5CUsers%5Coverl%5CDesktop%5Ctikkkk%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Coverl%5CDesktop%5Ctikkkk&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   headerHooks: () => (/* binding */ headerHooks),\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage),\n/* harmony export */   staticGenerationBailout: () => (/* binding */ staticGenerationBailout)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var C_Users_overl_Desktop_tikkkk_app_api_lives_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/lives/route.ts */ \"(rsc)/./app/api/lives/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/lives/route\",\n        pathname: \"/api/lives\",\n        filename: \"route\",\n        bundlePath: \"app/api/lives/route\"\n    },\n    resolvedPagePath: \"C:\\\\Users\\\\overl\\\\Desktop\\\\tikkkk\\\\app\\\\api\\\\lives\\\\route.ts\",\n    nextConfigOutput,\n    userland: C_Users_overl_Desktop_tikkkk_app_api_lives_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks, headerHooks, staticGenerationBailout } = routeModule;\nconst originalPathname = \"/api/lives/route\";\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        serverHooks,\n        staticGenerationAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZsaXZlcyUyRnJvdXRlJnBhZ2U9JTJGYXBpJTJGbGl2ZXMlMkZyb3V0ZSZhcHBQYXRocz0mcGFnZVBhdGg9cHJpdmF0ZS1uZXh0LWFwcC1kaXIlMkZhcGklMkZsaXZlcyUyRnJvdXRlLnRzJmFwcERpcj1DJTNBJTVDVXNlcnMlNUNvdmVybCU1Q0Rlc2t0b3AlNUN0aWtra2slNUNhcHAmcGFnZUV4dGVuc2lvbnM9dHN4JnBhZ2VFeHRlbnNpb25zPXRzJnBhZ2VFeHRlbnNpb25zPWpzeCZwYWdlRXh0ZW5zaW9ucz1qcyZyb290RGlyPUMlM0ElNUNVc2VycyU1Q292ZXJsJTVDRGVza3RvcCU1Q3Rpa2trayZpc0Rldj10cnVlJnRzY29uZmlnUGF0aD10c2NvbmZpZy5qc29uJmJhc2VQYXRoPSZhc3NldFByZWZpeD0mbmV4dENvbmZpZ091dHB1dD0mcHJlZmVycmVkUmVnaW9uPSZtaWRkbGV3YXJlQ29uZmlnPWUzMCUzRCEiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBc0c7QUFDdkM7QUFDYztBQUNZO0FBQ3pGO0FBQ0E7QUFDQTtBQUNBLHdCQUF3QixnSEFBbUI7QUFDM0M7QUFDQSxjQUFjLHlFQUFTO0FBQ3ZCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQSxZQUFZO0FBQ1osQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBLFFBQVEsdUdBQXVHO0FBQy9HO0FBQ0E7QUFDQSxXQUFXLDRFQUFXO0FBQ3RCO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDNko7O0FBRTdKIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdGlrdG9rLWxpdmUtZ2lmdHMvP2ZjNDIiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQXBwUm91dGVSb3V0ZU1vZHVsZSB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2Z1dHVyZS9yb3V0ZS1raW5kXCI7XG5pbXBvcnQgeyBwYXRjaEZldGNoIGFzIF9wYXRjaEZldGNoIH0gZnJvbSBcIm5leHQvZGlzdC9zZXJ2ZXIvbGliL3BhdGNoLWZldGNoXCI7XG5pbXBvcnQgKiBhcyB1c2VybGFuZCBmcm9tIFwiQzpcXFxcVXNlcnNcXFxcb3ZlcmxcXFxcRGVza3RvcFxcXFx0aWtra2tcXFxcYXBwXFxcXGFwaVxcXFxsaXZlc1xcXFxyb3V0ZS50c1wiO1xuLy8gV2UgaW5qZWN0IHRoZSBuZXh0Q29uZmlnT3V0cHV0IGhlcmUgc28gdGhhdCB3ZSBjYW4gdXNlIHRoZW0gaW4gdGhlIHJvdXRlXG4vLyBtb2R1bGUuXG5jb25zdCBuZXh0Q29uZmlnT3V0cHV0ID0gXCJcIlxuY29uc3Qgcm91dGVNb2R1bGUgPSBuZXcgQXBwUm91dGVSb3V0ZU1vZHVsZSh7XG4gICAgZGVmaW5pdGlvbjoge1xuICAgICAgICBraW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICBwYWdlOiBcIi9hcGkvbGl2ZXMvcm91dGVcIixcbiAgICAgICAgcGF0aG5hbWU6IFwiL2FwaS9saXZlc1wiLFxuICAgICAgICBmaWxlbmFtZTogXCJyb3V0ZVwiLFxuICAgICAgICBidW5kbGVQYXRoOiBcImFwcC9hcGkvbGl2ZXMvcm91dGVcIlxuICAgIH0sXG4gICAgcmVzb2x2ZWRQYWdlUGF0aDogXCJDOlxcXFxVc2Vyc1xcXFxvdmVybFxcXFxEZXNrdG9wXFxcXHRpa2tra1xcXFxhcHBcXFxcYXBpXFxcXGxpdmVzXFxcXHJvdXRlLnRzXCIsXG4gICAgbmV4dENvbmZpZ091dHB1dCxcbiAgICB1c2VybGFuZFxufSk7XG4vLyBQdWxsIG91dCB0aGUgZXhwb3J0cyB0aGF0IHdlIG5lZWQgdG8gZXhwb3NlIGZyb20gdGhlIG1vZHVsZS4gVGhpcyBzaG91bGRcbi8vIGJlIGVsaW1pbmF0ZWQgd2hlbiB3ZSd2ZSBtb3ZlZCB0aGUgb3RoZXIgcm91dGVzIHRvIHRoZSBuZXcgZm9ybWF0LiBUaGVzZVxuLy8gYXJlIHVzZWQgdG8gaG9vayBpbnRvIHRoZSByb3V0ZS5cbmNvbnN0IHsgcmVxdWVzdEFzeW5jU3RvcmFnZSwgc3RhdGljR2VuZXJhdGlvbkFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MsIGhlYWRlckhvb2tzLCBzdGF0aWNHZW5lcmF0aW9uQmFpbG91dCB9ID0gcm91dGVNb2R1bGU7XG5jb25zdCBvcmlnaW5hbFBhdGhuYW1lID0gXCIvYXBpL2xpdmVzL3JvdXRlXCI7XG5mdW5jdGlvbiBwYXRjaEZldGNoKCkge1xuICAgIHJldHVybiBfcGF0Y2hGZXRjaCh7XG4gICAgICAgIHNlcnZlckhvb2tzLFxuICAgICAgICBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlXG4gICAgfSk7XG59XG5leHBvcnQgeyByb3V0ZU1vZHVsZSwgcmVxdWVzdEFzeW5jU3RvcmFnZSwgc3RhdGljR2VuZXJhdGlvbkFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MsIGhlYWRlckhvb2tzLCBzdGF0aWNHZW5lcmF0aW9uQmFpbG91dCwgb3JpZ2luYWxQYXRobmFtZSwgcGF0Y2hGZXRjaCwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Flives%2Froute&page=%2Fapi%2Flives%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Flives%2Froute.ts&appDir=C%3A%5CUsers%5Coverl%5CDesktop%5Ctikkkk%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Coverl%5CDesktop%5Ctikkkk&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./app/api/lives/route.ts":
/*!********************************!*\
  !*** ./app/api/lives/route.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET),\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/web/exports/next-response */ \"(rsc)/./node_modules/next/dist/server/web/exports/next-response.js\");\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next-auth */ \"(rsc)/./node_modules/next-auth/index.js\");\n/* harmony import */ var next_auth__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_auth__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/lib/auth */ \"(rsc)/./lib/auth.ts\");\n/* harmony import */ var _lib_prisma__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/lib/prisma */ \"(rsc)/./lib/prisma.ts\");\n/* harmony import */ var _lib_agora__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/lib/agora */ \"(rsc)/./lib/agora.ts\");\n\n\n\n\n\n// GET: liste des lives actifs\nasync function GET() {\n    const lives = await _lib_prisma__WEBPACK_IMPORTED_MODULE_3__.prisma.live.findMany({\n        where: {\n            status: \"LIVE\"\n        },\n        include: {\n            host: {\n                select: {\n                    id: true,\n                    username: true,\n                    name: true,\n                    avatar: true\n                }\n            }\n        },\n        orderBy: {\n            viewerCount: \"desc\"\n        }\n    });\n    return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json(lives);\n}\n// POST: créer un nouveau live\nasync function POST(req) {\n    const session = await (0,next_auth__WEBPACK_IMPORTED_MODULE_1__.getServerSession)(_lib_auth__WEBPACK_IMPORTED_MODULE_2__.authOptions);\n    if (!session) return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json({\n        error: \"Non connect\\xe9\"\n    }, {\n        status: 401\n    });\n    const { title, thumbnail } = await req.json();\n    if (!title) return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json({\n        error: \"Titre requis\"\n    }, {\n        status: 400\n    });\n    // Terminer les anciens lives de cet hôte\n    await _lib_prisma__WEBPACK_IMPORTED_MODULE_3__.prisma.live.updateMany({\n        where: {\n            hostId: session.user.id,\n            status: {\n                in: [\n                    \"PENDING\",\n                    \"LIVE\"\n                ]\n            }\n        },\n        data: {\n            status: \"ENDED\",\n            endedAt: new Date()\n        }\n    });\n    const id = Math.random().toString(36).substr(2, 9);\n    const live = await _lib_prisma__WEBPACK_IMPORTED_MODULE_3__.prisma.live.create({\n        data: {\n            id,\n            hostId: session.user.id,\n            title,\n            thumbnail,\n            agoraChannel: (0,_lib_agora__WEBPACK_IMPORTED_MODULE_4__.generateChannelName)(id),\n            status: \"PENDING\"\n        },\n        include: {\n            host: {\n                select: {\n                    id: true,\n                    username: true,\n                    name: true,\n                    avatar: true\n                }\n            }\n        }\n    });\n    return next_dist_server_web_exports_next_response__WEBPACK_IMPORTED_MODULE_0__[\"default\"].json(live);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL2xpdmVzL3JvdXRlLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7O0FBQXVEO0FBQ1g7QUFDSjtBQUNIO0FBQ1k7QUFHakQsOEJBQThCO0FBQ3ZCLGVBQWVLO0lBQ3BCLE1BQU1DLFFBQVEsTUFBTUgsK0NBQU1BLENBQUNJLElBQUksQ0FBQ0MsUUFBUSxDQUFDO1FBQ3ZDQyxPQUFPO1lBQUVDLFFBQVE7UUFBTztRQUN4QkMsU0FBUztZQUNQQyxNQUFNO2dCQUNKQyxRQUFRO29CQUFFQyxJQUFJO29CQUFNQyxVQUFVO29CQUFNQyxNQUFNO29CQUFNQyxRQUFRO2dCQUFLO1lBQy9EO1FBQ0Y7UUFDQUMsU0FBUztZQUFFQyxhQUFhO1FBQU87SUFDakM7SUFDQSxPQUFPbkIsa0ZBQVlBLENBQUNvQixJQUFJLENBQUNkO0FBQzNCO0FBRUEsOEJBQThCO0FBQ3ZCLGVBQWVlLEtBQUtDLEdBQWdCO0lBQ3pDLE1BQU1DLFVBQVUsTUFBTXRCLDJEQUFnQkEsQ0FBQ0Msa0RBQVdBO0lBQ2xELElBQUksQ0FBQ3FCLFNBQVMsT0FBT3ZCLGtGQUFZQSxDQUFDb0IsSUFBSSxDQUFDO1FBQUVJLE9BQU87SUFBZSxHQUFHO1FBQUVkLFFBQVE7SUFBSTtJQUVoRixNQUFNLEVBQUVlLEtBQUssRUFBRUMsU0FBUyxFQUFFLEdBQUcsTUFBTUosSUFBSUYsSUFBSTtJQUMzQyxJQUFJLENBQUNLLE9BQU8sT0FBT3pCLGtGQUFZQSxDQUFDb0IsSUFBSSxDQUFDO1FBQUVJLE9BQU87SUFBZSxHQUFHO1FBQUVkLFFBQVE7SUFBSTtJQUU5RSx5Q0FBeUM7SUFDekMsTUFBTVAsK0NBQU1BLENBQUNJLElBQUksQ0FBQ29CLFVBQVUsQ0FBQztRQUMzQmxCLE9BQU87WUFBRW1CLFFBQVFMLFFBQVFNLElBQUksQ0FBQ2YsRUFBRTtZQUFFSixRQUFRO2dCQUFFb0IsSUFBSTtvQkFBQztvQkFBVztpQkFBTztZQUFDO1FBQUU7UUFDdEVDLE1BQU07WUFBRXJCLFFBQVE7WUFBU3NCLFNBQVMsSUFBSUM7UUFBTztJQUMvQztJQUVBLE1BQU1uQixLQUFLb0IsS0FBS0MsTUFBTSxHQUFHQyxRQUFRLENBQUMsSUFBSUMsTUFBTSxDQUFDLEdBQUc7SUFDaEQsTUFBTTlCLE9BQU8sTUFBTUosK0NBQU1BLENBQUNJLElBQUksQ0FBQytCLE1BQU0sQ0FBQztRQUNwQ1AsTUFBTTtZQUNKakI7WUFDQWMsUUFBUUwsUUFBUU0sSUFBSSxDQUFDZixFQUFFO1lBQ3ZCVztZQUNBQztZQUNBYSxjQUFjbkMsK0RBQW1CQSxDQUFDVTtZQUNsQ0osUUFBUTtRQUNWO1FBQ0FDLFNBQVM7WUFDUEMsTUFBTTtnQkFBRUMsUUFBUTtvQkFBRUMsSUFBSTtvQkFBTUMsVUFBVTtvQkFBTUMsTUFBTTtvQkFBTUMsUUFBUTtnQkFBSztZQUFFO1FBQ3pFO0lBQ0Y7SUFFQSxPQUFPakIsa0ZBQVlBLENBQUNvQixJQUFJLENBQUNiO0FBQzNCIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdGlrdG9rLWxpdmUtZ2lmdHMvLi9hcHAvYXBpL2xpdmVzL3JvdXRlLnRzPzVlMzQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmV4dFJlcXVlc3QsIE5leHRSZXNwb25zZSB9IGZyb20gJ25leHQvc2VydmVyJ1xuaW1wb3J0IHsgZ2V0U2VydmVyU2Vzc2lvbiB9IGZyb20gJ25leHQtYXV0aCdcbmltcG9ydCB7IGF1dGhPcHRpb25zIH0gZnJvbSAnQC9saWIvYXV0aCdcbmltcG9ydCB7IHByaXNtYSB9IGZyb20gJ0AvbGliL3ByaXNtYSdcbmltcG9ydCB7IGdlbmVyYXRlQ2hhbm5lbE5hbWUgfSBmcm9tICdAL2xpYi9hZ29yYSdcbmltcG9ydCB7IG5hbm9pZCB9IGZyb20gJ25hbm9pZCcgLy8gb3UgdXRpbGlzZXIgY3VpZFxuXG4vLyBHRVQ6IGxpc3RlIGRlcyBsaXZlcyBhY3RpZnNcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBHRVQoKSB7XG4gIGNvbnN0IGxpdmVzID0gYXdhaXQgcHJpc21hLmxpdmUuZmluZE1hbnkoe1xuICAgIHdoZXJlOiB7IHN0YXR1czogJ0xJVkUnIH0sXG4gICAgaW5jbHVkZToge1xuICAgICAgaG9zdDoge1xuICAgICAgICBzZWxlY3Q6IHsgaWQ6IHRydWUsIHVzZXJuYW1lOiB0cnVlLCBuYW1lOiB0cnVlLCBhdmF0YXI6IHRydWUgfSxcbiAgICAgIH0sXG4gICAgfSxcbiAgICBvcmRlckJ5OiB7IHZpZXdlckNvdW50OiAnZGVzYycgfSxcbiAgfSlcbiAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKGxpdmVzKVxufVxuXG4vLyBQT1NUOiBjcsOpZXIgdW4gbm91dmVhdSBsaXZlXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gUE9TVChyZXE6IE5leHRSZXF1ZXN0KSB7XG4gIGNvbnN0IHNlc3Npb24gPSBhd2FpdCBnZXRTZXJ2ZXJTZXNzaW9uKGF1dGhPcHRpb25zKVxuICBpZiAoIXNlc3Npb24pIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IGVycm9yOiAnTm9uIGNvbm5lY3TDqScgfSwgeyBzdGF0dXM6IDQwMSB9KVxuXG4gIGNvbnN0IHsgdGl0bGUsIHRodW1ibmFpbCB9ID0gYXdhaXQgcmVxLmpzb24oKVxuICBpZiAoIXRpdGxlKSByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogJ1RpdHJlIHJlcXVpcycgfSwgeyBzdGF0dXM6IDQwMCB9KVxuXG4gIC8vIFRlcm1pbmVyIGxlcyBhbmNpZW5zIGxpdmVzIGRlIGNldCBow7R0ZVxuICBhd2FpdCBwcmlzbWEubGl2ZS51cGRhdGVNYW55KHtcbiAgICB3aGVyZTogeyBob3N0SWQ6IHNlc3Npb24udXNlci5pZCwgc3RhdHVzOiB7IGluOiBbJ1BFTkRJTkcnLCAnTElWRSddIH0gfSxcbiAgICBkYXRhOiB7IHN0YXR1czogJ0VOREVEJywgZW5kZWRBdDogbmV3IERhdGUoKSB9LFxuICB9KVxuXG4gIGNvbnN0IGlkID0gTWF0aC5yYW5kb20oKS50b1N0cmluZygzNikuc3Vic3RyKDIsIDkpXG4gIGNvbnN0IGxpdmUgPSBhd2FpdCBwcmlzbWEubGl2ZS5jcmVhdGUoe1xuICAgIGRhdGE6IHtcbiAgICAgIGlkLFxuICAgICAgaG9zdElkOiBzZXNzaW9uLnVzZXIuaWQsXG4gICAgICB0aXRsZSxcbiAgICAgIHRodW1ibmFpbCxcbiAgICAgIGFnb3JhQ2hhbm5lbDogZ2VuZXJhdGVDaGFubmVsTmFtZShpZCksXG4gICAgICBzdGF0dXM6ICdQRU5ESU5HJyxcbiAgICB9LFxuICAgIGluY2x1ZGU6IHtcbiAgICAgIGhvc3Q6IHsgc2VsZWN0OiB7IGlkOiB0cnVlLCB1c2VybmFtZTogdHJ1ZSwgbmFtZTogdHJ1ZSwgYXZhdGFyOiB0cnVlIH0gfSxcbiAgICB9LFxuICB9KVxuXG4gIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbihsaXZlKVxufVxuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsImdldFNlcnZlclNlc3Npb24iLCJhdXRoT3B0aW9ucyIsInByaXNtYSIsImdlbmVyYXRlQ2hhbm5lbE5hbWUiLCJHRVQiLCJsaXZlcyIsImxpdmUiLCJmaW5kTWFueSIsIndoZXJlIiwic3RhdHVzIiwiaW5jbHVkZSIsImhvc3QiLCJzZWxlY3QiLCJpZCIsInVzZXJuYW1lIiwibmFtZSIsImF2YXRhciIsIm9yZGVyQnkiLCJ2aWV3ZXJDb3VudCIsImpzb24iLCJQT1NUIiwicmVxIiwic2Vzc2lvbiIsImVycm9yIiwidGl0bGUiLCJ0aHVtYm5haWwiLCJ1cGRhdGVNYW55IiwiaG9zdElkIiwidXNlciIsImluIiwiZGF0YSIsImVuZGVkQXQiLCJEYXRlIiwiTWF0aCIsInJhbmRvbSIsInRvU3RyaW5nIiwic3Vic3RyIiwiY3JlYXRlIiwiYWdvcmFDaGFubmVsIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./app/api/lives/route.ts\n");

/***/ }),

/***/ "(rsc)/./lib/agora.ts":
/*!**********************!*\
  !*** ./lib/agora.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   generateAgoraToken: () => (/* binding */ generateAgoraToken),\n/* harmony export */   generateChannelName: () => (/* binding */ generateChannelName)\n/* harmony export */ });\n/* harmony import */ var agora_access_token__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! agora-access-token */ \"(rsc)/./node_modules/agora-access-token/index.js\");\n/* harmony import */ var agora_access_token__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(agora_access_token__WEBPACK_IMPORTED_MODULE_0__);\n\nfunction generateAgoraToken(channelName, uid, role = \"audience\") {\n    const appId = process.env.AGORA_APP_ID;\n    const appCertificate = process.env.AGORA_APP_CERTIFICATE;\n    const expirationTimeInSeconds = 3600 // 1h\n    ;\n    const currentTimestamp = Math.floor(Date.now() / 1000);\n    const privilegeExpiredTs = currentTimestamp + expirationTimeInSeconds;\n    const agoraRole = role === \"host\" ? agora_access_token__WEBPACK_IMPORTED_MODULE_0__.RtcRole.PUBLISHER : agora_access_token__WEBPACK_IMPORTED_MODULE_0__.RtcRole.SUBSCRIBER;\n    return agora_access_token__WEBPACK_IMPORTED_MODULE_0__.RtcTokenBuilder.buildTokenWithUid(appId, appCertificate, channelName, uid, agoraRole, privilegeExpiredTs);\n}\n// Génère un channel name unique pour un live\nfunction generateChannelName(liveId) {\n    return `live_${liveId}`;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvYWdvcmEudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUE2RDtBQUV0RCxTQUFTRSxtQkFDZEMsV0FBbUIsRUFDbkJDLEdBQVcsRUFDWEMsT0FBNEIsVUFBVTtJQUV0QyxNQUFNQyxRQUFRQyxRQUFRQyxHQUFHLENBQUNDLFlBQVk7SUFDdEMsTUFBTUMsaUJBQWlCSCxRQUFRQyxHQUFHLENBQUNHLHFCQUFxQjtJQUN4RCxNQUFNQywwQkFBMEIsS0FBSyxLQUFLOztJQUMxQyxNQUFNQyxtQkFBbUJDLEtBQUtDLEtBQUssQ0FBQ0MsS0FBS0MsR0FBRyxLQUFLO0lBQ2pELE1BQU1DLHFCQUFxQkwsbUJBQW1CRDtJQUU5QyxNQUFNTyxZQUFZZCxTQUFTLFNBQVNKLHVEQUFPQSxDQUFDbUIsU0FBUyxHQUFHbkIsdURBQU9BLENBQUNvQixVQUFVO0lBRTFFLE9BQU9yQiwrREFBZUEsQ0FBQ3NCLGlCQUFpQixDQUN0Q2hCLE9BQ0FJLGdCQUNBUCxhQUNBQyxLQUNBZSxXQUNBRDtBQUVKO0FBRUEsNkNBQTZDO0FBQ3RDLFNBQVNLLG9CQUFvQkMsTUFBYztJQUNoRCxPQUFPLENBQUMsS0FBSyxFQUFFQSxPQUFPLENBQUM7QUFDekIiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90aWt0b2stbGl2ZS1naWZ0cy8uL2xpYi9hZ29yYS50cz8zNDg1Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IFJ0Y1Rva2VuQnVpbGRlciwgUnRjUm9sZSB9IGZyb20gJ2Fnb3JhLWFjY2Vzcy10b2tlbidcblxuZXhwb3J0IGZ1bmN0aW9uIGdlbmVyYXRlQWdvcmFUb2tlbihcbiAgY2hhbm5lbE5hbWU6IHN0cmluZyxcbiAgdWlkOiBudW1iZXIsXG4gIHJvbGU6ICdob3N0JyB8ICdhdWRpZW5jZScgPSAnYXVkaWVuY2UnXG4pOiBzdHJpbmcge1xuICBjb25zdCBhcHBJZCA9IHByb2Nlc3MuZW52LkFHT1JBX0FQUF9JRCFcbiAgY29uc3QgYXBwQ2VydGlmaWNhdGUgPSBwcm9jZXNzLmVudi5BR09SQV9BUFBfQ0VSVElGSUNBVEUhXG4gIGNvbnN0IGV4cGlyYXRpb25UaW1lSW5TZWNvbmRzID0gMzYwMCAvLyAxaFxuICBjb25zdCBjdXJyZW50VGltZXN0YW1wID0gTWF0aC5mbG9vcihEYXRlLm5vdygpIC8gMTAwMClcbiAgY29uc3QgcHJpdmlsZWdlRXhwaXJlZFRzID0gY3VycmVudFRpbWVzdGFtcCArIGV4cGlyYXRpb25UaW1lSW5TZWNvbmRzXG5cbiAgY29uc3QgYWdvcmFSb2xlID0gcm9sZSA9PT0gJ2hvc3QnID8gUnRjUm9sZS5QVUJMSVNIRVIgOiBSdGNSb2xlLlNVQlNDUklCRVJcblxuICByZXR1cm4gUnRjVG9rZW5CdWlsZGVyLmJ1aWxkVG9rZW5XaXRoVWlkKFxuICAgIGFwcElkLFxuICAgIGFwcENlcnRpZmljYXRlLFxuICAgIGNoYW5uZWxOYW1lLFxuICAgIHVpZCxcbiAgICBhZ29yYVJvbGUsXG4gICAgcHJpdmlsZWdlRXhwaXJlZFRzXG4gIClcbn1cblxuLy8gR8OpbsOocmUgdW4gY2hhbm5lbCBuYW1lIHVuaXF1ZSBwb3VyIHVuIGxpdmVcbmV4cG9ydCBmdW5jdGlvbiBnZW5lcmF0ZUNoYW5uZWxOYW1lKGxpdmVJZDogc3RyaW5nKTogc3RyaW5nIHtcbiAgcmV0dXJuIGBsaXZlXyR7bGl2ZUlkfWBcbn1cbiJdLCJuYW1lcyI6WyJSdGNUb2tlbkJ1aWxkZXIiLCJSdGNSb2xlIiwiZ2VuZXJhdGVBZ29yYVRva2VuIiwiY2hhbm5lbE5hbWUiLCJ1aWQiLCJyb2xlIiwiYXBwSWQiLCJwcm9jZXNzIiwiZW52IiwiQUdPUkFfQVBQX0lEIiwiYXBwQ2VydGlmaWNhdGUiLCJBR09SQV9BUFBfQ0VSVElGSUNBVEUiLCJleHBpcmF0aW9uVGltZUluU2Vjb25kcyIsImN1cnJlbnRUaW1lc3RhbXAiLCJNYXRoIiwiZmxvb3IiLCJEYXRlIiwibm93IiwicHJpdmlsZWdlRXhwaXJlZFRzIiwiYWdvcmFSb2xlIiwiUFVCTElTSEVSIiwiU1VCU0NSSUJFUiIsImJ1aWxkVG9rZW5XaXRoVWlkIiwiZ2VuZXJhdGVDaGFubmVsTmFtZSIsImxpdmVJZCJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./lib/agora.ts\n");

/***/ }),

/***/ "(rsc)/./lib/auth.ts":
/*!*********************!*\
  !*** ./lib/auth.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   authOptions: () => (/* binding */ authOptions)\n/* harmony export */ });\n/* harmony import */ var next_auth_providers_credentials__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next-auth/providers/credentials */ \"(rsc)/./node_modules/next-auth/providers/credentials.js\");\n/* harmony import */ var bcryptjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! bcryptjs */ \"(rsc)/./node_modules/bcryptjs/index.js\");\n/* harmony import */ var bcryptjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(bcryptjs__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _lib_prisma__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/lib/prisma */ \"(rsc)/./lib/prisma.ts\");\n\n\n\nconst authOptions = {\n    session: {\n        strategy: \"jwt\"\n    },\n    pages: {\n        signIn: \"/login\"\n    },\n    providers: [\n        (0,next_auth_providers_credentials__WEBPACK_IMPORTED_MODULE_0__[\"default\"])({\n            name: \"credentials\",\n            credentials: {\n                email: {\n                    label: \"Email\",\n                    type: \"email\"\n                },\n                password: {\n                    label: \"Mot de passe\",\n                    type: \"password\"\n                }\n            },\n            async authorize (credentials) {\n                if (!credentials?.email || !credentials?.password) return null;\n                const user = await _lib_prisma__WEBPACK_IMPORTED_MODULE_2__.prisma.user.findUnique({\n                    where: {\n                        email: credentials.email\n                    },\n                    include: {\n                        wallet: true\n                    }\n                });\n                if (!user) return null;\n                const valid = await bcryptjs__WEBPACK_IMPORTED_MODULE_1___default().compare(credentials.password, user.password);\n                if (!valid) return null;\n                return {\n                    id: user.id,\n                    email: user.email,\n                    name: user.name,\n                    username: user.username,\n                    avatar: user.avatar,\n                    isCreator: user.isCreator\n                };\n            }\n        })\n    ],\n    callbacks: {\n        async jwt ({ token, user }) {\n            if (user) {\n                token.id = user.id;\n                token.username = user.username;\n                token.isCreator = user.isCreator;\n                token.avatar = user.avatar;\n            }\n            return token;\n        },\n        async session ({ session, token }) {\n            if (token) {\n                session.user.id = token.id;\n                session.user.username = token.username;\n                session.user.isCreator = token.isCreator;\n                session.user.avatar = token.avatar;\n            }\n            return session;\n        }\n    }\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvYXV0aC50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7OztBQUNpRTtBQUNwQztBQUNRO0FBRTlCLE1BQU1HLGNBQStCO0lBQzFDQyxTQUFTO1FBQUVDLFVBQVU7SUFBTTtJQUMzQkMsT0FBTztRQUNMQyxRQUFRO0lBQ1Y7SUFDQUMsV0FBVztRQUNUUiwyRUFBbUJBLENBQUM7WUFDbEJTLE1BQU07WUFDTkMsYUFBYTtnQkFDWEMsT0FBTztvQkFBRUMsT0FBTztvQkFBU0MsTUFBTTtnQkFBUTtnQkFDdkNDLFVBQVU7b0JBQUVGLE9BQU87b0JBQWdCQyxNQUFNO2dCQUFXO1lBQ3REO1lBQ0EsTUFBTUUsV0FBVUwsV0FBVztnQkFDekIsSUFBSSxDQUFDQSxhQUFhQyxTQUFTLENBQUNELGFBQWFJLFVBQVUsT0FBTztnQkFFMUQsTUFBTUUsT0FBTyxNQUFNZCwrQ0FBTUEsQ0FBQ2MsSUFBSSxDQUFDQyxVQUFVLENBQUM7b0JBQ3hDQyxPQUFPO3dCQUFFUCxPQUFPRCxZQUFZQyxLQUFLO29CQUFDO29CQUNsQ1EsU0FBUzt3QkFBRUMsUUFBUTtvQkFBSztnQkFDMUI7Z0JBQ0EsSUFBSSxDQUFDSixNQUFNLE9BQU87Z0JBRWxCLE1BQU1LLFFBQVEsTUFBTXBCLHVEQUFjLENBQUNTLFlBQVlJLFFBQVEsRUFBRUUsS0FBS0YsUUFBUTtnQkFDdEUsSUFBSSxDQUFDTyxPQUFPLE9BQU87Z0JBRW5CLE9BQU87b0JBQ0xFLElBQUlQLEtBQUtPLEVBQUU7b0JBQ1haLE9BQU9LLEtBQUtMLEtBQUs7b0JBQ2pCRixNQUFNTyxLQUFLUCxJQUFJO29CQUNmZSxVQUFVUixLQUFLUSxRQUFRO29CQUN2QkMsUUFBUVQsS0FBS1MsTUFBTTtvQkFDbkJDLFdBQVdWLEtBQUtVLFNBQVM7Z0JBQzNCO1lBQ0Y7UUFDRjtLQUNEO0lBQ0RDLFdBQVc7UUFDVCxNQUFNQyxLQUFJLEVBQUVDLEtBQUssRUFBRWIsSUFBSSxFQUFFO1lBQ3ZCLElBQUlBLE1BQU07Z0JBQ1JhLE1BQU1OLEVBQUUsR0FBR1AsS0FBS08sRUFBRTtnQkFDbEJNLE1BQU1MLFFBQVEsR0FBRyxLQUFjQSxRQUFRO2dCQUN2Q0ssTUFBTUgsU0FBUyxHQUFHLEtBQWNBLFNBQVM7Z0JBQ3pDRyxNQUFNSixNQUFNLEdBQUcsS0FBY0EsTUFBTTtZQUNyQztZQUNBLE9BQU9JO1FBQ1Q7UUFDQSxNQUFNekIsU0FBUSxFQUFFQSxPQUFPLEVBQUV5QixLQUFLLEVBQUU7WUFDOUIsSUFBSUEsT0FBTztnQkFDVHpCLFFBQVFZLElBQUksQ0FBQ08sRUFBRSxHQUFHTSxNQUFNTixFQUFFO2dCQUMxQm5CLFFBQVFZLElBQUksQ0FBQ1EsUUFBUSxHQUFHSyxNQUFNTCxRQUFRO2dCQUN0Q3BCLFFBQVFZLElBQUksQ0FBQ1UsU0FBUyxHQUFHRyxNQUFNSCxTQUFTO2dCQUN4Q3RCLFFBQVFZLElBQUksQ0FBQ1MsTUFBTSxHQUFHSSxNQUFNSixNQUFNO1lBQ3BDO1lBQ0EsT0FBT3JCO1FBQ1Q7SUFDRjtBQUNGLEVBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90aWt0b2stbGl2ZS1naWZ0cy8uL2xpYi9hdXRoLnRzP2JmN2UiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmV4dEF1dGhPcHRpb25zIH0gZnJvbSAnbmV4dC1hdXRoJ1xuaW1wb3J0IENyZWRlbnRpYWxzUHJvdmlkZXIgZnJvbSAnbmV4dC1hdXRoL3Byb3ZpZGVycy9jcmVkZW50aWFscydcbmltcG9ydCBiY3J5cHQgZnJvbSAnYmNyeXB0anMnXG5pbXBvcnQgeyBwcmlzbWEgfSBmcm9tICdAL2xpYi9wcmlzbWEnXG5cbmV4cG9ydCBjb25zdCBhdXRoT3B0aW9uczogTmV4dEF1dGhPcHRpb25zID0ge1xuICBzZXNzaW9uOiB7IHN0cmF0ZWd5OiAnand0JyB9LFxuICBwYWdlczoge1xuICAgIHNpZ25JbjogJy9sb2dpbicsXG4gIH0sXG4gIHByb3ZpZGVyczogW1xuICAgIENyZWRlbnRpYWxzUHJvdmlkZXIoe1xuICAgICAgbmFtZTogJ2NyZWRlbnRpYWxzJyxcbiAgICAgIGNyZWRlbnRpYWxzOiB7XG4gICAgICAgIGVtYWlsOiB7IGxhYmVsOiAnRW1haWwnLCB0eXBlOiAnZW1haWwnIH0sXG4gICAgICAgIHBhc3N3b3JkOiB7IGxhYmVsOiAnTW90IGRlIHBhc3NlJywgdHlwZTogJ3Bhc3N3b3JkJyB9LFxuICAgICAgfSxcbiAgICAgIGFzeW5jIGF1dGhvcml6ZShjcmVkZW50aWFscykge1xuICAgICAgICBpZiAoIWNyZWRlbnRpYWxzPy5lbWFpbCB8fCAhY3JlZGVudGlhbHM/LnBhc3N3b3JkKSByZXR1cm4gbnVsbFxuXG4gICAgICAgIGNvbnN0IHVzZXIgPSBhd2FpdCBwcmlzbWEudXNlci5maW5kVW5pcXVlKHtcbiAgICAgICAgICB3aGVyZTogeyBlbWFpbDogY3JlZGVudGlhbHMuZW1haWwgfSxcbiAgICAgICAgICBpbmNsdWRlOiB7IHdhbGxldDogdHJ1ZSB9LFxuICAgICAgICB9KVxuICAgICAgICBpZiAoIXVzZXIpIHJldHVybiBudWxsXG5cbiAgICAgICAgY29uc3QgdmFsaWQgPSBhd2FpdCBiY3J5cHQuY29tcGFyZShjcmVkZW50aWFscy5wYXNzd29yZCwgdXNlci5wYXNzd29yZClcbiAgICAgICAgaWYgKCF2YWxpZCkgcmV0dXJuIG51bGxcblxuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIGlkOiB1c2VyLmlkLFxuICAgICAgICAgIGVtYWlsOiB1c2VyLmVtYWlsLFxuICAgICAgICAgIG5hbWU6IHVzZXIubmFtZSxcbiAgICAgICAgICB1c2VybmFtZTogdXNlci51c2VybmFtZSxcbiAgICAgICAgICBhdmF0YXI6IHVzZXIuYXZhdGFyLFxuICAgICAgICAgIGlzQ3JlYXRvcjogdXNlci5pc0NyZWF0b3IsXG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgfSksXG4gIF0sXG4gIGNhbGxiYWNrczoge1xuICAgIGFzeW5jIGp3dCh7IHRva2VuLCB1c2VyIH0pIHtcbiAgICAgIGlmICh1c2VyKSB7XG4gICAgICAgIHRva2VuLmlkID0gdXNlci5pZFxuICAgICAgICB0b2tlbi51c2VybmFtZSA9ICh1c2VyIGFzIGFueSkudXNlcm5hbWVcbiAgICAgICAgdG9rZW4uaXNDcmVhdG9yID0gKHVzZXIgYXMgYW55KS5pc0NyZWF0b3JcbiAgICAgICAgdG9rZW4uYXZhdGFyID0gKHVzZXIgYXMgYW55KS5hdmF0YXJcbiAgICAgIH1cbiAgICAgIHJldHVybiB0b2tlblxuICAgIH0sXG4gICAgYXN5bmMgc2Vzc2lvbih7IHNlc3Npb24sIHRva2VuIH0pIHtcbiAgICAgIGlmICh0b2tlbikge1xuICAgICAgICBzZXNzaW9uLnVzZXIuaWQgPSB0b2tlbi5pZCBhcyBzdHJpbmdcbiAgICAgICAgc2Vzc2lvbi51c2VyLnVzZXJuYW1lID0gdG9rZW4udXNlcm5hbWUgYXMgc3RyaW5nXG4gICAgICAgIHNlc3Npb24udXNlci5pc0NyZWF0b3IgPSB0b2tlbi5pc0NyZWF0b3IgYXMgYm9vbGVhblxuICAgICAgICBzZXNzaW9uLnVzZXIuYXZhdGFyID0gdG9rZW4uYXZhdGFyIGFzIHN0cmluZ1xuICAgICAgfVxuICAgICAgcmV0dXJuIHNlc3Npb25cbiAgICB9LFxuICB9LFxufVxuIl0sIm5hbWVzIjpbIkNyZWRlbnRpYWxzUHJvdmlkZXIiLCJiY3J5cHQiLCJwcmlzbWEiLCJhdXRoT3B0aW9ucyIsInNlc3Npb24iLCJzdHJhdGVneSIsInBhZ2VzIiwic2lnbkluIiwicHJvdmlkZXJzIiwibmFtZSIsImNyZWRlbnRpYWxzIiwiZW1haWwiLCJsYWJlbCIsInR5cGUiLCJwYXNzd29yZCIsImF1dGhvcml6ZSIsInVzZXIiLCJmaW5kVW5pcXVlIiwid2hlcmUiLCJpbmNsdWRlIiwid2FsbGV0IiwidmFsaWQiLCJjb21wYXJlIiwiaWQiLCJ1c2VybmFtZSIsImF2YXRhciIsImlzQ3JlYXRvciIsImNhbGxiYWNrcyIsImp3dCIsInRva2VuIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/auth.ts\n");

/***/ }),

/***/ "(rsc)/./lib/prisma.ts":
/*!***********************!*\
  !*** ./lib/prisma.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   prisma: () => (/* binding */ prisma)\n/* harmony export */ });\n/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @prisma/client */ \"@prisma/client\");\n/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_prisma_client__WEBPACK_IMPORTED_MODULE_0__);\n\nconst globalForPrisma = globalThis;\nconst prisma = globalForPrisma.prisma ?? new _prisma_client__WEBPACK_IMPORTED_MODULE_0__.PrismaClient({\n    log:  true ? [\n        \"query\",\n        \"error\",\n        \"warn\"\n    ] : 0\n});\nif (true) globalForPrisma.prisma = prisma;\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvcHJpc21hLnRzIiwibWFwcGluZ3MiOiI7Ozs7OztBQUE2QztBQUU3QyxNQUFNQyxrQkFBa0JDO0FBSWpCLE1BQU1DLFNBQ1hGLGdCQUFnQkUsTUFBTSxJQUN0QixJQUFJSCx3REFBWUEsQ0FBQztJQUNmSSxLQUFLQyxLQUF5QixHQUFnQjtRQUFDO1FBQVM7UUFBUztLQUFPLEdBQUcsQ0FBUztBQUN0RixHQUFFO0FBRUosSUFBSUEsSUFBeUIsRUFBY0osZ0JBQWdCRSxNQUFNLEdBQUdBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdGlrdG9rLWxpdmUtZ2lmdHMvLi9saWIvcHJpc21hLnRzPzk4MjIiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgUHJpc21hQ2xpZW50IH0gZnJvbSAnQHByaXNtYS9jbGllbnQnXG5cbmNvbnN0IGdsb2JhbEZvclByaXNtYSA9IGdsb2JhbFRoaXMgYXMgdW5rbm93biBhcyB7XG4gIHByaXNtYTogUHJpc21hQ2xpZW50IHwgdW5kZWZpbmVkXG59XG5cbmV4cG9ydCBjb25zdCBwcmlzbWEgPVxuICBnbG9iYWxGb3JQcmlzbWEucHJpc21hID8/XG4gIG5ldyBQcmlzbWFDbGllbnQoe1xuICAgIGxvZzogcHJvY2Vzcy5lbnYuTk9ERV9FTlYgPT09ICdkZXZlbG9wbWVudCcgPyBbJ3F1ZXJ5JywgJ2Vycm9yJywgJ3dhcm4nXSA6IFsnZXJyb3InXSxcbiAgfSlcblxuaWYgKHByb2Nlc3MuZW52Lk5PREVfRU5WICE9PSAncHJvZHVjdGlvbicpIGdsb2JhbEZvclByaXNtYS5wcmlzbWEgPSBwcmlzbWFcbiJdLCJuYW1lcyI6WyJQcmlzbWFDbGllbnQiLCJnbG9iYWxGb3JQcmlzbWEiLCJnbG9iYWxUaGlzIiwicHJpc21hIiwibG9nIiwicHJvY2VzcyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./lib/prisma.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/next-auth","vendor-chunks/@babel","vendor-chunks/jose","vendor-chunks/openid-client","vendor-chunks/bcryptjs","vendor-chunks/oauth","vendor-chunks/object-hash","vendor-chunks/preact","vendor-chunks/preact-render-to-string","vendor-chunks/uuid","vendor-chunks/yallist","vendor-chunks/lru-cache","vendor-chunks/cookie","vendor-chunks/oidc-token-hash","vendor-chunks/@panva","vendor-chunks/agora-access-token","vendor-chunks/cuint","vendor-chunks/crc-32"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Flives%2Froute&page=%2Fapi%2Flives%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Flives%2Froute.ts&appDir=C%3A%5CUsers%5Coverl%5CDesktop%5Ctikkkk%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=C%3A%5CUsers%5Coverl%5CDesktop%5Ctikkkk&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();