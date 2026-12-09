(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis['ktor-ktor-sse'] = factory(typeof globalThis['ktor-ktor-sse'] === 'undefined' ? {} : globalThis['ktor-ktor-sse']);
}(function (_) {
  'use strict';
  //region block: pre-declaration
  //endregion
  var properties_initialized_ServerSentEvent_kt_x8r4bz;
  //region block: init
  properties_initialized_ServerSentEvent_kt_x8r4bz = 1;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-sse.js.map
