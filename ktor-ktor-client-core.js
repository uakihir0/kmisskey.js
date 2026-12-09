(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-coroutines-core.js', './ktor-ktor-utils.js', './kotlinx-atomicfu.js', './ktor-ktor-events.js', './ktor-ktor-io.js', './ktor-ktor-http.js', './kotlinx-io-kotlinx-io-core.js', './ktor-ktor-http-cio.js', './ktor-ktor-websockets.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-coroutines-core.js'), require('./ktor-ktor-utils.js'), require('./kotlinx-atomicfu.js'), require('./ktor-ktor-events.js'), require('./ktor-ktor-io.js'), require('./ktor-ktor-http.js'), require('./kotlinx-io-kotlinx-io-core.js'), require('./ktor-ktor-http-cio.js'), require('./ktor-ktor-websockets.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-events'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-events' was not found. Please, check whether 'ktor-ktor-events' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-io'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-io' was not found. Please, check whether 'ktor-ktor-io' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-http'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-http' was not found. Please, check whether 'ktor-ktor-http' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlinx-io-kotlinx-io-core' was not found. Please, check whether 'kotlinx-io-kotlinx-io-core' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-http-cio'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-http-cio' was not found. Please, check whether 'ktor-ktor-http-cio' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-websockets'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-websockets' was not found. Please, check whether 'ktor-ktor-websockets' is loaded prior to 'ktor-ktor-client-core'.");
    }
    globalThis['ktor-ktor-client-core'] = factory(typeof globalThis['ktor-ktor-client-core'] === 'undefined' ? {} : globalThis['ktor-ktor-client-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-coroutines-core'], globalThis['ktor-ktor-utils'], globalThis['kotlinx-atomicfu'], globalThis['ktor-ktor-events'], globalThis['ktor-ktor-io'], globalThis['ktor-ktor-http'], globalThis['kotlinx-io-kotlinx-io-core'], globalThis['ktor-ktor-http-cio'], globalThis['ktor-ktor-websockets']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_io_ktor_ktor_utils, kotlin_org_jetbrains_kotlinx_atomicfu, kotlin_io_ktor_ktor_events, kotlin_io_ktor_ktor_io, kotlin_io_ktor_ktor_http, kotlin_org_jetbrains_kotlinx_kotlinx_io_core, kotlin_io_ktor_ktor_http_cio, kotlin_io_ktor_ktor_websockets) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var Job$Key$instance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j;
  var ensureNotNull = kotlin_kotlin.$_$.fh;
  var protoOf = kotlin_kotlin.$_$.kc;
  var objectCreate = kotlin_kotlin.$_$.jc;
  var CancellationException = kotlin_kotlin.$_$.v8;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.z3;
  var cancel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.o1;
  var CoroutineImpl = kotlin_kotlin.$_$.o9;
  var THROW_CCE = kotlin_kotlin.$_$.og;
  var PipelineContext = kotlin_io_ktor_ktor_utils.$_$.m;
  var toString = kotlin_kotlin.$_$.oc;
  var getKClassFromExpression = kotlin_kotlin.$_$.ed;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.s4;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w8;
  var initMetadataForLambda = kotlin_kotlin.$_$.pb;
  var VOID = kotlin_kotlin.$_$.c;
  var constructCallableReference = kotlin_kotlin.$_$.cb;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.mb;
  var atomic$boolean$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.b;
  var Job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l1;
  var AttributesJsFn = kotlin_io_ktor_ktor_utils.$_$.s;
  var Events = kotlin_io_ktor_ktor_events.$_$.b;
  var AttributeKey = kotlin_io_ktor_ktor_utils.$_$.r;
  var AutoCloseable = kotlin_kotlin.$_$.xf;
  var isInterface = kotlin_kotlin.$_$.zb;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var initMetadataForClass = kotlin_kotlin.$_$.kb;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var PlatformUtils$getInstance = kotlin_io_ktor_ktor_utils.$_$.a;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.lc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var ByteReadChannel = kotlin_io_ktor_ktor_io.$_$.k1;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.s2;
  var arrayOf = kotlin_kotlin.$_$.bh;
  var createKType = kotlin_kotlin.$_$.dd;
  var TypeInfo = kotlin_io_ktor_ktor_utils.$_$.p;
  var initMetadataForCompanion = kotlin_kotlin.$_$.lb;
  var instanceOf = kotlin_io_ktor_ktor_utils.$_$.q;
  var NullBody$instance = kotlin_io_ktor_ktor_http.$_$.a;
  var equals = kotlin_kotlin.$_$.eb;
  var cancel_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.q1;
  var throwUninitializedPropertyAccessException = kotlin_kotlin.$_$.t9;
  var IllegalStateException = kotlin_kotlin.$_$.ig;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.q4;
  var captureStack = kotlin_kotlin.$_$.ua;
  var defineProp = kotlin_kotlin.$_$.db;
  var UnsupportedOperationException = kotlin_kotlin.$_$.zg;
  var UnsupportedOperationException$UnsupportedOperationException_init_$Init$ = kotlin_kotlin.$_$.e5;
  var trimIndent = kotlin_kotlin.$_$.qf;
  var contentLength = kotlin_io_ktor_ktor_http.$_$.q1;
  var fromInt = kotlin_kotlin.$_$.ea;
  var ByteReadChannel_0 = kotlin_io_ktor_ktor_io.$_$.j1;
  var readBuffer = kotlin_io_ktor_ktor_io.$_$.h;
  var readByteArray = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.k;
  var IllegalStateException$IllegalStateException_init_$Init$_0 = kotlin_kotlin.$_$.r4;
  var initMetadataForInterface = kotlin_kotlin.$_$.ob;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.mh;
  var GlobalScope$instance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i;
  var writer = kotlin_io_ktor_ktor_io.$_$.w1;
  var OutgoingContent$WriteChannelContent = kotlin_io_ktor_ktor_http.$_$.x;
  var OutgoingContent$ReadChannelContent = kotlin_io_ktor_ktor_http.$_$.w;
  var ByteReadChannel$Companion$getInstance = kotlin_io_ktor_ktor_io.$_$.c;
  var OutgoingContent$NoContent = kotlin_io_ktor_ktor_http.$_$.u;
  var OutgoingContent$ProtocolUpgrade = kotlin_io_ktor_ktor_http.$_$.v;
  var OutgoingContent$ByteArrayContent = kotlin_io_ktor_ktor_http.$_$.s;
  var OutgoingContent$ContentWrapper = kotlin_io_ktor_ktor_http.$_$.t;
  var WriterScope = kotlin_io_ktor_ktor_io.$_$.m1;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var OutgoingContent = kotlin_io_ktor_ktor_http.$_$.y;
  var get_job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s1;
  var async = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.n1;
  var emptySet = kotlin_kotlin.$_$.z6;
  var HttpHeaders$getInstance = kotlin_io_ktor_ktor_http.$_$.i;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var UnsafeHeaderException = kotlin_io_ktor_ktor_http.$_$.k1;
  var CancellationException$CancellationException_init_$Create$_0 = kotlin_kotlin.$_$.x3;
  var CoroutineName = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h1;
  var getKClass = kotlin_kotlin.$_$.fd;
  var getStarKTypeProjection = kotlin_kotlin.$_$.gd;
  var ioDispatcher = kotlin_io_ktor_ktor_io.$_$.t1;
  var SilentSupervisor = kotlin_io_ktor_ktor_utils.$_$.u;
  var atomic$int$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.e;
  var lazy = kotlin_kotlin.$_$.lh;
  var KProperty1 = kotlin_kotlin.$_$.kd;
  var getPropertyCallableRef = kotlin_kotlin.$_$.hb;
  var CompletableJob = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.e1;
  var KtMutableMap = kotlin_kotlin.$_$.u5;
  var createInvariantKTypeProjection = kotlin_kotlin.$_$.bd;
  var setOf = kotlin_kotlin.$_$.c8;
  var get = kotlin_kotlin.$_$.k9;
  var fold = kotlin_kotlin.$_$.j9;
  var minusKey = kotlin_kotlin.$_$.l9;
  var plus = kotlin_kotlin.$_$.n9;
  var CoroutineContext$Element = kotlin_kotlin.$_$.m9;
  var equals_0 = kotlin_kotlin.$_$.xd;
  var joinToString = kotlin_kotlin.$_$.k7;
  var listOf = kotlin_kotlin.$_$.s7;
  var CaseInsensitiveSet$CaseInsensitiveSet_init_$Create$ = kotlin_io_ktor_ktor_utils.$_$.e;
  var PipelinePhase = kotlin_io_ktor_ktor_utils.$_$.n;
  var isSuspendFunction = kotlin_kotlin.$_$.cc;
  var initMetadataForObject = kotlin_kotlin.$_$.qb;
  var get_isTraceEnabled = kotlin_io_ktor_ktor_utils.$_$.l;
  var MalformedInputException = kotlin_io_ktor_ktor_io.$_$.p;
  var Unit = kotlin_kotlin.$_$.yg;
  var KtorSimpleLogger = kotlin_io_ktor_ktor_utils.$_$.k;
  var ContentType$Application$getInstance = kotlin_io_ktor_ktor_http.$_$.b;
  var toLong = kotlin_kotlin.$_$.jf;
  var contentType = kotlin_io_ktor_ktor_http.$_$.r1;
  var isByteArray = kotlin_kotlin.$_$.tb;
  var ContentType$Text$getInstance = kotlin_io_ktor_ktor_http.$_$.f;
  var TextContent = kotlin_io_ktor_ktor_http.$_$.d1;
  var Long = kotlin_kotlin.$_$.jg;
  var copyTo = kotlin_io_ktor_ktor_io.$_$.e;
  var rethrowCloseCauseIfNeeded = kotlin_io_ktor_ktor_io.$_$.v1;
  var ContentType$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.c;
  var ContentType$MultiPart$getInstance = kotlin_io_ktor_ktor_http.$_$.e;
  var CIOMultipartDataBase = kotlin_io_ktor_ktor_http_cio.$_$.a;
  var MultiPartData = kotlin_io_ktor_ktor_http.$_$.q;
  var cancel_1 = kotlin_io_ktor_ktor_io.$_$.p1;
  var HttpStatusCode = kotlin_io_ktor_ktor_http.$_$.g1;
  var ByteChannel = kotlin_io_ktor_ktor_io.$_$.i1;
  var writer_0 = kotlin_io_ktor_ktor_io.$_$.x1;
  var invokeOnCompletion = kotlin_io_ktor_ktor_io.$_$.s1;
  var attachJob = kotlin_io_ktor_ktor_io.$_$.n1;
  var attachWriterJob = kotlin_io_ktor_ktor_io.$_$.o1;
  var toByteArray = kotlin_io_ktor_ktor_io.$_$.m;
  var Source = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.h;
  var readText = kotlin_io_ktor_ktor_io.$_$.u1;
  var toInt = kotlin_kotlin.$_$.gf;
  var reversed = kotlin_kotlin.$_$.b8;
  var Attributes = kotlin_io_ktor_ktor_utils.$_$.t;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.u3;
  var Charsets$getInstance = kotlin_io_ktor_ktor_io.$_$.b;
  var toList = kotlin_kotlin.$_$.k8;
  var sortedWith = kotlin_kotlin.$_$.f8;
  var Collection = kotlin_kotlin.$_$.j5;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.d4;
  var charSequenceLength = kotlin_kotlin.$_$.za;
  var get_name = kotlin_io_ktor_ktor_io.$_$.t;
  var roundToInt = kotlin_kotlin.$_$.qc;
  var firstOrNull = kotlin_kotlin.$_$.d7;
  var FunctionAdapter = kotlin_kotlin.$_$.qa;
  var Comparator = kotlin_kotlin.$_$.bg;
  var hashCode = kotlin_kotlin.$_$.jb;
  var compareValues = kotlin_kotlin.$_$.u8;
  var charset = kotlin_io_ktor_ktor_http.$_$.p1;
  var withCharset = kotlin_io_ktor_ktor_http.$_$.h2;
  var charset_0 = kotlin_io_ktor_ktor_http.$_$.o1;
  var readText_0 = kotlin_io_ktor_ktor_io.$_$.y;
  var HttpStatusCode$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.l;
  var listOf_0 = kotlin_kotlin.$_$.r7;
  var plus_0 = kotlin_kotlin.$_$.x7;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.h3;
  var checkIndexOverflow = kotlin_kotlin.$_$.c6;
  var get_lastIndex = kotlin_kotlin.$_$.o7;
  var get_authority = kotlin_io_ktor_ktor_http.$_$.n1;
  var takeFrom = kotlin_io_ktor_ktor_http.$_$.g2;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var substringBefore = kotlin_kotlin.$_$.we;
  var isSecure = kotlin_io_ktor_ktor_http.$_$.a2;
  var HttpMethod$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.j;
  var setOf_0 = kotlin_kotlin.$_$.d8;
  var EventDefinition = kotlin_io_ktor_ktor_events.$_$.a;
  var KFunctionImpl = kotlin_kotlin.$_$.ad;
  var initMetadataForFunctionReference = kotlin_kotlin.$_$.nb;
  var SupervisorJob = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.m1;
  var cancel_2 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.r1;
  var Random$Default$getInstance = kotlin_kotlin.$_$.r2;
  var equalsLong = kotlin_kotlin.$_$.da;
  var delay = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l;
  var toLongOrNull = kotlin_kotlin.$_$.if;
  var multiply = kotlin_kotlin.$_$.ia;
  var compare = kotlin_kotlin.$_$.y9;
  var toNumber = kotlin_kotlin.$_$.pa;
  var numberToLong = kotlin_kotlin.$_$.ka;
  var add = kotlin_kotlin.$_$.v9;
  var Result$Companion$instance = kotlin_kotlin.$_$.y2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var createFailure = kotlin_kotlin.$_$.eh;
  var Result$exceptionOrNull_impl_zaq091 = kotlin_kotlin.$_$.q;
  var toString_0 = kotlin_kotlin.$_$.ph;
  var trimMargin = kotlin_kotlin.$_$.rf;
  var IOException = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.g;
  var IOException$IOException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.d;
  var CopyableThrowable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.f1;
  var isWebsocket = kotlin_io_ktor_ktor_http.$_$.b2;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.t1;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.t2;
  var DurationUnit$MILLISECONDS$getInstance = kotlin_kotlin.$_$.d2;
  var toDuration = kotlin_kotlin.$_$.vf;
  var delay_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.m;
  var KProperty0 = kotlin_kotlin.$_$.jd;
  var Exception = kotlin_kotlin.$_$.gg;
  var createKTypeParameter = kotlin_kotlin.$_$.cd;
  var NullBody = kotlin_io_ktor_ktor_http.$_$.r;
  var WebSocketSession = kotlin_io_ktor_ktor_websockets.$_$.o;
  var DefaultWebSocketSession = kotlin_io_ktor_ktor_websockets.$_$.k;
  var generateNonce = kotlin_io_ktor_ktor_utils.$_$.c1;
  var Base64$Default$getInstance = kotlin_kotlin.$_$.j2;
  var HeadersBuilder = kotlin_io_ktor_ktor_http.$_$.f1;
  var emptyList = kotlin_kotlin.$_$.x6;
  var addAll = kotlin_kotlin.$_$.y5;
  var parseWebSocketExtensions = kotlin_io_ktor_ktor_websockets.$_$.q;
  var WebSocketExtensionsConfig = kotlin_io_ktor_ktor_websockets.$_$.m;
  var WebSocketChannelsConfig = kotlin_io_ktor_ktor_websockets.$_$.l;
  var WebSocketChannelsConfig$Companion$getInstance = kotlin_io_ktor_ktor_websockets.$_$.d;
  var DefaultWebSocketSession_0 = kotlin_io_ktor_ktor_websockets.$_$.j;
  var IllegalStateException$IllegalStateException_init_$Init$_1 = kotlin_kotlin.$_$.t4;
  var KtList = kotlin_kotlin.$_$.o5;
  var WebSocketExtension = kotlin_io_ktor_ktor_websockets.$_$.n;
  var URLBuilder = kotlin_io_ktor_ktor_http.$_$.j1;
  var takeFrom_0 = kotlin_io_ktor_ktor_http.$_$.f2;
  var appendAll = kotlin_io_ktor_ktor_utils.$_$.b1;
  var putAll = kotlin_io_ktor_ktor_utils.$_$.e1;
  var GMTDate = kotlin_io_ktor_ktor_utils.$_$.h;
  var set = kotlin_io_ktor_ktor_http.$_$.d2;
  var Pipeline = kotlin_io_ktor_ktor_utils.$_$.o;
  var formUrlEncode = kotlin_io_ktor_ktor_http.$_$.v1;
  var toByteArray_0 = kotlin_io_ktor_ktor_io.$_$.c1;
  var Buffer = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.f;
  var writeFully = kotlin_io_ktor_ktor_io.$_$.d1;
  var writeFully_0 = kotlin_io_ktor_ktor_io.$_$.n;
  var copyTo_0 = kotlin_io_ktor_ktor_io.$_$.f;
  var closeFinally = kotlin_kotlin.$_$.ch;
  var close = kotlin_io_ktor_ktor_io.$_$.q1;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.d6;
  var BytePacketBuilder = kotlin_io_ktor_ktor_io.$_$.u;
  var writeText = kotlin_io_ktor_ktor_io.$_$.e1;
  var build = kotlin_io_ktor_ktor_io.$_$.w;
  var PartData$BinaryChannelItem = kotlin_io_ktor_ktor_http.$_$.z;
  var PartData$FormItem = kotlin_io_ktor_ktor_http.$_$.c1;
  var PartData$BinaryItem = kotlin_io_ktor_ktor_http.$_$.a1;
  var PartData$FileItem = kotlin_io_ktor_ktor_http.$_$.b1;
  var toString_1 = kotlin_kotlin.$_$.kf;
  var take = kotlin_kotlin.$_$.ze;
  var writePacket = kotlin_io_ktor_ktor_io.$_$.o;
  var Headers$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.h;
  var get_remaining = kotlin_io_ktor_ktor_io.$_$.z;
  var isNumber = kotlin_kotlin.$_$.ac;
  var getStringHashCode = kotlin_kotlin.$_$.ib;
  var quote = kotlin_io_ktor_ktor_http.$_$.c2;
  var isQuoted = kotlin_io_ktor_ktor_http.$_$.z1;
  var ByteReadPacket = kotlin_io_ktor_ktor_io.$_$.v;
  var decode = kotlin_io_ktor_ktor_io.$_$.q;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.s;
  var Result$__get_isFailure__impl__57ml9p = kotlin_kotlin.$_$.r;
  var get_ByteArrayPool = kotlin_io_ktor_ktor_io.$_$.f1;
  var readAvailable = kotlin_io_ktor_ktor_io.$_$.g;
  var KtMutableList = kotlin_kotlin.$_$.s5;
  var HttpProtocolVersion$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.k;
  var CoroutineScope_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i1;
  var flatten = kotlin_kotlin.$_$.f7;
  var copyToArray = kotlin_kotlin.$_$.u6;
  var await_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k;
  var CancellationException_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.c1;
  var cancel_3 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.p1;
  var headersOf = kotlin_io_ktor_ktor_http.$_$.x1;
  var intercepted = kotlin_kotlin.$_$.z8;
  var CancellableContinuationImpl = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.b1;
  var arrayConcat = kotlin_kotlin.$_$.a;
  var DisposableHandle = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k1;
  var SafeContinuation$SafeContinuation_init_$Create$ = kotlin_kotlin.$_$.a4;
  var Error$Error_init_$Create$ = kotlin_kotlin.$_$.f4;
  var CloseReason$Codes$Companion$getInstance = kotlin_io_ktor_ktor_websockets.$_$.c;
  var CloseReason$Codes$CLOSED_ABNORMALLY$getInstance = kotlin_io_ktor_ktor_websockets.$_$.a;
  var Frame$Text$Text_init_$Create$ = kotlin_io_ktor_ktor_websockets.$_$.h;
  var Frame$Binary$Binary_init_$Create$ = kotlin_io_ktor_ktor_websockets.$_$.f;
  var CloseReason = kotlin_io_ktor_ktor_websockets.$_$.i;
  var Frame$Close$Close_init_$Create$ = kotlin_io_ktor_ktor_websockets.$_$.g;
  var CloseReason$Codes$NORMAL$getInstance = kotlin_io_ktor_ktor_websockets.$_$.b;
  var decodeToString = kotlin_kotlin.$_$.td;
  var cancelConsumed = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.x;
  var CompletableDeferred = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.d1;
  var Channel$Factory$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.f;
  var from = kotlin_io_ktor_ktor_websockets.$_$.p;
  var send = kotlin_io_ktor_ktor_websockets.$_$.e;
  var toTypedArray = kotlin_kotlin.$_$.s8;
  var get_supportsRequestBody = kotlin_io_ktor_ktor_http.$_$.e2;
  var isEmpty = kotlin_io_ktor_ktor_http.$_$.e1;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var isNaN_0 = kotlin_kotlin.$_$.jh;
  var encodeURLParameter = kotlin_io_ktor_ktor_http.$_$.u1;
  var get_hostWithPort = kotlin_io_ktor_ktor_http.$_$.y1;
  var URLProtocol$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.n;
  //endregion
  //region block: pre-declaration
  initMetadataForLambda(HttpClient$HttpClient$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpClient$HttpClient$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(HttpClient$$executeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpClient, 'HttpClient', VOID, VOID, [CoroutineScope, AutoCloseable], [1]);
  initMetadataForClass(HttpClientConfig, 'HttpClientConfig', HttpClientConfig);
  initMetadataForClass(HttpClientCall, 'HttpClientCall', VOID, VOID, [CoroutineScope], [0, 1]);
  initMetadataForClass(DelegatedCall, 'DelegatedCall', VOID, HttpClientCall, VOID, [0, 1]);
  function get_coroutineContext() {
    return this.x3z().j1e();
  }
  initMetadataForInterface(HttpRequest_0, 'HttpRequest', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(DelegatedRequest, 'DelegatedRequest', VOID, VOID, [HttpRequest_0]);
  initMetadataForClass(HttpResponse, 'HttpResponse', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(DelegatedResponse, 'DelegatedResponse', VOID, HttpResponse);
  initMetadataForCompanion(HttpClientCall$Companion);
  initMetadataForCoroutine(HttpClientCall$$bodyNullableCOROUTINE$, CoroutineImpl);
  initMetadataForClass(DoubleReceiveException, 'DoubleReceiveException', VOID, IllegalStateException);
  initMetadataForClass(NoTransformationFoundException, 'NoTransformationFoundException', VOID, UnsupportedOperationException);
  initMetadataForClass(SavedHttpCall, 'SavedHttpCall', VOID, HttpClientCall, VOID, [0, 1]);
  initMetadataForClass(SavedHttpRequest, 'SavedHttpRequest', VOID, VOID, [HttpRequest_0]);
  initMetadataForClass(SavedHttpResponse, 'SavedHttpResponse', VOID, HttpResponse);
  initMetadataForCoroutine($saveCOROUTINE$, CoroutineImpl);
  initMetadataForClass(UnsupportedContentTypeException, 'UnsupportedContentTypeException', VOID, IllegalStateException);
  initMetadataForInterface(ProgressListener, 'ProgressListener', VOID, VOID, VOID, [2]);
  initMetadataForLambda(ObservableContent$ObservableContent$getContent$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(ObservableContent, 'ObservableContent', VOID, OutgoingContent$ReadChannelContent);
  initMetadataForLambda(HttpClientEngine$HttpClientEngine$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(HttpClientEngine$$executeWithinCallContextCOROUTINE$, CoroutineImpl);
  function get_supportedCapabilities() {
    return emptySet();
  }
  function install(client) {
    var tmp = HttpSendPipeline$Phases$getInstance().s3y_1;
    client.e3w_1.z2i(tmp, HttpClientEngine$HttpClientEngine$install$slambda_0(client, this, null));
  }
  initMetadataForInterface(HttpClientEngine, 'HttpClientEngine', VOID, VOID, [CoroutineScope, AutoCloseable], [1]);
  initMetadataForClass(HttpClientEngineBase, 'HttpClientEngineBase', VOID, VOID, [HttpClientEngine], [1]);
  initMetadataForClass(ClientEngineClosedException, 'ClientEngineClosedException', ClientEngineClosedException, IllegalStateException);
  initMetadataForInterface(HttpClientEngineCapability, 'HttpClientEngineCapability');
  initMetadataForClass(HttpClientEngineConfig, 'HttpClientEngineConfig', HttpClientEngineConfig);
  initMetadataForCompanion(KtorCallContextElement$Companion);
  initMetadataForClass(KtorCallContextElement, 'KtorCallContextElement', VOID, VOID, [CoroutineContext$Element]);
  initMetadataForLambda(AfterRenderHook$AfterRenderHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(AfterRenderHook, 'AfterRenderHook');
  initMetadataForLambda(AfterReceiveHook$AfterReceiveHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(AfterReceiveHook, 'AfterReceiveHook');
  initMetadataForLambda(BodyProgress$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(BodyProgress$lambda$slambda_1, CoroutineImpl, VOID, [1]);
  initMetadataForClass(ResponseException, 'ResponseException', VOID, IllegalStateException);
  initMetadataForClass(RedirectResponseException, 'RedirectResponseException', VOID, ResponseException);
  initMetadataForClass(ClientRequestException, 'ClientRequestException', VOID, ResponseException);
  initMetadataForClass(ServerResponseException, 'ServerResponseException', VOID, ResponseException);
  initMetadataForLambda(addDefaultResponseValidation$lambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(defaultTransformers$1$content$1, VOID, VOID, OutgoingContent$ByteArrayContent);
  initMetadataForClass(defaultTransformers$1$content$2, VOID, VOID, OutgoingContent$ReadChannelContent);
  initMetadataForLambda(defaultTransformers$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(defaultTransformers$slambda$defaultTransformers$slambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(defaultTransformers$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForClass(HttpCallValidatorConfig, 'HttpCallValidatorConfig', HttpCallValidatorConfig);
  initMetadataForClass(ExceptionHandlerWrapper, 'ExceptionHandlerWrapper');
  initMetadataForClass(RequestExceptionHandlerWrapper, 'RequestExceptionHandlerWrapper');
  initMetadataForLambda(RequestError$RequestError$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(RequestError, 'RequestError');
  initMetadataForLambda(ReceiveError$ReceiveError$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(ReceiveError, 'ReceiveError');
  initMetadataForLambda(HttpCallValidator$lambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(HttpCallValidator$lambda$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpCallValidator$lambda$slambda_3, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpCallValidator$lambda$slambda_5, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($invoke$validateResponseCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($invoke$processExceptionCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpRequest$1, VOID, VOID, VOID, [HttpRequest_0]);
  initMetadataForClass(HttpPlainTextConfig, 'HttpPlainTextConfig', HttpPlainTextConfig);
  initMetadataForLambda(RenderRequestHook$RenderRequestHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(RenderRequestHook, 'RenderRequestHook');
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForLambda(HttpPlainText$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpPlainText$lambda$slambda_1, CoroutineImpl, VOID, [4]);
  initMetadataForClass(HttpRedirectConfig, 'HttpRedirectConfig', HttpRedirectConfig);
  initMetadataForLambda(HttpRedirect$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($invoke$handleCallCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(PipelineContext$proceed$ref$$invokeCOROUTINE$, CoroutineImpl);
  initMetadataForFunctionReference(SetupRequestContext$install$slambda$PipelineContext$proceed$ref, KFunctionImpl, VOID, [0]);
  initMetadataForLambda(SetupRequestContext$SetupRequestContext$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(SetupRequestContext, 'SetupRequestContext');
  initMetadataForLambda(HttpRequestLifecycle$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForClass(HttpRetryEventData, 'HttpRetryEventData');
  initMetadataForLambda(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(HttpRequestRetryConfig, 'HttpRequestRetryConfig', HttpRequestRetryConfig);
  initMetadataForClass(HttpRetryShouldRetryContext, 'HttpRetryShouldRetryContext');
  initMetadataForClass(HttpRetryDelayContext, 'HttpRetryDelayContext');
  initMetadataForClass(HttpRetryModifyRequestContext, 'HttpRetryModifyRequestContext');
  initMetadataForLambda(HttpRequestRetry$lambda$slambda, CoroutineImpl, VOID, [3]);
  initMetadataForLambda(HttpRequestRetry$lambda$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($throwOnInvalidResponseBodyCOROUTINE$, CoroutineImpl);
  initMetadataForInterface(Sender, 'Sender', VOID, VOID, VOID, [1]);
  initMetadataForLambda(HttpSend$Plugin$HttpSend$Plugin$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(HttpSend$DefaultSender$$executeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpSend$Config, 'Config', HttpSend$Config);
  initMetadataForObject(HttpSend$Plugin, 'Plugin');
  initMetadataForClass(HttpSend$InterceptedSender, 'InterceptedSender', VOID, VOID, [Sender], [1]);
  initMetadataForClass(HttpSend$DefaultSender, 'DefaultSender', VOID, VOID, [Sender], [1]);
  initMetadataForClass(HttpSend, 'HttpSend');
  initMetadataForClass(SendCountExceedException, 'SendCountExceedException', VOID, IllegalStateException);
  initMetadataForObject(HttpTimeoutCapability, 'HttpTimeoutCapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForClass(HttpRequestTimeoutException, 'HttpRequestTimeoutException', VOID, IOException, [CopyableThrowable]);
  initMetadataForCompanion(HttpTimeoutConfig$Companion);
  initMetadataForClass(HttpTimeoutConfig, 'HttpTimeoutConfig', HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$);
  initMetadataForLambda(HttpTimeout$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(applyRequestTimeout$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(SaveBodyPluginConfig, 'SaveBodyPluginConfig', SaveBodyPluginConfig);
  initMetadataForLambda(SaveBody$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForClass(HookHandler, 'HookHandler');
  initMetadataForClass(ClientPluginBuilder, 'ClientPluginBuilder');
  initMetadataForClass(ClientPluginInstance, 'ClientPluginInstance', VOID, VOID, [AutoCloseable]);
  initMetadataForLambda(SetupRequest$SetupRequest$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(SetupRequest, 'SetupRequest');
  initMetadataForClass(Send$Sender, 'Sender', VOID, VOID, [CoroutineScope], [1]);
  initMetadataForLambda(Send$Send$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(Send, 'Send');
  initMetadataForClass(ClientPluginImpl, 'ClientPluginImpl');
  initMetadataForClass(TransformResponseBodyContext, 'TransformResponseBodyContext');
  initMetadataForClass(OnRequestContext, 'OnRequestContext');
  initMetadataForLambda(RequestHook$RequestHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(RequestHook, 'RequestHook');
  initMetadataForLambda(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(TransformResponseBodyHook, 'TransformResponseBodyHook');
  initMetadataForObject(SSECapability, 'SSECapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForClass(SSEClientContent, 'SSEClientContent', VOID, OutgoingContent$ContentWrapper);
  initMetadataForClass(DefaultClientWebSocketSession, 'DefaultClientWebSocketSession', VOID, VOID, [WebSocketSession, DefaultWebSocketSession], [1, 0]);
  initMetadataForClass(DelegatingClientWebSocketSession, 'DelegatingClientWebSocketSession', VOID, VOID, [WebSocketSession], [1, 0]);
  initMetadataForClass(ClientUpgradeContent, 'ClientUpgradeContent', VOID, OutgoingContent$NoContent, VOID, [1]);
  initMetadataForClass(WebSocketContent, 'WebSocketContent', WebSocketContent, ClientUpgradeContent, VOID, [1]);
  initMetadataForLambda(WebSockets$Plugin$WebSockets$Plugin$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForClass(WebSockets$Config, 'Config', WebSockets$Config);
  initMetadataForObject(WebSockets$Plugin, 'Plugin');
  initMetadataForClass(WebSockets, 'WebSockets');
  initMetadataForObject(WebSocketExtensionsCapability, 'WebSocketExtensionsCapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForObject(WebSocketCapability, 'WebSocketCapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForClass(WebSocketException, 'WebSocketException', VOID, IllegalStateException);
  initMetadataForClass(DefaultHttpRequest, 'DefaultHttpRequest', VOID, VOID, [HttpRequest_0]);
  initMetadataForCompanion(HttpRequestBuilder$Companion);
  initMetadataForClass(HttpRequestBuilder, 'HttpRequestBuilder', HttpRequestBuilder);
  initMetadataForClass(HttpRequestData, 'HttpRequestData');
  initMetadataForInterface(ResponseAdapter, 'ResponseAdapter');
  initMetadataForClass(HttpResponseData, 'HttpResponseData');
  initMetadataForObject(HttpRequestPipeline$Phases, 'Phases');
  initMetadataForClass(HttpRequestPipeline, 'HttpRequestPipeline', HttpRequestPipeline, Pipeline, VOID, [2]);
  initMetadataForObject(HttpSendPipeline$Phases, 'Phases');
  initMetadataForClass(HttpSendPipeline, 'HttpSendPipeline', HttpSendPipeline, Pipeline, VOID, [2]);
  initMetadataForClass(FormDataContent, 'FormDataContent', VOID, OutgoingContent$ByteArrayContent);
  initMetadataForCoroutine(MultiPartFormDataContent$$writeToCOROUTINE$, CoroutineImpl);
  initMetadataForClass(MultiPartFormDataContent, 'MultiPartFormDataContent', VOID, OutgoingContent$WriteChannelContent, VOID, [1]);
  initMetadataForClass(PreparedPart, 'PreparedPart');
  initMetadataForClass(PreparedPart$InputPart, 'InputPart', VOID, PreparedPart);
  initMetadataForClass(PreparedPart$ChannelPart, 'ChannelPart', VOID, PreparedPart);
  initMetadataForClass(FormBuilder, 'FormBuilder');
  initMetadataForClass(FormPart, 'FormPart');
  initMetadataForClass(InputProvider, 'InputProvider');
  initMetadataForClass(ChannelProvider, 'ChannelProvider');
  initMetadataForClass(DefaultHttpResponse, 'DefaultHttpResponse', VOID, HttpResponse);
  initMetadataForCoroutine($bodyAsTextCOROUTINE$, CoroutineImpl);
  initMetadataForObject(HttpReceivePipeline$Phases, 'Phases');
  initMetadataForClass(HttpReceivePipeline, 'HttpReceivePipeline', HttpReceivePipeline, Pipeline, VOID, [2]);
  initMetadataForObject(HttpResponsePipeline$Phases, 'Phases');
  initMetadataForClass(HttpResponsePipeline, 'HttpResponsePipeline', HttpResponsePipeline, Pipeline, VOID, [2]);
  initMetadataForClass(HttpResponseContainer, 'HttpResponseContainer');
  initMetadataForCoroutine(HttpStatement$$fetchResponseCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpStatement, 'HttpStatement', VOID, VOID, VOID, [1, 0, 2]);
  initMetadataForLambda(observable$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(HttpResponseReceiveFail, 'HttpResponseReceiveFail');
  initMetadataForObject(EmptyContent, 'EmptyContent', VOID, OutgoingContent$NoContent);
  initMetadataForCompanion(FetchOptions$Companion);
  initMetadataForClass(FetchOptions, 'FetchOptions');
  initMetadataForObject(Js, 'Js');
  initMetadataForClass(JsClientEngineConfig, 'JsClientEngineConfig', JsClientEngineConfig, HttpClientEngineConfig);
  initMetadataForClass(JsClientEngine$createWebSocket$headers_capturingHack$1);
  initMetadataForCoroutine(JsClientEngine$$executeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(JsClientEngine$$createWebSocketCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(JsClientEngine$$executeWebSocketRequestCOROUTINE$, CoroutineImpl);
  initMetadataForClass(JsClientEngine, 'JsClientEngine', VOID, HttpClientEngineBase, VOID, [1, 2]);
  initMetadataForClass(sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
  initMetadataForLambda(channelFromStream$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
  initMetadataForLambda(JsWebSocketSession$JsWebSocketSession$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(JsWebSocketSession, 'JsWebSocketSession', VOID, VOID, [DefaultWebSocketSession], [0, 1]);
  initMetadataForLambda(getBodyBytes$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine($toRawCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($getBodyBytesCOROUTINE$, CoroutineImpl);
  initMetadataForClass(engines$Node, 'Node');
  initMetadataForClass(engines$iterator$1);
  initMetadataForObject(engines, 'engines');
  initMetadataForClass(EngineEntry, 'EngineEntry');
  initMetadataForClass(ProxyConfig, 'ProxyConfig', ProxyConfig$ProxyConfig_init_$Create$);
  initMetadataForObject(ProxyBuilder, 'ProxyBuilder');
  initMetadataForClass(ConnectTimeoutException, 'ConnectTimeoutException', VOID, IOException);
  initMetadataForClass(InterruptedIOException, 'InterruptedIOException', VOID, IOException);
  initMetadataForClass(SocketTimeoutException, 'SocketTimeoutException', VOID, InterruptedIOException);
  //endregion
  function HttpClient$HttpClient_init_$Init$(engine, userConfig, manageEngine, $this) {
    HttpClient.call($this, engine, userConfig);
    $this.y3v_1 = manageEngine;
    if ($this.y3v_1) {
      if (engine instanceof HttpClientEngineBase) {
        engine.m3w_1.atomicfu$incrementAndGet();
      }
      ensureNotNull($this.b3w_1.f9(Job$Key$instance)).l1f(HttpClient$HttpClient$_init_$lambda_3ne4h3(engine));
    }
    return $this;
  }
  function HttpClient$HttpClient_init_$Create$(engine, userConfig, manageEngine) {
    return HttpClient$HttpClient_init_$Init$(engine, userConfig, manageEngine, objectCreate(protoOf(HttpClient)));
  }
  function HttpClient$HttpClient$_init_$lambda_3ne4h3($engine) {
    return function (cause) {
      var tmp;
      if (!($engine instanceof HttpClientEngineBase)) {
        tmp = true;
      } else {
        tmp = $engine.m3w_1.atomicfu$decrementAndGet() <= 0;
      }
      var shouldClose = tmp;
      if (shouldClose) {
        if (cause == null) {
          $engine.m4();
        } else {
          var tmp0_elvis_lhs = cause instanceof CancellationException ? cause : null;
          cancel($engine, tmp0_elvis_lhs == null ? CancellationException$CancellationException_init_$Create$('Client scope is canceled', cause) : tmp0_elvis_lhs);
        }
      }
      return Unit$instance;
    };
  }
  function HttpClient$HttpClient$slambda(this$0, resultContinuation) {
    this.x3w_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClient$HttpClient$slambda).a3x = function ($this$intercept, call, $completion) {
    return this.b3x($this$intercept, call, $completion).a9();
  };
  protoOf(HttpClient$HttpClient$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpClient$HttpClient$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            if (!(this.z3w_1 instanceof HttpClientCall)) {
              var message = 'Error: HttpClientCall expected, but found ' + toString(this.z3w_1) + '(' + toString(getKClassFromExpression(this.z3w_1)) + ').';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }

            this.s8_1 = 1;
            suspendResult = this.x3w_1.f3w_1.u2i(Unit$instance, this.z3w_1.h3x(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var response = suspendResult;
            this.z3w_1.i3x(response);
            this.s8_1 = 2;
            suspendResult = this.y3w_1.z2h(this.z3w_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpClient$HttpClient$slambda).b3x = function ($this$intercept, call, completion) {
    var i = new HttpClient$HttpClient$slambda(this.x3w_1, completion);
    i.y3w_1 = $this$intercept;
    i.z3w_1 = call;
    return i;
  };
  function HttpClient$HttpClient$slambda_0(this$0, resultContinuation) {
    var i = new HttpClient$HttpClient$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$intercept, call, $completion) {
      return i.a3x($this$intercept, call, $completion);
    }, 2);
  }
  function HttpClient$HttpClient$lambda($this$install) {
    defaultTransformers($this$install);
    return Unit$instance;
  }
  function HttpClient$HttpClient$slambda_1(this$0, resultContinuation) {
    this.r3x_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClient$HttpClient$slambda_1).v3x = function ($this$intercept, it, $completion) {
    return this.w3x($this$intercept, it, $completion).a9();
  };
  protoOf(HttpClient$HttpClient$slambda_1).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3x(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpClient$HttpClient$slambda_1).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.s3x_1.a2i(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.u3x_1 = suspendResult;
            this.t8_1 = 3;
            this.s8_1 = 4;
            continue $sm;
          case 2:
            this.t8_1 = 3;
            if (this.v8_1 instanceof Error) {
              var cause = this.v8_1;
              this.r3x_1.i3w_1.e3h(get_HttpResponseReceiveFailed(), new HttpResponseReceiveFail(this.s3x_1.v2i_1.h3x(), cause));
              throw cause;
            } else {
              throw this.v8_1;
            }

          case 3:
            throw this.v8_1;
          case 4:
            this.t8_1 = 3;
            return Unit$instance;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpClient$HttpClient$slambda_1).w3x = function ($this$intercept, it, completion) {
    var i = new HttpClient$HttpClient$slambda_1(this.r3x_1, completion);
    i.s3x_1 = $this$intercept;
    i.t3x_1 = it;
    return i;
  };
  function HttpClient$HttpClient$slambda_2(this$0, resultContinuation) {
    var i = new HttpClient$HttpClient$slambda_1(this$0, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.v3x($this$intercept, it, $completion);
    }, 2);
  }
  function HttpClient$$executeCOROUTINE$(_this__u8e3s4, builder, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.f3y_1 = _this__u8e3s4;
    this.g3y_1 = builder;
  }
  protoOf(HttpClient$$executeCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.f3y_1.i3w_1.e3h(get_HttpRequestCreated(), this.g3y_1);
            this.s8_1 = 1;
            suspendResult = this.f3y_1.c3w_1.u2i(this.g3y_1, this.g3y_1.k3y_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult instanceof HttpClientCall ? suspendResult : THROW_CCE();
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function HttpClient(engine, userConfig) {
    userConfig = userConfig === VOID ? new HttpClientConfig() : userConfig;
    this.w3v_1 = engine;
    this.x3v_1 = userConfig;
    this.y3v_1 = false;
    this.z3v_1 = atomic$boolean$1(false);
    this.a3w_1 = Job(this.w3v_1.j1e().f9(Job$Key$instance));
    this.b3w_1 = this.w3v_1.j1e().oh(this.a3w_1);
    this.c3w_1 = new HttpRequestPipeline();
    this.d3w_1 = new HttpResponsePipeline();
    this.e3w_1 = new HttpSendPipeline();
    this.f3w_1 = new HttpReceivePipeline();
    this.g3w_1 = AttributesJsFn(true);
    this.h3w_1 = this.w3v_1.n3y();
    this.i3w_1 = new Events();
    this.j3w_1 = new HttpClientConfig();
    this.w3v_1.o3y(this);
    var tmp = HttpSendPipeline$Phases$getInstance().t3y_1;
    this.e3w_1.z2i(tmp, HttpClient$HttpClient$slambda_0(this, null));
    // Inline function 'kotlin.with' call
    var $this$with = this.x3v_1;
    this.j3w_1.c3z(get_HttpRequestLifecycle());
    this.j3w_1.c3z(get_BodyProgress());
    this.j3w_1.c3z(get_SaveBody());
    if ($this$with.z3y_1) {
      this.j3w_1.d3z('DefaultTransformers', HttpClient$HttpClient$lambda);
    }
    this.j3w_1.c3z(HttpSend$Plugin$getInstance());
    this.j3w_1.c3z(get_HttpCallValidator());
    if ($this$with.y3y_1) {
      this.j3w_1.c3z(get_HttpRedirect());
    }
    this.j3w_1.e3z($this$with);
    if ($this$with.z3y_1) {
      this.j3w_1.c3z(get_HttpPlainText());
    }
    addDefaultResponseValidation(this.j3w_1);
    this.j3w_1.o3y(this);
    var tmp_0 = HttpResponsePipeline$Phases$getInstance().f3z_1;
    this.d3w_1.z2i(tmp_0, HttpClient$HttpClient$slambda_2(this, null));
  }
  protoOf(HttpClient).j1e = function () {
    return this.b3w_1;
  };
  protoOf(HttpClient).k3z = function (builder, $completion) {
    return (new HttpClient$$executeCOROUTINE$(this, builder, $completion)).a9();
  };
  protoOf(HttpClient).m4 = function () {
    var success = this.z3v_1.atomicfu$compareAndSet(false, true);
    if (!success)
      return Unit$instance;
    var installedFeatures = this.g3w_1.w2c(get_PLUGIN_INSTALLED_LIST());
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = installedFeatures.d2d().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var plugin = installedFeatures.w2c(element instanceof AttributeKey ? element : THROW_CCE());
      if (isInterface(plugin, AutoCloseable)) {
        plugin.m4();
      }
    }
    this.a3w_1.l1l();
  };
  protoOf(HttpClient).toString = function () {
    return 'HttpClient[' + toString(this.w3v_1) + ']';
  };
  function HttpClient_0(engineFactory, block) {
    var tmp;
    if (block === VOID) {
      tmp = HttpClient$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    // Inline function 'kotlin.apply' call
    var this_0 = new HttpClientConfig();
    block(this_0);
    var config = this_0;
    var engine = engineFactory.l3z(config.x3y_1);
    return HttpClient$HttpClient_init_$Create$(engine, config, true);
  }
  function HttpClient$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function HttpClientConfig$installPlugin($this, plugin) {
    if ($this.u3y_1.r2(plugin.m1()))
      return Unit$instance;
    var tmp0 = $this.u3y_1;
    var tmp2 = plugin.m1();
    // Inline function 'kotlin.collections.set' call
    var value = HttpClientConfig$HttpClientConfig$installPlugin$lambda(plugin);
    tmp0.a3(tmp2, value);
  }
  function HttpClientConfig$HttpClientConfig$engineConfig$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function HttpClientConfig$HttpClientConfig$engine$lambda($oldConfig, $block) {
    return function (_this__u8e3s4) {
      $oldConfig(_this__u8e3s4);
      $block(_this__u8e3s4);
      return Unit$instance;
    };
  }
  function HttpClientConfig$HttpClientConfig$install$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function HttpClientConfig$HttpClientConfig$install$lambda_0($previousConfigBlock, $configure) {
    return function (_this__u8e3s4) {
      var tmp0_safe_receiver = $previousConfigBlock;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(_this__u8e3s4);
      $configure(!(_this__u8e3s4 == null) ? _this__u8e3s4 : THROW_CCE());
      return Unit$instance;
    };
  }
  function HttpClientConfig$HttpClientConfig$installPlugin$lambda$lambda() {
    return AttributesJsFn(true);
  }
  function HttpClientConfig$HttpClientConfig$installPlugin$lambda($plugin) {
    return function (scope) {
      var tmp = get_PLUGIN_INSTALLED_LIST();
      var attributes = scope.g3w_1.c2d(tmp, HttpClientConfig$HttpClientConfig$installPlugin$lambda$lambda);
      var config = ensureNotNull(scope.j3w_1.v3y_1.t2($plugin.m1()));
      var pluginData = $plugin.m3z(config);
      $plugin.n3z(pluginData, scope);
      attributes.z2c($plugin.m1(), pluginData);
      return Unit$instance;
    };
  }
  function HttpClientConfig() {
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.u3y_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.v3y_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.w3y_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.x3y_1 = HttpClientConfig$HttpClientConfig$engineConfig$lambda;
    this.y3y_1 = true;
    this.z3y_1 = true;
    this.a3z_1 = false;
    this.b3z_1 = PlatformUtils$getInstance().b2f_1;
  }
  protoOf(HttpClientConfig).o3z = function (block) {
    var oldConfig = this.x3y_1;
    this.x3y_1 = HttpClientConfig$HttpClientConfig$engine$lambda(oldConfig, block);
  };
  protoOf(HttpClientConfig).p3z = function (plugin, configure) {
    var previousConfigBlock = this.v3y_1.t2(plugin.m1());
    var tmp0 = this.v3y_1;
    var tmp2 = plugin.m1();
    // Inline function 'kotlin.collections.set' call
    var value = HttpClientConfig$HttpClientConfig$install$lambda_0(previousConfigBlock, configure);
    tmp0.a3(tmp2, value);
    HttpClientConfig$installPlugin(this, plugin);
  };
  protoOf(HttpClientConfig).c3z = function (plugin, configure, $super) {
    var tmp;
    if (configure === VOID) {
      tmp = HttpClientConfig$HttpClientConfig$install$lambda;
    } else {
      tmp = configure;
    }
    configure = tmp;
    var tmp_0;
    if ($super === VOID) {
      this.p3z(plugin, configure);
      tmp_0 = Unit$instance;
    } else {
      tmp_0 = $super.p3z.call(this, plugin, configure);
    }
    return tmp_0;
  };
  protoOf(HttpClientConfig).d3z = function (key, block) {
    // Inline function 'kotlin.collections.set' call
    this.w3y_1.a3(key, block);
  };
  protoOf(HttpClientConfig).o3y = function (client) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = this.u3y_1.v2().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.apply' call
      element(client);
    }
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_0 = this.w3y_1.v2().t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      // Inline function 'kotlin.apply' call
      element_0(client);
    }
  };
  protoOf(HttpClientConfig).e3z = function (other) {
    this.y3y_1 = other.y3y_1;
    this.z3y_1 = other.z3y_1;
    this.a3z_1 = other.a3z_1;
    var tmp0 = this.u3y_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var map = other.u3y_1;
    tmp0.c3(map);
    var tmp0_0 = this.v3y_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var map_0 = other.v3y_1;
    tmp0_0.c3(map_0);
    var tmp0_1 = this.w3y_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var map_1 = other.w3y_1;
    tmp0_1.c3(map_1);
  };
  function replaceResponse(_this__u8e3s4, headers, content) {
    headers = headers === VOID ? _this__u8e3s4.h3x().j2s() : headers;
    return new DelegatedCall(_this__u8e3s4.c3x_1, _this__u8e3s4, content, headers);
  }
  var DelegatedCall$static_init_state;
  function DelegatedCall$static_init() {
    var state = DelegatedCall$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(DelegatedCall);
    }
    DelegatedCall$static_init_state = 0;
    try {
      HttpClientCall$static_init();
    } catch ($p) {
      var reason = $p;
      DelegatedCall$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function DelegatedCall(client, originCall, responseContent, responseHeaders) {
    responseHeaders = responseHeaders === VOID ? originCall.h3x().j2s() : responseHeaders;
    DelegatedCall$static_init();
    HttpClientCall.call(this, client);
    this.e3x_1 = new DelegatedRequest(this, originCall.q3z());
    this.f3x_1 = new DelegatedResponse(this, originCall.h3x(), responseContent, responseHeaders);
  }
  function DelegatedRequest(call, origin) {
    this.v3z_1 = origin;
    this.w3z_1 = call;
  }
  protoOf(DelegatedRequest).x3z = function () {
    return this.w3z_1;
  };
  protoOf(DelegatedRequest).j1e = function () {
    return this.v3z_1.j1e();
  };
  protoOf(DelegatedRequest).y3z = function () {
    return this.v3z_1.y3z();
  };
  protoOf(DelegatedRequest).z3z = function () {
    return this.v3z_1.z3z();
  };
  protoOf(DelegatedRequest).r3z = function () {
    return this.v3z_1.r3z();
  };
  protoOf(DelegatedRequest).j33 = function () {
    return this.v3z_1.j33();
  };
  protoOf(DelegatedRequest).j2s = function () {
    return this.v3z_1.j2s();
  };
  function DelegatedResponse(call, origin, content, headers) {
    headers = headers === VOID ? origin.j2s() : headers;
    HttpResponse.call(this);
    this.a40_1 = call;
    this.b40_1 = origin;
    this.c40_1 = content;
    this.d40_1 = headers;
    this.e40_1 = this.b40_1.j1e();
  }
  protoOf(DelegatedResponse).x3z = function () {
    return this.a40_1;
  };
  protoOf(DelegatedResponse).j2s = function () {
    return this.d40_1;
  };
  protoOf(DelegatedResponse).f40 = function () {
    return this.c40_1(this.b40_1);
  };
  protoOf(DelegatedResponse).j1e = function () {
    return this.e40_1;
  };
  protoOf(DelegatedResponse).g40 = function () {
    return this.b40_1.g40();
  };
  protoOf(DelegatedResponse).h40 = function () {
    return this.b40_1.h40();
  };
  protoOf(DelegatedResponse).i40 = function () {
    return this.b40_1.i40();
  };
  protoOf(DelegatedResponse).j40 = function () {
    return this.b40_1.j40();
  };
  function resolveOrigin(_this__u8e3s4) {
    var $this = _this__u8e3s4;
    $l$1: do {
      $l$0: do {
        var tmp;
        if ($this instanceof DelegatedResponse) {
          $this = $this.b40_1;
          continue $l$0;
        } else {
          tmp = $this;
        }
        return tmp;
      }
       while (false);
    }
     while (true);
  }
  var HttpClientCall$Companion$instance;
  function HttpClientCall$Companion$getInstance() {
    HttpClientCall$static_init();
    return HttpClientCall$Companion$instance;
  }
  var HttpClientCall$static_init_state;
  function HttpClientCall$static_init() {
    var state = HttpClientCall$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpClientCall);
    }
    HttpClientCall$static_init_state = 0;
    try {
      if (HttpClientCall$Companion$instance == null)
        new HttpClientCall$Companion();
    } catch ($p) {
      var reason = $p;
      HttpClientCall$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpClientCall$HttpClientCall_init_$Init$(client, requestData, responseData, $this) {
    HttpClientCall$static_init();
    HttpClientCall.call($this, client);
    $this.e3x_1 = new DefaultHttpRequest($this, requestData);
    $this.f3x_1 = new DefaultHttpResponse($this, responseData);
    $this.r3z().b2d(HttpClientCall$Companion$getInstance().k40_1);
    var tmp = responseData.p40_1;
    if (!isInterface(tmp, ByteReadChannel)) {
      $this.r3z().z2c(HttpClientCall$Companion$getInstance().k40_1, responseData.p40_1);
    }
    return $this;
  }
  function HttpClientCall$HttpClientCall_init_$Create$(client, requestData, responseData) {
    return HttpClientCall$HttpClientCall_init_$Init$(client, requestData, responseData, objectCreate(protoOf(HttpClientCall)));
  }
  function HttpClientCall$Companion() {
    HttpClientCall$Companion$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'CustomResponse';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = PrimitiveClasses$getInstance().ob();
    var tmp_0 = !(null == null);
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(PrimitiveClasses$getInstance().ob(), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.k40_1 = new AttributeKey(name, tmp$ret$1);
  }
  function HttpClientCall$$bodyNullableCOROUTINE$(_this__u8e3s4, info, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.a41_1 = _this__u8e3s4;
    this.b41_1 = info;
  }
  protoOf(HttpClientCall$$bodyNullableCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 5;
            this.t8_1 = 4;
            if (instanceOf(this.a41_1.h3x(), this.b41_1.m2j_1))
              return this.a41_1.h3x();
            if (!this.a41_1.s3z() && !get_isSaved(this.a41_1.h3x()) && !this.a41_1.d3x_1.atomicfu$compareAndSet(false, true)) {
              throw new DoubleReceiveException(this.a41_1);
            }

            var tmp0_elvis_lhs = this.a41_1.r3z().x2c(HttpClientCall$Companion$getInstance().k40_1);
            if (tmp0_elvis_lhs == null) {
              this.s8_1 = 1;
              suspendResult = this.a41_1.t3z(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.c41_1 = tmp0_elvis_lhs;
              this.s8_1 = 2;
              continue $sm;
            }

          case 1:
            this.c41_1 = suspendResult;
            this.s8_1 = 2;
            continue $sm;
          case 2:
            var responseData = this.c41_1;
            var subject = new HttpResponseContainer(this.b41_1, responseData);
            this.s8_1 = 3;
            suspendResult = this.a41_1.c3x_1.d3w_1.u2i(this.a41_1, subject, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            var this_0 = suspendResult.e41_1;
            var tmp_0;
            if (!equals(this_0, NullBody$instance)) {
              tmp_0 = this_0;
            } else {
              tmp_0 = null;
            }

            var result = tmp_0;
            if (!(result == null) && !instanceOf(result, this.b41_1.m2j_1)) {
              var from = getKClassFromExpression(result);
              var to = this.b41_1.m2j_1;
              throw new NoTransformationFoundException(this.a41_1.h3x(), from, to);
            }

            return result;
          case 4:
            this.t8_1 = 5;
            if (this.v8_1 instanceof Error) {
              var cause = this.v8_1;
              cancel_0(this.a41_1.h3x(), 'Receive failed', cause);
              throw cause;
            } else {
              throw this.v8_1;
            }

          case 5:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 5) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function HttpClientCall(client) {
    HttpClientCall$Companion$getInstance();
    HttpClientCall$static_init();
    this.c3x_1 = client;
    this.d3x_1 = atomic$boolean$1(false);
    this.g3x_1 = false;
  }
  protoOf(HttpClientCall).j1e = function () {
    return this.h3x().j1e();
  };
  protoOf(HttpClientCall).r3z = function () {
    return this.q3z().r3z();
  };
  protoOf(HttpClientCall).q3z = function () {
    var tmp = this.e3x_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('request');
    }
  };
  protoOf(HttpClientCall).h3x = function () {
    var tmp = this.f3x_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('response');
    }
  };
  protoOf(HttpClientCall).s3z = function () {
    return this.g3x_1;
  };
  protoOf(HttpClientCall).t3z = function ($completion) {
    return this.h3x().f40();
  };
  protoOf(HttpClientCall).u3z = function (info, $completion) {
    return (new HttpClientCall$$bodyNullableCOROUTINE$(this, info, $completion)).a9();
  };
  protoOf(HttpClientCall).toString = function () {
    return 'HttpClientCall[' + this.q3z().z3z().toString() + ', ' + this.h3x().g40().toString() + ']';
  };
  protoOf(HttpClientCall).i3x = function (response) {
    this.f3x_1 = response;
  };
  function DoubleReceiveException(call) {
    IllegalStateException$IllegalStateException_init_$Init$(this);
    captureStack(this, DoubleReceiveException);
    this.f41_1 = 'Response already received: ' + call.toString();
    delete this.message;
  }
  protoOf(DoubleReceiveException).e = function () {
    return this.f41_1;
  };
  function NoTransformationFoundException(response, from, to) {
    UnsupportedOperationException$UnsupportedOperationException_init_$Init$(this);
    captureStack(this, NoTransformationFoundException);
    this.g41_1 = trimIndent("\n        Expected response body of the type '" + toString(to) + "' but was '" + toString(from) + "'\n        In response from `" + get_request(response).z3z().toString() + '`\n        Response status `' + response.g40().toString() + '`\n        Response header `ContentType: ' + response.j2s().n2e('Content-Type') + '` \n        Request header `Accept: ' + get_request(response).j2s().n2e('Accept') + '`\n        \n        You can read how to resolve NoTransformationFoundException at FAQ: \n        https://ktor.io/docs/faq.html#no-transformation-found-exception\n    ');
    delete this.message;
  }
  protoOf(NoTransformationFoundException).e = function () {
    return this.g41_1;
  };
  function save(_this__u8e3s4, $completion) {
    return (new $saveCOROUTINE$(_this__u8e3s4, $completion)).a9();
  }
  var SavedHttpCall$static_init_state;
  function SavedHttpCall$static_init() {
    var state = SavedHttpCall$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SavedHttpCall);
    }
    SavedHttpCall$static_init_state = 0;
    try {
      HttpClientCall$static_init();
    } catch ($p) {
      var reason = $p;
      SavedHttpCall$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function SavedHttpCall(client, request, response, responseBody) {
    SavedHttpCall$static_init();
    HttpClientCall.call(this, client);
    this.v41_1 = responseBody;
    this.e3x_1 = new SavedHttpRequest(this, request);
    this.f3x_1 = new SavedHttpResponse(this, this.v41_1, response);
    checkContentLength(contentLength(response), fromInt(this.v41_1.length), request.y3z());
    this.w41_1 = true;
  }
  protoOf(SavedHttpCall).s3z = function () {
    return this.w41_1;
  };
  function SavedHttpRequest(call, origin) {
    this.x41_1 = origin;
    this.y41_1 = call;
  }
  protoOf(SavedHttpRequest).x3z = function () {
    return this.y41_1;
  };
  protoOf(SavedHttpRequest).j1e = function () {
    return this.x41_1.j1e();
  };
  protoOf(SavedHttpRequest).y3z = function () {
    return this.x41_1.y3z();
  };
  protoOf(SavedHttpRequest).z3z = function () {
    return this.x41_1.z3z();
  };
  protoOf(SavedHttpRequest).r3z = function () {
    return this.x41_1.r3z();
  };
  protoOf(SavedHttpRequest).j33 = function () {
    return this.x41_1.j33();
  };
  protoOf(SavedHttpRequest).j2s = function () {
    return this.x41_1.j2s();
  };
  function SavedHttpResponse(call, body, origin) {
    HttpResponse.call(this);
    this.z41_1 = call;
    this.a42_1 = body;
    this.b42_1 = origin.g40();
    this.c42_1 = origin.h40();
    this.d42_1 = origin.i40();
    this.e42_1 = origin.j40();
    this.f42_1 = origin.j2s();
    this.g42_1 = origin.j1e();
  }
  protoOf(SavedHttpResponse).x3z = function () {
    return this.z41_1;
  };
  protoOf(SavedHttpResponse).g40 = function () {
    return this.b42_1;
  };
  protoOf(SavedHttpResponse).h40 = function () {
    return this.c42_1;
  };
  protoOf(SavedHttpResponse).i40 = function () {
    return this.d42_1;
  };
  protoOf(SavedHttpResponse).j40 = function () {
    return this.e42_1;
  };
  protoOf(SavedHttpResponse).j2s = function () {
    return this.f42_1;
  };
  protoOf(SavedHttpResponse).j1e = function () {
    return this.g42_1;
  };
  protoOf(SavedHttpResponse).f40 = function () {
    return ByteReadChannel_0(this.a42_1);
  };
  function $saveCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.p41_1 = _this__u8e3s4;
  }
  protoOf($saveCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            if (this.p41_1 instanceof SavedHttpCall)
              return this.p41_1;
            this.s8_1 = 1;
            suspendResult = readBuffer(this.p41_1.h3x().f40(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            var responseBody = readByteArray(ARGUMENT);
            return new SavedHttpCall(this.p41_1.c3x_1, this.p41_1.q3z(), this.p41_1.h3x(), responseBody);
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function UnsupportedContentTypeException(content) {
    IllegalStateException$IllegalStateException_init_$Init$_0('Failed to write body: ' + toString(getKClassFromExpression(content)), this);
    captureStack(this, UnsupportedContentTypeException);
  }
  function ProgressListener() {
  }
  function ObservableContent$getContent($this, delegate) {
    var tmp;
    if (delegate instanceof OutgoingContent$ContentWrapper) {
      tmp = ObservableContent$getContent($this, delegate.d30());
    } else {
      if (delegate instanceof OutgoingContent$ByteArrayContent) {
        tmp = ByteReadChannel_0(delegate.z2x());
      } else {
        if (delegate instanceof OutgoingContent$ProtocolUpgrade) {
          throw new UnsupportedContentTypeException(delegate);
        } else {
          if (delegate instanceof OutgoingContent$NoContent) {
            tmp = ByteReadChannel$Companion$getInstance().y23_1;
          } else {
            if (delegate instanceof OutgoingContent$ReadChannelContent) {
              tmp = delegate.x2z();
            } else {
              if (delegate instanceof OutgoingContent$WriteChannelContent) {
                tmp = writer(GlobalScope$instance, $this.k42_1, true, ObservableContent$ObservableContent$getContent$slambda_0(delegate, null)).u23_1;
              } else {
                noWhenBranchMatchedException();
              }
            }
          }
        }
      }
    }
    return tmp;
  }
  function ObservableContent$ObservableContent$getContent$slambda($delegate, resultContinuation) {
    this.u42_1 = $delegate;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ObservableContent$ObservableContent$getContent$slambda).l3u = function ($this$writer, $completion) {
    return this.m3u($this$writer, $completion).a9();
  };
  protoOf(ObservableContent$ObservableContent$getContent$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.l3u(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ObservableContent$ObservableContent$getContent$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.u42_1.z2z(this.v42_1.p29_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ObservableContent$ObservableContent$getContent$slambda).m3u = function ($this$writer, completion) {
    var i = new ObservableContent$ObservableContent$getContent$slambda(this.u42_1, completion);
    i.v42_1 = $this$writer;
    return i;
  };
  function ObservableContent$ObservableContent$getContent$slambda_0($delegate, resultContinuation) {
    var i = new ObservableContent$ObservableContent$getContent$slambda($delegate, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.l3u($this$writer, $completion);
    }, 1);
  }
  function ObservableContent(delegate, callContext, listener) {
    OutgoingContent$ReadChannelContent.call(this);
    this.j42_1 = delegate;
    this.k42_1 = callContext;
    this.l42_1 = listener;
  }
  protoOf(ObservableContent).x2x = function () {
    return this.j42_1.x2x();
  };
  protoOf(ObservableContent).y2x = function () {
    return this.j42_1.y2x();
  };
  protoOf(ObservableContent).j2s = function () {
    return this.j42_1.j2s();
  };
  protoOf(ObservableContent).x2z = function () {
    return observable(ObservableContent$getContent(this, this.j42_1), this.k42_1, this.y2x(), this.l42_1);
  };
  function get_CALL_COROUTINE() {
    _init_properties_HttpClientEngine_kt__h91z5h();
    return CALL_COROUTINE;
  }
  var CALL_COROUTINE;
  function get_CLIENT_CONFIG() {
    _init_properties_HttpClientEngine_kt__h91z5h();
    return CLIENT_CONFIG;
  }
  var CLIENT_CONFIG;
  function HttpClientEngine$install$slambda$HttpClientEngine$install$slambda$lambda($client, $response) {
    return function (it) {
      if (!(it == null)) {
        $client.i3w_1.e3h(get_HttpResponseCancelled(), $response);
      }
      return Unit$instance;
    };
  }
  function HttpClientEngine$_get_closed__camai6($this) {
    var tmp0_safe_receiver = $this.j1e().f9(Job$Key$instance);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.k1e();
    return !(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs);
  }
  function HttpClientEngine$executeWithinCallContext($this, requestData, $completion) {
    return (new HttpClientEngine$$executeWithinCallContextCOROUTINE$($this, requestData, $completion)).a9();
  }
  function HttpClientEngine$checkExtensions($this, requestData) {
    var _iterator__ex2g4s = requestData.m43_1.t();
    while (_iterator__ex2g4s.u()) {
      var requestedExtension = _iterator__ex2g4s.v();
      // Inline function 'kotlin.require' call
      if (!$this.n43().j2(requestedExtension)) {
        var message = "Engine doesn't support " + toString(requestedExtension);
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
    }
  }
  function HttpClientEngine$HttpClientEngine$install$slambda($client, this$0, resultContinuation) {
    this.w43_1 = $client;
    this.x43_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).a3x = function ($this$intercept, content, $completion) {
    return this.b3x($this$intercept, content, $completion).a9();
  };
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            var this_0 = new HttpRequestBuilder();
            this_0.b44(this.y43_1.v2i_1);
            var body = this.z43_1;
            if (body == null) {
              this_0.k3y_1 = NullBody$instance;
              var tmp_0 = PrimitiveClasses$getInstance().ob();
              var tmp_1 = !(null == null);
              var tmp_2;
              try {
                tmp_2 = createKType(PrimitiveClasses$getInstance().ob(), arrayOf([]), false);
              } catch ($p) {
                var tmp_3;
                if ($p instanceof Error) {
                  var _unused_var__etf5q3 = $p;
                  tmp_3 = null;
                } else {
                  throw $p;
                }
                tmp_2 = tmp_3;
              }
              this_0.c44(new TypeInfo(tmp_0, tmp_1, tmp_2));
            } else {
              if (body instanceof OutgoingContent) {
                this_0.k3y_1 = body;
                this_0.c44(null);
              } else {
                this_0.k3y_1 = body;
                var tmp_4 = PrimitiveClasses$getInstance().ob();
                var tmp_5 = !(null == null);
                var tmp_6;
                try {
                  tmp_6 = createKType(PrimitiveClasses$getInstance().ob(), arrayOf([]), false);
                } catch ($p_0) {
                  var tmp_7;
                  if ($p_0 instanceof Error) {
                    var _unused_var__etf5q3_0 = $p_0;
                    tmp_7 = null;
                  } else {
                    throw $p_0;
                  }
                  tmp_6 = tmp_7;
                }
                this_0.c44(new TypeInfo(tmp_4, tmp_5, tmp_6));
              }
            }

            var builder = this_0;
            this.w43_1.i3w_1.e3h(get_HttpRequestIsReadyForSending(), builder);
            var this_1 = builder.c2o();
            this_1.l43_1.z2c(get_CLIENT_CONFIG(), this.w43_1.j3w_1);
            this.a44_1 = this_1;
            validateHeaders(this.a44_1);
            HttpClientEngine$checkExtensions(this.x43_1, this.a44_1);
            this.s8_1 = 1;
            suspendResult = HttpClientEngine$executeWithinCallContext(this.x43_1, this.a44_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var responseData = suspendResult;
            var call = HttpClientCall$HttpClientCall_init_$Create$(this.w43_1, this.a44_1, responseData);
            var response = call.h3x();
            this.w43_1.i3w_1.e3h(get_HttpResponseReceived(), response);
            get_job(response.j1e()).l1f(HttpClientEngine$install$slambda$HttpClientEngine$install$slambda$lambda(this.w43_1, response));
            this.s8_1 = 2;
            suspendResult = this.y43_1.z2h(call, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.v8_1;
        }
      } catch ($p_1) {
        var e = $p_1;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).b3x = function ($this$intercept, content, completion) {
    var i = new HttpClientEngine$HttpClientEngine$install$slambda(this.w43_1, this.x43_1, completion);
    i.y43_1 = $this$intercept;
    i.z43_1 = content;
    return i;
  };
  function HttpClientEngine$HttpClientEngine$install$slambda_0($client, this$0, resultContinuation) {
    var i = new HttpClientEngine$HttpClientEngine$install$slambda($client, this$0, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.a3x($this$intercept, content, $completion);
    }, 2);
  }
  function HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda(this$0, $requestData, resultContinuation) {
    this.l44_1 = this$0;
    this.m44_1 = $requestData;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).o44 = function ($this$async, $completion) {
    return this.u2a($this$async, $completion).a9();
  };
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o44(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            if (HttpClientEngine$_get_closed__camai6(this.l44_1)) {
              throw new ClientEngineClosedException();
            }

            this.s8_1 = 1;
            suspendResult = this.l44_1.p44(this.m44_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).u2a = function ($this$async, completion) {
    var i = new HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda(this.l44_1, this.m44_1, completion);
    i.n44_1 = $this$async;
    return i;
  };
  function HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda_0(this$0, $requestData, resultContinuation) {
    var i = new HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda(this$0, $requestData, resultContinuation);
    return constructCallableReference(function ($this$async, $completion) {
      return i.o44($this$async, $completion);
    }, 1);
  }
  function HttpClientEngine$$executeWithinCallContextCOROUTINE$(_this__u8e3s4, requestData, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.e43_1 = _this__u8e3s4;
    this.f43_1 = requestData;
  }
  protoOf(HttpClientEngine$$executeWithinCallContextCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            this.s8_1 = 1;
            suspendResult = createCallContext(this.e43_1, this.f43_1.k43_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var callContext = suspendResult;
            var context = callContext.oh(new KtorCallContextElement(callContext));
            this.s8_1 = 2;
            suspendResult = async(this.e43_1, context, VOID, HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda_0(this.e43_1, this.f43_1, null)).n1h(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return suspendResult;
          case 3:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function HttpClientEngine() {
  }
  function validateHeaders(request) {
    _init_properties_HttpClientEngine_kt__h91z5h();
    var requestHeaders = request.i43_1;
    var tmp0 = requestHeaders.i2f();
    var tmp2_filter_this = HttpHeaders$getInstance();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (tmp2_filter_this.e2s(element)) {
        destination.c1(element);
      }
    }
    var unsafeRequestHeaders = destination;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!unsafeRequestHeaders.r()) {
      throw new UnsafeHeaderException(toString(unsafeRequestHeaders));
    }
  }
  function createCallContext(_this__u8e3s4, parentJob, $completion) {
    var callJob = Job(parentJob);
    var callContext = _this__u8e3s4.j1e().oh(callJob).oh(get_CALL_COROUTINE());
    $l$block: {
      // Inline function 'io.ktor.client.engine.attachToUserJob' call
      // Inline function 'kotlinx.coroutines.currentCoroutineContext' call
      // Inline function 'kotlin.js.getCoroutineContext' call
      var tmp0_elvis_lhs = $completion.y8().f9(Job$Key$instance);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        break $l$block;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var userJob = tmp;
      var cleanupHandler = userJob.n1f(true, VOID, createCallContext$lambda(callJob));
      callJob.l1f(createCallContext$lambda_0(cleanupHandler));
    }
    return callContext;
  }
  function createCallContext$lambda($callJob) {
    return function (cause) {
      if (cause == null)
        return Unit$instance;
      var tmp1_elvis_lhs = cause instanceof CancellationException ? cause : null;
      var cancellation = tmp1_elvis_lhs == null ? CancellationException$CancellationException_init_$Create$_0(cause.message) : tmp1_elvis_lhs;
      $callJob.s1f(cancellation);
      return Unit$instance;
    };
  }
  function createCallContext$lambda_0($cleanupHandler) {
    return function (it) {
      $cleanupHandler.f1i();
      return Unit$instance;
    };
  }
  var properties_initialized_HttpClientEngine_kt_5uiebb;
  function _init_properties_HttpClientEngine_kt__h91z5h() {
    var state = properties_initialized_HttpClientEngine_kt_5uiebb;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClientEngine_kt_5uiebb = 0;
    try {
      CALL_COROUTINE = new CoroutineName('call-context');
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'client-config';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(HttpClientConfig);
      var tmp_0 = null instanceof HttpClientConfig;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(HttpClientConfig), arrayOf([getStarKTypeProjection()]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      CLIENT_CONFIG = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpClientEngine_kt_5uiebb = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpClientEngineBase$HttpClientEngineBase$dispatcher$delegate$lambda(this$0) {
    return function () {
      var tmp0_elvis_lhs = this$0.n3y().r44_1;
      return tmp0_elvis_lhs == null ? ioDispatcher() : tmp0_elvis_lhs;
    };
  }
  function HttpClientEngineBase$HttpClientEngineBase$_get_dispatcher_$ref_iuggp9() {
    return constructCallableReference(function (p0) {
      return p0.u44();
    }, 1, 0, 22);
  }
  function HttpClientEngineBase$HttpClientEngineBase$coroutineContext$delegate$lambda(this$0) {
    return function () {
      return SilentSupervisor().oh(this$0.u44()).oh(new CoroutineName(this$0.k3w_1 + '-context'));
    };
  }
  function HttpClientEngineBase$HttpClientEngineBase$_get_coroutineContext_$ref_8q1m77() {
    return constructCallableReference(function (p0) {
      return p0.j1e();
    }, 1, 0, 23);
  }
  function HttpClientEngineBase(engineName) {
    this.k3w_1 = engineName;
    this.l3w_1 = atomic$boolean$1(false);
    this.m3w_1 = atomic$int$1(0);
    this.n3w_1 = lazy(HttpClientEngineBase$HttpClientEngineBase$dispatcher$delegate$lambda(this));
    this.o3w_1 = lazy(HttpClientEngineBase$HttpClientEngineBase$coroutineContext$delegate$lambda(this));
  }
  protoOf(HttpClientEngineBase).u44 = function () {
    var tmp0 = this.n3w_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('dispatcher', 1, tmp, HttpClientEngineBase$HttpClientEngineBase$_get_dispatcher_$ref_iuggp9(), null);
    return tmp0.n1();
  };
  protoOf(HttpClientEngineBase).j1e = function () {
    var tmp0 = this.o3w_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('coroutineContext', 1, tmp, HttpClientEngineBase$HttpClientEngineBase$_get_coroutineContext_$ref_8q1m77(), null);
    return tmp0.n1();
  };
  protoOf(HttpClientEngineBase).m4 = function () {
    if (!this.l3w_1.atomicfu$compareAndSet(false, true))
      return Unit$instance;
    var tmp = this.j1e().f9(Job$Key$instance);
    var tmp0_elvis_lhs = !(tmp == null) && isInterface(tmp, CompletableJob) ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var requestJob = tmp_0;
    requestJob.l1l();
  };
  function ClientEngineClosedException(cause) {
    cause = cause === VOID ? null : cause;
    IllegalStateException$IllegalStateException_init_$Init$_0('Client already closed', this);
    captureStack(this, ClientEngineClosedException);
    this.v44_1 = cause;
    delete this.cause;
  }
  protoOf(ClientEngineClosedException).f = function () {
    return this.v44_1;
  };
  function get_ENGINE_CAPABILITIES_KEY() {
    _init_properties_HttpClientEngineCapability_kt__ifvyst();
    return ENGINE_CAPABILITIES_KEY;
  }
  var ENGINE_CAPABILITIES_KEY;
  var DEFAULT_CAPABILITIES;
  function HttpClientEngineCapability() {
  }
  var properties_initialized_HttpClientEngineCapability_kt_qarzcf;
  function _init_properties_HttpClientEngineCapability_kt__ifvyst() {
    var state = properties_initialized_HttpClientEngineCapability_kt_qarzcf;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClientEngineCapability_kt_qarzcf = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'EngineCapabilities';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(KtMutableMap);
      var tmp_0 = !(null == null) && isInterface(null, KtMutableMap);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(KtMutableMap), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpClientEngineCapability), arrayOf([getStarKTypeProjection()]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().ob(), arrayOf([]), false))]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      ENGINE_CAPABILITIES_KEY = new AttributeKey(name, tmp$ret$1);
      DEFAULT_CAPABILITIES = setOf(HttpTimeoutCapability$instance);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpClientEngineCapability_kt_qarzcf = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpClientEngineConfig() {
    this.q44_1 = 4;
    this.r44_1 = null;
    this.s44_1 = false;
    this.t44_1 = null;
  }
  function get_KTOR_DEFAULT_USER_AGENT() {
    _init_properties_Utils_kt__jo07cx();
    return KTOR_DEFAULT_USER_AGENT;
  }
  var KTOR_DEFAULT_USER_AGENT;
  function get_DATE_HEADERS() {
    _init_properties_Utils_kt__jo07cx();
    return DATE_HEADERS;
  }
  var DATE_HEADERS;
  function callContext($completion) {
    // Inline function 'kotlinx.coroutines.currentCoroutineContext' call
    // Inline function 'kotlin.js.getCoroutineContext' call
    var tmp$ret$0 = $completion.y8();
    return ensureNotNull(tmp$ret$0.f9(KtorCallContextElement$Companion$instance)).w44_1;
  }
  var KtorCallContextElement$Companion$instance;
  var KtorCallContextElement$static_init_state;
  function KtorCallContextElement$Companion() {
  }
  function KtorCallContextElement(callContext) {
    this.w44_1 = callContext;
  }
  protoOf(KtorCallContextElement).m1 = function () {
    return KtorCallContextElement$Companion$instance;
  };
  function mergeHeaders(requestHeaders, content, block) {
    _init_properties_Utils_kt__jo07cx();
    buildHeaders(mergeHeaders$lambda(requestHeaders, content)).j2f(mergeHeaders$lambda_0(block));
    var missingAgent = requestHeaders.n2e('User-Agent') == null && content.j2s().n2e('User-Agent') == null;
    if (missingAgent && needUserAgent()) {
      block('User-Agent', get_KTOR_DEFAULT_USER_AGENT());
    }
    var tmp0_safe_receiver = content.x2x();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.toString();
    var tmp2_elvis_lhs = tmp1_elvis_lhs == null ? content.j2s().n2e('Content-Type') : tmp1_elvis_lhs;
    var type = tmp2_elvis_lhs == null ? requestHeaders.n2e('Content-Type') : tmp2_elvis_lhs;
    var tmp3_safe_receiver = content.y2x();
    var tmp4_elvis_lhs = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.toString();
    var tmp5_elvis_lhs = tmp4_elvis_lhs == null ? content.j2s().n2e('Content-Length') : tmp4_elvis_lhs;
    var length = tmp5_elvis_lhs == null ? requestHeaders.n2e('Content-Length') : tmp5_elvis_lhs;
    if (type == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      block('Content-Type', type);
    }
    if (length == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      block('Content-Length', length);
    }
  }
  function needUserAgent() {
    _init_properties_Utils_kt__jo07cx();
    return !PlatformUtils$getInstance().v2e_1;
  }
  function mergeHeaders$lambda($requestHeaders, $content) {
    return function ($this$buildHeaders) {
      $this$buildHeaders.q2f($requestHeaders);
      $this$buildHeaders.q2f($content.j2s());
      return Unit$instance;
    };
  }
  function mergeHeaders$lambda_0($block) {
    return function (key, values) {
      if (equals_0(key, 'Content-Length', true)) {
        return Unit$instance;
      }
      if (equals_0(key, 'Content-Type', true)) {
        return Unit$instance;
      }
      if (get_DATE_HEADERS().z2d(key)) {
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s = values.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          $block(key, element);
        }
      } else {
        var separator = equals_0(key, 'Cookie', true) ? '; ' : ',';
        $block(key, joinToString(values, separator));
      }
      return Unit$instance;
    };
  }
  var properties_initialized_Utils_kt_xvi83j;
  function _init_properties_Utils_kt__jo07cx() {
    var state = properties_initialized_Utils_kt_xvi83j;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Utils_kt_xvi83j = 0;
    try {
      KTOR_DEFAULT_USER_AGENT = 'ktor-client';
      DATE_HEADERS = CaseInsensitiveSet$CaseInsensitiveSet_init_$Create$(listOf(['Date', 'Expires', 'Last-Modified', 'If-Modified-Since', 'If-Unmodified-Since']));
    } catch ($p) {
      var reason = $p;
      properties_initialized_Utils_kt_xvi83j = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_UploadProgressListenerAttributeKey() {
    _init_properties_BodyProgress_kt__s0v569();
    return UploadProgressListenerAttributeKey;
  }
  var UploadProgressListenerAttributeKey;
  function get_DownloadProgressListenerAttributeKey() {
    _init_properties_BodyProgress_kt__s0v569();
    return DownloadProgressListenerAttributeKey;
  }
  var DownloadProgressListenerAttributeKey;
  function get_BodyProgress() {
    _init_properties_BodyProgress_kt__s0v569();
    return BodyProgress;
  }
  var BodyProgress;
  var AfterRenderHook$instance;
  function AfterRenderHook$AfterRenderHook$install$slambda($handler, resultContinuation) {
    this.f45_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).a3x = function ($this$intercept, content, $completion) {
    return this.b3x($this$intercept, content, $completion).a9();
  };
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            if (!(this.h45_1 instanceof OutgoingContent))
              return Unit$instance;
            this.s8_1 = 1;
            suspendResult = this.f45_1(this.g45_1.v2i_1, this.h45_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp0_elvis_lhs = suspendResult;
            var tmp_0;
            if (tmp0_elvis_lhs == null) {
              return Unit$instance;
            } else {
              tmp_0 = tmp0_elvis_lhs;
            }

            var newContent = tmp_0;
            this.s8_1 = 2;
            suspendResult = this.g45_1.z2h(newContent, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).b3x = function ($this$intercept, content, completion) {
    var i = new AfterRenderHook$AfterRenderHook$install$slambda(this.f45_1, completion);
    i.g45_1 = $this$intercept;
    i.h45_1 = content;
    return i;
  };
  function AfterRenderHook$AfterRenderHook$install$slambda_0($handler, resultContinuation) {
    var i = new AfterRenderHook$AfterRenderHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.a3x($this$intercept, content, $completion);
    }, 2);
  }
  function AfterRenderHook() {
  }
  protoOf(AfterRenderHook).i45 = function (client, handler) {
    var observableContentPhase = new PipelinePhase('ObservableContent');
    client.c3w_1.w2i(HttpRequestPipeline$Phases$getInstance().m45_1, observableContentPhase);
    client.c3w_1.z2i(observableContentPhase, AfterRenderHook$AfterRenderHook$install$slambda_0(handler, null));
  };
  protoOf(AfterRenderHook).o45 = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.i45(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  var AfterReceiveHook$instance;
  function AfterReceiveHook$AfterReceiveHook$install$slambda($handler, resultContinuation) {
    this.x45_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).a46 = function ($this$intercept, response, $completion) {
    return this.b46($this$intercept, response, $completion).a9();
  };
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a46(tmp_0, tmp_1 instanceof HttpResponse ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 4;
            this.s8_1 = 1;
            suspendResult = this.x45_1(this.z45_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var newResponse = suspendResult;
            if (!(newResponse == null)) {
              this.s8_1 = 2;
              suspendResult = this.y45_1.z2h(newResponse, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 3;
              continue $sm;
            }

          case 2:
            this.s8_1 = 3;
            continue $sm;
          case 3:
            return Unit$instance;
          case 4:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 4) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).b46 = function ($this$intercept, response, completion) {
    var i = new AfterReceiveHook$AfterReceiveHook$install$slambda(this.x45_1, completion);
    i.y45_1 = $this$intercept;
    i.z45_1 = response;
    return i;
  };
  function AfterReceiveHook$AfterReceiveHook$install$slambda_0($handler, resultContinuation) {
    var i = new AfterReceiveHook$AfterReceiveHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, response, $completion) {
      return i.a46($this$intercept, response, $completion);
    }, 2);
  }
  function AfterReceiveHook() {
  }
  protoOf(AfterReceiveHook).c46 = function (client, handler) {
    var tmp = HttpReceivePipeline$Phases$getInstance().f46_1;
    client.f3w_1.z2i(tmp, AfterReceiveHook$AfterReceiveHook$install$slambda_0(handler, null));
  };
  protoOf(AfterReceiveHook).o45 = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.c46(client, isSuspendFunction(tmp, 1) ? tmp : THROW_CCE());
  };
  function withObservableDownload(_this__u8e3s4, listener) {
    _init_properties_BodyProgress_kt__s0v569();
    var tmp = _this__u8e3s4.x3z();
    return replaceResponse(tmp, VOID, withObservableDownload$lambda(listener)).h3x();
  }
  function BodyProgress$lambda($this$createClientPlugin) {
    _init_properties_BodyProgress_kt__s0v569();
    $this$createClientPlugin.l46(AfterRenderHook$instance, BodyProgress$lambda$slambda_0(null));
    $this$createClientPlugin.l46(AfterReceiveHook$instance, BodyProgress$lambda$slambda_2(null));
    return Unit$instance;
  }
  function BodyProgress$lambda$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(BodyProgress$lambda$slambda).w46 = function (request, content, $completion) {
    return this.x46(request, content, $completion).a9();
  };
  protoOf(BodyProgress$lambda$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.w46(tmp_0, tmp_1 instanceof OutgoingContent ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(BodyProgress$lambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        if (tmp === 0) {
          this.t8_1 = 1;
          var tmp0_elvis_lhs = this.u46_1.m3y_1.x2c(get_UploadProgressListenerAttributeKey());
          var tmp_0;
          if (tmp0_elvis_lhs == null) {
            return null;
          } else {
            tmp_0 = tmp0_elvis_lhs;
          }
          var listener = tmp_0;
          return new ObservableContent(this.v46_1, this.u46_1.l3y_1, listener);
        } else if (tmp === 1) {
          throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(BodyProgress$lambda$slambda).x46 = function (request, content, completion) {
    var i = new BodyProgress$lambda$slambda(completion);
    i.u46_1 = request;
    i.v46_1 = content;
    return i;
  };
  function BodyProgress$lambda$slambda_0(resultContinuation) {
    var i = new BodyProgress$lambda$slambda(resultContinuation);
    return constructCallableReference(function (request, content, $completion) {
      return i.w46(request, content, $completion);
    }, 2);
  }
  function BodyProgress$lambda$slambda_1(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(BodyProgress$lambda$slambda_1).h47 = function (response, $completion) {
    return this.i47(response, $completion).a9();
  };
  protoOf(BodyProgress$lambda$slambda_1).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.h47(tmp instanceof HttpResponse ? tmp : THROW_CCE(), $completion);
  };
  protoOf(BodyProgress$lambda$slambda_1).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        if (tmp === 0) {
          this.t8_1 = 1;
          var tmp0_elvis_lhs = this.g47_1.x3z().q3z().r3z().x2c(get_DownloadProgressListenerAttributeKey());
          var tmp_0;
          if (tmp0_elvis_lhs == null) {
            return null;
          } else {
            tmp_0 = tmp0_elvis_lhs;
          }
          var listener = tmp_0;
          return withObservableDownload(this.g47_1, listener);
        } else if (tmp === 1) {
          throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(BodyProgress$lambda$slambda_1).i47 = function (response, completion) {
    var i = new BodyProgress$lambda$slambda_1(completion);
    i.g47_1 = response;
    return i;
  };
  function BodyProgress$lambda$slambda_2(resultContinuation) {
    var i = new BodyProgress$lambda$slambda_1(resultContinuation);
    return constructCallableReference(function (response, $completion) {
      return i.h47(response, $completion);
    }, 1);
  }
  function withObservableDownload$lambda($listener) {
    return function ($this$replaceResponse) {
      return observable($this$replaceResponse.f40(), $this$replaceResponse.j1e(), contentLength($this$replaceResponse), $listener);
    };
  }
  var properties_initialized_BodyProgress_kt_pmfrhr;
  function _init_properties_BodyProgress_kt__s0v569() {
    var state = properties_initialized_BodyProgress_kt_pmfrhr;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_BodyProgress_kt_pmfrhr = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'UploadProgressListenerAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(ProgressListener);
      var tmp_0 = !(null == null) && isInterface(null, ProgressListener);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(ProgressListener), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      UploadProgressListenerAttributeKey = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'DownloadProgressListenerAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_3 = getKClass(ProgressListener);
      var tmp_4 = !(null == null) && isInterface(null, ProgressListener);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_5;
      try {
        tmp_5 = createKType(getKClass(ProgressListener), arrayOf([]), false);
      } catch ($p_0) {
        var tmp_6;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_6 = null;
        } else {
          throw $p_0;
        }
        tmp_5 = tmp_6;
      }
      var tmp$ret$2_0 = tmp_5;
      var tmp$ret$1_0 = new TypeInfo(tmp_3, tmp_4, tmp$ret$2_0);
      DownloadProgressListenerAttributeKey = new AttributeKey(name_0, tmp$ret$1_0);
      BodyProgress = createClientPlugin('BodyProgress', BodyProgress$lambda);
    } catch ($p_1) {
      var reason = $p_1;
      properties_initialized_BodyProgress_kt_pmfrhr = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_DefaultRequest_kt_au5efk;
  function get_ValidateMark() {
    _init_properties_DefaultResponseValidation_kt__wcn8vr();
    return ValidateMark;
  }
  var ValidateMark;
  function get_LOGGER() {
    _init_properties_DefaultResponseValidation_kt__wcn8vr();
    return LOGGER;
  }
  var LOGGER;
  function addDefaultResponseValidation(_this__u8e3s4) {
    _init_properties_DefaultResponseValidation_kt__wcn8vr();
    HttpResponseValidator(_this__u8e3s4, addDefaultResponseValidation$lambda(_this__u8e3s4));
  }
  function ResponseException(response, cachedResponseText) {
    IllegalStateException$IllegalStateException_init_$Init$_0('Bad response: ' + response.toString() + '. Text: "' + cachedResponseText + '"', this);
    captureStack(this, ResponseException);
    this.j47_1 = response;
  }
  function RedirectResponseException(response, cachedResponseText) {
    ResponseException.call(this, response, cachedResponseText);
    captureStack(this, RedirectResponseException);
    this.l47_1 = 'Unhandled redirect: ' + response.x3z().q3z().y3z().u2s_1 + ' ' + response.x3z().q3z().z3z().toString() + '. ' + ('Status: ' + response.g40().toString() + '. Text: "' + cachedResponseText + '"');
    delete this.message;
  }
  protoOf(RedirectResponseException).e = function () {
    return this.l47_1;
  };
  function ClientRequestException(response, cachedResponseText) {
    ResponseException.call(this, response, cachedResponseText);
    captureStack(this, ClientRequestException);
    this.n47_1 = 'Client request(' + response.x3z().q3z().y3z().u2s_1 + ' ' + response.x3z().q3z().z3z().toString() + ') ' + ('invalid: ' + response.g40().toString() + '. Text: "' + cachedResponseText + '"');
    delete this.message;
  }
  protoOf(ClientRequestException).e = function () {
    return this.n47_1;
  };
  function ServerResponseException(response, cachedResponseText) {
    ResponseException.call(this, response, cachedResponseText);
    captureStack(this, ServerResponseException);
    this.p47_1 = 'Server error(' + response.x3z().q3z().y3z().u2s_1 + ' ' + response.x3z().q3z().z3z().toString() + ': ' + (response.g40().toString() + '. Text: "' + cachedResponseText + '"');
    delete this.message;
  }
  protoOf(ServerResponseException).e = function () {
    return this.p47_1;
  };
  function addDefaultResponseValidation$lambda$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(addDefaultResponseValidation$lambda$slambda).c48 = function (response, $completion) {
    return this.i47(response, $completion).a9();
  };
  protoOf(addDefaultResponseValidation$lambda$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.c48(tmp instanceof HttpResponse ? tmp : THROW_CCE(), $completion);
  };
  protoOf(addDefaultResponseValidation$lambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 5;
            var expectSuccess = this.y47_1.x3z().r3z().w2c(get_ExpectSuccessAttributeKey());
            if (!expectSuccess) {
              var this_0 = get_LOGGER();
              if (get_isTraceEnabled(this_0)) {
                this_0.u2j('Skipping default response validation for ' + this.y47_1.x3z().q3z().z3z().toString());
              }
              return Unit$instance;
            }

            this.a48_1 = this.y47_1.g40().i2v_1;
            var originCall = this.y47_1.x3z();
            if (this.a48_1 < 300 || originCall.r3z().y2c(get_ValidateMark())) {
              return Unit$instance;
            }

            this.s8_1 = 1;
            suspendResult = save(originCall, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var this_1 = suspendResult;
            this_1.r3z().z2c(get_ValidateMark(), Unit$instance);
            var exceptionCall = this_1;
            this.z47_1 = exceptionCall.h3x();
            this.t8_1 = 3;
            this.s8_1 = 2;
            suspendResult = bodyAsText(this.z47_1, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.b48_1 = suspendResult;
            this.t8_1 = 5;
            this.s8_1 = 4;
            continue $sm;
          case 3:
            this.t8_1 = 5;
            if (this.v8_1 instanceof MalformedInputException) {
              var _unused_var__etf5q3 = this.v8_1;
              this.b48_1 = '<body failed decoding>';
              this.s8_1 = 4;
              continue $sm;
            } else {
              throw this.v8_1;
            }

          case 4:
            this.t8_1 = 5;
            var exceptionResponseText = this.b48_1;
            var tmp0_subject = this.a48_1;
            var exception = (300 <= tmp0_subject ? tmp0_subject <= 399 : false) ? new RedirectResponseException(this.z47_1, exceptionResponseText) : (400 <= tmp0_subject ? tmp0_subject <= 499 : false) ? new ClientRequestException(this.z47_1, exceptionResponseText) : (500 <= tmp0_subject ? tmp0_subject <= 599 : false) ? new ServerResponseException(this.z47_1, exceptionResponseText) : new ResponseException(this.z47_1, exceptionResponseText);
            var this_2 = get_LOGGER();
            if (get_isTraceEnabled(this_2)) {
              this_2.v2j('Default response validation for ' + this.y47_1.x3z().q3z().z3z().toString() + ' failed with exception', exception);
            }

            throw exception;
          case 5:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 5) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(addDefaultResponseValidation$lambda$slambda).i47 = function (response, completion) {
    var i = new addDefaultResponseValidation$lambda$slambda(completion);
    i.y47_1 = response;
    return i;
  };
  function addDefaultResponseValidation$lambda$slambda_0(resultContinuation) {
    var i = new addDefaultResponseValidation$lambda$slambda(resultContinuation);
    return constructCallableReference(function (response, $completion) {
      return i.c48(response, $completion);
    }, 1);
  }
  function addDefaultResponseValidation$lambda($this_addDefaultResponseValidation) {
    return function ($this$HttpResponseValidator) {
      $this$HttpResponseValidator.f48_1 = $this_addDefaultResponseValidation.a3z_1;
      $this$HttpResponseValidator.g48(addDefaultResponseValidation$lambda$slambda_0(null));
      return Unit$instance;
    };
  }
  var properties_initialized_DefaultResponseValidation_kt_akvzqt;
  function _init_properties_DefaultResponseValidation_kt__wcn8vr() {
    var state = properties_initialized_DefaultResponseValidation_kt_akvzqt;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DefaultResponseValidation_kt_akvzqt = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ValidateMark';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(Unit);
      var tmp_0 = null instanceof Unit;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(Unit), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      ValidateMark = new AttributeKey(name, tmp$ret$1);
      LOGGER = KtorSimpleLogger('io.ktor.client.plugins.DefaultResponseValidation');
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_DefaultResponseValidation_kt_akvzqt = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_0() {
    _init_properties_DefaultTransform_kt__20knxx();
    return LOGGER_0;
  }
  var LOGGER_0;
  function defaultTransformers(_this__u8e3s4) {
    _init_properties_DefaultTransform_kt__20knxx();
    var tmp = HttpRequestPipeline$Phases$getInstance().m45_1;
    _this__u8e3s4.c3w_1.z2i(tmp, defaultTransformers$slambda_0(null));
    var clientScope = _this__u8e3s4;
    var tmp_0 = HttpResponsePipeline$Phases$getInstance().g3z_1;
    _this__u8e3s4.d3w_1.z2i(tmp_0, defaultTransformers$slambda_2(clientScope, null));
    platformResponseDefaultTransformers(_this__u8e3s4);
  }
  function defaultTransformers$1$content$1($contentType, $body) {
    this.k48_1 = $body;
    OutgoingContent$ByteArrayContent.call(this);
    this.i48_1 = $contentType == null ? ContentType$Application$getInstance().m2l_1 : $contentType;
    this.j48_1 = fromInt($body.length);
  }
  protoOf(defaultTransformers$1$content$1).x2x = function () {
    return this.i48_1;
  };
  protoOf(defaultTransformers$1$content$1).y2x = function () {
    return this.j48_1;
  };
  protoOf(defaultTransformers$1$content$1).z2x = function () {
    return this.k48_1;
  };
  function defaultTransformers$1$content$2($this_intercept, $contentType, $body) {
    this.o48_1 = $body;
    OutgoingContent$ReadChannelContent.call(this);
    var tmp0_safe_receiver = $this_intercept.v2i_1.j3y_1.n2e('Content-Length');
    this.m48_1 = tmp0_safe_receiver == null ? null : toLong(tmp0_safe_receiver);
    this.n48_1 = $contentType == null ? ContentType$Application$getInstance().m2l_1 : $contentType;
  }
  protoOf(defaultTransformers$1$content$2).y2x = function () {
    return this.m48_1;
  };
  protoOf(defaultTransformers$1$content$2).x2x = function () {
    return this.n48_1;
  };
  protoOf(defaultTransformers$1$content$2).x2z = function () {
    return this.o48_1;
  };
  function defaultTransformers$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(defaultTransformers$slambda).a3x = function ($this$intercept, body, $completion) {
    return this.b3x($this$intercept, body, $completion).a9();
  };
  protoOf(defaultTransformers$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(defaultTransformers$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            if (this.x48_1.v2i_1.j3y_1.n2e('Accept') == null) {
              this.x48_1.v2i_1.j3y_1.p2f('Accept', '*/*');
            }

            var contentType_0 = contentType(this.x48_1.v2i_1);
            var tmp0_subject = this.y48_1;
            var tmp_0;
            if (typeof tmp0_subject === 'string') {
              tmp_0 = new TextContent(this.y48_1, contentType_0 == null ? ContentType$Text$getInstance().e2n_1 : contentType_0);
            } else {
              if (isByteArray(tmp0_subject)) {
                tmp_0 = new defaultTransformers$1$content$1(contentType_0, this.y48_1);
              } else {
                if (isInterface(tmp0_subject, ByteReadChannel)) {
                  tmp_0 = new defaultTransformers$1$content$2(this.x48_1, contentType_0, this.y48_1);
                } else {
                  if (tmp0_subject instanceof OutgoingContent) {
                    tmp_0 = this.y48_1;
                  } else {
                    tmp_0 = platformRequestDefaultTransform(contentType_0, this.x48_1.v2i_1, this.y48_1);
                  }
                }
              }
            }

            var content = tmp_0;
            if (!((content == null ? null : content.x2x()) == null)) {
              this.x48_1.v2i_1.j3y_1.r2f('Content-Type');
              var this_0 = get_LOGGER_0();
              if (get_isTraceEnabled(this_0)) {
                this_0.u2j('Transformed with default transformers request body for ' + this.x48_1.v2i_1.h3y_1.toString() + ' from ' + toString(getKClassFromExpression(this.y48_1)));
              }
              this.s8_1 = 1;
              suspendResult = this.x48_1.z2h(content, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 2;
              continue $sm;
            }

          case 1:
            this.s8_1 = 2;
            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(defaultTransformers$slambda).b3x = function ($this$intercept, body, completion) {
    var i = new defaultTransformers$slambda(completion);
    i.x48_1 = $this$intercept;
    i.y48_1 = body;
    return i;
  };
  function defaultTransformers$slambda_0(resultContinuation) {
    var i = new defaultTransformers$slambda(resultContinuation);
    return constructCallableReference(function ($this$intercept, body, $completion) {
      return i.a3x($this$intercept, body, $completion);
    }, 2);
  }
  function defaultTransformers$slambda$defaultTransformers$slambda$slambda($body, $response, resultContinuation) {
    this.h49_1 = $body;
    this.i49_1 = $response;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).l3u = function ($this$writer, $completion) {
    return this.m3u($this$writer, $completion).a9();
  };
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.l3u(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 4;
            this.t8_1 = 3;
            this.s8_1 = 1;
            suspendResult = copyTo(this.h49_1, this.j49_1.p29_1, new Long(-1, 2147483647), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            rethrowCloseCauseIfNeeded(this.h49_1);
            this.t8_1 = 4;
            this.s8_1 = 2;
            continue $sm;
          case 2:
            this.t8_1 = 4;
            return Unit$instance;
          case 3:
            this.t8_1 = 4;
            if (this.v8_1 instanceof CancellationException) {
              var cause = this.v8_1;
              cancel(this.i49_1, cause);
              throw cause;
            } else {
              if (this.v8_1 instanceof Error) {
                var cause_0 = this.v8_1;
                cancel_0(this.i49_1, 'Receive failed', cause_0);
                throw cause_0;
              } else {
                throw this.v8_1;
              }
            }

          case 4:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 4) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).m3u = function ($this$writer, completion) {
    var i = new defaultTransformers$slambda$defaultTransformers$slambda$slambda(this.h49_1, this.i49_1, completion);
    i.j49_1 = $this$writer;
    return i;
  };
  function defaultTransformers$slambda$defaultTransformers$slambda$slambda_0($body, $response, resultContinuation) {
    var i = new defaultTransformers$slambda$defaultTransformers$slambda$slambda($body, $response, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.l3u($this$writer, $completion);
    }, 1);
  }
  function defaultTransformers$slambda$defaultTransformers$slambda$lambda($responseJobHolder) {
    return function (it) {
      $responseJobHolder.l1l();
      return Unit$instance;
    };
  }
  function defaultTransformers$slambda_1($clientScope, resultContinuation) {
    this.s49_1 = $clientScope;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(defaultTransformers$slambda_1).v3x = function ($this$intercept, _destruct__k2r9zo, $completion) {
    return this.w3x($this$intercept, _destruct__k2r9zo, $completion).a9();
  };
  protoOf(defaultTransformers$slambda_1).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3x(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(defaultTransformers$slambda_1).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 12;
            this.v49_1 = this.u49_1.ig();
            var body = this.u49_1.jg();
            if (!isInterface(body, ByteReadChannel))
              return Unit$instance;
            var response = this.t49_1.v2i_1.h3x();
            var tmp0_subject = this.v49_1.m2j_1;
            if (tmp0_subject.equals(getKClass(Unit))) {
              cancel_1(body);
              this.s8_1 = 10;
              suspendResult = this.t49_1.z2h(new HttpResponseContainer(this.v49_1, Unit$instance), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              if (tmp0_subject.equals(PrimitiveClasses$getInstance().ub())) {
                this.s8_1 = 8;
                suspendResult = readBuffer(body, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                if (tmp0_subject.equals(getKClass(Source)) || tmp0_subject.equals(getKClass(Source))) {
                  this.s8_1 = 6;
                  suspendResult = readBuffer(body, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject.equals(PrimitiveClasses$getInstance().dc())) {
                    this.s8_1 = 4;
                    suspendResult = toByteArray(body, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    if (tmp0_subject.equals(getKClass(ByteReadChannel))) {
                      var responseJobHolder = Job(get_job(response.j1e()));
                      var byteChannel = new ByteChannel();
                      var this_0 = writer_0(this.s49_1, VOID, byteChannel, defaultTransformers$slambda$defaultTransformers$slambda$slambda_0(body, response, null));
                      invokeOnCompletion(this_0, defaultTransformers$slambda$defaultTransformers$slambda$lambda(responseJobHolder));
                      attachJob(byteChannel, get_job(response.j1e()));
                      attachWriterJob(body, this_0);
                      var channel = this_0.u23_1;
                      this.s8_1 = 3;
                      suspendResult = this.t49_1.z2h(new HttpResponseContainer(this.v49_1, channel), this);
                      if (suspendResult === get_COROUTINE_SUSPENDED()) {
                        return suspendResult;
                      }
                      continue $sm;
                    } else {
                      if (tmp0_subject.equals(getKClass(HttpStatusCode))) {
                        cancel_1(body);
                        this.s8_1 = 2;
                        suspendResult = this.t49_1.z2h(new HttpResponseContainer(this.v49_1, response.g40()), this);
                        if (suspendResult === get_COROUTINE_SUSPENDED()) {
                          return suspendResult;
                        }
                        continue $sm;
                      } else {
                        if (tmp0_subject.equals(getKClass(MultiPartData))) {
                          var tmp0 = this.t49_1.v2i_1.h3x().j2s().n2e('Content-Type');
                          var tmp$ret$0;
                          l$ret$1: do {
                            if (tmp0 == null) {
                              var message = 'No content type provided for multipart';
                              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                            } else {
                              tmp$ret$0 = tmp0;
                              break l$ret$1;
                            }
                          }
                           while (false);
                          var rawContentType = tmp$ret$0;
                          var contentType = ContentType$Companion$getInstance().zn(rawContentType);
                          if (!contentType.y2n(ContentType$MultiPart$getInstance().x2m_1)) {
                            var message_0 = 'Expected multipart/form-data, got ' + contentType.toString();
                            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
                          }
                          var tmp1_safe_receiver = this.t49_1.v2i_1.h3x().j2s().n2e('Content-Length');
                          var contentLength_0 = tmp1_safe_receiver == null ? null : toLong(tmp1_safe_receiver);
                          var body_0 = new CIOMultipartDataBase(this.t49_1.j1e(), body, rawContentType, contentLength_0);
                          var parsedResponse = new HttpResponseContainer(this.v49_1, body_0);
                          this.s8_1 = 1;
                          suspendResult = this.t49_1.z2h(parsedResponse, this);
                          if (suspendResult === get_COROUTINE_SUSPENDED()) {
                            return suspendResult;
                          }
                          continue $sm;
                        } else {
                          this.w49_1 = null;
                          this.s8_1 = 11;
                          continue $sm;
                        }
                      }
                    }
                  }
                }
              }
            }

          case 1:
            this.w49_1 = suspendResult;
            this.s8_1 = 11;
            continue $sm;
          case 2:
            this.w49_1 = suspendResult;
            this.s8_1 = 11;
            continue $sm;
          case 3:
            this.w49_1 = suspendResult;
            this.s8_1 = 11;
            continue $sm;
          case 4:
            var bytes = suspendResult;
            checkContentLength(contentLength(this.t49_1.v2i_1.h3x()), fromInt(bytes.length), this.t49_1.v2i_1.q3z().y3z());
            this.s8_1 = 5;
            suspendResult = this.t49_1.z2h(new HttpResponseContainer(this.v49_1, bytes), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.w49_1 = suspendResult;
            this.s8_1 = 11;
            continue $sm;
          case 6:
            var ARGUMENT = suspendResult;
            var ARGUMENT_0 = new HttpResponseContainer(this.v49_1, ARGUMENT);
            this.s8_1 = 7;
            suspendResult = this.t49_1.z2h(ARGUMENT_0, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            this.w49_1 = suspendResult;
            this.s8_1 = 11;
            continue $sm;
          case 8:
            var ARGUMENT_1 = suspendResult;
            var ARGUMENT_2 = readText(ARGUMENT_1);
            var ARGUMENT_3 = toInt(ARGUMENT_2);
            var ARGUMENT_4 = new HttpResponseContainer(this.v49_1, ARGUMENT_3);
            this.s8_1 = 9;
            suspendResult = this.t49_1.z2h(ARGUMENT_4, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 9:
            this.w49_1 = suspendResult;
            this.s8_1 = 11;
            continue $sm;
          case 10:
            this.w49_1 = suspendResult;
            this.s8_1 = 11;
            continue $sm;
          case 11:
            var result = this.w49_1;
            if (!(result == null)) {
              var this_1 = get_LOGGER_0();
              if (get_isTraceEnabled(this_1)) {
                this_1.u2j('Transformed with default transformers response body for ' + this.t49_1.v2i_1.q3z().z3z().toString() + ' to ' + toString(this.v49_1.m2j_1));
              }
            }

            return Unit$instance;
          case 12:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 12) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(defaultTransformers$slambda_1).w3x = function ($this$intercept, _destruct__k2r9zo, completion) {
    var i = new defaultTransformers$slambda_1(this.s49_1, completion);
    i.t49_1 = $this$intercept;
    i.u49_1 = _destruct__k2r9zo;
    return i;
  };
  function defaultTransformers$slambda_2($clientScope, resultContinuation) {
    var i = new defaultTransformers$slambda_1($clientScope, resultContinuation);
    return constructCallableReference(function ($this$intercept, _destruct__k2r9zo, $completion) {
      return i.v3x($this$intercept, _destruct__k2r9zo, $completion);
    }, 2);
  }
  var properties_initialized_DefaultTransform_kt_ossax9;
  function _init_properties_DefaultTransform_kt__20knxx() {
    var state = properties_initialized_DefaultTransform_kt_ossax9;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DefaultTransform_kt_ossax9 = 0;
    try {
      LOGGER_0 = KtorSimpleLogger('io.ktor.client.plugins.defaultTransformers');
    } catch ($p) {
      var reason = $p;
      properties_initialized_DefaultTransform_kt_ossax9 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_1() {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return LOGGER_1;
  }
  var LOGGER_1;
  function get_HttpCallValidator() {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return HttpCallValidator;
  }
  var HttpCallValidator;
  function get_ExpectSuccessAttributeKey() {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return ExpectSuccessAttributeKey;
  }
  var ExpectSuccessAttributeKey;
  function HttpCallValidatorConfig() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.d48_1 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableListOf' call
    this.e48_1 = ArrayList$ArrayList_init_$Create$();
    this.f48_1 = true;
  }
  protoOf(HttpCallValidatorConfig).g48 = function (block) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.d48_1.c1(block);
  };
  function ExceptionHandlerWrapper() {
  }
  function RequestExceptionHandlerWrapper() {
  }
  var RequestError$instance;
  function RequestError$RequestError$install$slambda($handler, resultContinuation) {
    this.f4a_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(RequestError$RequestError$install$slambda).a3x = function ($this$intercept, it, $completion) {
    return this.b3x($this$intercept, it, $completion).a9();
  };
  protoOf(RequestError$RequestError$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(RequestError$RequestError$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 5;
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.g4a_1.a2i(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.i4a_1 = suspendResult;
            this.t8_1 = 5;
            this.s8_1 = 4;
            continue $sm;
          case 2:
            this.t8_1 = 5;
            if (this.v8_1 instanceof Error) {
              var cause = this.v8_1;
              this.s8_1 = 3;
              suspendResult = this.f4a_1(HttpRequest(this.g4a_1.v2i_1), cause, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              throw this.v8_1;
            }

          case 3:
            var error = suspendResult;
            if (!(error == null))
              throw error;
            this.i4a_1 = Unit$instance;
            this.s8_1 = 4;
            continue $sm;
          case 4:
            this.t8_1 = 5;
            return Unit$instance;
          case 5:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 5) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(RequestError$RequestError$install$slambda).b3x = function ($this$intercept, it, completion) {
    var i = new RequestError$RequestError$install$slambda(this.f4a_1, completion);
    i.g4a_1 = $this$intercept;
    i.h4a_1 = it;
    return i;
  };
  function RequestError$RequestError$install$slambda_0($handler, resultContinuation) {
    var i = new RequestError$RequestError$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.a3x($this$intercept, it, $completion);
    }, 2);
  }
  function RequestError() {
  }
  protoOf(RequestError).j4a = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().j45_1;
    client.c3w_1.z2i(tmp, RequestError$RequestError$install$slambda_0(handler, null));
  };
  protoOf(RequestError).o45 = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.j4a(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  var ReceiveError$instance;
  function ReceiveError$ReceiveError$install$slambda($handler, resultContinuation) {
    this.s4a_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReceiveError$ReceiveError$install$slambda).v3x = function ($this$intercept, it, $completion) {
    return this.w3x($this$intercept, it, $completion).a9();
  };
  protoOf(ReceiveError$ReceiveError$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3x(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(ReceiveError$ReceiveError$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 5;
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.t4a_1.a2i(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.v4a_1 = suspendResult;
            this.t8_1 = 5;
            this.s8_1 = 4;
            continue $sm;
          case 2:
            this.t8_1 = 5;
            if (this.v8_1 instanceof Error) {
              var cause = this.v8_1;
              this.s8_1 = 3;
              suspendResult = this.s4a_1(this.t4a_1.v2i_1.q3z(), cause, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              throw this.v8_1;
            }

          case 3:
            var error = suspendResult;
            if (!(error == null))
              throw error;
            this.v4a_1 = Unit$instance;
            this.s8_1 = 4;
            continue $sm;
          case 4:
            this.t8_1 = 5;
            return Unit$instance;
          case 5:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 5) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ReceiveError$ReceiveError$install$slambda).w3x = function ($this$intercept, it, completion) {
    var i = new ReceiveError$ReceiveError$install$slambda(this.s4a_1, completion);
    i.t4a_1 = $this$intercept;
    i.u4a_1 = it;
    return i;
  };
  function ReceiveError$ReceiveError$install$slambda_0($handler, resultContinuation) {
    var i = new ReceiveError$ReceiveError$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.v3x($this$intercept, it, $completion);
    }, 2);
  }
  function ReceiveError() {
  }
  protoOf(ReceiveError).j4a = function (client, handler) {
    var BeforeReceive = new PipelinePhase('BeforeReceive');
    client.d3w_1.y2i(HttpResponsePipeline$Phases$getInstance().f3z_1, BeforeReceive);
    client.d3w_1.z2i(BeforeReceive, ReceiveError$ReceiveError$install$slambda_0(handler, null));
  };
  protoOf(ReceiveError).o45 = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.j4a(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function HttpRequest(builder) {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return new HttpRequest$1(builder);
  }
  function HttpResponseValidator(_this__u8e3s4, block) {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    _this__u8e3s4.p3z(get_HttpCallValidator(), block);
  }
  function HttpCallValidatorConfig$_init_$ref_m1o2g9() {
    return constructCallableReference(function () {
      return new HttpCallValidatorConfig();
    }, 0, 0, 24, '<init>');
  }
  function HttpCallValidator$lambda($this$createClientPlugin) {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    var responseValidators = reversed($this$createClientPlugin.i46_1.d48_1);
    var callExceptionHandlers = reversed($this$createClientPlugin.i46_1.e48_1);
    var expectSuccess = $this$createClientPlugin.i46_1.f48_1;
    $this$createClientPlugin.l46(SetupRequest$instance, HttpCallValidator$lambda$slambda_0(expectSuccess, null));
    $this$createClientPlugin.l46(Send$instance, HttpCallValidator$lambda$slambda_2(responseValidators, null));
    $this$createClientPlugin.l46(RequestError$instance, HttpCallValidator$lambda$slambda_4(callExceptionHandlers, null));
    $this$createClientPlugin.l46(ReceiveError$instance, HttpCallValidator$lambda$slambda_6(callExceptionHandlers, null));
    return Unit$instance;
  }
  function invoke$validateResponse(responseValidators, response, $completion) {
    return (new $invoke$validateResponseCOROUTINE$(responseValidators, response, $completion)).a9();
  }
  function invoke$processException(callExceptionHandlers, cause, request, $completion) {
    return (new $invoke$processExceptionCOROUTINE$(callExceptionHandlers, cause, request, $completion)).a9();
  }
  function HttpCallValidator$lambda$slambda$HttpCallValidator$lambda$slambda$lambda($expectSuccess) {
    return function () {
      return $expectSuccess;
    };
  }
  function HttpCallValidator$lambda$slambda($expectSuccess, resultContinuation) {
    this.b4c_1 = $expectSuccess;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda).d4c = function (request, $completion) {
    return this.e4c(request, $completion).a9();
  };
  protoOf(HttpCallValidator$lambda$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.d4c(tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        if (tmp === 0) {
          this.t8_1 = 1;
          var tmp_0 = get_ExpectSuccessAttributeKey();
          this.c4c_1.m3y_1.c2d(tmp_0, HttpCallValidator$lambda$slambda$HttpCallValidator$lambda$slambda$lambda(this.b4c_1));
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(HttpCallValidator$lambda$slambda).e4c = function (request, completion) {
    var i = new HttpCallValidator$lambda$slambda(this.b4c_1, completion);
    i.c4c_1 = request;
    return i;
  };
  function HttpCallValidator$lambda$slambda_0($expectSuccess, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda($expectSuccess, resultContinuation);
    return constructCallableReference(function (request, $completion) {
      return i.d4c(request, $completion);
    }, 1);
  }
  function HttpCallValidator$lambda$slambda_1($responseValidators, resultContinuation) {
    this.n4c_1 = $responseValidators;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda_1).r4c = function ($this$on, request, $completion) {
    return this.s4c($this$on, request, $completion).a9();
  };
  protoOf(HttpCallValidator$lambda$slambda_1).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.r4c(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda_1).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            this.s8_1 = 1;
            suspendResult = this.o4c_1.v4c(this.p4c_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.q4c_1 = suspendResult;
            this.s8_1 = 2;
            suspendResult = invoke$validateResponse(this.n4c_1, this.q4c_1.h3x(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return this.q4c_1;
          case 3:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpCallValidator$lambda$slambda_1).s4c = function ($this$on, request, completion) {
    var i = new HttpCallValidator$lambda$slambda_1(this.n4c_1, completion);
    i.o4c_1 = $this$on;
    i.p4c_1 = request;
    return i;
  };
  function HttpCallValidator$lambda$slambda_2($responseValidators, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda_1($responseValidators, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.r4c($this$on, request, $completion);
    }, 2);
  }
  function HttpCallValidator$lambda$slambda_3($callExceptionHandlers, resultContinuation) {
    this.e4d_1 = $callExceptionHandlers;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda_3).i4d = function (request, cause, $completion) {
    return this.j4d(request, cause, $completion).a9();
  };
  protoOf(HttpCallValidator$lambda$slambda_3).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = isInterface(tmp, HttpRequest_0) ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.i4d(tmp_0, tmp_1 instanceof Error ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda_3).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.h4d_1 = unwrapCancellationException(this.g4d_1);
            this.s8_1 = 1;
            suspendResult = invoke$processException(this.e4d_1, this.h4d_1, this.f4d_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return this.h4d_1;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpCallValidator$lambda$slambda_3).j4d = function (request, cause, completion) {
    var i = new HttpCallValidator$lambda$slambda_3(this.e4d_1, completion);
    i.f4d_1 = request;
    i.g4d_1 = cause;
    return i;
  };
  function HttpCallValidator$lambda$slambda_4($callExceptionHandlers, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda_3($callExceptionHandlers, resultContinuation);
    return constructCallableReference(function (request, cause, $completion) {
      return i.i4d(request, cause, $completion);
    }, 2);
  }
  function HttpCallValidator$lambda$slambda_5($callExceptionHandlers, resultContinuation) {
    this.s4d_1 = $callExceptionHandlers;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda_5).i4d = function (request, cause, $completion) {
    return this.j4d(request, cause, $completion).a9();
  };
  protoOf(HttpCallValidator$lambda$slambda_5).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = isInterface(tmp, HttpRequest_0) ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.i4d(tmp_0, tmp_1 instanceof Error ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda_5).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.v4d_1 = unwrapCancellationException(this.u4d_1);
            this.s8_1 = 1;
            suspendResult = invoke$processException(this.s4d_1, this.v4d_1, this.t4d_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return this.v4d_1;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpCallValidator$lambda$slambda_5).j4d = function (request, cause, completion) {
    var i = new HttpCallValidator$lambda$slambda_5(this.s4d_1, completion);
    i.t4d_1 = request;
    i.u4d_1 = cause;
    return i;
  };
  function HttpCallValidator$lambda$slambda_6($callExceptionHandlers, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda_5($callExceptionHandlers, resultContinuation);
    return constructCallableReference(function (request, cause, $completion) {
      return i.i4d(request, cause, $completion);
    }, 2);
  }
  function $invoke$validateResponseCOROUTINE$(responseValidators, response, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.e4b_1 = responseValidators;
    this.f4b_1 = response;
  }
  protoOf($invoke$validateResponseCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 4;
            var this_0 = get_LOGGER_1();
            if (get_isTraceEnabled(this_0)) {
              this_0.u2j('Validating response for request ' + this.f4b_1.x3z().q3z().z3z().toString());
            }

            this.g4b_1 = this.e4b_1.t();
            this.s8_1 = 1;
            continue $sm;
          case 1:
            if (!this.g4b_1.u()) {
              this.s8_1 = 3;
              continue $sm;
            }

            var element = this.g4b_1.v();
            this.s8_1 = 2;
            suspendResult = element(this.f4b_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.s8_1 = 1;
            continue $sm;
          case 3:
            return Unit$instance;
          case 4:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 4) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function $invoke$processExceptionCOROUTINE$(callExceptionHandlers, cause, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.p4b_1 = callExceptionHandlers;
    this.q4b_1 = cause;
    this.r4b_1 = request;
  }
  protoOf($invoke$processExceptionCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 6;
            var tmp0 = get_LOGGER_1();
            var cause = this.q4b_1;
            if (get_isTraceEnabled(tmp0)) {
              tmp0.v2j('Processing exception ' + toString(getKClassFromExpression(this.q4b_1)) + ' for request ' + this.r4b_1.z3z().toString(), cause);
            }

            this.s4b_1 = this.p4b_1.t();
            this.s8_1 = 1;
            continue $sm;
          case 1:
            if (!this.s4b_1.u()) {
              this.s8_1 = 5;
              continue $sm;
            }

            var element = this.s4b_1.v();
            if (element instanceof ExceptionHandlerWrapper) {
              this.s8_1 = 3;
              suspendResult = element.x4d_1(this.q4b_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              if (element instanceof RequestExceptionHandlerWrapper) {
                this.s8_1 = 2;
                suspendResult = element.w4d_1(this.q4b_1, this.r4b_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                noWhenBranchMatchedException();
              }
            }

            break;
          case 2:
            this.s8_1 = 4;
            continue $sm;
          case 3:
            this.s8_1 = 4;
            continue $sm;
          case 4:
            this.s8_1 = 1;
            continue $sm;
          case 5:
            return Unit$instance;
          case 6:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 6) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function HttpRequest$1($builder) {
    this.c4e_1 = $builder;
    this.y4d_1 = $builder.i3y_1;
    this.z4d_1 = $builder.h3y_1.c2o();
    this.a4e_1 = $builder.m3y_1;
    this.b4e_1 = $builder.j3y_1.c2o();
  }
  protoOf(HttpRequest$1).x3z = function () {
    // Inline function 'kotlin.error' call
    var message = 'Call is not initialized';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(HttpRequest$1).y3z = function () {
    return this.y4d_1;
  };
  protoOf(HttpRequest$1).z3z = function () {
    return this.z4d_1;
  };
  protoOf(HttpRequest$1).r3z = function () {
    return this.a4e_1;
  };
  protoOf(HttpRequest$1).j2s = function () {
    return this.b4e_1;
  };
  protoOf(HttpRequest$1).j33 = function () {
    var tmp = this.c4e_1.k3y_1;
    var tmp0_elvis_lhs = tmp instanceof OutgoingContent ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'Content was not transformed to OutgoingContent yet. Current body is ' + toString(this.c4e_1.k3y_1);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    return tmp_0;
  };
  var properties_initialized_HttpCallValidator_kt_xrx49w;
  function _init_properties_HttpCallValidator_kt__r6yh2y() {
    var state = properties_initialized_HttpCallValidator_kt_xrx49w;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpCallValidator_kt_xrx49w = 0;
    try {
      LOGGER_1 = KtorSimpleLogger('io.ktor.client.plugins.HttpCallValidator');
      var tmp = HttpCallValidatorConfig$_init_$ref_m1o2g9();
      HttpCallValidator = createClientPlugin_0('HttpResponseValidator', tmp, HttpCallValidator$lambda);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ExpectSuccessAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_0 = PrimitiveClasses$getInstance().rb();
      var tmp_1 = !(null == null) && typeof null === 'boolean';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_2;
      try {
        tmp_2 = createKType(PrimitiveClasses$getInstance().rb(), arrayOf([]), false);
      } catch ($p) {
        var tmp_3;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_3 = null;
        } else {
          throw $p;
        }
        tmp_2 = tmp_3;
      }
      var tmp$ret$2 = tmp_2;
      var tmp$ret$1 = new TypeInfo(tmp_0, tmp_1, tmp$ret$2);
      ExpectSuccessAttributeKey = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpCallValidator_kt_xrx49w = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_PLUGIN_INSTALLED_LIST() {
    _init_properties_HttpClientPlugin_kt__cypu1m();
    return PLUGIN_INSTALLED_LIST;
  }
  var PLUGIN_INSTALLED_LIST;
  function plugin(_this__u8e3s4, plugin) {
    _init_properties_HttpClientPlugin_kt__cypu1m();
    var tmp0_elvis_lhs = pluginOrNull(_this__u8e3s4, plugin);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Plugin ' + toString(plugin) + ' is not installed. Consider using `install(' + plugin.m1().toString() + ')` in client config first.');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function pluginOrNull(_this__u8e3s4, plugin) {
    _init_properties_HttpClientPlugin_kt__cypu1m();
    var tmp0_safe_receiver = _this__u8e3s4.g3w_1.x2c(get_PLUGIN_INSTALLED_LIST());
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x2c(plugin.m1());
  }
  var properties_initialized_HttpClientPlugin_kt_p98320;
  function _init_properties_HttpClientPlugin_kt__cypu1m() {
    var state = properties_initialized_HttpClientPlugin_kt_p98320;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClientPlugin_kt_p98320 = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ApplicationPluginRegistry';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(Attributes);
      var tmp_0 = !(null == null) && isInterface(null, Attributes);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(Attributes), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      PLUGIN_INSTALLED_LIST = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpClientPlugin_kt_p98320 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_2() {
    _init_properties_HttpPlainText_kt__iy89z1();
    return LOGGER_2;
  }
  var LOGGER_2;
  function get_HttpPlainText() {
    _init_properties_HttpPlainText_kt__iy89z1();
    return HttpPlainText;
  }
  var HttpPlainText;
  function HttpPlainTextConfig() {
    // Inline function 'kotlin.collections.mutableSetOf' call
    this.d4e_1 = LinkedHashSet$LinkedHashSet_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.e4e_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.f4e_1 = null;
    this.g4e_1 = Charsets$getInstance().s2b_1;
  }
  var RenderRequestHook$instance;
  function RenderRequestHook$RenderRequestHook$install$slambda($handler, resultContinuation) {
    this.p4e_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).a3x = function ($this$intercept, content, $completion) {
    return this.b3x($this$intercept, content, $completion).a9();
  };
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 4;
            this.s8_1 = 1;
            suspendResult = this.p4e_1(this.q4e_1.v2i_1, this.r4e_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var result = suspendResult;
            if (!(result == null)) {
              this.s8_1 = 2;
              suspendResult = this.q4e_1.z2h(result, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 3;
              continue $sm;
            }

          case 2:
            this.s8_1 = 3;
            continue $sm;
          case 3:
            return Unit$instance;
          case 4:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 4) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).b3x = function ($this$intercept, content, completion) {
    var i = new RenderRequestHook$RenderRequestHook$install$slambda(this.p4e_1, completion);
    i.q4e_1 = $this$intercept;
    i.r4e_1 = content;
    return i;
  };
  function RenderRequestHook$RenderRequestHook$install$slambda_0($handler, resultContinuation) {
    var i = new RenderRequestHook$RenderRequestHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.a3x($this$intercept, content, $completion);
    }, 2);
  }
  function RenderRequestHook() {
  }
  protoOf(RenderRequestHook).s4e = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().m45_1;
    client.c3w_1.z2i(tmp, RenderRequestHook$RenderRequestHook$install$slambda_0(handler, null));
  };
  protoOf(RenderRequestHook).o45 = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.s4e(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function HttpPlainTextConfig$_init_$ref_isjudo() {
    return constructCallableReference(function () {
      return new HttpPlainTextConfig();
    }, 0, 0, 25, '<init>');
  }
  function HttpPlainText$lambda($this$createClientPlugin) {
    _init_properties_HttpPlainText_kt__iy89z1();
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_0 = toList($this$createClientPlugin.i46_1.e4e_1);
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp = HttpPlainText$lambda$lambda;
    var tmp$ret$1 = new sam$kotlin_Comparator$0(tmp);
    var withQuality = sortedWith(this_0, tmp$ret$1);
    var responseCharsetFallback = $this$createClientPlugin.i46_1.g4e_1;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = $this$createClientPlugin.i46_1.d4e_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!$this$createClientPlugin.i46_1.e4e_1.r2(element)) {
        destination.c1(element);
      }
    }
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_0 = HttpPlainText$lambda$lambda_0;
    var tmp$ret$6 = new sam$kotlin_Comparator$0(tmp_0);
    var withoutQuality = sortedWith(destination, tmp$ret$6);
    var tmp_1;
    var tmp0_0 = $this$createClientPlugin.i46_1.d4e_1;
    var tmp$ret$7;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_2;
      if (isInterface(tmp0_0, Collection)) {
        tmp_2 = tmp0_0.r();
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp$ret$7 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = tmp0_0.t();
      while (_iterator__ex2g4s_0.u()) {
        var element_0 = _iterator__ex2g4s_0.v();
        if (!element_0.equals(Charsets$getInstance().s2b_1)) {
          tmp$ret$7 = true;
          break $l$block_0;
        }
      }
      tmp$ret$7 = false;
    }
    if (tmp$ret$7) {
      tmp_1 = true;
    } else {
      var tmp0_1 = $this$createClientPlugin.i46_1.e4e_1.u2();
      var tmp$ret$9;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_3;
        if (isInterface(tmp0_1, Collection)) {
          tmp_3 = tmp0_1.r();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$9 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_1 = tmp0_1.t();
        while (_iterator__ex2g4s_1.u()) {
          var element_1 = _iterator__ex2g4s_1.v();
          if (!element_1.equals(Charsets$getInstance().s2b_1)) {
            tmp$ret$9 = true;
            break $l$block_2;
          }
        }
        tmp$ret$9 = false;
      }
      tmp_1 = tmp$ret$9;
    }
    var hasRegisteredCharsets = tmp_1;
    var tmp_4;
    if (hasRegisteredCharsets) {
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_1 = StringBuilder$StringBuilder_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_2 = withoutQuality.t();
      while (_iterator__ex2g4s_2.u()) {
        var element_2 = _iterator__ex2g4s_2.v();
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(this_1) > 0) {
          this_1.q(',');
        }
        this_1.q(get_name(element_2));
      }
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_3 = withQuality.t();
      while (_iterator__ex2g4s_3.u()) {
        var element_3 = _iterator__ex2g4s_3.v();
        var charset = element_3.ig();
        var quality = element_3.jg();
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(this_1) > 0) {
          this_1.q(',');
        }
        // Inline function 'kotlin.check' call
        if (!(0.0 <= quality ? quality <= 1.0 : false)) {
          throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
        }
        // Inline function 'kotlin.math.roundToInt' call
        var this_2 = 100 * quality;
        var truncatedQuality = roundToInt(this_2) / 100.0;
        this_1.q(get_name(charset) + ';q=' + truncatedQuality);
      }
      tmp_4 = this_1.toString();
    } else {
      tmp_4 = null;
    }
    var acceptCharsetHeader = tmp_4;
    var tmp0_elvis_lhs = $this$createClientPlugin.i46_1.f4e_1;
    var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? firstOrNull(withoutQuality) : tmp0_elvis_lhs;
    var tmp_5;
    if (tmp1_elvis_lhs == null) {
      var tmp2_safe_receiver = firstOrNull(withQuality);
      tmp_5 = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.gg_1;
    } else {
      tmp_5 = tmp1_elvis_lhs;
    }
    var tmp3_elvis_lhs = tmp_5;
    var requestCharset = tmp3_elvis_lhs == null ? Charsets$getInstance().s2b_1 : tmp3_elvis_lhs;
    $this$createClientPlugin.l46(RenderRequestHook$instance, HttpPlainText$lambda$slambda_0(acceptCharsetHeader, requestCharset, null));
    $this$createClientPlugin.t4e(HttpPlainText$lambda$slambda_2(responseCharsetFallback, null));
    return Unit$instance;
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.u4e_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).ce = function (a, b) {
    return this.u4e_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.ce(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).l3 = function () {
    return this.u4e_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Comparator)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.l3(), other.l3());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode(this.l3());
  };
  function HttpPlainText$lambda$lambda(a, b) {
    _init_properties_HttpPlainText_kt__iy89z1();
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.hg_1;
    var tmp$ret$2 = a.hg_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function HttpPlainText$lambda$lambda_0(a, b) {
    _init_properties_HttpPlainText_kt__iy89z1();
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = get_name(a);
    var tmp$ret$2 = get_name(b);
    return compareValues(tmp, tmp$ret$2);
  }
  function invoke$wrapContent(requestCharset, request, content, requestContentType) {
    var contentType = requestContentType == null ? ContentType$Text$getInstance().e2n_1 : requestContentType;
    var tmp2_elvis_lhs = requestContentType == null ? null : charset(requestContentType);
    var charset_0 = tmp2_elvis_lhs == null ? requestCharset : tmp2_elvis_lhs;
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER_2();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$1 = 'Sending request body to ' + request.h3y_1.toString() + ' as text/plain with charset ' + charset_0.toString();
      this_0.u2j(tmp$ret$1);
    }
    return new TextContent(content, withCharset(contentType, charset_0));
  }
  function invoke$read(responseCharsetFallback, call, body) {
    var tmp0_elvis_lhs = charset_0(call.h3x());
    var actualCharset = tmp0_elvis_lhs == null ? responseCharsetFallback : tmp0_elvis_lhs;
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER_2();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$1 = 'Reading response body for ' + call.q3z().z3z().toString() + ' as String with charset ' + actualCharset.toString();
      this_0.u2j(tmp$ret$1);
    }
    return readText_0(body, actualCharset);
  }
  function invoke$addAcceptCharsetHeader(_this__u8e3s4, value) {
    if (value == null || !(_this__u8e3s4.j3y_1.n2e('Accept-Charset') == null))
      return Unit$instance;
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER_2();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$1 = 'Adding Accept-Charset=' + value + ' to ' + _this__u8e3s4.h3y_1.toString();
      this_0.u2j(tmp$ret$1);
    }
    _this__u8e3s4.j3y_1.n2f('Accept-Charset', value);
  }
  function HttpPlainText$lambda$slambda($acceptCharsetHeader, $requestCharset, resultContinuation) {
    this.d4f_1 = $acceptCharsetHeader;
    this.e4f_1 = $requestCharset;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpPlainText$lambda$slambda).h4f = function (request, content, $completion) {
    return this.i4f(request, content, $completion).a9();
  };
  protoOf(HttpPlainText$lambda$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.h4f(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpPlainText$lambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        if (tmp === 0) {
          this.t8_1 = 1;
          invoke$addAcceptCharsetHeader(this.f4f_1, this.d4f_1);
          if (!(typeof this.g4f_1 === 'string'))
            return null;
          var contentType_0 = contentType(this.f4f_1);
          if (!(contentType_0 == null) && !(contentType_0.v2n_1 === ContentType$Text$getInstance().e2n_1.v2n_1)) {
            return null;
          }
          return invoke$wrapContent(this.e4f_1, this.f4f_1, this.g4f_1, contentType_0);
        } else if (tmp === 1) {
          throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(HttpPlainText$lambda$slambda).i4f = function (request, content, completion) {
    var i = new HttpPlainText$lambda$slambda(this.d4f_1, this.e4f_1, completion);
    i.f4f_1 = request;
    i.g4f_1 = content;
    return i;
  };
  function HttpPlainText$lambda$slambda_0($acceptCharsetHeader, $requestCharset, resultContinuation) {
    var i = new HttpPlainText$lambda$slambda($acceptCharsetHeader, $requestCharset, resultContinuation);
    return constructCallableReference(function (request, content, $completion) {
      return i.h4f(request, content, $completion);
    }, 2);
  }
  function HttpPlainText$lambda$slambda_1($responseCharsetFallback, resultContinuation) {
    this.r4f_1 = $responseCharsetFallback;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpPlainText$lambda$slambda_1).w4f = function ($this$transformResponseBody, response, content, requestedType, $completion) {
    return this.x4f($this$transformResponseBody, response, content, requestedType, $completion).a9();
  };
  protoOf(HttpPlainText$lambda$slambda_1).y4f = function (p1, p2, p3, p4, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof TransformResponseBodyContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    var tmp_2 = tmp_1 instanceof HttpResponse ? tmp_1 : THROW_CCE();
    var tmp_3 = ensureNotNull(p3);
    var tmp_4 = isInterface(tmp_3, ByteReadChannel) ? tmp_3 : THROW_CCE();
    var tmp_5 = ensureNotNull(p4);
    return this.w4f(tmp_0, tmp_2, tmp_4, tmp_5 instanceof TypeInfo ? tmp_5 : THROW_CCE(), $completion);
  };
  protoOf(HttpPlainText$lambda$slambda_1).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            if (!this.v4f_1.m2j_1.equals(PrimitiveClasses$getInstance().zb()))
              return null;
            this.s8_1 = 1;
            suspendResult = readBuffer(this.u4f_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var bodyBytes = suspendResult;
            return invoke$read(this.r4f_1, this.t4f_1.x3z(), bodyBytes);
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpPlainText$lambda$slambda_1).x4f = function ($this$transformResponseBody, response, content, requestedType, completion) {
    var i = new HttpPlainText$lambda$slambda_1(this.r4f_1, completion);
    i.s4f_1 = $this$transformResponseBody;
    i.t4f_1 = response;
    i.u4f_1 = content;
    i.v4f_1 = requestedType;
    return i;
  };
  function HttpPlainText$lambda$slambda_2($responseCharsetFallback, resultContinuation) {
    var i = new HttpPlainText$lambda$slambda_1($responseCharsetFallback, resultContinuation);
    return constructCallableReference(function ($this$transformResponseBody, response, content, requestedType, $completion) {
      return i.w4f($this$transformResponseBody, response, content, requestedType, $completion);
    }, 4);
  }
  var properties_initialized_HttpPlainText_kt_2nx4ox;
  function _init_properties_HttpPlainText_kt__iy89z1() {
    var state = properties_initialized_HttpPlainText_kt_2nx4ox;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpPlainText_kt_2nx4ox = 0;
    try {
      LOGGER_2 = KtorSimpleLogger('io.ktor.client.plugins.HttpPlainText');
      var tmp = HttpPlainTextConfig$_init_$ref_isjudo();
      HttpPlainText = createClientPlugin_0('HttpPlainText', tmp, HttpPlainText$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpPlainText_kt_2nx4ox = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_ALLOWED_FOR_REDIRECT() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return ALLOWED_FOR_REDIRECT;
  }
  var ALLOWED_FOR_REDIRECT;
  function get_LOGGER_3() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return LOGGER_3;
  }
  var LOGGER_3;
  function get_HttpResponseRedirectEvent() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return HttpResponseRedirectEvent;
  }
  var HttpResponseRedirectEvent;
  function get_HttpRedirect() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return HttpRedirect;
  }
  var HttpRedirect;
  function HttpRedirectConfig() {
    this.z4f_1 = true;
    this.a4g_1 = false;
  }
  function isRedirect(_this__u8e3s4) {
    _init_properties_HttpRedirect_kt__ure7fo();
    var tmp0_subject = _this__u8e3s4.i2v_1;
    return tmp0_subject === HttpStatusCode$Companion$getInstance().q2t_1.i2v_1 || tmp0_subject === HttpStatusCode$Companion$getInstance().r2t_1.i2v_1 || (tmp0_subject === HttpStatusCode$Companion$getInstance().w2t_1.i2v_1 || (tmp0_subject === HttpStatusCode$Companion$getInstance().x2t_1.i2v_1 || tmp0_subject === HttpStatusCode$Companion$getInstance().s2t_1.i2v_1)) ? true : false;
  }
  function removeDotSegments(_this__u8e3s4) {
    _init_properties_HttpRedirect_kt__ure7fo();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp;
      if (isInterface(_this__u8e3s4, Collection)) {
        tmp = _this__u8e3s4.r();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = _this__u8e3s4.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (element === '.' || element === '..') {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0)
      return _this__u8e3s4;
    var segments = firstOrNull(_this__u8e3s4) === '' ? _this__u8e3s4 : plus_0(listOf_0(''), _this__u8e3s4);
    var output = ArrayList$ArrayList_init_$Create$_0(segments.e1());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_0 = segments.t();
    while (_iterator__ex2g4s_0.u()) {
      var item = _iterator__ex2g4s_0.v();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var isLast = checkIndexOverflow(_unary__edvuaz) === get_lastIndex(segments);
      switch (item) {
        case '.':
          if (isLast) {
            output.c1('');
          }

          break;
        case '..':
          if (output.e1() > 1) {
            output.z2(get_lastIndex(output));
          }

          if (isLast) {
            output.c1('');
          }

          break;
        default:
          output.c1(item);
          break;
      }
    }
    return output;
  }
  function HttpRedirectConfig$_init_$ref_rhym9t() {
    return constructCallableReference(function () {
      return new HttpRedirectConfig();
    }, 0, 0, 26, '<init>');
  }
  function HttpRedirect$lambda($this$createClientPlugin) {
    _init_properties_HttpRedirect_kt__ure7fo();
    var checkHttpMethod = $this$createClientPlugin.i46_1.z4f_1;
    var allowHttpsDowngrade = $this$createClientPlugin.i46_1.a4g_1;
    $this$createClientPlugin.l46(Send$instance, HttpRedirect$lambda$slambda_0(checkHttpMethod, allowHttpsDowngrade, $this$createClientPlugin, null));
    return Unit$instance;
  }
  function invoke$handleCall(_this__u8e3s4, context, origin, allowHttpsDowngrade, client, $completion) {
    return (new $invoke$handleCallCOROUTINE$(_this__u8e3s4, context, origin, allowHttpsDowngrade, client, $completion)).a9();
  }
  function HttpRedirect$lambda$slambda($checkHttpMethod, $allowHttpsDowngrade, $this_createClientPlugin, resultContinuation) {
    this.y4g_1 = $checkHttpMethod;
    this.z4g_1 = $allowHttpsDowngrade;
    this.a4h_1 = $this_createClientPlugin;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRedirect$lambda$slambda).r4c = function ($this$on, request, $completion) {
    return this.s4c($this$on, request, $completion).a9();
  };
  protoOf(HttpRedirect$lambda$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.r4c(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpRedirect$lambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            this.s8_1 = 1;
            suspendResult = this.b4h_1.v4c(this.c4h_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var origin = suspendResult;
            if (this.y4g_1 && !get_ALLOWED_FOR_REDIRECT().j2(origin.q3z().y3z())) {
              return origin;
            }

            this.s8_1 = 2;
            suspendResult = invoke$handleCall(this.b4h_1, this.c4h_1, origin, this.z4g_1, this.a4h_1.h46_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return suspendResult;
          case 3:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpRedirect$lambda$slambda).s4c = function ($this$on, request, completion) {
    var i = new HttpRedirect$lambda$slambda(this.y4g_1, this.z4g_1, this.a4h_1, completion);
    i.b4h_1 = $this$on;
    i.c4h_1 = request;
    return i;
  };
  function HttpRedirect$lambda$slambda_0($checkHttpMethod, $allowHttpsDowngrade, $this_createClientPlugin, resultContinuation) {
    var i = new HttpRedirect$lambda$slambda($checkHttpMethod, $allowHttpsDowngrade, $this_createClientPlugin, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.r4c($this$on, request, $completion);
    }, 2);
  }
  function $invoke$handleCallCOROUTINE$(_this__u8e3s4, context, origin, allowHttpsDowngrade, client, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.j4g_1 = _this__u8e3s4;
    this.k4g_1 = context;
    this.l4g_1 = origin;
    this.m4g_1 = allowHttpsDowngrade;
    this.n4g_1 = client;
  }
  protoOf($invoke$handleCallCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            this.o4g_1 = this.l4g_1;
            this.p4g_1 = this.k4g_1;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.s8_1 = 4;
              continue $sm;
            }

            var previousProtocol = this.o4g_1.q3z().z3z().n2w_1;
            var previousAuthority = get_authority(this.p4g_1.h3y_1);
            if (!isRedirect(this.o4g_1.h3x().g40()))
              return this.o4g_1;
            var location = this.o4g_1.h3x().j2s().n2e('Location');
            if (location == null) {
              get_LOGGER_3().s2j('Location header missing from redirect response ' + this.o4g_1.q3z().z3z().toString() + '; returning response as is');
              return this.o4g_1;
            }

            this.n4g_1.i3w_1.e3h(get_HttpResponseRedirectEvent(), this.o4g_1.h3x());
            var this_0 = get_LOGGER_3();
            if (get_isTraceEnabled(this_0)) {
              this_0.u2j('Received redirect response to ' + location + ' for request ' + this.o4g_1.q3z().z3z().toString());
            }

            var this_1 = new HttpRequestBuilder();
            this_1.b44(this.p4g_1);
            this_1.h3y_1.x2v_1.w2();
            takeFrom(this_1.h3y_1, location);
            var this_2 = substringBefore(substringBefore(location, Char$__init__impl__fq95zl(35)), Char$__init__impl__fq95zl(63));
            if (charSequenceLength(this_2) > 0) {
              this_1.h3y_1.v2v_1 = removeDotSegments(this_1.h3y_1.v2v_1);
            }

            if (!this.m4g_1 && isSecure(previousProtocol) && !isSecure(this_1.h3y_1.a2w())) {
              var this_3 = get_LOGGER_3();
              if (get_isTraceEnabled(this_3)) {
                this_3.u2j('Blocked redirect from ' + this.o4g_1.q3z().z3z().toString() + ' to ' + location + ' due to HTTPS downgrade');
              }
              return this.o4g_1;
            }

            if (!(previousAuthority === get_authority(this_1.h3y_1))) {
              this_1.j3y_1.r2f('Authorization');
              var this_4 = get_LOGGER_3();
              if (get_isTraceEnabled(this_4)) {
                this_4.u2j('Removing Authorization header for cross-authority redirect: ' + (previousAuthority + ' -> ' + this_1.h3y_1.k2x()));
              }
            }

            this.p4g_1 = this_1;
            this.s8_1 = 2;
            suspendResult = this.j4g_1.v4c(this.p4g_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.o4g_1 = suspendResult;
            this.s8_1 = 1;
            continue $sm;
          case 3:
            throw this.v8_1;
          case 4:
            return Unit$instance;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  var properties_initialized_HttpRedirect_kt_klj746;
  function _init_properties_HttpRedirect_kt__ure7fo() {
    var state = properties_initialized_HttpRedirect_kt_klj746;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRedirect_kt_klj746 = 0;
    try {
      ALLOWED_FOR_REDIRECT = setOf_0([HttpMethod$Companion$getInstance().k2s_1, HttpMethod$Companion$getInstance().p2s_1]);
      LOGGER_3 = KtorSimpleLogger('io.ktor.client.plugins.HttpRedirect');
      HttpResponseRedirectEvent = new EventDefinition();
      var tmp = HttpRedirectConfig$_init_$ref_rhym9t();
      HttpRedirect = createClientPlugin_0('HttpRedirect', tmp, HttpRedirect$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpRedirect_kt_klj746 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_4() {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    return LOGGER_4;
  }
  var LOGGER_4;
  function get_HttpRequestLifecycle() {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    return HttpRequestLifecycle;
  }
  var HttpRequestLifecycle;
  function PipelineContext$proceed$ref$$invokeCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l4h_1 = _this__u8e3s4;
  }
  protoOf(PipelineContext$proceed$ref$$invokeCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            var tmp0 = this.l4h_1.p4h_1;
            this.s8_1 = 1;
            suspendResult = tmp0.a2i(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function SetupRequestContext$install$slambda$PipelineContext$proceed$ref(p0) {
    KFunctionImpl.call(this, 9, 1, 27);
    this.p4h_1 = p0;
  }
  protoOf(SetupRequestContext$install$slambda$PipelineContext$proceed$ref).o29 = function ($completion) {
    return (new PipelineContext$proceed$ref$$invokeCOROUTINE$(this, $completion)).a9();
  };
  protoOf(SetupRequestContext$install$slambda$PipelineContext$proceed$ref).n9 = function ($completion) {
    return this.o29($completion);
  };
  function SetupRequestContext$install$slambda$PipelineContext$proceed$ref_0(p0) {
    var i = new SetupRequestContext$install$slambda$PipelineContext$proceed$ref(p0);
    return constructCallableReference(function ($completion) {
      return i.o29($completion);
    }, 0, 9, 27, VOID, [p0]);
  }
  var SetupRequestContext$instance;
  function SetupRequestContext$SetupRequestContext$install$slambda($handler, resultContinuation) {
    this.y4h_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).a3x = function ($this$intercept, it, $completion) {
    return this.b3x($this$intercept, it, $completion).a9();
  };
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.y4h_1(this.z4h_1.v2i_1, SetupRequestContext$install$slambda$PipelineContext$proceed$ref_0(this.z4h_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).b3x = function ($this$intercept, it, completion) {
    var i = new SetupRequestContext$SetupRequestContext$install$slambda(this.y4h_1, completion);
    i.z4h_1 = $this$intercept;
    i.a4i_1 = it;
    return i;
  };
  function SetupRequestContext$SetupRequestContext$install$slambda_0($handler, resultContinuation) {
    var i = new SetupRequestContext$SetupRequestContext$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.a3x($this$intercept, it, $completion);
    }, 2);
  }
  function SetupRequestContext() {
  }
  protoOf(SetupRequestContext).b4i = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().j45_1;
    client.c3w_1.z2i(tmp, SetupRequestContext$SetupRequestContext$install$slambda_0(handler, null));
  };
  protoOf(SetupRequestContext).o45 = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.b4i(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function attachToClientEngineJob(requestJob, clientEngineJob) {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    var handler = clientEngineJob.l1f(attachToClientEngineJob$lambda(requestJob));
    requestJob.l1f(attachToClientEngineJob$lambda_0(handler));
  }
  function HttpRequestLifecycle$lambda($this$createClientPlugin) {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    $this$createClientPlugin.l46(SetupRequestContext$instance, HttpRequestLifecycle$lambda$slambda_0($this$createClientPlugin, null));
    return Unit$instance;
  }
  function HttpRequestLifecycle$lambda$slambda($this_createClientPlugin, resultContinuation) {
    this.k4i_1 = $this_createClientPlugin;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestLifecycle$lambda$slambda).o4i = function (request, proceed, $completion) {
    return this.p4i(request, proceed, $completion).a9();
  };
  protoOf(HttpRequestLifecycle$lambda$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.o4i(tmp_0, isSuspendFunction(tmp_1, 0) ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpRequestLifecycle$lambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 6;
            this.n4i_1 = SupervisorJob(this.l4i_1.l3y_1);
            attachToClientEngineJob(this.n4i_1, ensureNotNull(this.k4i_1.h46_1.b3w_1.f9(Job$Key$instance)));
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.t8_1 = 4;
            this.t8_1 = 3;
            this.l4i_1.l3y_1 = this.n4i_1;
            this.s8_1 = 2;
            suspendResult = this.m4i_1(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.t8_1 = 6;
            this.s8_1 = 5;
            continue $sm;
          case 3:
            this.t8_1 = 4;
            if (this.v8_1 instanceof Error) {
              var cause = this.v8_1;
              this.n4i_1.k1l(cause);
              throw cause;
            } else {
              throw this.v8_1;
            }

          case 4:
            this.t8_1 = 6;
            var t = this.v8_1;
            this.n4i_1.l1l();
            throw t;
          case 5:
            this.t8_1 = 6;
            this.n4i_1.l1l();
            return Unit$instance;
          case 6:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 6) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpRequestLifecycle$lambda$slambda).p4i = function (request, proceed, completion) {
    var i = new HttpRequestLifecycle$lambda$slambda(this.k4i_1, completion);
    i.l4i_1 = request;
    i.m4i_1 = proceed;
    return i;
  };
  function HttpRequestLifecycle$lambda$slambda_0($this_createClientPlugin, resultContinuation) {
    var i = new HttpRequestLifecycle$lambda$slambda($this_createClientPlugin, resultContinuation);
    return constructCallableReference(function (request, proceed, $completion) {
      return i.o4i(request, proceed, $completion);
    }, 2);
  }
  function attachToClientEngineJob$lambda($requestJob) {
    return function (cause) {
      if (!(cause == null)) {
        // Inline function 'io.ktor.util.logging.trace' call
        var this_0 = get_LOGGER_4();
        if (get_isTraceEnabled(this_0)) {
          var tmp$ret$1 = 'Cancelling request because engine Job failed with error';
          this_0.v2j(tmp$ret$1, cause);
        }
        cancel_2($requestJob, 'Engine failed', cause);
      } else {
        get_LOGGER_4().u2j('Cancelling request because engine Job completed');
        $requestJob.l1l();
      }
      return Unit$instance;
    };
  }
  function attachToClientEngineJob$lambda_0($handler) {
    return function (it) {
      $handler.f1i();
      return Unit$instance;
    };
  }
  var properties_initialized_HttpRequestLifecycle_kt_3hmcrf;
  function _init_properties_HttpRequestLifecycle_kt__jgkmfx() {
    var state = properties_initialized_HttpRequestLifecycle_kt_3hmcrf;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRequestLifecycle_kt_3hmcrf = 0;
    try {
      LOGGER_4 = KtorSimpleLogger('io.ktor.client.plugins.HttpRequestLifecycle');
      HttpRequestLifecycle = createClientPlugin('RequestLifecycle', HttpRequestLifecycle$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpRequestLifecycle_kt_3hmcrf = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_5() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return LOGGER_5;
  }
  var LOGGER_5;
  function get_HttpRequestRetryEvent() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return HttpRequestRetryEvent;
  }
  var HttpRequestRetryEvent;
  var HttpRequestRetry;
  function get_MaxRetriesPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return MaxRetriesPerRequestAttributeKey;
  }
  var MaxRetriesPerRequestAttributeKey;
  function get_ShouldRetryPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return ShouldRetryPerRequestAttributeKey;
  }
  var ShouldRetryPerRequestAttributeKey;
  function get_ShouldRetryOnExceptionPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return ShouldRetryOnExceptionPerRequestAttributeKey;
  }
  var ShouldRetryOnExceptionPerRequestAttributeKey;
  function get_ModifyRequestPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return ModifyRequestPerRequestAttributeKey;
  }
  var ModifyRequestPerRequestAttributeKey;
  function get_RetryDelayPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return RetryDelayPerRequestAttributeKey;
  }
  var RetryDelayPerRequestAttributeKey;
  function HttpRetryEventData(request, retryCount, response, cause) {
    this.q4i_1 = request;
    this.r4i_1 = retryCount;
    this.s4i_1 = response;
    this.t4i_1 = cause;
  }
  function HttpRequestRetryConfig$randomMs($this, randomizationMs) {
    return equalsLong(randomizationMs, new Long(0, 0)) ? new Long(0, 0) : Random$Default$getInstance().bj(randomizationMs);
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).d4j = function (it, $completion) {
    return this.e4j(it, $completion).a9();
  };
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.d4j(tmp instanceof Long ? tmp : THROW_CCE(), $completion);
  };
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = delay(this.c4j_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).e4j = function (it, completion) {
    var i = new HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda(completion);
    i.c4j_1 = it;
    return i;
  };
  function HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda_0(resultContinuation) {
    var i = new HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda(resultContinuation);
    return constructCallableReference(function (it, $completion) {
      return i.d4j(it, $completion);
    }, 1);
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$modifyRequest$lambda(_this__u8e3s4, it) {
    return Unit$instance;
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnException$lambda($retryOnTimeout) {
    return function ($this$retryOnExceptionIf, _unused_var__etf5q3, cause) {
      var tmp;
      if (isTimeoutException(cause)) {
        tmp = $retryOnTimeout;
      } else {
        if (cause instanceof CancellationException) {
          tmp = false;
        } else {
          tmp = true;
        }
      }
      return tmp;
    };
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnServerErrors$lambda($this$retryIf, _unused_var__etf5q3, response) {
    // Inline function 'kotlin.let' call
    var it = response.g40().i2v_1;
    return 500 <= it ? it <= 599 : false;
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$delayMillis$lambda($respectRetryAfterHeader, $block) {
    return function (_this__u8e3s4, it) {
      var tmp;
      if ($respectRetryAfterHeader) {
        var tmp0_safe_receiver = _this__u8e3s4.g4j_1;
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.j2s();
        var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.n2e('Retry-After');
        var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : toLongOrNull(tmp2_safe_receiver);
        var tmp_0;
        if (tmp3_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.Long.times' call
          tmp_0 = multiply(tmp3_safe_receiver, fromInt(1000));
        }
        var retryAfter = tmp_0;
        var tmp0 = $block(_this__u8e3s4, it);
        // Inline function 'kotlin.comparisons.maxOf' call
        var b = retryAfter == null ? new Long(0, 0) : retryAfter;
        tmp = compare(tmp0, b) >= 0 ? tmp0 : b;
      } else {
        tmp = $block(_this__u8e3s4, it);
      }
      return tmp;
    };
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$exponentialDelay$lambda($base, $baseDelayMs, $maxDelayMs, this$0, $randomizationMs) {
    return function ($this$delayMillis, retry) {
      var tmp0 = $base;
      // Inline function 'kotlin.math.pow' call
      var n = retry - 1 | 0;
      var tmp$ret$0 = Math.pow(tmp0, n);
      var tmp0_0 = numberToLong(tmp$ret$0 * toNumber($baseDelayMs));
      // Inline function 'kotlin.comparisons.minOf' call
      var b = $maxDelayMs;
      var delay = compare(tmp0_0, b) <= 0 ? tmp0_0 : b;
      return add(delay, HttpRequestRetryConfig$randomMs(this$0, $randomizationMs));
    };
  }
  function HttpRequestRetryConfig() {
    this.l4j_1 = HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda_0(null);
    this.m4j_1 = HttpRequestRetryConfig$HttpRequestRetryConfig$modifyRequest$lambda;
    this.n4j_1 = 0;
    this.o4j(3);
    this.p4j();
  }
  protoOf(HttpRequestRetryConfig).q4j = function () {
    var tmp = this.i4j_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('shouldRetry');
    }
  };
  protoOf(HttpRequestRetryConfig).r4j = function () {
    var tmp = this.j4j_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('shouldRetryOnException');
    }
  };
  protoOf(HttpRequestRetryConfig).s4j = function () {
    var tmp = this.k4j_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('delayMillis');
    }
  };
  protoOf(HttpRequestRetryConfig).t4j = function (maxRetries, block) {
    if (!(maxRetries === -1))
      this.n4j_1 = maxRetries;
    this.i4j_1 = block;
  };
  protoOf(HttpRequestRetryConfig).u4j = function (maxRetries, block) {
    if (!(maxRetries === -1))
      this.n4j_1 = maxRetries;
    this.j4j_1 = block;
  };
  protoOf(HttpRequestRetryConfig).v4j = function (maxRetries, retryOnTimeout) {
    this.u4j(maxRetries, HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnException$lambda(retryOnTimeout));
  };
  protoOf(HttpRequestRetryConfig).w4j = function (maxRetries, retryOnTimeout, $super) {
    maxRetries = maxRetries === VOID ? -1 : maxRetries;
    retryOnTimeout = retryOnTimeout === VOID ? false : retryOnTimeout;
    var tmp;
    if ($super === VOID) {
      this.v4j(maxRetries, retryOnTimeout);
      tmp = Unit$instance;
    } else {
      tmp = $super.v4j.call(this, maxRetries, retryOnTimeout);
    }
    return tmp;
  };
  protoOf(HttpRequestRetryConfig).x4j = function (maxRetries) {
    this.t4j(maxRetries, HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnServerErrors$lambda);
  };
  protoOf(HttpRequestRetryConfig).o4j = function (maxRetries) {
    this.x4j(maxRetries);
    this.w4j(maxRetries);
  };
  protoOf(HttpRequestRetryConfig).y4j = function (respectRetryAfterHeader, block) {
    this.k4j_1 = HttpRequestRetryConfig$HttpRequestRetryConfig$delayMillis$lambda(respectRetryAfterHeader, block);
  };
  protoOf(HttpRequestRetryConfig).z4j = function (base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader) {
    // Inline function 'kotlin.check' call
    if (!(base > 0)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    // Inline function 'kotlin.check' call
    if (!(compare(baseDelayMs, new Long(0, 0)) > 0)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    // Inline function 'kotlin.check' call
    if (!(compare(maxDelayMs, new Long(0, 0)) > 0)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    // Inline function 'kotlin.check' call
    if (!(compare(randomizationMs, new Long(0, 0)) >= 0)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    this.y4j(respectRetryAfterHeader, HttpRequestRetryConfig$HttpRequestRetryConfig$exponentialDelay$lambda(base, baseDelayMs, maxDelayMs, this, randomizationMs));
  };
  protoOf(HttpRequestRetryConfig).p4j = function (base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader, $super) {
    base = base === VOID ? 2.0 : base;
    baseDelayMs = baseDelayMs === VOID ? new Long(1000, 0) : baseDelayMs;
    maxDelayMs = maxDelayMs === VOID ? new Long(60000, 0) : maxDelayMs;
    randomizationMs = randomizationMs === VOID ? new Long(1000, 0) : randomizationMs;
    respectRetryAfterHeader = respectRetryAfterHeader === VOID ? true : respectRetryAfterHeader;
    var tmp;
    if ($super === VOID) {
      this.z4j(base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader);
      tmp = Unit$instance;
    } else {
      tmp = $super.z4j.call(this, base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader);
    }
    return tmp;
  };
  function HttpRetryShouldRetryContext(retryCount) {
    this.a4k_1 = retryCount;
  }
  function HttpRetryDelayContext(request, response, cause) {
    this.f4j_1 = request;
    this.g4j_1 = response;
    this.h4j_1 = cause;
  }
  function HttpRetryModifyRequestContext(request, response, cause, retryCount) {
    this.b4k_1 = request;
    this.c4k_1 = response;
    this.d4k_1 = cause;
    this.e4k_1 = retryCount;
  }
  function throwOnInvalidResponseBody(_this__u8e3s4, $completion) {
    return (new $throwOnInvalidResponseBodyCOROUTINE$(_this__u8e3s4, $completion)).a9();
  }
  function isTimeoutException(_this__u8e3s4) {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    var exception = unwrapCancellationException(_this__u8e3s4);
    var tmp;
    var tmp_0;
    if (exception instanceof HttpRequestTimeoutException) {
      tmp_0 = true;
    } else {
      tmp_0 = exception instanceof ConnectTimeoutException;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = exception instanceof SocketTimeoutException;
    }
    return tmp;
  }
  function HttpRequestRetryConfig$_init_$ref_mqbboi() {
    return constructCallableReference(function () {
      return new HttpRequestRetryConfig();
    }, 0, 0, 28, '<init>');
  }
  function HttpRequestRetry$lambda($this$createClientPlugin) {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    var shouldRetry = $this$createClientPlugin.i46_1.q4j();
    var shouldRetryOnException = $this$createClientPlugin.i46_1.r4j();
    var delayMillis = $this$createClientPlugin.i46_1.s4j();
    var delay = $this$createClientPlugin.i46_1.l4j_1;
    var maxRetries = $this$createClientPlugin.i46_1.n4j_1;
    var modifyRequest = $this$createClientPlugin.i46_1.m4j_1;
    $this$createClientPlugin.r4k(HttpRequestRetry$lambda$slambda_0(maxRetries, null));
    $this$createClientPlugin.l46(Send$instance, HttpRequestRetry$lambda$slambda_2(shouldRetry, shouldRetryOnException, maxRetries, delayMillis, modifyRequest, $this$createClientPlugin, delay, null));
    return Unit$instance;
  }
  function HttpRequestRetry$lambda$prepareRequest$lambda($subRequest) {
    return function (cause) {
      var tmp = $subRequest.l3y_1;
      var subRequestJob = isInterface(tmp, CompletableJob) ? tmp : THROW_CCE();
      if (cause == null) {
        subRequestJob.l1l();
      } else {
        subRequestJob.k1l(cause);
      }
      return Unit$instance;
    };
  }
  function invoke$shouldRetry(retryCount, maxRetries, shouldRetry, call) {
    return retryCount < maxRetries && shouldRetry(new HttpRetryShouldRetryContext(retryCount + 1 | 0), call.q3z(), call.h3x());
  }
  function invoke$shouldRetryOnException(retryCount, maxRetries, shouldRetry, subRequest, cause) {
    return retryCount < maxRetries && shouldRetry(new HttpRetryShouldRetryContext(retryCount + 1 | 0), subRequest, cause);
  }
  function invoke$prepareRequest(request) {
    var subRequest = (new HttpRequestBuilder()).s4k(request);
    request.l3y_1.l1f(HttpRequestRetry$lambda$prepareRequest$lambda(subRequest));
    return subRequest;
  }
  function HttpRequestRetry$lambda$slambda($maxRetries, resultContinuation) {
    this.b4l_1 = $maxRetries;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestRetry$lambda$slambda).f4l = function ($this$onRequest, request, _unused_var__etf5q3, $completion) {
    return this.g4l($this$onRequest, request, _unused_var__etf5q3, $completion).a9();
  };
  protoOf(HttpRequestRetry$lambda$slambda).h4l = function (p1, p2, p3, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof OnRequestContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    var tmp_2 = tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE();
    var tmp_3 = ensureNotNull(p3);
    return this.f4l(tmp_0, tmp_2, tmp_3, $completion);
  };
  protoOf(HttpRequestRetry$lambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        if (tmp === 0) {
          this.t8_1 = 1;
          var tmp0_elvis_lhs = this.d4l_1.m3y_1.x2c(get_MaxRetriesPerRequestAttributeKey());
          var maxRetriesValue = tmp0_elvis_lhs == null ? this.b4l_1 : tmp0_elvis_lhs;
          this.d4l_1.m3y_1.z2c(get_MaxRetriesPerRequestAttributeKey(), maxRetriesValue);
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(HttpRequestRetry$lambda$slambda).g4l = function ($this$onRequest, request, _unused_var__etf5q3, completion) {
    var i = new HttpRequestRetry$lambda$slambda(this.b4l_1, completion);
    i.c4l_1 = $this$onRequest;
    i.d4l_1 = request;
    i.e4l_1 = _unused_var__etf5q3;
    return i;
  };
  function HttpRequestRetry$lambda$slambda_0($maxRetries, resultContinuation) {
    var i = new HttpRequestRetry$lambda$slambda($maxRetries, resultContinuation);
    return constructCallableReference(function ($this$onRequest, request, _unused_var__etf5q3, $completion) {
      return i.f4l($this$onRequest, request, _unused_var__etf5q3, $completion);
    }, 3);
  }
  function HttpRequestRetry$lambda$slambda_1($shouldRetry, $shouldRetryOnException, $maxRetries, $delayMillis, $modifyRequest, $this_createClientPlugin, $delay, resultContinuation) {
    this.q4l_1 = $shouldRetry;
    this.r4l_1 = $shouldRetryOnException;
    this.s4l_1 = $maxRetries;
    this.t4l_1 = $delayMillis;
    this.u4l_1 = $modifyRequest;
    this.v4l_1 = $this_createClientPlugin;
    this.w4l_1 = $delay;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestRetry$lambda$slambda_1).r4c = function ($this$on, request, $completion) {
    return this.s4c($this$on, request, $completion).a9();
  };
  protoOf(HttpRequestRetry$lambda$slambda_1).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.r4c(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpRequestRetry$lambda$slambda_1).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 8;
            this.a4m_1 = 0;
            var tmp0_elvis_lhs = this.y4l_1.m3y_1.x2c(get_ShouldRetryPerRequestAttributeKey());
            this.h4m_1 = tmp0_elvis_lhs == null ? this.q4l_1 : tmp0_elvis_lhs;
            var tmp1_elvis_lhs = this.y4l_1.m3y_1.x2c(get_ShouldRetryOnExceptionPerRequestAttributeKey());
            this.f4m_1 = tmp1_elvis_lhs == null ? this.r4l_1 : tmp1_elvis_lhs;
            var tmp2_elvis_lhs = this.y4l_1.m3y_1.x2c(get_MaxRetriesPerRequestAttributeKey());
            this.g4m_1 = tmp2_elvis_lhs == null ? this.s4l_1 : tmp2_elvis_lhs;
            var tmp3_elvis_lhs = this.y4l_1.m3y_1.x2c(get_RetryDelayPerRequestAttributeKey());
            this.b4m_1 = tmp3_elvis_lhs == null ? this.t4l_1 : tmp3_elvis_lhs;
            var tmp4_elvis_lhs = this.y4l_1.m3y_1.x2c(get_ModifyRequestPerRequestAttributeKey());
            this.i4m_1 = tmp4_elvis_lhs == null ? this.u4l_1 : tmp4_elvis_lhs;
            this.c4m_1 = null;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.s8_1 = 9;
              continue $sm;
            }

            this.e4m_1 = invoke$prepareRequest(this.y4l_1);
            this.t8_1 = 5;
            if (!(this.c4m_1 == null)) {
              var modifyRequestContext = new HttpRetryModifyRequestContext(this.y4l_1, this.c4m_1.s4i_1, this.c4m_1.t4i_1, this.c4m_1.r4i_1);
              this.i4m_1(modifyRequestContext, this.e4m_1);
            }

            this.s8_1 = 2;
            suspendResult = this.x4l_1.v4c(this.e4m_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.z4l_1 = suspendResult;
            if (!invoke$shouldRetry(this.a4m_1, this.g4m_1, this.h4m_1, this.z4l_1)) {
              this.s8_1 = 4;
              suspendResult = throwOnInvalidResponseBody(this.z4l_1.h3x(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 3;
              continue $sm;
            }

          case 3:
            this.a4m_1 = this.a4m_1 + 1 | 0;
            this.d4m_1 = new HttpRetryEventData(this.e4m_1, this.a4m_1, this.z4l_1.h3x(), null);
            this.t8_1 = 8;
            this.s8_1 = 6;
            continue $sm;
          case 4:
            this.t8_1 = 8;
            this.s8_1 = 9;
            continue $sm;
          case 5:
            this.t8_1 = 8;
            if (this.v8_1 instanceof Error) {
              var cause = this.v8_1;
              if (!invoke$shouldRetryOnException(this.a4m_1, this.g4m_1, this.f4m_1, this.e4m_1, cause)) {
                throw cause;
              }
              this.a4m_1 = this.a4m_1 + 1 | 0;
              this.d4m_1 = new HttpRetryEventData(this.e4m_1, this.a4m_1, null, cause);
              this.s8_1 = 6;
              continue $sm;
            } else {
              throw this.v8_1;
            }

          case 6:
            this.t8_1 = 8;
            var retryData = this.d4m_1;
            this.c4m_1 = retryData;
            this.v4l_1.h46_1.i3w_1.e3h(get_HttpRequestRetryEvent(), this.c4m_1);
            var delayContext = new HttpRetryDelayContext(this.c4m_1.q4i_1, this.c4m_1.s4i_1, this.c4m_1.t4i_1);
            this.s8_1 = 7;
            suspendResult = this.w4l_1(this.b4m_1(delayContext, this.a4m_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            var this_0 = get_LOGGER_5();
            if (get_isTraceEnabled(this_0)) {
              this_0.u2j('Retrying request ' + this.y4l_1.h3y_1.toString() + ' attempt: ' + this.a4m_1);
            }

            this.s8_1 = 1;
            continue $sm;
          case 8:
            throw this.v8_1;
          case 9:
            return this.z4l_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 8) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpRequestRetry$lambda$slambda_1).s4c = function ($this$on, request, completion) {
    var i = new HttpRequestRetry$lambda$slambda_1(this.q4l_1, this.r4l_1, this.s4l_1, this.t4l_1, this.u4l_1, this.v4l_1, this.w4l_1, completion);
    i.x4l_1 = $this$on;
    i.y4l_1 = request;
    return i;
  };
  function HttpRequestRetry$lambda$slambda_2($shouldRetry, $shouldRetryOnException, $maxRetries, $delayMillis, $modifyRequest, $this_createClientPlugin, $delay, resultContinuation) {
    var i = new HttpRequestRetry$lambda$slambda_1($shouldRetry, $shouldRetryOnException, $maxRetries, $delayMillis, $modifyRequest, $this_createClientPlugin, $delay, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.r4c($this$on, request, $completion);
    }, 2);
  }
  function $throwOnInvalidResponseBodyCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.n4k_1 = _this__u8e3s4;
  }
  protoOf($throwOnInvalidResponseBodyCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 6;
            if (get_isSaved(this.n4k_1)) {
              this.o4k_1 = this.n4k_1.f40();
              this.s8_1 = 1;
              continue $sm;
            } else {
              this.p4k_1 = false;
              this.s8_1 = 4;
              continue $sm;
            }

          case 1:
            this.t8_1 = 5;
            this.s8_1 = 2;
            suspendResult = this.o4k_1.a22(VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.q4k_1 = suspendResult;
            this.t8_1 = 6;
            this.s8_1 = 3;
            continue $sm;
          case 3:
            var tmp_0 = this.q4k_1;
            this.t8_1 = 6;
            var this_0 = this.o4k_1;
            var tmp_1;
            try {
              cancel_1(this_0);
              tmp_1 = Result$__init__impl__6qmjmw(Unit$instance);
            } catch ($p) {
              var tmp_2;
              if ($p instanceof Error) {
                var e = $p;
                tmp_2 = Result$__init__impl__6qmjmw(createFailure(e));
              } else {
                throw $p;
              }
              tmp_1 = tmp_2;
            }

            var this_1 = tmp_1;
            var tmp0_safe_receiver = Result$exceptionOrNull_impl_zaq091(this_1);
            if (tmp0_safe_receiver == null)
              null;
            else {
              get_LOGGER_5().t2j('Failed to close response body channel', tmp0_safe_receiver);
            }

            this.p4k_1 = tmp_0;
            this.s8_1 = 4;
            continue $sm;
          case 4:
            return this.p4k_1;
          case 5:
            this.t8_1 = 6;
            var t = this.v8_1;
            var this_2 = this.o4k_1;
            var tmp_3;
            try {
              cancel_1(this_2);
              tmp_3 = Result$__init__impl__6qmjmw(Unit$instance);
            } catch ($p_0) {
              var tmp_4;
              if ($p_0 instanceof Error) {
                var e_0 = $p_0;
                tmp_4 = Result$__init__impl__6qmjmw(createFailure(e_0));
              } else {
                throw $p_0;
              }
              tmp_3 = tmp_4;
            }

            var this_3 = tmp_3;
            var tmp0_safe_receiver_0 = Result$exceptionOrNull_impl_zaq091(this_3);
            if (tmp0_safe_receiver_0 == null)
              null;
            else {
              get_LOGGER_5().t2j('Failed to close response body channel', tmp0_safe_receiver_0);
            }

            throw t;
          case 6:
            throw this.v8_1;
        }
      } catch ($p_1) {
        var e_1 = $p_1;
        if (this.t8_1 === 6) {
          throw e_1;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e_1;
        }
      }
     while (true);
  };
  var properties_initialized_HttpRequestRetry_kt_jcpv6l;
  function _init_properties_HttpRequestRetry_kt__h4xjtt() {
    var state = properties_initialized_HttpRequestRetry_kt_jcpv6l;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRequestRetry_kt_jcpv6l = 0;
    try {
      LOGGER_5 = KtorSimpleLogger('io.ktor.client.plugins.HttpRequestRetry');
      HttpRequestRetryEvent = new EventDefinition();
      var tmp = HttpRequestRetryConfig$_init_$ref_mqbboi();
      HttpRequestRetry = createClientPlugin_0('RetryFeature', tmp, HttpRequestRetry$lambda);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'MaxRetriesPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_0 = PrimitiveClasses$getInstance().ub();
      var tmp_1 = !(null == null) && typeof null === 'number';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_2;
      try {
        tmp_2 = createKType(PrimitiveClasses$getInstance().ub(), arrayOf([]), false);
      } catch ($p) {
        var tmp_3;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_3 = null;
        } else {
          throw $p;
        }
        tmp_2 = tmp_3;
      }
      var tmp$ret$2 = tmp_2;
      var tmp$ret$1 = new TypeInfo(tmp_0, tmp_1, tmp$ret$2);
      MaxRetriesPerRequestAttributeKey = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'ShouldRetryPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_4 = PrimitiveClasses$getInstance().functionClass(3);
      var tmp_5 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_6;
      try {
        tmp_6 = createKType(PrimitiveClasses$getInstance().functionClass(3), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryShouldRetryContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpRequest_0), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpResponse), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().rb(), arrayOf([]), false))]), false);
      } catch ($p_0) {
        var tmp_7;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_7 = null;
        } else {
          throw $p_0;
        }
        tmp_6 = tmp_7;
      }
      var tmp$ret$2_0 = tmp_6;
      var tmp$ret$1_0 = new TypeInfo(tmp_4, tmp_5, tmp$ret$2_0);
      ShouldRetryPerRequestAttributeKey = new AttributeKey(name_0, tmp$ret$1_0);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_1 = 'ShouldRetryOnExceptionPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_8 = PrimitiveClasses$getInstance().functionClass(3);
      var tmp_9 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_10;
      try {
        tmp_10 = createKType(PrimitiveClasses$getInstance().functionClass(3), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryShouldRetryContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpRequestBuilder), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().ac(), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().rb(), arrayOf([]), false))]), false);
      } catch ($p_1) {
        var tmp_11;
        if ($p_1 instanceof Error) {
          var _unused_var__etf5q3_1 = $p_1;
          tmp_11 = null;
        } else {
          throw $p_1;
        }
        tmp_10 = tmp_11;
      }
      var tmp$ret$2_1 = tmp_10;
      var tmp$ret$1_1 = new TypeInfo(tmp_8, tmp_9, tmp$ret$2_1);
      ShouldRetryOnExceptionPerRequestAttributeKey = new AttributeKey(name_1, tmp$ret$1_1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_2 = 'ModifyRequestPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_12 = PrimitiveClasses$getInstance().functionClass(2);
      var tmp_13 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_14;
      try {
        tmp_14 = createKType(PrimitiveClasses$getInstance().functionClass(2), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryModifyRequestContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpRequestBuilder), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(Unit), arrayOf([]), false))]), false);
      } catch ($p_2) {
        var tmp_15;
        if ($p_2 instanceof Error) {
          var _unused_var__etf5q3_2 = $p_2;
          tmp_15 = null;
        } else {
          throw $p_2;
        }
        tmp_14 = tmp_15;
      }
      var tmp$ret$2_2 = tmp_14;
      var tmp$ret$1_2 = new TypeInfo(tmp_12, tmp_13, tmp$ret$2_2);
      ModifyRequestPerRequestAttributeKey = new AttributeKey(name_2, tmp$ret$1_2);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_3 = 'RetryDelayPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_16 = PrimitiveClasses$getInstance().functionClass(2);
      var tmp_17 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_18;
      try {
        tmp_18 = createKType(PrimitiveClasses$getInstance().functionClass(2), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryDelayContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().ub(), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().vb(), arrayOf([]), false))]), false);
      } catch ($p_3) {
        var tmp_19;
        if ($p_3 instanceof Error) {
          var _unused_var__etf5q3_3 = $p_3;
          tmp_19 = null;
        } else {
          throw $p_3;
        }
        tmp_18 = tmp_19;
      }
      var tmp$ret$2_3 = tmp_18;
      var tmp$ret$1_3 = new TypeInfo(tmp_16, tmp_17, tmp$ret$2_3);
      RetryDelayPerRequestAttributeKey = new AttributeKey(name_3, tmp$ret$1_3);
    } catch ($p_4) {
      var reason = $p_4;
      properties_initialized_HttpRequestRetry_kt_jcpv6l = 2;
      staticInitializationFailure(reason);
    }
  }
  function Sender() {
  }
  var HttpSend$Plugin$instance;
  function HttpSend$Plugin$getInstance() {
    HttpSend$static_init();
    return HttpSend$Plugin$instance;
  }
  function HttpSend$Plugin$HttpSend$Plugin$install$slambda($plugin, $scope, resultContinuation) {
    this.s4m_1 = $plugin;
    this.t4m_1 = $scope;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).a3x = function ($this$intercept, content, $completion) {
    return this.b3x($this$intercept, content, $completion).a9();
  };
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            if (!(this.v4m_1 instanceof OutgoingContent)) {
              var message = trimMargin('\n|Fail to prepare request body for sending. \n|The body type is: ' + toString(getKClassFromExpression(this.v4m_1)) + ', with Content-Type: ' + toString_0(contentType(this.u4m_1.v2i_1)) + '.\n|\n|If you expect serialized body, please check that you have installed the corresponding plugin(like `ContentNegotiation`) and set `Content-Type` header.');
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }

            var tmp0 = this.u4m_1.v2i_1;
            var body = this.v4m_1;
            if (body == null) {
              tmp0.k3y_1 = NullBody$instance;
              var tmp_0 = getKClass(OutgoingContent);
              var tmp_1 = null instanceof OutgoingContent;
              var tmp_2;
              try {
                tmp_2 = createKType(getKClass(OutgoingContent), arrayOf([]), false);
              } catch ($p) {
                var tmp_3;
                if ($p instanceof Error) {
                  var _unused_var__etf5q3 = $p;
                  tmp_3 = null;
                } else {
                  throw $p;
                }
                tmp_2 = tmp_3;
              }
              tmp0.c44(new TypeInfo(tmp_0, tmp_1, tmp_2));
            } else {
              if (body instanceof OutgoingContent) {
                tmp0.k3y_1 = body;
                tmp0.c44(null);
              } else {
                tmp0.k3y_1 = body;
                var tmp_4 = getKClass(OutgoingContent);
                var tmp_5 = null instanceof OutgoingContent;
                var tmp_6;
                try {
                  tmp_6 = createKType(getKClass(OutgoingContent), arrayOf([]), false);
                } catch ($p_0) {
                  var tmp_7;
                  if ($p_0 instanceof Error) {
                    var _unused_var__etf5q3_0 = $p_0;
                    tmp_7 = null;
                  } else {
                    throw $p_0;
                  }
                  tmp_6 = tmp_7;
                }
                tmp0.c44(new TypeInfo(tmp_4, tmp_5, tmp_6));
              }
            }

            var maxRetries = this.u4m_1.v2i_1.m3y_1.x2c(get_MaxRetriesPerRequestAttributeKey());
            var tmp_8;
            if (!(maxRetries == null) && maxRetries >= this.s4m_1.w4m_1) {
              var tmp_9;
              if (maxRetries < 2147483647) {
                tmp_9 = maxRetries + 1 | 0;
              } else {
                tmp_9 = maxRetries;
              }
              tmp_8 = tmp_9;
            } else {
              tmp_8 = this.s4m_1.w4m_1;
            }

            var maxSendCount = tmp_8;
            var realSender = new HttpSend$DefaultSender(maxSendCount, this.t4m_1);
            var interceptedSender = realSender;
            var _iterator__ex2g4s = reversed(this.s4m_1.x4m_1).t();
            while (_iterator__ex2g4s.u()) {
              var interceptor = _iterator__ex2g4s.v();
              interceptedSender = new HttpSend$InterceptedSender(interceptor, interceptedSender);
            }

            this.s8_1 = 1;
            suspendResult = interceptedSender.j4m(this.u4m_1.v2i_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var call = suspendResult;
            this.s8_1 = 2;
            suspendResult = this.u4m_1.z2h(call, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.v8_1;
        }
      } catch ($p_1) {
        var e = $p_1;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).b3x = function ($this$intercept, content, completion) {
    var i = new HttpSend$Plugin$HttpSend$Plugin$install$slambda(this.s4m_1, this.t4m_1, completion);
    i.u4m_1 = $this$intercept;
    i.v4m_1 = content;
    return i;
  };
  function HttpSend$Plugin$HttpSend$Plugin$install$slambda_0($plugin, $scope, resultContinuation) {
    var i = new HttpSend$Plugin$HttpSend$Plugin$install$slambda($plugin, $scope, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.a3x($this$intercept, content, $completion);
    }, 2);
  }
  function HttpSend$DefaultSender$$executeCOROUTINE$(_this__u8e3s4, requestBuilder, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g4n_1 = _this__u8e3s4;
    this.h4n_1 = requestBuilder;
  }
  protoOf(HttpSend$DefaultSender$$executeCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            var tmp0_safe_receiver = this.g4n_1.l4n_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              cancel(tmp0_safe_receiver);
            }

            if (this.g4n_1.k4n_1 >= this.g4n_1.i4n_1) {
              throw new SendCountExceedException('Max send count ' + this.g4n_1.i4n_1 + ' exceeded. Consider increasing the property ' + 'maxSendCount if more is required.');
            }

            var _unary__edvuaz = this.g4n_1.k4n_1;
            this.g4n_1.k4n_1 = _unary__edvuaz + 1 | 0;
            this.s8_1 = 1;
            suspendResult = this.g4n_1.j4n_1.e3w_1.u2i(this.h4n_1, this.h4n_1.k3y_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var sendResult = suspendResult;
            var tmp1_elvis_lhs = sendResult instanceof HttpClientCall ? sendResult : null;
            var tmp_0;
            if (tmp1_elvis_lhs == null) {
              var message = 'Failed to execute send pipeline. Expected [HttpClientCall], but received ' + toString(sendResult);
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              tmp_0 = tmp1_elvis_lhs;
            }

            var call = tmp_0;
            this.g4n_1.l4n_1 = call;
            return call;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  var HttpSend$static_init_state;
  function HttpSend$static_init() {
    var state = HttpSend$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpSend);
    }
    HttpSend$static_init_state = 0;
    try {
      if (HttpSend$Plugin$instance == null)
        new HttpSend$Plugin();
    } catch ($p) {
      var reason = $p;
      HttpSend$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpSend$Config() {
    this.m4n_1 = 20;
  }
  function HttpSend$Plugin() {
    HttpSend$Plugin$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'HttpSend';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(HttpSend);
    var tmp_0 = null instanceof HttpSend;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(HttpSend), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.n4n_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(HttpSend$Plugin).m1 = function () {
    return this.n4n_1;
  };
  protoOf(HttpSend$Plugin).o4n = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = new HttpSend$Config();
    block(this_0);
    var config = this_0;
    return new HttpSend(config.m4n_1);
  };
  protoOf(HttpSend$Plugin).m3z = function (block) {
    return this.o4n(block);
  };
  protoOf(HttpSend$Plugin).p4n = function (plugin, scope) {
    var tmp = HttpRequestPipeline$Phases$getInstance().n45_1;
    scope.c3w_1.z2i(tmp, HttpSend$Plugin$HttpSend$Plugin$install$slambda_0(plugin, scope, null));
  };
  protoOf(HttpSend$Plugin).n3z = function (plugin, scope) {
    return this.p4n(plugin instanceof HttpSend ? plugin : THROW_CCE(), scope);
  };
  function HttpSend$InterceptedSender(interceptor, nextSender) {
    this.q4n_1 = interceptor;
    this.r4n_1 = nextSender;
  }
  protoOf(HttpSend$InterceptedSender).j4m = function (requestBuilder, $completion) {
    return this.q4n_1(this.r4n_1, requestBuilder, $completion);
  };
  function HttpSend$DefaultSender(maxSendCount, client) {
    this.i4n_1 = maxSendCount;
    this.j4n_1 = client;
    this.k4n_1 = 0;
    this.l4n_1 = null;
  }
  protoOf(HttpSend$DefaultSender).j4m = function (requestBuilder, $completion) {
    return (new HttpSend$DefaultSender$$executeCOROUTINE$(this, requestBuilder, $completion)).a9();
  };
  function HttpSend(maxSendCount) {
    HttpSend$Plugin$getInstance();
    maxSendCount = maxSendCount === VOID ? 20 : maxSendCount;
    HttpSend$static_init();
    this.w4m_1 = maxSendCount;
    // Inline function 'kotlin.collections.mutableListOf' call
    this.x4m_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(HttpSend).s4n = function (block) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.x4m_1.c1(block);
  };
  function SendCountExceedException(message) {
    IllegalStateException$IllegalStateException_init_$Init$_0(message, this);
    captureStack(this, SendCountExceedException);
  }
  function get_LOGGER_6() {
    _init_properties_HttpTimeout_kt__pucqrr();
    return LOGGER_6;
  }
  var LOGGER_6;
  var HttpTimeout;
  var HttpTimeoutCapability$instance;
  function HttpTimeoutCapability() {
  }
  protoOf(HttpTimeoutCapability).toString = function () {
    return 'HttpTimeoutCapability';
  };
  protoOf(HttpTimeoutCapability).hashCode = function () {
    return 2058496954;
  };
  protoOf(HttpTimeoutCapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpTimeoutCapability))
      return false;
    return true;
  };
  function HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Init$(request, $this) {
    var tmp = request.h3y_1.k2x();
    var tmp0_safe_receiver = request.t4n(HttpTimeoutCapability$instance);
    HttpRequestTimeoutException.call($this, tmp, tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x4n());
    return $this;
  }
  function HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Create$(request) {
    var tmp = HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Init$(request, objectCreate(protoOf(HttpRequestTimeoutException)));
    captureStack(tmp, HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Create$);
    return tmp;
  }
  function HttpRequestTimeoutException(url, timeoutMillis, cause) {
    cause = cause === VOID ? null : cause;
    IOException$IOException_init_$Init$('Request timeout has expired [url=' + url + ', request_timeout=' + toString(timeoutMillis == null ? 'unknown' : timeoutMillis) + ' ms]', cause, this);
    captureStack(this, HttpRequestTimeoutException);
    this.y4n_1 = url;
    this.z4n_1 = timeoutMillis;
  }
  protoOf(HttpRequestTimeoutException).u1l = function () {
    return new HttpRequestTimeoutException(this.y4n_1, this.z4n_1, this.cause);
  };
  var HttpTimeoutConfig$Companion$instance;
  function HttpTimeoutConfig$Companion$getInstance() {
    HttpTimeoutConfig$static_init();
    return HttpTimeoutConfig$Companion$instance;
  }
  var HttpTimeoutConfig$static_init_state;
  function HttpTimeoutConfig$static_init() {
    var state = HttpTimeoutConfig$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpTimeoutConfig);
    }
    HttpTimeoutConfig$static_init_state = 0;
    try {
      if (HttpTimeoutConfig$Companion$instance == null)
        new HttpTimeoutConfig$Companion();
    } catch ($p) {
      var reason = $p;
      HttpTimeoutConfig$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpTimeoutConfig$HttpTimeoutConfig_init_$Init$(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis, $this) {
    requestTimeoutMillis = requestTimeoutMillis === VOID ? null : requestTimeoutMillis;
    connectTimeoutMillis = connectTimeoutMillis === VOID ? null : connectTimeoutMillis;
    socketTimeoutMillis = socketTimeoutMillis === VOID ? null : socketTimeoutMillis;
    HttpTimeoutConfig$static_init();
    HttpTimeoutConfig.call($this);
    $this.a4o(requestTimeoutMillis);
    $this.b4o(connectTimeoutMillis);
    $this.c4o(socketTimeoutMillis);
    return $this;
  }
  function HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis) {
    return HttpTimeoutConfig$HttpTimeoutConfig_init_$Init$(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis, objectCreate(protoOf(HttpTimeoutConfig)));
  }
  function HttpTimeoutConfig$checkTimeoutValue($this, value) {
    // Inline function 'kotlin.require' call
    if (!(value == null || compare(value, new Long(0, 0)) > 0)) {
      var message = 'Only positive timeout values are allowed, for infinite timeout use HttpTimeoutConfig.INFINITE_TIMEOUT_MS';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return value;
  }
  function HttpTimeoutConfig$Companion() {
    HttpTimeoutConfig$Companion$instance = this;
    this.d4o_1 = new Long(-1, 2147483647);
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'TimeoutConfiguration';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(HttpTimeoutConfig);
    var tmp_0 = null instanceof HttpTimeoutConfig;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(HttpTimeoutConfig), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.e4o_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(HttpTimeoutConfig).a4o = function (value) {
    this.u4n_1 = HttpTimeoutConfig$checkTimeoutValue(this, value);
  };
  protoOf(HttpTimeoutConfig).x4n = function () {
    return this.u4n_1;
  };
  protoOf(HttpTimeoutConfig).b4o = function (value) {
    this.v4n_1 = HttpTimeoutConfig$checkTimeoutValue(this, value);
  };
  protoOf(HttpTimeoutConfig).f4o = function () {
    return this.v4n_1;
  };
  protoOf(HttpTimeoutConfig).c4o = function (value) {
    this.w4n_1 = HttpTimeoutConfig$checkTimeoutValue(this, value);
  };
  protoOf(HttpTimeoutConfig).g4o = function () {
    return this.w4n_1;
  };
  protoOf(HttpTimeoutConfig).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof HttpTimeoutConfig))
      THROW_CCE();
    if (!equals(this.u4n_1, other.u4n_1))
      return false;
    if (!equals(this.v4n_1, other.v4n_1))
      return false;
    if (!equals(this.w4n_1, other.w4n_1))
      return false;
    return true;
  };
  protoOf(HttpTimeoutConfig).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.u4n_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var result = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    var tmp = imul(31, result);
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.v4n_1;
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
    result = tmp + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
    var tmp_0 = imul(31, result);
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_1 = this.w4n_1;
    var tmp1_elvis_lhs_1 = tmp0_safe_receiver_1 == null ? null : hashCode(tmp0_safe_receiver_1);
    result = tmp_0 + (tmp1_elvis_lhs_1 == null ? 0 : tmp1_elvis_lhs_1) | 0;
    return result;
  };
  function HttpTimeoutConfig() {
    HttpTimeoutConfig$Companion$getInstance();
    HttpTimeoutConfig$static_init();
    this.u4n_1 = new Long(0, 0);
    this.v4n_1 = new Long(0, 0);
    this.w4n_1 = new Long(0, 0);
  }
  function get_supportsRequestTimeout(_this__u8e3s4) {
    _init_properties_HttpTimeout_kt__pucqrr();
    var tmp;
    var tmp_0;
    if (!isWebsocket(_this__u8e3s4.h3y_1.a2w())) {
      tmp_0 = !(_this__u8e3s4.k3y_1 instanceof ClientUpgradeContent);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = !(_this__u8e3s4.k3y_1 instanceof SSEClientContent);
    } else {
      tmp = false;
    }
    return tmp;
  }
  function applyRequestTimeout(_this__u8e3s4, request, requestTimeout) {
    _init_properties_HttpTimeout_kt__pucqrr();
    if (requestTimeout == null || equals(requestTimeout, new Long(-1, 2147483647)))
      return Unit$instance;
    var executionContext = request.l3y_1;
    var tmp = new CoroutineName('request-timeout');
    var killer = launch(_this__u8e3s4, tmp, VOID, applyRequestTimeout$slambda_0(requestTimeout, request, executionContext, null));
    request.l3y_1.l1f(applyRequestTimeout$lambda(killer));
  }
  function timeout(_this__u8e3s4, block) {
    _init_properties_HttpTimeout_kt__pucqrr();
    // Inline function 'kotlin.apply' call
    var this_0 = HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$();
    block(this_0);
    return _this__u8e3s4.h4o(HttpTimeoutCapability$instance, this_0);
  }
  function HttpTimeoutConfig$_init_$ref_dl1k0m() {
    return constructCallableReference(function () {
      return HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$();
    }, 0, 0, 29);
  }
  function HttpTimeout$lambda($this$createClientPlugin) {
    _init_properties_HttpTimeout_kt__pucqrr();
    var requestTimeoutMillis = $this$createClientPlugin.i46_1.x4n();
    var connectTimeoutMillis = $this$createClientPlugin.i46_1.f4o();
    var socketTimeoutMillis = $this$createClientPlugin.i46_1.g4o();
    $this$createClientPlugin.l46(Send$instance, HttpTimeout$lambda$slambda_0(connectTimeoutMillis, socketTimeoutMillis, requestTimeoutMillis, null));
    return Unit$instance;
  }
  function invoke$hasNotNullTimeouts(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis, supportsRequestTimeout) {
    return supportsRequestTimeout && !(requestTimeoutMillis == null) || !(connectTimeoutMillis == null) || !(socketTimeoutMillis == null);
  }
  function HttpTimeout$lambda$slambda($connectTimeoutMillis, $socketTimeoutMillis, $requestTimeoutMillis, resultContinuation) {
    this.q4o_1 = $connectTimeoutMillis;
    this.r4o_1 = $socketTimeoutMillis;
    this.s4o_1 = $requestTimeoutMillis;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpTimeout$lambda$slambda).r4c = function ($this$on, request, $completion) {
    return this.s4c($this$on, request, $completion).a9();
  };
  protoOf(HttpTimeout$lambda$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.r4c(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpTimeout$lambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            var supportsRequestTimeout = get_supportsRequestTimeout(this.u4o_1);
            var configuration = this.u4o_1.t4n(HttpTimeoutCapability$instance);
            if (configuration == null && invoke$hasNotNullTimeouts(this.s4o_1, this.q4o_1, this.r4o_1, supportsRequestTimeout)) {
              configuration = HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$();
              this.u4o_1.h4o(HttpTimeoutCapability$instance, configuration);
            }

            var tmp0_safe_receiver = configuration;
            if (tmp0_safe_receiver == null)
              null;
            else {
              var tmp0_elvis_lhs = tmp0_safe_receiver.f4o();
              tmp0_safe_receiver.b4o(tmp0_elvis_lhs == null ? this.q4o_1 : tmp0_elvis_lhs);
              var tmp1_elvis_lhs = tmp0_safe_receiver.g4o();
              tmp0_safe_receiver.c4o(tmp1_elvis_lhs == null ? this.r4o_1 : tmp1_elvis_lhs);
              if (supportsRequestTimeout) {
                var tmp2_elvis_lhs = tmp0_safe_receiver.x4n();
                tmp0_safe_receiver.a4o(tmp2_elvis_lhs == null ? this.s4o_1 : tmp2_elvis_lhs);
                applyRequestTimeout(this.t4o_1, this.u4o_1, tmp0_safe_receiver.x4n());
              }
            }

            this.s8_1 = 1;
            suspendResult = this.t4o_1.v4c(this.u4o_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpTimeout$lambda$slambda).s4c = function ($this$on, request, completion) {
    var i = new HttpTimeout$lambda$slambda(this.q4o_1, this.r4o_1, this.s4o_1, completion);
    i.t4o_1 = $this$on;
    i.u4o_1 = request;
    return i;
  };
  function HttpTimeout$lambda$slambda_0($connectTimeoutMillis, $socketTimeoutMillis, $requestTimeoutMillis, resultContinuation) {
    var i = new HttpTimeout$lambda$slambda($connectTimeoutMillis, $socketTimeoutMillis, $requestTimeoutMillis, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.r4c($this$on, request, $completion);
    }, 2);
  }
  function applyRequestTimeout$slambda($requestTimeout, $request, $executionContext, resultContinuation) {
    this.d4p_1 = $requestTimeout;
    this.e4p_1 = $request;
    this.f4p_1 = $executionContext;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(applyRequestTimeout$slambda).t2a = function ($this$launch, $completion) {
    return this.u2a($this$launch, $completion).a9();
  };
  protoOf(applyRequestTimeout$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t2a(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(applyRequestTimeout$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            Duration$Companion$getInstance();
            var this_0 = this.d4p_1;
            suspendResult = delay_0(toDuration(this_0, DurationUnit$MILLISECONDS$getInstance()), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var cause = HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Create$(this.e4p_1);
            var this_1 = get_LOGGER_6();
            if (get_isTraceEnabled(this_1)) {
              this_1.u2j('Request timeout: ' + this.e4p_1.h3y_1.toString());
            }

            cancel_2(this.f4p_1, ensureNotNull(cause.message), cause);
            return Unit$instance;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(applyRequestTimeout$slambda).u2a = function ($this$launch, completion) {
    var i = new applyRequestTimeout$slambda(this.d4p_1, this.e4p_1, this.f4p_1, completion);
    i.g4p_1 = $this$launch;
    return i;
  };
  function applyRequestTimeout$slambda_0($requestTimeout, $request, $executionContext, resultContinuation) {
    var i = new applyRequestTimeout$slambda($requestTimeout, $request, $executionContext, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.t2a($this$launch, $completion);
    }, 1);
  }
  function applyRequestTimeout$lambda($killer) {
    return function (it) {
      $killer.t1f();
      return Unit$instance;
    };
  }
  var properties_initialized_HttpTimeout_kt_9oyjbd;
  function _init_properties_HttpTimeout_kt__pucqrr() {
    var state = properties_initialized_HttpTimeout_kt_9oyjbd;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpTimeout_kt_9oyjbd = 0;
    try {
      LOGGER_6 = KtorSimpleLogger('io.ktor.client.plugins.HttpTimeout');
      var tmp = HttpTimeoutConfig$_init_$ref_dl1k0m();
      HttpTimeout = createClientPlugin_0('HttpTimeout', tmp, HttpTimeout$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpTimeout_kt_9oyjbd = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_SKIP_SAVE_BODY() {
    _init_properties_SaveBody_kt__lbc3fj();
    return SKIP_SAVE_BODY;
  }
  var SKIP_SAVE_BODY;
  function get_RESPONSE_BODY_SAVED() {
    _init_properties_SaveBody_kt__lbc3fj();
    return RESPONSE_BODY_SAVED;
  }
  var RESPONSE_BODY_SAVED;
  function get_LOGGER_7() {
    _init_properties_SaveBody_kt__lbc3fj();
    var tmp0 = LOGGER$delegate;
    var tmp = KProperty0;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('LOGGER', 0, tmp, _get_LOGGER_$ref_77hhxy(), null);
    return tmp0.n1();
  }
  var LOGGER$delegate;
  function get_SaveBody() {
    _init_properties_SaveBody_kt__lbc3fj();
    return SaveBody;
  }
  var SaveBody;
  var SaveBodyPlugin;
  function get_isSaved(_this__u8e3s4) {
    _init_properties_SaveBody_kt__lbc3fj();
    return _this__u8e3s4.x3z().r3z().y2c(get_RESPONSE_BODY_SAVED());
  }
  function tryCancelBody(_this__u8e3s4, e) {
    e = e === VOID ? null : e;
    _init_properties_SaveBody_kt__lbc3fj();
    var byteChannel = _this__u8e3s4.f40();
    if (!byteChannel.w21()) {
      try {
        byteChannel.c22(e);
      } catch ($p) {
        if ($p instanceof CancellationException) {
          var cause = $p;
          throw cause;
        } else {
          if ($p instanceof Exception) {
            var cause_0 = $p;
            get_LOGGER_7().t2j('Failed to cancel response body', cause_0);
          } else {
            throw $p;
          }
        }
      }
    }
  }
  function SaveBodyPluginConfig() {
    this.h4p_1 = false;
  }
  function LOGGER$delegate$lambda() {
    _init_properties_SaveBody_kt__lbc3fj();
    return KtorSimpleLogger('io.ktor.client.plugins.SaveBody');
  }
  function _get_LOGGER_$ref_77hhxy() {
    return constructCallableReference(function () {
      return get_LOGGER_7();
    }, 0, 0, 30);
  }
  function SaveBody$lambda($this$createClientPlugin) {
    _init_properties_SaveBody_kt__lbc3fj();
    var tmp = HttpReceivePipeline$Phases$getInstance().d46_1;
    $this$createClientPlugin.h46_1.f3w_1.z2i(tmp, SaveBody$lambda$slambda_0(null));
    return Unit$instance;
  }
  function SaveBody$lambda$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(SaveBody$lambda$slambda).a46 = function ($this$intercept, response, $completion) {
    return this.b46($this$intercept, response, $completion).a9();
  };
  protoOf(SaveBody$lambda$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a46(tmp_0, tmp_1 instanceof HttpResponse ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(SaveBody$lambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 7;
            this.v4p_1 = this.r4p_1.x3z();
            this.s4p_1 = this.v4p_1.r3z();
            if (this.s4p_1.y2c(get_SKIP_SAVE_BODY())) {
              var this_0 = get_LOGGER_7();
              if (get_isTraceEnabled(this_0)) {
                this_0.u2j('Skipping body saving for ' + this.v4p_1.q3z().z3z().toString());
              }
              return Unit$instance;
            }

            this.t4p_1 = null;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.t8_1 = 4;
            this.t8_1 = 3;
            var this_1 = get_LOGGER_7();
            if (get_isTraceEnabled(this_1)) {
              this_1.u2j('Saving body for ' + this.v4p_1.q3z().z3z().toString());
            }

            this.s8_1 = 2;
            suspendResult = save(this.v4p_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.u4p_1 = suspendResult.h3x();
            this.t8_1 = 7;
            this.s8_1 = 5;
            continue $sm;
          case 3:
            this.t8_1 = 4;
            if (this.v8_1 instanceof Error) {
              var e = this.v8_1;
              this.t4p_1 = e;
              throw e;
            } else {
              throw this.v8_1;
            }

          case 4:
            this.t8_1 = 7;
            var t = this.v8_1;
            tryCancelBody(this.r4p_1, this.t4p_1);
            throw t;
          case 5:
            var tmp_0 = this.u4p_1;
            this.t8_1 = 7;
            tryCancelBody(this.r4p_1, this.t4p_1);
            var savedResponse = tmp_0;
            this.s4p_1.z2c(get_RESPONSE_BODY_SAVED(), Unit$instance);
            this.s8_1 = 6;
            suspendResult = this.q4p_1.z2h(savedResponse, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 6:
            return Unit$instance;
          case 7:
            throw this.v8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.t8_1 === 7) {
          throw e_0;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e_0;
        }
      }
     while (true);
  };
  protoOf(SaveBody$lambda$slambda).b46 = function ($this$intercept, response, completion) {
    var i = new SaveBody$lambda$slambda(completion);
    i.q4p_1 = $this$intercept;
    i.r4p_1 = response;
    return i;
  };
  function SaveBody$lambda$slambda_0(resultContinuation) {
    var i = new SaveBody$lambda$slambda(resultContinuation);
    return constructCallableReference(function ($this$intercept, response, $completion) {
      return i.a46($this$intercept, response, $completion);
    }, 2);
  }
  function SaveBodyPluginConfig$_init_$ref_lwjaof() {
    return constructCallableReference(function () {
      return new SaveBodyPluginConfig();
    }, 0, 0, 31, '<init>');
  }
  function SaveBodyPlugin$lambda($this$createClientPlugin) {
    _init_properties_SaveBody_kt__lbc3fj();
    if ($this$createClientPlugin.i46_1.h4p_1) {
      get_LOGGER_7().s2j('It is no longer possible to disable body saving for all requests. Use client.prepareRequest(...).execute { ... } syntax to prevent saving the body in memory.\n\nThis API is deprecated and will be removed in Ktor 4.0.0\nIf you were relying on this functionality, share your use case by commenting on this issue: https://youtrack.jetbrains.com/issue/KTOR-8367/');
    } else {
      get_LOGGER_7().s2j('The SaveBodyPlugin plugin is deprecated and can be safely removed. Request bodies are now saved in memory by default for all non-streaming responses.');
    }
    return Unit$instance;
  }
  var properties_initialized_SaveBody_kt_hzvee7;
  function _init_properties_SaveBody_kt__lbc3fj() {
    var state = properties_initialized_SaveBody_kt_hzvee7;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SaveBody_kt_hzvee7 = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'SkipSaveBody';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(Unit);
      var tmp_0 = null instanceof Unit;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(Unit), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      SKIP_SAVE_BODY = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'ResponseBodySaved';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_3 = getKClass(Unit);
      var tmp_4 = null instanceof Unit;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_5;
      try {
        tmp_5 = createKType(getKClass(Unit), arrayOf([]), false);
      } catch ($p_0) {
        var tmp_6;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_6 = null;
        } else {
          throw $p_0;
        }
        tmp_5 = tmp_6;
      }
      var tmp$ret$2_0 = tmp_5;
      var tmp$ret$1_0 = new TypeInfo(tmp_3, tmp_4, tmp$ret$2_0);
      RESPONSE_BODY_SAVED = new AttributeKey(name_0, tmp$ret$1_0);
      LOGGER$delegate = lazy(LOGGER$delegate$lambda);
      SaveBody = createClientPlugin('SaveBody', SaveBody$lambda);
      var tmp_7 = SaveBodyPluginConfig$_init_$ref_lwjaof();
      SaveBodyPlugin = createClientPlugin_0('DoubleReceivePlugin', tmp_7, SaveBodyPlugin$lambda);
    } catch ($p_1) {
      var reason = $p_1;
      properties_initialized_SaveBody_kt_hzvee7 = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_UserAgent_kt_pu3g16;
  function HookHandler(hook, handler) {
    this.w4p_1 = hook;
    this.x4p_1 = handler;
  }
  protoOf(HookHandler).o3y = function (client) {
    this.w4p_1.o45(client, this.x4p_1);
  };
  function ClientPluginBuilder$ClientPluginBuilder$onClose$lambda() {
    return Unit$instance;
  }
  function ClientPluginBuilder(key, client, pluginConfig) {
    this.g46_1 = key;
    this.h46_1 = client;
    this.i46_1 = pluginConfig;
    // Inline function 'kotlin.collections.mutableListOf' call
    this.j46_1 = ArrayList$ArrayList_init_$Create$();
    this.k46_1 = ClientPluginBuilder$ClientPluginBuilder$onClose$lambda;
  }
  protoOf(ClientPluginBuilder).r4k = function (block) {
    this.l46(RequestHook$instance, block);
  };
  protoOf(ClientPluginBuilder).t4e = function (block) {
    this.l46(TransformResponseBodyHook$instance, block);
  };
  protoOf(ClientPluginBuilder).l46 = function (hook, handler) {
    this.j46_1.c1(new HookHandler(hook, handler));
  };
  function ClientPluginInstance$ClientPluginInstance$onClose$lambda() {
    return Unit$instance;
  }
  function ClientPluginInstance(key, config, body) {
    this.y4p_1 = key;
    this.z4p_1 = config;
    this.a4q_1 = body;
    this.b4q_1 = ClientPluginInstance$ClientPluginInstance$onClose$lambda;
  }
  protoOf(ClientPluginInstance).o3y = function (scope) {
    var tmp0 = new ClientPluginBuilder(this.y4p_1, scope, this.z4p_1);
    // Inline function 'kotlin.apply' call
    this.a4q_1(tmp0);
    var pluginBuilder = tmp0;
    this.b4q_1 = pluginBuilder.k46_1;
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = pluginBuilder.j46_1.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      element.o3y(scope);
    }
  };
  protoOf(ClientPluginInstance).m4 = function () {
    this.b4q_1();
  };
  var SetupRequest$instance;
  function SetupRequest$SetupRequest$install$slambda($handler, resultContinuation) {
    this.k4q_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(SetupRequest$SetupRequest$install$slambda).a3x = function ($this$intercept, it, $completion) {
    return this.b3x($this$intercept, it, $completion).a9();
  };
  protoOf(SetupRequest$SetupRequest$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(SetupRequest$SetupRequest$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.k4q_1(this.l4q_1.v2i_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(SetupRequest$SetupRequest$install$slambda).b3x = function ($this$intercept, it, completion) {
    var i = new SetupRequest$SetupRequest$install$slambda(this.k4q_1, completion);
    i.l4q_1 = $this$intercept;
    i.m4q_1 = it;
    return i;
  };
  function SetupRequest$SetupRequest$install$slambda_0($handler, resultContinuation) {
    var i = new SetupRequest$SetupRequest$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.a3x($this$intercept, it, $completion);
    }, 2);
  }
  function SetupRequest() {
  }
  protoOf(SetupRequest).n4q = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().j45_1;
    client.c3w_1.z2i(tmp, SetupRequest$SetupRequest$install$slambda_0(handler, null));
  };
  protoOf(SetupRequest).o45 = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.n4q(client, isSuspendFunction(tmp, 1) ? tmp : THROW_CCE());
  };
  var Send$instance;
  function Send$Sender(httpSendSender, coroutineContext) {
    this.t4c_1 = httpSendSender;
    this.u4c_1 = coroutineContext;
  }
  protoOf(Send$Sender).j1e = function () {
    return this.u4c_1;
  };
  protoOf(Send$Sender).v4c = function (requestBuilder, $completion) {
    return this.t4c_1.j4m(requestBuilder, $completion);
  };
  function Send$Send$install$slambda($handler, $client, resultContinuation) {
    this.w4q_1 = $handler;
    this.x4q_1 = $client;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(Send$Send$install$slambda).a4r = function ($this$intercept, request, $completion) {
    return this.b4r($this$intercept, request, $completion).a9();
  };
  protoOf(Send$Send$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = isInterface(tmp, Sender) ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a4r(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(Send$Send$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.w4q_1(new Send$Sender(this.y4q_1, this.x4q_1.b3w_1), this.z4q_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(Send$Send$install$slambda).b4r = function ($this$intercept, request, completion) {
    var i = new Send$Send$install$slambda(this.w4q_1, this.x4q_1, completion);
    i.y4q_1 = $this$intercept;
    i.z4q_1 = request;
    return i;
  };
  function Send$Send$install$slambda_0($handler, $client, resultContinuation) {
    var i = new Send$Send$install$slambda($handler, $client, resultContinuation);
    return constructCallableReference(function ($this$intercept, request, $completion) {
      return i.a4r($this$intercept, request, $completion);
    }, 2);
  }
  function Send() {
  }
  protoOf(Send).c4r = function (client, handler) {
    plugin(client, HttpSend$Plugin$getInstance()).s4n(Send$Send$install$slambda_0(handler, client, null));
  };
  protoOf(Send).o45 = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.c4r(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function createClientPlugin(name, body) {
    return createClientPlugin_0(name, createClientPlugin$lambda, body);
  }
  function createClientPlugin_0(name, createConfiguration, body) {
    return new ClientPluginImpl(name, createConfiguration, body);
  }
  function ClientPluginImpl(name, createConfiguration, body) {
    this.d4r_1 = createConfiguration;
    this.e4r_1 = body;
    // Inline function 'io.ktor.util.AttributeKey' call
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(ClientPluginInstance);
    var tmp_0 = null instanceof ClientPluginInstance;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(ClientPluginInstance), arrayOf([createInvariantKTypeProjection(createKType(createKTypeParameter('PluginConfigT', arrayOf([createKType(PrimitiveClasses$getInstance().ob(), arrayOf([]), false)]), 'invariant', false, 'io.ktor.client.plugins.api.ClientPluginImpl'), arrayOf([]), false))]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.f4r_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(ClientPluginImpl).m1 = function () {
    return this.f4r_1;
  };
  protoOf(ClientPluginImpl).g4r = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = this.d4r_1();
    block(this_0);
    var config = this_0;
    return new ClientPluginInstance(this.f4r_1, config, this.e4r_1);
  };
  protoOf(ClientPluginImpl).m3z = function (block) {
    return this.g4r(block);
  };
  protoOf(ClientPluginImpl).h4r = function (plugin, scope) {
    plugin.o3y(scope);
  };
  protoOf(ClientPluginImpl).n3z = function (plugin, scope) {
    return this.h4r(plugin instanceof ClientPluginInstance ? plugin : THROW_CCE(), scope);
  };
  function createClientPlugin$lambda() {
    return Unit$instance;
  }
  function TransformResponseBodyContext() {
  }
  function OnRequestContext() {
  }
  var RequestHook$instance;
  function RequestHook$RequestHook$install$slambda($handler, resultContinuation) {
    this.q4r_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(RequestHook$RequestHook$install$slambda).a3x = function ($this$intercept, it, $completion) {
    return this.b3x($this$intercept, it, $completion).a9();
  };
  protoOf(RequestHook$RequestHook$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(RequestHook$RequestHook$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.q4r_1(new OnRequestContext(), this.r4r_1.v2i_1, this.r4r_1.y2h(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(RequestHook$RequestHook$install$slambda).b3x = function ($this$intercept, it, completion) {
    var i = new RequestHook$RequestHook$install$slambda(this.q4r_1, completion);
    i.r4r_1 = $this$intercept;
    i.s4r_1 = it;
    return i;
  };
  function RequestHook$RequestHook$install$slambda_0($handler, resultContinuation) {
    var i = new RequestHook$RequestHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.a3x($this$intercept, it, $completion);
    }, 2);
  }
  function RequestHook() {
  }
  protoOf(RequestHook).t4r = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().k45_1;
    client.c3w_1.z2i(tmp, RequestHook$RequestHook$install$slambda_0(handler, null));
  };
  protoOf(RequestHook).o45 = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.t4r(client, isSuspendFunction(tmp, 3) ? tmp : THROW_CCE());
  };
  var TransformResponseBodyHook$instance;
  function TransformResponseBodyHook$TransformResponseBodyHook$install$slambda($handler, resultContinuation) {
    this.c4s_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).v3x = function ($this$intercept, it, $completion) {
    return this.w3x($this$intercept, it, $completion).a9();
  };
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3x(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            var _destruct__k2r9zo = this.d4s_1.y2h();
            this.f4s_1 = _destruct__k2r9zo.ig();
            var content = _destruct__k2r9zo.jg();
            if (!isInterface(content, ByteReadChannel))
              return Unit$instance;
            this.s8_1 = 1;
            suspendResult = this.c4s_1(new TransformResponseBodyContext(), this.d4s_1.v2i_1.h3x(), content, this.f4s_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp0_elvis_lhs = suspendResult;
            var tmp_0;
            if (tmp0_elvis_lhs == null) {
              return Unit$instance;
            } else {
              tmp_0 = tmp0_elvis_lhs;
            }

            var newContent = tmp_0;
            var tmp_1;
            if (!(newContent instanceof NullBody)) {
              tmp_1 = !this.f4s_1.m2j_1.wa(newContent);
            } else {
              tmp_1 = false;
            }

            if (tmp_1) {
              throw IllegalStateException$IllegalStateException_init_$Create$('transformResponseBody returned ' + toString(newContent) + ' but expected value of type ' + this.f4s_1.toString());
            }

            this.s8_1 = 2;
            suspendResult = this.d4s_1.z2h(new HttpResponseContainer(this.f4s_1, newContent), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).w3x = function ($this$intercept, it, completion) {
    var i = new TransformResponseBodyHook$TransformResponseBodyHook$install$slambda(this.c4s_1, completion);
    i.d4s_1 = $this$intercept;
    i.e4s_1 = it;
    return i;
  };
  function TransformResponseBodyHook$TransformResponseBodyHook$install$slambda_0($handler, resultContinuation) {
    var i = new TransformResponseBodyHook$TransformResponseBodyHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.v3x($this$intercept, it, $completion);
    }, 2);
  }
  function TransformResponseBodyHook() {
  }
  protoOf(TransformResponseBodyHook).g4s = function (client, handler) {
    var tmp = HttpResponsePipeline$Phases$getInstance().h3z_1;
    client.d3w_1.z2i(tmp, TransformResponseBodyHook$TransformResponseBodyHook$install$slambda_0(handler, null));
  };
  protoOf(TransformResponseBodyHook).o45 = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.g4s(client, isSuspendFunction(tmp, 4) ? tmp : THROW_CCE());
  };
  var properties_initialized_HttpCache_kt_wph2h6;
  var properties_initialized_HttpCacheStorage_kt_bvj7s3;
  var properties_initialized_HttpCookies_kt_8twc09;
  var properties_initialized_ResponseObserver_kt_f8skbd;
  var SSECapability$instance;
  function SSECapability() {
  }
  protoOf(SSECapability).toString = function () {
    return 'SSECapability';
  };
  protoOf(SSECapability).hashCode = function () {
    return -177755299;
  };
  protoOf(SSECapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SSECapability))
      return false;
    return true;
  };
  var properties_initialized_SSE_kt_scp42z;
  var properties_initialized_SSEBufferPolicy_kt_up6r5l;
  function SSEClientContent() {
  }
  var properties_initialized_builders_kt_nukecm;
  function DefaultClientWebSocketSession(call, delegate) {
    this.h4s_1 = delegate;
    this.i4s_1 = call;
  }
  protoOf(DefaultClientWebSocketSession).g3i = function (frame, $completion) {
    return this.h4s_1.g3i(frame, $completion);
  };
  protoOf(DefaultClientWebSocketSession).r21 = function ($completion) {
    return this.h4s_1.r21($completion);
  };
  protoOf(DefaultClientWebSocketSession).c3i = function (_set____db54di) {
    this.h4s_1.c3i(_set____db54di);
  };
  protoOf(DefaultClientWebSocketSession).d3i = function () {
    return this.h4s_1.d3i();
  };
  protoOf(DefaultClientWebSocketSession).e3i = function () {
    return this.h4s_1.e3i();
  };
  protoOf(DefaultClientWebSocketSession).f3i = function () {
    return this.h4s_1.f3i();
  };
  protoOf(DefaultClientWebSocketSession).j1e = function () {
    return this.h4s_1.j1e();
  };
  protoOf(DefaultClientWebSocketSession).b3i = function (negotiatedExtensions) {
    this.h4s_1.b3i(negotiatedExtensions);
  };
  function DelegatingClientWebSocketSession(call, session) {
    this.j4s_1 = session;
    this.k4s_1 = call;
  }
  protoOf(DelegatingClientWebSocketSession).g3i = function (frame, $completion) {
    return this.j4s_1.g3i(frame, $completion);
  };
  protoOf(DelegatingClientWebSocketSession).r21 = function ($completion) {
    return this.j4s_1.r21($completion);
  };
  protoOf(DelegatingClientWebSocketSession).c3i = function (_set____db54di) {
    this.j4s_1.c3i(_set____db54di);
  };
  protoOf(DelegatingClientWebSocketSession).d3i = function () {
    return this.j4s_1.d3i();
  };
  protoOf(DelegatingClientWebSocketSession).e3i = function () {
    return this.j4s_1.e3i();
  };
  protoOf(DelegatingClientWebSocketSession).f3i = function () {
    return this.j4s_1.f3i();
  };
  protoOf(DelegatingClientWebSocketSession).j1e = function () {
    return this.j4s_1.j1e();
  };
  function WebSocketContent() {
    ClientUpgradeContent.call(this);
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    var nonce = generateNonce(16);
    this_0.q(Base64$Default$getInstance().ti(nonce));
    this.n4s_1 = this_0.toString();
    // Inline function 'kotlin.apply' call
    var this_1 = new HeadersBuilder();
    this_1.p2f('Upgrade', 'websocket');
    this_1.p2f('Connection', 'Upgrade');
    this_1.p2f('Sec-WebSocket-Key', this.n4s_1);
    this_1.p2f('Sec-WebSocket-Version', '13');
    this.o4s_1 = this_1.c2o();
  }
  protoOf(WebSocketContent).j2s = function () {
    return this.o4s_1;
  };
  protoOf(WebSocketContent).toString = function () {
    return 'WebSocketContent';
  };
  function get_REQUEST_EXTENSIONS_KEY() {
    _init_properties_WebSockets_kt__jaqpbo();
    return REQUEST_EXTENSIONS_KEY;
  }
  var REQUEST_EXTENSIONS_KEY;
  function get_WEBSOCKETS_KEY() {
    _init_properties_WebSockets_kt__jaqpbo();
    return WEBSOCKETS_KEY;
  }
  var WEBSOCKETS_KEY;
  function get_LOGGER_8() {
    _init_properties_WebSockets_kt__jaqpbo();
    return LOGGER_7;
  }
  var LOGGER_7;
  var WebSockets$Plugin$instance;
  function WebSockets$Plugin$getInstance() {
    WebSockets$static_init();
    return WebSockets$Plugin$instance;
  }
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda($extensionsSupported, $plugin, resultContinuation) {
    this.x4s_1 = $extensionsSupported;
    this.y4s_1 = $plugin;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).a3x = function ($this$intercept, it, $completion) {
    return this.b3x($this$intercept, it, $completion).a9();
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.a3x(tmp_0, tmp_1, $completion);
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            if (!isWebsocket(this.z4s_1.v2i_1.h3y_1.a2w())) {
              var this_0 = get_LOGGER_8();
              if (get_isTraceEnabled(this_0)) {
                this_0.u2j('Skipping WebSocket plugin for non-websocket request: ' + this.z4s_1.v2i_1.h3y_1.toString());
              }
              return Unit$instance;
            }

            var this_1 = get_LOGGER_8();
            if (get_isTraceEnabled(this_1)) {
              this_1.u2j('Sending WebSocket request ' + this.z4s_1.v2i_1.h3y_1.toString());
            }

            this.z4s_1.v2i_1.h4o(WebSocketCapability$instance, Unit$instance);
            if (this.x4s_1) {
              WebSockets$installExtensions(this.y4s_1, this.z4s_1.v2i_1);
            }

            this.z4s_1.v2i_1.m3y_1.a2d(get_WEBSOCKETS_KEY(), this.y4s_1);
            this.s8_1 = 1;
            suspendResult = this.z4s_1.z2h(new WebSocketContent(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).b3x = function ($this$intercept, it, completion) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda(this.x4s_1, this.y4s_1, completion);
    i.z4s_1 = $this$intercept;
    i.a4t_1 = it;
    return i;
  };
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda_0($extensionsSupported, $plugin, resultContinuation) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda($extensionsSupported, $plugin, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.a3x($this$intercept, it, $completion);
    }, 2);
  }
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda_1($plugin, $extensionsSupported, resultContinuation) {
    this.j4t_1 = $plugin;
    this.k4t_1 = $extensionsSupported;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).v3x = function ($this$intercept, _destruct__k2r9zo, $completion) {
    return this.w3x($this$intercept, _destruct__k2r9zo, $completion).a9();
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3x(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            var info = this.m4t_1.ig();
            var session = this.m4t_1.jg();
            var response = this.l4t_1.v2i_1.h3x();
            var status = response.g40();
            var requestContent = get_request(response).j33();
            if (!(requestContent instanceof WebSocketContent)) {
              var this_0 = get_LOGGER_8();
              if (get_isTraceEnabled(this_0)) {
                this_0.u2j('Skipping non-websocket response from ' + this.l4t_1.v2i_1.q3z().z3z().toString() + ': ' + toString(requestContent));
              }
              return Unit$instance;
            }

            if (!status.equals(HttpStatusCode$Companion$getInstance().f2t_1)) {
              throw WebSocketException$WebSocketException_init_$Create$('Handshake exception, expected status code ' + HttpStatusCode$Companion$getInstance().f2t_1.i2v_1 + ' but was ' + status.i2v_1);
            }

            if (!isInterface(session, WebSocketSession)) {
              throw WebSocketException$WebSocketException_init_$Create$('Handshake exception, expected `WebSocketSession` content but was ' + toString(getKClassFromExpression(session)));
            }

            var this_1 = get_LOGGER_8();
            if (get_isTraceEnabled(this_1)) {
              this_1.u2j('Receive websocket session from ' + this.l4t_1.v2i_1.q3z().z3z().toString() + ': ' + toString(session));
            }

            if (!equalsLong(this.j4t_1.o4t_1, new Long(2147483647, 0))) {
              session.c3i(this.j4t_1.o4t_1);
            }

            var tmp_0;
            if (info.m2j_1.equals(getKClass(DefaultClientWebSocketSession))) {
              var defaultSession = this.j4t_1.s4t(session);
              var clientSession = new DefaultClientWebSocketSession(this.l4t_1.v2i_1, defaultSession);
              var tmp_1;
              if (this.k4t_1) {
                tmp_1 = WebSockets$completeNegotiation(this.j4t_1, this.l4t_1.v2i_1);
              } else {
                tmp_1 = emptyList();
              }
              var negotiated = tmp_1;
              clientSession.b3i(negotiated);
              tmp_0 = clientSession;
            } else {
              tmp_0 = new DelegatingClientWebSocketSession(this.l4t_1.v2i_1, session);
            }

            var clientSession_0 = tmp_0;
            this.s8_1 = 1;
            suspendResult = this.l4t_1.z2h(new HttpResponseContainer(info, clientSession_0), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).w3x = function ($this$intercept, _destruct__k2r9zo, completion) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda_1(this.j4t_1, this.k4t_1, completion);
    i.l4t_1 = $this$intercept;
    i.m4t_1 = _destruct__k2r9zo;
    return i;
  };
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda_2($plugin, $extensionsSupported, resultContinuation) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda_1($plugin, $extensionsSupported, resultContinuation);
    return constructCallableReference(function ($this$intercept, _destruct__k2r9zo, $completion) {
      return i.v3x($this$intercept, _destruct__k2r9zo, $completion);
    }, 2);
  }
  var WebSockets$static_init_state;
  function WebSockets$static_init() {
    var state = WebSockets$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(WebSockets);
    }
    WebSockets$static_init_state = 0;
    try {
      if (WebSockets$Plugin$instance == null)
        new WebSockets$Plugin();
    } catch ($p) {
      var reason = $p;
      WebSockets$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function WebSockets$installExtensions($this, context) {
    var installed = $this.p4t_1.c2o();
    context.m3y_1.z2c(get_REQUEST_EXTENSIONS_KEY(), installed);
    // Inline function 'kotlin.collections.flatMap' call
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = installed.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var list = element.j3p();
      addAll(destination, list);
    }
    var protocols = destination;
    WebSockets$addNegotiatedProtocols($this, context, protocols);
  }
  function WebSockets$completeNegotiation($this, call) {
    var tmp0_safe_receiver = call.h3x().j2s().n2e('Sec-WebSocket-Extensions');
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = parseWebSocketExtensions(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    var serverExtensions = tmp1_elvis_lhs == null ? emptyList() : tmp1_elvis_lhs;
    var clientExtensions = call.r3z().w2c(get_REQUEST_EXTENSIONS_KEY());
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = clientExtensions.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (element.k3p(serverExtensions)) {
        destination.c1(element);
      }
    }
    return destination;
  }
  function WebSockets$addNegotiatedProtocols($this, context, protocols) {
    if (protocols.r())
      return Unit$instance;
    var headerValue = joinToString(protocols, ',');
    header(context, 'Sec-WebSocket-Extensions', headerValue);
  }
  function WebSockets$Config() {
    this.t4t_1 = new WebSocketExtensionsConfig();
    this.u4t_1 = new WebSocketChannelsConfig();
    this.v4t_1 = new Long(0, 0);
    this.w4t_1 = new Long(2147483647, 0);
    this.x4t_1 = null;
  }
  function WebSockets$Plugin() {
    WebSockets$Plugin$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'Websocket';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(WebSockets);
    var tmp_0 = null instanceof WebSockets;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(WebSockets), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.y4t_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(WebSockets$Plugin).m1 = function () {
    return this.y4t_1;
  };
  protoOf(WebSockets$Plugin).z4t = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = new WebSockets$Config();
    block(this_0);
    var config = this_0;
    return new WebSockets(config.v4t_1, config.w4t_1, config.t4t_1, config.x4t_1, config.u4t_1);
  };
  protoOf(WebSockets$Plugin).m3z = function (block) {
    return this.z4t(block);
  };
  protoOf(WebSockets$Plugin).a4u = function (plugin, scope) {
    var extensionsSupported = scope.w3v_1.n43().j2(WebSocketExtensionsCapability$instance);
    var tmp = HttpRequestPipeline$Phases$getInstance().m45_1;
    scope.c3w_1.z2i(tmp, WebSockets$Plugin$WebSockets$Plugin$install$slambda_0(extensionsSupported, plugin, null));
    var tmp_0 = HttpResponsePipeline$Phases$getInstance().h3z_1;
    scope.d3w_1.z2i(tmp_0, WebSockets$Plugin$WebSockets$Plugin$install$slambda_2(plugin, extensionsSupported, null));
  };
  protoOf(WebSockets$Plugin).n3z = function (plugin, scope) {
    return this.a4u(plugin instanceof WebSockets ? plugin : THROW_CCE(), scope);
  };
  function WebSockets(pingIntervalMillis, maxFrameSize, extensionsConfig, contentConverter, channelsConfig) {
    WebSockets$Plugin$getInstance();
    contentConverter = contentConverter === VOID ? null : contentConverter;
    channelsConfig = channelsConfig === VOID ? WebSocketChannelsConfig$Companion$getInstance().h3i_1 : channelsConfig;
    WebSockets$static_init();
    this.n4t_1 = pingIntervalMillis;
    this.o4t_1 = maxFrameSize;
    this.p4t_1 = extensionsConfig;
    this.q4t_1 = contentConverter;
    this.r4t_1 = channelsConfig;
  }
  protoOf(WebSockets).s4t = function (session) {
    if (isInterface(session, DefaultWebSocketSession))
      return session;
    // Inline function 'kotlin.Long.times' call
    var this_0 = this.n4t_1;
    var timeoutMillis = multiply(this_0, fromInt(2));
    // Inline function 'kotlin.also' call
    var this_1 = DefaultWebSocketSession_0(session, this.n4t_1, timeoutMillis, this.r4t_1);
    this_1.c3i(this.o4t_1);
    return this_1;
  };
  var WebSocketExtensionsCapability$instance;
  function WebSocketExtensionsCapability() {
  }
  protoOf(WebSocketExtensionsCapability).toString = function () {
    return 'WebSocketExtensionsCapability';
  };
  protoOf(WebSocketExtensionsCapability).hashCode = function () {
    return 806573237;
  };
  protoOf(WebSocketExtensionsCapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof WebSocketExtensionsCapability))
      return false;
    return true;
  };
  var WebSocketCapability$instance;
  function WebSocketCapability() {
  }
  protoOf(WebSocketCapability).toString = function () {
    return 'WebSocketCapability';
  };
  protoOf(WebSocketCapability).hashCode = function () {
    return -1146563391;
  };
  protoOf(WebSocketCapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof WebSocketCapability))
      return false;
    return true;
  };
  function WebSocketException$WebSocketException_init_$Init$(message, $this) {
    WebSocketException.call($this, message, null);
    return $this;
  }
  function WebSocketException$WebSocketException_init_$Create$(message) {
    var tmp = WebSocketException$WebSocketException_init_$Init$(message, objectCreate(protoOf(WebSocketException)));
    captureStack(tmp, WebSocketException$WebSocketException_init_$Create$);
    return tmp;
  }
  function WebSocketException(message, cause) {
    IllegalStateException$IllegalStateException_init_$Init$_1(message, cause, this);
    captureStack(this, WebSocketException);
  }
  var properties_initialized_WebSockets_kt_2t2hw2;
  function _init_properties_WebSockets_kt__jaqpbo() {
    var state = properties_initialized_WebSockets_kt_2t2hw2;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_WebSockets_kt_2t2hw2 = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'Websocket extensions';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(KtList);
      var tmp_0 = !(null == null) && isInterface(null, KtList);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(KtList), arrayOf([createInvariantKTypeProjection(createKType(getKClass(WebSocketExtension), arrayOf([getStarKTypeProjection()]), false))]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      REQUEST_EXTENSIONS_KEY = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'Websocket plugin config';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_3 = getKClass(WebSockets);
      var tmp_4 = null instanceof WebSockets;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_5;
      try {
        tmp_5 = createKType(getKClass(WebSockets), arrayOf([]), false);
      } catch ($p_0) {
        var tmp_6;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_6 = null;
        } else {
          throw $p_0;
        }
        tmp_5 = tmp_6;
      }
      var tmp$ret$2_0 = tmp_5;
      var tmp$ret$1_0 = new TypeInfo(tmp_3, tmp_4, tmp$ret$2_0);
      WEBSOCKETS_KEY = new AttributeKey(name_0, tmp$ret$1_0);
      LOGGER_7 = KtorSimpleLogger('io.ktor.client.plugins.websocket.WebSockets');
    } catch ($p_1) {
      var reason = $p_1;
      properties_initialized_WebSockets_kt_2t2hw2 = 2;
      staticInitializationFailure(reason);
    }
  }
  function ClientUpgradeContent$ClientUpgradeContent$content$delegate$lambda() {
    return new ByteChannel();
  }
  function ClientUpgradeContent() {
    OutgoingContent$NoContent.call(this);
    this.c4u_1 = lazy(ClientUpgradeContent$ClientUpgradeContent$content$delegate$lambda);
  }
  function DefaultHttpRequest(call, data) {
    this.d4u_1 = call;
    this.e4u_1 = data.h43_1;
    this.f4u_1 = data.g43_1;
    this.g4u_1 = data.j43_1;
    this.h4u_1 = data.i43_1;
    this.i4u_1 = data.l43_1;
  }
  protoOf(DefaultHttpRequest).x3z = function () {
    return this.d4u_1;
  };
  protoOf(DefaultHttpRequest).j1e = function () {
    return this.x3z().j1e();
  };
  protoOf(DefaultHttpRequest).y3z = function () {
    return this.e4u_1;
  };
  protoOf(DefaultHttpRequest).z3z = function () {
    return this.f4u_1;
  };
  protoOf(DefaultHttpRequest).j33 = function () {
    return this.g4u_1;
  };
  protoOf(DefaultHttpRequest).j2s = function () {
    return this.h4u_1;
  };
  protoOf(DefaultHttpRequest).r3z = function () {
    return this.i4u_1;
  };
  function get_ResponseAdapterAttributeKey() {
    _init_properties_HttpRequest_kt__813lx1();
    return ResponseAdapterAttributeKey;
  }
  var ResponseAdapterAttributeKey;
  var HttpRequestBuilder$Companion$instance;
  function HttpRequestBuilder$Companion() {
  }
  function HttpRequestBuilder$HttpRequestBuilder$setCapability$lambda() {
    // Inline function 'kotlin.collections.mutableMapOf' call
    return LinkedHashMap$LinkedHashMap_init_$Create$();
  }
  function HttpRequestBuilder() {
    this.h3y_1 = new URLBuilder();
    this.i3y_1 = HttpMethod$Companion$getInstance().k2s_1;
    this.j3y_1 = new HeadersBuilder();
    this.k3y_1 = EmptyContent$getInstance();
    this.l3y_1 = SupervisorJob();
    this.m3y_1 = AttributesJsFn(true);
  }
  protoOf(HttpRequestBuilder).j2s = function () {
    return this.j3y_1;
  };
  protoOf(HttpRequestBuilder).c44 = function (value) {
    if (!(value == null)) {
      this.m3y_1.z2c(get_BodyTypeAttributeKey(), value);
    } else {
      this.m3y_1.b2d(get_BodyTypeAttributeKey());
    }
  };
  protoOf(HttpRequestBuilder).j4u = function () {
    return this.m3y_1.x2c(get_BodyTypeAttributeKey());
  };
  protoOf(HttpRequestBuilder).c2o = function () {
    var tmp = this.h3y_1.c2o();
    var tmp_0 = this.i3y_1;
    var tmp_1 = this.j3y_1.c2o();
    var tmp_2 = this.k3y_1;
    var tmp0_elvis_lhs = tmp_2 instanceof OutgoingContent ? tmp_2 : null;
    var tmp_3;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'No request transformation found: ' + toString(this.k3y_1);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_3 = tmp0_elvis_lhs;
    }
    return new HttpRequestData(tmp, tmp_0, tmp_1, tmp_3, this.l3y_1, this.m3y_1);
  };
  protoOf(HttpRequestBuilder).b44 = function (builder) {
    this.l3y_1 = builder.l3y_1;
    return this.s4k(builder);
  };
  protoOf(HttpRequestBuilder).s4k = function (builder) {
    this.i3y_1 = builder.i3y_1;
    this.k3y_1 = builder.k3y_1;
    this.c44(builder.j4u());
    takeFrom_0(this.h3y_1, builder.h3y_1);
    this.h3y_1.v2v_1 = this.h3y_1.v2v_1;
    appendAll(this.j3y_1, builder.j3y_1);
    putAll(this.m3y_1, builder.m3y_1);
    return this;
  };
  protoOf(HttpRequestBuilder).h4o = function (key, capability) {
    var tmp = get_ENGINE_CAPABILITIES_KEY();
    var capabilities = this.m3y_1.c2d(tmp, HttpRequestBuilder$HttpRequestBuilder$setCapability$lambda);
    // Inline function 'kotlin.collections.set' call
    capabilities.a3(key, capability);
  };
  protoOf(HttpRequestBuilder).t4n = function (key) {
    var tmp0_safe_receiver = this.m3y_1.x2c(get_ENGINE_CAPABILITIES_KEY());
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.t2(key);
  };
  function HttpRequest_0() {
  }
  function HttpRequestData(url, method, headers, body, executionContext, attributes) {
    this.g43_1 = url;
    this.h43_1 = method;
    this.i43_1 = headers;
    this.j43_1 = body;
    this.k43_1 = executionContext;
    this.l43_1 = attributes;
    var tmp0_safe_receiver = this.l43_1.x2c(get_ENGINE_CAPABILITIES_KEY());
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.u2();
    this.m43_1 = tmp1_elvis_lhs == null ? emptySet() : tmp1_elvis_lhs;
  }
  protoOf(HttpRequestData).toString = function () {
    return 'HttpRequestData(url=' + this.g43_1.toString() + ', method=' + this.h43_1.toString() + ')';
  };
  function ResponseAdapter() {
  }
  function HttpResponseData(statusCode, requestTime, headers, version, body, callContext) {
    this.l40_1 = statusCode;
    this.m40_1 = requestTime;
    this.n40_1 = headers;
    this.o40_1 = version;
    this.p40_1 = body;
    this.q40_1 = callContext;
    this.r40_1 = GMTDate();
  }
  protoOf(HttpResponseData).toString = function () {
    return 'HttpResponseData=(statusCode=' + this.l40_1.toString() + ')';
  };
  function isUpgradeRequest(_this__u8e3s4) {
    _init_properties_HttpRequest_kt__813lx1();
    return _this__u8e3s4.j43_1 instanceof ClientUpgradeContent;
  }
  function url(_this__u8e3s4, scheme, host, port, path, block) {
    scheme = scheme === VOID ? null : scheme;
    host = host === VOID ? null : host;
    port = port === VOID ? null : port;
    path = path === VOID ? null : path;
    var tmp;
    if (block === VOID) {
      tmp = url$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    _init_properties_HttpRequest_kt__813lx1();
    set(_this__u8e3s4.h3y_1, scheme, host, port, path, block);
  }
  function headers(_this__u8e3s4, block) {
    _init_properties_HttpRequest_kt__813lx1();
    // Inline function 'kotlin.apply' call
    var this_0 = _this__u8e3s4.j2s();
    block(this_0);
    return this_0;
  }
  function url$lambda(_this__u8e3s4) {
    _init_properties_HttpRequest_kt__813lx1();
    return Unit$instance;
  }
  var properties_initialized_HttpRequest_kt_zh09pz;
  function _init_properties_HttpRequest_kt__813lx1() {
    var state = properties_initialized_HttpRequest_kt_zh09pz;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRequest_kt_zh09pz = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ResponseAdapterAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(ResponseAdapter);
      var tmp_0 = !(null == null) && isInterface(null, ResponseAdapter);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(ResponseAdapter), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      ResponseAdapterAttributeKey = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpRequest_kt_zh09pz = 2;
      staticInitializationFailure(reason);
    }
  }
  var HttpRequestPipeline$Phases$instance;
  function HttpRequestPipeline$Phases$getInstance() {
    HttpRequestPipeline$static_init();
    return HttpRequestPipeline$Phases$instance;
  }
  var HttpRequestPipeline$static_init_state;
  function HttpRequestPipeline$static_init() {
    var state = HttpRequestPipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpRequestPipeline);
    }
    HttpRequestPipeline$static_init_state = 0;
    try {
      if (HttpRequestPipeline$Phases$instance == null)
        new HttpRequestPipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpRequestPipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpRequestPipeline$Phases() {
    HttpRequestPipeline$Phases$instance = this;
    this.j45_1 = new PipelinePhase('Before');
    this.k45_1 = new PipelinePhase('State');
    this.l45_1 = new PipelinePhase('Transform');
    this.m45_1 = new PipelinePhase('Render');
    this.n45_1 = new PipelinePhase('Send');
  }
  function HttpRequestPipeline(developmentMode) {
    HttpRequestPipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpRequestPipeline$static_init();
    Pipeline.call(this, [HttpRequestPipeline$Phases$getInstance().j45_1, HttpRequestPipeline$Phases$getInstance().k45_1, HttpRequestPipeline$Phases$getInstance().l45_1, HttpRequestPipeline$Phases$getInstance().m45_1, HttpRequestPipeline$Phases$getInstance().n45_1]);
    this.s4u_1 = developmentMode;
  }
  protoOf(HttpRequestPipeline).t2i = function () {
    return this.s4u_1;
  };
  var HttpSendPipeline$Phases$instance;
  function HttpSendPipeline$Phases$getInstance() {
    HttpSendPipeline$static_init();
    return HttpSendPipeline$Phases$instance;
  }
  var HttpSendPipeline$static_init_state;
  function HttpSendPipeline$static_init() {
    var state = HttpSendPipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpSendPipeline);
    }
    HttpSendPipeline$static_init_state = 0;
    try {
      if (HttpSendPipeline$Phases$instance == null)
        new HttpSendPipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpSendPipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpSendPipeline$Phases() {
    HttpSendPipeline$Phases$instance = this;
    this.p3y_1 = new PipelinePhase('Before');
    this.q3y_1 = new PipelinePhase('State');
    this.r3y_1 = new PipelinePhase('Monitoring');
    this.s3y_1 = new PipelinePhase('Engine');
    this.t3y_1 = new PipelinePhase('Receive');
  }
  function HttpSendPipeline(developmentMode) {
    HttpSendPipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpSendPipeline$static_init();
    Pipeline.call(this, [HttpSendPipeline$Phases$getInstance().p3y_1, HttpSendPipeline$Phases$getInstance().q3y_1, HttpSendPipeline$Phases$getInstance().r3y_1, HttpSendPipeline$Phases$getInstance().s3y_1, HttpSendPipeline$Phases$getInstance().t3y_1]);
    this.a4v_1 = developmentMode;
  }
  protoOf(HttpSendPipeline).t2i = function () {
    return this.a4v_1;
  };
  function get_BodyTypeAttributeKey() {
    _init_properties_RequestBody_kt__bo3lwf();
    return BodyTypeAttributeKey;
  }
  var BodyTypeAttributeKey;
  var properties_initialized_RequestBody_kt_agyv1b;
  function _init_properties_RequestBody_kt__bo3lwf() {
    var state = properties_initialized_RequestBody_kt_agyv1b;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_RequestBody_kt_agyv1b = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'BodyTypeAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(TypeInfo);
      var tmp_0 = null instanceof TypeInfo;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(TypeInfo), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      BodyTypeAttributeKey = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_RequestBody_kt_agyv1b = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_RN_BYTES() {
    _init_properties_FormDataContent_kt__7tvkbr();
    return RN_BYTES;
  }
  var RN_BYTES;
  function FormDataContent(formData) {
    OutgoingContent$ByteArrayContent.call(this);
    this.c4v_1 = formData;
    this.d4v_1 = toByteArray_0(formUrlEncode(this.c4v_1));
    this.e4v_1 = fromInt(this.d4v_1.length);
    this.f4v_1 = withCharset(ContentType$Application$getInstance().u2l_1, Charsets$getInstance().s2b_1);
  }
  protoOf(FormDataContent).y2x = function () {
    return this.e4v_1;
  };
  protoOf(FormDataContent).x2x = function () {
    return this.f4v_1;
  };
  protoOf(FormDataContent).z2x = function () {
    return this.d4v_1;
  };
  function MultiPartFormDataContent$MultiPartFormDataContent$rawParts$lambda($bytes) {
    return function () {
      // Inline function 'io.ktor.utils.io.core.buildPacket' call
      var builder = new Buffer();
      writeFully(builder, $bytes);
      return builder;
    };
  }
  function MultiPartFormDataContent$$writeToCOROUTINE$(_this__u8e3s4, channel, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.o4v_1 = _this__u8e3s4;
    this.p4v_1 = channel;
  }
  protoOf(MultiPartFormDataContent$$writeToCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 25;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.t8_1 = 21;
            this.t8_1 = 20;
            this.w4v_1 = this.o4v_1.f4w_1.t();
            this.s8_1 = 2;
            continue $sm;
          case 2:
            if (!this.w4v_1.u()) {
              this.s8_1 = 18;
              continue $sm;
            }

            this.v4v_1 = this.w4v_1.v();
            this.s8_1 = 3;
            suspendResult = writeFully_0(this.p4v_1, this.o4v_1.b4w_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.s8_1 = 4;
            suspendResult = writeFully_0(this.p4v_1, this.v4v_1.h4w_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.s8_1 = 5;
            suspendResult = writeFully_0(this.p4v_1, get_RN_BYTES(), VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            var tmp0_subject = this.v4v_1;
            if (tmp0_subject instanceof PreparedPart$InputPart) {
              this.u4v_1 = this.v4v_1.o4w_1();
              this.s8_1 = 7;
              continue $sm;
            } else {
              if (tmp0_subject instanceof PreparedPart$ChannelPart) {
                this.s8_1 = 6;
                suspendResult = copyTo_0(this.v4v_1.l4w_1(), this.p4v_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                noWhenBranchMatchedException();
              }
            }

            break;
          case 6:
            this.r4v_1 = suspendResult;
            this.s8_1 = 16;
            continue $sm;
          case 7:
            this.t4v_1 = this.u4v_1;
            this.s4v_1 = null;
            this.s8_1 = 8;
            continue $sm;
          case 8:
            this.s8_1 = 9;
            continue $sm;
          case 9:
            this.t8_1 = 13;
            this.t8_1 = 12;
            var input = this.t4v_1;
            this.s8_1 = 10;
            suspendResult = copyTo_1(input, this.p4v_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            this.s8_1 = 11;
            continue $sm;
          case 11:
            this.t8_1 = 20;
            closeFinally(this.t4v_1, this.s4v_1);
            this.s8_1 = 15;
            continue $sm;
          case 12:
            this.t8_1 = 13;
            if (this.v8_1 instanceof Error) {
              var e = this.v8_1;
              this.s4v_1 = e;
              throw e;
            } else {
              throw this.v8_1;
            }

          case 13:
            this.t8_1 = 20;
            var t = this.v8_1;
            closeFinally(this.t4v_1, this.s4v_1);
            throw t;
          case 14:
            this.t8_1 = 20;
            closeFinally(this.t4v_1, this.s4v_1);
            if (false) {
              this.s8_1 = 7;
              continue $sm;
            }

            this.s8_1 = 15;
            continue $sm;
          case 15:
            this.r4v_1 = Unit$instance;
            this.s8_1 = 16;
            continue $sm;
          case 16:
            this.s8_1 = 17;
            suspendResult = writeFully_0(this.p4v_1, get_RN_BYTES(), VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 17:
            this.s8_1 = 2;
            continue $sm;
          case 18:
            this.s8_1 = 19;
            suspendResult = writeFully_0(this.p4v_1, this.o4v_1.c4w_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 19:
            this.t8_1 = 25;
            this.s8_1 = 23;
            continue $sm;
          case 20:
            this.t8_1 = 21;
            if (this.v8_1 instanceof Error) {
              var cause = this.v8_1;
              close(this.p4v_1, cause);
              this.t8_1 = 25;
              this.s8_1 = 23;
              continue $sm;
            } else {
              throw this.v8_1;
            }

          case 21:
            this.t8_1 = 25;
            this.q4v_1 = this.v8_1;
            this.s8_1 = 22;
            suspendResult = this.p4v_1.b22(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 22:
            throw this.q4v_1;
          case 23:
            this.t8_1 = 25;
            this.s8_1 = 24;
            suspendResult = this.p4v_1.b22(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 24:
            return Unit$instance;
          case 25:
            throw this.v8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.t8_1 === 25) {
          throw e_0;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e_0;
        }
      }
     while (true);
  };
  function MultiPartFormDataContent(parts, boundary, contentType) {
    boundary = boundary === VOID ? generateBoundary() : boundary;
    contentType = contentType === VOID ? ContentType$MultiPart$getInstance().x2m_1.x2n('boundary', boundary) : contentType;
    OutgoingContent$WriteChannelContent.call(this);
    this.y4v_1 = parts;
    this.z4v_1 = boundary;
    this.a4w_1 = contentType;
    this.b4w_1 = toByteArray_0('--' + this.z4v_1 + '\r\n');
    this.c4w_1 = toByteArray_0('--' + this.z4v_1 + '--\r\n');
    this.d4w_1 = this.c4w_1.length;
    this.e4w_1 = imul(get_RN_BYTES().length, 2) + this.b4w_1.length | 0;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.y4v_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var headersBuilder = BytePacketBuilder();
      var _iterator__ex2g4s_0 = item.s2z_1.d2f().t();
      while (_iterator__ex2g4s_0.u()) {
        var _destruct__k2r9zo = _iterator__ex2g4s_0.v();
        // Inline function 'kotlin.collections.component1' call
        var key = _destruct__k2r9zo.m1();
        // Inline function 'kotlin.collections.component2' call
        var values = _destruct__k2r9zo.n1();
        writeText(headersBuilder, key + ': ' + joinToString(values, '; '));
        writeFully(headersBuilder, get_RN_BYTES());
      }
      var tmp0_safe_receiver = item.s2z_1.n2e('Content-Length');
      var bodySize = tmp0_safe_receiver == null ? null : toLong(tmp0_safe_receiver);
      var tmp;
      if (item instanceof PartData$FileItem) {
        var headers = readByteArray(build(headersBuilder));
        var tmp_0;
        if (bodySize == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.Long.plus' call
          var other = this.e4w_1;
          tmp_0 = add(bodySize, fromInt(other));
        }
        var tmp3_safe_receiver = tmp_0;
        var tmp_1;
        if (tmp3_safe_receiver == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.Long.plus' call
          var other_0 = headers.length;
          tmp_1 = add(tmp3_safe_receiver, fromInt(other_0));
        }
        var size = tmp_1;
        tmp = new PreparedPart$ChannelPart(headers, item.u4w_1, size);
      } else {
        if (item instanceof PartData$BinaryItem) {
          var headers_0 = readByteArray(build(headersBuilder));
          var tmp_2;
          if (bodySize == null) {
            tmp_2 = null;
          } else {
            // Inline function 'kotlin.Long.plus' call
            var other_1 = this.e4w_1;
            tmp_2 = add(bodySize, fromInt(other_1));
          }
          var tmp5_safe_receiver = tmp_2;
          var tmp_3;
          if (tmp5_safe_receiver == null) {
            tmp_3 = null;
          } else {
            // Inline function 'kotlin.Long.plus' call
            var other_2 = headers_0.length;
            tmp_3 = add(tmp5_safe_receiver, fromInt(other_2));
          }
          var size_0 = tmp_3;
          tmp = new PreparedPart$InputPart(headers_0, item.k2z_1, size_0);
        } else {
          if (item instanceof PartData$FormItem) {
            // Inline function 'io.ktor.utils.io.core.buildPacket' call
            var builder = new Buffer();
            writeText(builder, item.e2z_1);
            var bytes = readByteArray(builder);
            var provider = MultiPartFormDataContent$MultiPartFormDataContent$rawParts$lambda(bytes);
            if (bodySize == null) {
              writeText(headersBuilder, 'Content-Length' + ': ' + bytes.length);
              writeFully(headersBuilder, get_RN_BYTES());
            }
            var headers_1 = readByteArray(build(headersBuilder));
            var size_1 = (bytes.length + this.e4w_1 | 0) + headers_1.length | 0;
            tmp = new PreparedPart$InputPart(headers_1, provider, fromInt(size_1));
          } else {
            if (item instanceof PartData$BinaryChannelItem) {
              var headers_2 = readByteArray(build(headersBuilder));
              var tmp_4;
              if (bodySize == null) {
                tmp_4 = null;
              } else {
                // Inline function 'kotlin.Long.plus' call
                var other_3 = this.e4w_1;
                tmp_4 = add(bodySize, fromInt(other_3));
              }
              var tmp7_safe_receiver = tmp_4;
              var tmp_5;
              if (tmp7_safe_receiver == null) {
                tmp_5 = null;
              } else {
                // Inline function 'kotlin.Long.plus' call
                var other_4 = headers_2.length;
                tmp_5 = add(tmp7_safe_receiver, fromInt(other_4));
              }
              var size_2 = tmp_5;
              tmp = new PreparedPart$ChannelPart(headers_2, item.q2z_1, size_2);
            } else {
              noWhenBranchMatchedException();
            }
          }
        }
      }
      var tmp$ret$2 = tmp;
      destination.c1(tmp$ret$2);
    }
    this.f4w_1 = destination;
    this.g4w_1 = null;
    var rawLength = new Long(0, 0);
    var _iterator__ex2g4s_1 = this.f4w_1.t();
    $l$loop: while (_iterator__ex2g4s_1.u()) {
      var part = _iterator__ex2g4s_1.v();
      var size_3 = part.i4w_1;
      if (size_3 == null) {
        rawLength = null;
        break $l$loop;
      }
      var tmp0_safe_receiver_0 = rawLength;
      rawLength = tmp0_safe_receiver_0 == null ? null : add(tmp0_safe_receiver_0, size_3);
    }
    if (!(rawLength == null)) {
      var tmp0 = rawLength;
      // Inline function 'kotlin.Long.plus' call
      var other_5 = this.d4w_1;
      rawLength = add(tmp0, fromInt(other_5));
    }
    this.g4w_1 = rawLength;
  }
  protoOf(MultiPartFormDataContent).x2x = function () {
    return this.a4w_1;
  };
  protoOf(MultiPartFormDataContent).y2x = function () {
    return this.g4w_1;
  };
  protoOf(MultiPartFormDataContent).z2z = function (channel, $completion) {
    return (new MultiPartFormDataContent$$writeToCOROUTINE$(this, channel, $completion)).a9();
  };
  function generateBoundary() {
    _init_properties_FormDataContent_kt__7tvkbr();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this_0.q(toString_1(Random$Default$getInstance().mg(), 16));
      }
       while (inductionVariable < 32);
    var tmp$ret$0 = this_0.toString();
    return take(tmp$ret$0, 70);
  }
  function PreparedPart$InputPart(headers, provider, size) {
    PreparedPart.call(this, headers, size);
    this.o4w_1 = provider;
  }
  function PreparedPart$ChannelPart(headers, provider, size) {
    PreparedPart.call(this, headers, size);
    this.l4w_1 = provider;
  }
  function PreparedPart(headers, size) {
    this.h4w_1 = headers;
    this.i4w_1 = size;
  }
  function copyTo_1(_this__u8e3s4, channel, $completion) {
    return writePacket(channel, _this__u8e3s4, $completion);
  }
  var properties_initialized_FormDataContent_kt_w3e0rf;
  function _init_properties_FormDataContent_kt__7tvkbr() {
    var state = properties_initialized_FormDataContent_kt_w3e0rf;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_FormDataContent_kt_w3e0rf = 0;
    try {
      RN_BYTES = toByteArray_0('\r\n');
    } catch ($p) {
      var reason = $p;
      properties_initialized_FormDataContent_kt_w3e0rf = 2;
      staticInitializationFailure(reason);
    }
  }
  function FormBuilder() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.v4w_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(FormBuilder).w4w = function (key, value, headers) {
    var tmp0 = this.v4w_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new FormPart(key, value, headers);
    tmp0.c1(element);
  };
  protoOf(FormBuilder).x4w = function (key, value, headers, $super) {
    headers = headers === VOID ? Headers$Companion$getInstance().z2n_1 : headers;
    var tmp;
    if ($super === VOID) {
      this.w4w(key, value, headers);
      tmp = Unit$instance;
    } else {
      tmp = $super.w4w.call(this, key, value, headers);
    }
    return tmp;
  };
  protoOf(FormBuilder).y4w = function (key, value, headers) {
    var tmp0 = this.v4w_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new FormPart(key, value, headers);
    tmp0.c1(element);
  };
  protoOf(FormBuilder).z4w = function () {
    return this.v4w_1;
  };
  function formData(values) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var result = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var inductionVariable = 0;
    var last = values.length;
    while (inductionVariable < last) {
      var element = values[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var key = element.ig();
      var value = element.jg();
      var headers = element.d4x();
      // Inline function 'kotlin.apply' call
      var this_0 = new HeadersBuilder();
      this_0.p2f('Content-Disposition', 'form-data; name=' + quoteForMultipart(key));
      this_0.q2f(headers);
      var partHeaders = this_0;
      var tmp;
      if (typeof value === 'string') {
        tmp = new PartData$FormItem(value, formData$lambda, partHeaders.c2o());
      } else {
        if (isNumber(value)) {
          var tmp_0 = toString(value);
          tmp = new PartData$FormItem(tmp_0, formData$lambda_0, partHeaders.c2o());
        } else {
          if (typeof value === 'boolean') {
            var tmp_1 = value.toString();
            tmp = new PartData$FormItem(tmp_1, formData$lambda_1, partHeaders.c2o());
          } else {
            if (isByteArray(value)) {
              partHeaders.p2f('Content-Length', value.length.toString());
              var tmp_2 = formData$lambda_2(value);
              tmp = new PartData$BinaryItem(tmp_2, formData$lambda_3, partHeaders.c2o());
            } else {
              if (isInterface(value, Source)) {
                if (value instanceof Buffer) {
                  partHeaders.p2f('Content-Length', get_remaining(value).toString());
                }
                var tmp_3 = formData$lambda_4(value);
                tmp = new PartData$BinaryItem(tmp_3, formData$lambda_5(value), partHeaders.c2o());
              } else {
                if (value instanceof InputProvider) {
                  var size = value.g4x_1;
                  if (!(size == null)) {
                    partHeaders.p2f('Content-Length', size.toString());
                  }
                  tmp = new PartData$BinaryItem(value.h4x_1, formData$lambda_6, partHeaders.c2o());
                } else {
                  if (value instanceof ChannelProvider) {
                    var size_0 = value.e4x_1;
                    if (!(size_0 == null)) {
                      partHeaders.p2f('Content-Length', size_0.toString());
                    }
                    tmp = new PartData$BinaryChannelItem(value.f4x_1, partHeaders.c2o());
                  } else {
                    // Inline function 'kotlin.error' call
                    var message = 'Unknown form content type: ' + toString(value);
                    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                  }
                }
              }
            }
          }
        }
      }
      var part = tmp;
      // Inline function 'kotlin.collections.plusAssign' call
      result.c1(part);
    }
    return result;
  }
  function FormPart(key, value, headers) {
    headers = headers === VOID ? Headers$Companion$getInstance().z2n_1 : headers;
    this.a4x_1 = key;
    this.b4x_1 = value;
    this.c4x_1 = headers;
  }
  protoOf(FormPart).ig = function () {
    return this.a4x_1;
  };
  protoOf(FormPart).jg = function () {
    return this.b4x_1;
  };
  protoOf(FormPart).d4x = function () {
    return this.c4x_1;
  };
  protoOf(FormPart).toString = function () {
    return 'FormPart(' + 'key=' + this.a4x_1 + ', ' + 'value=' + toString(this.b4x_1) + ', ' + 'headers=' + toString(this.c4x_1) + ')';
  };
  protoOf(FormPart).hashCode = function () {
    var result = getStringHashCode(this.a4x_1);
    result = imul(result, 31) + hashCode(this.b4x_1) | 0;
    result = imul(result, 31) + hashCode(this.c4x_1) | 0;
    return result;
  };
  protoOf(FormPart).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof FormPart))
      return false;
    if (!(this.a4x_1 === other.a4x_1))
      return false;
    if (!equals(this.b4x_1, other.b4x_1))
      return false;
    if (!equals(this.c4x_1, other.c4x_1))
      return false;
    return true;
  };
  function InputProvider() {
  }
  function ChannelProvider() {
  }
  function quoteForMultipart(_this__u8e3s4) {
    return isQuoted(_this__u8e3s4) ? _this__u8e3s4 : quote(_this__u8e3s4);
  }
  function formData$lambda() {
    return Unit$instance;
  }
  function formData$lambda_0() {
    return Unit$instance;
  }
  function formData$lambda_1() {
    return Unit$instance;
  }
  function formData$lambda_2($value) {
    return function () {
      return ByteReadPacket($value);
    };
  }
  function formData$lambda_3() {
    return Unit$instance;
  }
  function formData$lambda_4($value) {
    return function () {
      return $value.c1c();
    };
  }
  function formData$lambda_5($value) {
    return function () {
      $value.m4();
      return Unit$instance;
    };
  }
  function formData$lambda_6() {
    return Unit$instance;
  }
  function header(_this__u8e3s4, key, value) {
    var tmp;
    if (value == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      _this__u8e3s4.j2s().p2f(key, toString(value));
      tmp = Unit$instance;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? Unit$instance : tmp1_elvis_lhs;
  }
  function DefaultHttpResponse(call, responseData) {
    HttpResponse.call(this);
    this.i4x_1 = call;
    this.j4x_1 = responseData.q40_1;
    this.k4x_1 = responseData.l40_1;
    this.l4x_1 = responseData.o40_1;
    this.m4x_1 = responseData.m40_1;
    this.n4x_1 = responseData.r40_1;
    var tmp = responseData.p40_1;
    var tmp0_elvis_lhs = isInterface(tmp, ByteReadChannel) ? tmp : null;
    this.o4x_1 = tmp0_elvis_lhs == null ? ByteReadChannel$Companion$getInstance().y23_1 : tmp0_elvis_lhs;
    this.p4x_1 = responseData.n40_1;
  }
  protoOf(DefaultHttpResponse).x3z = function () {
    return this.i4x_1;
  };
  protoOf(DefaultHttpResponse).j1e = function () {
    return this.j4x_1;
  };
  protoOf(DefaultHttpResponse).g40 = function () {
    return this.k4x_1;
  };
  protoOf(DefaultHttpResponse).h40 = function () {
    return this.l4x_1;
  };
  protoOf(DefaultHttpResponse).i40 = function () {
    return this.m4x_1;
  };
  protoOf(DefaultHttpResponse).j40 = function () {
    return this.n4x_1;
  };
  protoOf(DefaultHttpResponse).f40 = function () {
    return this.o4x_1;
  };
  protoOf(DefaultHttpResponse).j2s = function () {
    return this.p4x_1;
  };
  function HttpResponse() {
  }
  protoOf(HttpResponse).toString = function () {
    return 'HttpResponse[' + get_request(this).z3z().toString() + ', ' + this.g40().toString() + ']';
  };
  function get_request(_this__u8e3s4) {
    return _this__u8e3s4.x3z().q3z();
  }
  function bodyAsText(_this__u8e3s4, fallbackCharset, $completion) {
    fallbackCharset = fallbackCharset === VOID ? Charsets$getInstance().s2b_1 : fallbackCharset;
    return (new $bodyAsTextCOROUTINE$(_this__u8e3s4, fallbackCharset, $completion)).a9();
  }
  function $bodyAsTextCOROUTINE$(_this__u8e3s4, fallbackCharset, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y4x_1 = _this__u8e3s4;
    this.z4x_1 = fallbackCharset;
  }
  protoOf($bodyAsTextCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            var tmp0_elvis_lhs = charset_0(this.y4x_1);
            var originCharset = tmp0_elvis_lhs == null ? this.z4x_1 : tmp0_elvis_lhs;
            this.a4y_1 = originCharset.j2c();
            var this_0 = this.y4x_1;
            this.s8_1 = 1;
            var tmp_0 = this_0.x3z();
            var tmp_1 = getKClass(Source);
            var tmp_2 = !(null == null) && isInterface(null, Source);
            var tmp_3;
            try {
              tmp_3 = createKType(getKClass(Source), arrayOf([]), false);
            } catch ($p) {
              var tmp_4;
              if ($p instanceof Error) {
                var _unused_var__etf5q3 = $p;
                tmp_4 = null;
              } else {
                throw $p;
              }
              tmp_3 = tmp_4;
            }

            suspendResult = tmp_0.u3z(new TypeInfo(tmp_1, tmp_2, tmp_3), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp_5 = ensureNotNull(suspendResult);
            var input = isInterface(tmp_5, Source) ? tmp_5 : THROW_CCE();
            return decode(this.a4y_1, input);
          case 2:
            throw this.v8_1;
        }
      } catch ($p_0) {
        var e = $p_0;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  var HttpReceivePipeline$Phases$instance;
  function HttpReceivePipeline$Phases$getInstance() {
    HttpReceivePipeline$static_init();
    return HttpReceivePipeline$Phases$instance;
  }
  var HttpReceivePipeline$static_init_state;
  function HttpReceivePipeline$static_init() {
    var state = HttpReceivePipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpReceivePipeline);
    }
    HttpReceivePipeline$static_init_state = 0;
    try {
      if (HttpReceivePipeline$Phases$instance == null)
        new HttpReceivePipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpReceivePipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpReceivePipeline$Phases() {
    HttpReceivePipeline$Phases$instance = this;
    this.d46_1 = new PipelinePhase('Before');
    this.e46_1 = new PipelinePhase('State');
    this.f46_1 = new PipelinePhase('After');
  }
  function HttpReceivePipeline(developmentMode) {
    HttpReceivePipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpReceivePipeline$static_init();
    Pipeline.call(this, [HttpReceivePipeline$Phases$getInstance().d46_1, HttpReceivePipeline$Phases$getInstance().e46_1, HttpReceivePipeline$Phases$getInstance().f46_1]);
    this.i4y_1 = developmentMode;
  }
  protoOf(HttpReceivePipeline).t2i = function () {
    return this.i4y_1;
  };
  var HttpResponsePipeline$Phases$instance;
  function HttpResponsePipeline$Phases$getInstance() {
    HttpResponsePipeline$static_init();
    return HttpResponsePipeline$Phases$instance;
  }
  var HttpResponsePipeline$static_init_state;
  function HttpResponsePipeline$static_init() {
    var state = HttpResponsePipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpResponsePipeline);
    }
    HttpResponsePipeline$static_init_state = 0;
    try {
      if (HttpResponsePipeline$Phases$instance == null)
        new HttpResponsePipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpResponsePipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpResponsePipeline$Phases() {
    HttpResponsePipeline$Phases$instance = this;
    this.f3z_1 = new PipelinePhase('Receive');
    this.g3z_1 = new PipelinePhase('Parse');
    this.h3z_1 = new PipelinePhase('Transform');
    this.i3z_1 = new PipelinePhase('State');
    this.j3z_1 = new PipelinePhase('After');
  }
  function HttpResponsePipeline(developmentMode) {
    HttpResponsePipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpResponsePipeline$static_init();
    Pipeline.call(this, [HttpResponsePipeline$Phases$getInstance().f3z_1, HttpResponsePipeline$Phases$getInstance().g3z_1, HttpResponsePipeline$Phases$getInstance().h3z_1, HttpResponsePipeline$Phases$getInstance().i3z_1, HttpResponsePipeline$Phases$getInstance().j3z_1]);
    this.q4y_1 = developmentMode;
  }
  protoOf(HttpResponsePipeline).t2i = function () {
    return this.q4y_1;
  };
  function HttpResponseContainer(expectedType, response) {
    this.d41_1 = expectedType;
    this.e41_1 = response;
  }
  protoOf(HttpResponseContainer).ig = function () {
    return this.d41_1;
  };
  protoOf(HttpResponseContainer).jg = function () {
    return this.e41_1;
  };
  protoOf(HttpResponseContainer).toString = function () {
    return 'HttpResponseContainer(' + 'expectedType=' + this.d41_1.toString() + ', ' + 'response=' + toString(this.e41_1) + ')';
  };
  protoOf(HttpResponseContainer).hashCode = function () {
    var result = this.d41_1.hashCode();
    result = imul(result, 31) + hashCode(this.e41_1) | 0;
    return result;
  };
  protoOf(HttpResponseContainer).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpResponseContainer))
      return false;
    if (!this.d41_1.equals(other.d41_1))
      return false;
    if (!equals(this.e41_1, other.e41_1))
      return false;
    return true;
  };
  function HttpStatement$$fetchResponseCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.z4y_1 = _this__u8e3s4;
  }
  protoOf(HttpStatement$$fetchResponseCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 7;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.t8_1 = 6;
            var builder = (new HttpRequestBuilder()).b44(this.z4y_1.d4z_1);
            this.s8_1 = 2;
            suspendResult = this.z4y_1.e4z_1.k3z(builder, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.c4z_1 = suspendResult;
            this.s8_1 = 3;
            suspendResult = save(this.c4z_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.b4z_1 = suspendResult.h3x();
            this.s8_1 = 4;
            suspendResult = this.z4y_1.f4z(this.c4z_1.h3x(), null, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            return this.b4z_1;
          case 5:
            return this.a4z_1;
          case 6:
            this.t8_1 = 7;
            if (this.v8_1 instanceof CancellationException) {
              var cause = this.v8_1;
              throw unwrapCancellationException(cause);
            } else {
              throw this.v8_1;
            }

          case 7:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 7) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function HttpStatement(builder, client) {
    this.d4z_1 = builder;
    this.e4z_1 = client;
  }
  protoOf(HttpStatement).g4z = function ($completion) {
    return this.h4z($completion);
  };
  protoOf(HttpStatement).h4z = function ($completion) {
    return (new HttpStatement$$fetchResponseCOROUTINE$(this, $completion)).a9();
  };
  protoOf(HttpStatement).f4z = function (_this__u8e3s4, cause, $completion) {
    var tmp = get_job(_this__u8e3s4.j1e());
    var job = isInterface(tmp, CompletableJob) ? tmp : THROW_CCE();
    // Inline function 'kotlin.runCatching' call
    var tmp_0;
    try {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = engineContentForCleanup(_this__u8e3s4);
      tmp_0 = Result$__init__impl__6qmjmw(value);
    } catch ($p) {
      var tmp_1;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Result$Companion.failure' call
        tmp_1 = Result$__init__impl__6qmjmw(createFailure(e));
      } else {
        throw $p;
      }
      tmp_0 = tmp_1;
    }
    // Inline function 'kotlin.Result.getOrNull' call
    var this_0 = tmp_0;
    var content = Result$__get_isFailure__impl__57ml9p(this_0) ? null : Result$__get_value__impl__988e58(this_0);
    if (cause == null) {
      var contentIsClosedForRead = (content == null ? null : content.w21()) === true;
      var contentCloseCause = content == null ? null : content.h20();
      if (contentIsClosedForRead && contentCloseCause == null) {
        job.l1l();
      } else {
        // Inline function 'io.ktor.client.statement.toCancellationException' call
        var message = 'Response body was abandoned';
        var tmp0_elvis_lhs = contentCloseCause instanceof CancellationException ? contentCloseCause : null;
        var tmp$ret$5 = tmp0_elvis_lhs == null ? CancellationException$CancellationException_init_$Create$(message, contentCloseCause) : tmp0_elvis_lhs;
        job.s1f(tmp$ret$5);
      }
    } else {
      // Inline function 'io.ktor.client.statement.toCancellationException' call
      var message_0 = 'Exception occurred during request execution';
      var tmp0_elvis_lhs_0 = cause instanceof CancellationException ? cause : null;
      var tmp$ret$6 = tmp0_elvis_lhs_0 == null ? CancellationException$CancellationException_init_$Create$(message_0, cause) : tmp0_elvis_lhs_0;
      job.s1f(tmp$ret$6);
    }
    // Inline function 'kotlin.runCatching' call
    try {
      var tmp_2;
      if (content == null) {
        tmp_2 = null;
      } else {
        cancel_1(content);
        tmp_2 = Unit$instance;
      }
      // Inline function 'kotlin.Result$Companion.success' call
      var value_0 = tmp_2;
      Result$__init__impl__6qmjmw(value_0);
    } catch ($p_0) {
      if ($p_0 instanceof Error) {
        var e_0 = $p_0;
        // Inline function 'kotlin.Result$Companion.failure' call
        Result$__init__impl__6qmjmw(createFailure(e_0));
      } else {
        throw $p_0;
      }
    }
    return job.p1f($completion);
  };
  protoOf(HttpStatement).toString = function () {
    return 'HttpStatement[' + this.d4z_1.h3y_1.toString() + ']';
  };
  function engineContentForCleanup(_this__u8e3s4) {
    if (get_isSaved(_this__u8e3s4))
      return ByteReadChannel$Companion$getInstance().y23_1;
    var origin = resolveOrigin(_this__u8e3s4);
    var tmp;
    if (origin instanceof DefaultHttpResponse) {
      tmp = origin.o4x_1;
    } else {
      if (origin instanceof SavedHttpResponse) {
        tmp = ByteReadChannel$Companion$getInstance().y23_1;
      } else {
        tmp = null;
      }
    }
    return tmp;
  }
  function observable(_this__u8e3s4, context, contentLength, listener) {
    return writer(GlobalScope$instance, context, true, observable$slambda_0(_this__u8e3s4, listener, contentLength, null)).u23_1;
  }
  function observable$slambda($this_observable, $listener, $contentLength, resultContinuation) {
    this.q4z_1 = $this_observable;
    this.r4z_1 = $listener;
    this.s4z_1 = $contentLength;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(observable$slambda).l3u = function ($this$writer, $completion) {
    return this.m3u($this$writer, $completion).a9();
  };
  protoOf(observable$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.l3u(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(observable$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 16;
            this.z4z_1 = get_ByteArrayPool();
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.v4z_1 = this.z4z_1;
            this.u4z_1 = this.v4z_1.g2c();
            this.s8_1 = 2;
            continue $sm;
          case 2:
            this.s8_1 = 3;
            continue $sm;
          case 3:
            this.t8_1 = 15;
            this.y4z_1 = this.u4z_1;
            this.w4z_1 = new Long(0, 0);
            this.s8_1 = 4;
            continue $sm;
          case 4:
            if (!!this.q4z_1.w21()) {
              this.s8_1 = 9;
              continue $sm;
            }

            this.s8_1 = 5;
            suspendResult = readAvailable(this.q4z_1, this.y4z_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.x4z_1 = suspendResult;
            if (this.x4z_1 <= 0) {
              this.s8_1 = 4;
              continue $sm;
            } else {
              this.s8_1 = 6;
              continue $sm;
            }

          case 6:
            this.s8_1 = 7;
            suspendResult = writeFully_0(this.t4z_1.p29_1, this.y4z_1, 0, this.x4z_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            var tmp0 = this.w4z_1;
            var other = this.x4z_1;
            this.w4z_1 = add(tmp0, fromInt(other));
            this.s8_1 = 8;
            suspendResult = this.r4z_1.h42(this.w4z_1, this.s4z_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            this.s8_1 = 4;
            continue $sm;
          case 9:
            var closedCause = this.q4z_1.h20();
            close(this.t4z_1.p29_1, closedCause);
            if (closedCause == null && equalsLong(this.w4z_1, new Long(0, 0))) {
              this.s8_1 = 10;
              suspendResult = this.r4z_1.h42(this.w4z_1, this.s4z_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 11;
              continue $sm;
            }

          case 10:
            this.s8_1 = 11;
            continue $sm;
          case 11:
            this.t8_1 = 16;
            this.s8_1 = 12;
            continue $sm;
          case 12:
            this.t8_1 = 16;
            this.v4z_1.h2c(this.u4z_1);
            this.s8_1 = 14;
            continue $sm;
          case 13:
            this.t8_1 = 16;
            this.v4z_1.h2c(this.u4z_1);
            if (false) {
              this.s8_1 = 1;
              continue $sm;
            }

            this.s8_1 = 14;
            continue $sm;
          case 14:
            return Unit$instance;
          case 15:
            this.t8_1 = 16;
            var t = this.v8_1;
            this.v4z_1.h2c(this.u4z_1);
            throw t;
          case 16:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 16) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(observable$slambda).m3u = function ($this$writer, completion) {
    var i = new observable$slambda(this.q4z_1, this.r4z_1, this.s4z_1, completion);
    i.t4z_1 = $this$writer;
    return i;
  };
  function observable$slambda_0($this_observable, $listener, $contentLength, resultContinuation) {
    var i = new observable$slambda($this_observable, $listener, $contentLength, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.l3u($this$writer, $completion);
    }, 1);
  }
  function get_HttpRequestCreated() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpRequestCreated;
  }
  var HttpRequestCreated;
  function get_HttpRequestIsReadyForSending() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpRequestIsReadyForSending;
  }
  var HttpRequestIsReadyForSending;
  function get_HttpResponseReceived() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpResponseReceived;
  }
  var HttpResponseReceived;
  function get_HttpResponseReceiveFailed() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpResponseReceiveFailed;
  }
  var HttpResponseReceiveFailed;
  function get_HttpResponseCancelled() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpResponseCancelled;
  }
  var HttpResponseCancelled;
  function HttpResponseReceiveFail(response, cause) {
    this.a50_1 = response;
    this.b50_1 = cause;
  }
  var properties_initialized_ClientEvents_kt_rdee4m;
  function _init_properties_ClientEvents_kt__xuvbz8() {
    var state = properties_initialized_ClientEvents_kt_rdee4m;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ClientEvents_kt_rdee4m = 0;
    try {
      HttpRequestCreated = new EventDefinition();
      HttpRequestIsReadyForSending = new EventDefinition();
      HttpResponseReceived = new EventDefinition();
      HttpResponseReceiveFailed = new EventDefinition();
      HttpResponseCancelled = new EventDefinition();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ClientEvents_kt_rdee4m = 2;
      staticInitializationFailure(reason);
    }
  }
  var EmptyContent$instance;
  function EmptyContent$getInstance() {
    if (EmptyContent$instance == null)
      new EmptyContent();
    return EmptyContent$instance;
  }
  function EmptyContent() {
    EmptyContent$instance = this;
    OutgoingContent$NoContent.call(this);
    this.d50_1 = new Long(0, 0);
  }
  protoOf(EmptyContent).y2x = function () {
    return this.d50_1;
  };
  protoOf(EmptyContent).toString = function () {
    return 'EmptyContent';
  };
  protoOf(EmptyContent).hashCode = function () {
    return 1450860306;
  };
  protoOf(EmptyContent).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof EmptyContent))
      return false;
    return true;
  };
  function get_DecompressionListAttribute() {
    _init_properties_HeadersUtils_kt__fb6dxx();
    return DecompressionListAttribute;
  }
  var DecompressionListAttribute;
  function dropCompressionHeaders(_this__u8e3s4, method, attributes, alwaysRemove) {
    alwaysRemove = alwaysRemove === VOID ? false : alwaysRemove;
    _init_properties_HeadersUtils_kt__fb6dxx();
    if (method.equals(HttpMethod$Companion$getInstance().p2s_1) || method.equals(HttpMethod$Companion$getInstance().q2s_1))
      return Unit$instance;
    var header = _this__u8e3s4.n2e('Content-Encoding');
    if (header == null) {
      if (!alwaysRemove)
        return Unit$instance;
    } else {
      var tmp = get_DecompressionListAttribute();
      attributes.c2d(tmp, dropCompressionHeaders$lambda).c1(header);
    }
    _this__u8e3s4.r2f('Content-Encoding');
    _this__u8e3s4.r2f('Content-Length');
  }
  function dropCompressionHeaders$lambda() {
    _init_properties_HeadersUtils_kt__fb6dxx();
    // Inline function 'kotlin.collections.mutableListOf' call
    return ArrayList$ArrayList_init_$Create$();
  }
  var properties_initialized_HeadersUtils_kt_8c3zal;
  function _init_properties_HeadersUtils_kt__fb6dxx() {
    var state = properties_initialized_HeadersUtils_kt_8c3zal;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HeadersUtils_kt_8c3zal = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'DecompressionListAttribute';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(KtMutableList);
      var tmp_0 = !(null == null) && isInterface(null, KtMutableList);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(KtMutableList), arrayOf([createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().zb(), arrayOf([]), false))]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      DecompressionListAttribute = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HeadersUtils_kt_8c3zal = 2;
      staticInitializationFailure(reason);
    }
  }
  function buildHeaders(block) {
    var tmp;
    if (block === VOID) {
      tmp = buildHeaders$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    // Inline function 'kotlin.apply' call
    var this_0 = new HeadersBuilder();
    block(this_0);
    return this_0.c2o();
  }
  function buildHeaders$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  var FetchOptions$Companion$instance;
  function FetchOptions$Companion$getInstance() {
    FetchOptions$static_init();
    return FetchOptions$Companion$instance;
  }
  var FetchOptions$static_init_state;
  function FetchOptions$static_init() {
    var state = FetchOptions$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(FetchOptions);
    }
    FetchOptions$static_init_state = 0;
    try {
      if (FetchOptions$Companion$instance == null)
        new FetchOptions$Companion();
    } catch ($p) {
      var reason = $p;
      FetchOptions$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function FetchOptions$Companion() {
    FetchOptions$Companion$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'FetchOptions';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(FetchOptions);
    var tmp_0 = null instanceof FetchOptions;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(FetchOptions), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.e50_1 = new AttributeKey(name, tmp$ret$1);
  }
  function FetchOptions(requestInit) {
    FetchOptions$Companion$getInstance();
    FetchOptions$static_init();
    this.f50_1 = requestInit;
  }
  function get_initHook() {
    return initHook;
  }
  var initHook;
  var Js$instance;
  function Js() {
  }
  protoOf(Js).g50 = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = new JsClientEngineConfig();
    block(this_0);
    return new JsClientEngine(this_0);
  };
  protoOf(Js).l3z = function (block) {
    return this.g50(block);
  };
  protoOf(Js).toString = function () {
    return 'Js';
  };
  protoOf(Js).hashCode = function () {
    return -527824213;
  };
  protoOf(Js).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Js))
      return false;
    return true;
  };
  function JsClientEngineConfig$JsClientEngineConfig$requestInit$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function JsClientEngineConfig() {
    HttpClientEngineConfig.call(this);
    this.l50_1 = JsClientEngineConfig$JsClientEngineConfig$requestInit$lambda;
    this.m50_1 = JsClientEngineConfig$fetch$ref();
    this.n50_1 = Object.create(null);
  }
  function initHook$init$() {
    engines$getInstance().p50(Js$instance);
    return Unit$instance;
  }
  function JsClientEngine$createWebSocket($this, urlString_capturingHack, headers, $completion) {
    return (new JsClientEngine$$createWebSocketCOROUTINE$($this, urlString_capturingHack, headers, $completion)).a9();
  }
  function JsClientEngine$executeWebSocketRequest($this, request, callContext, $completion) {
    return (new JsClientEngine$$executeWebSocketRequestCOROUTINE$($this, request, callContext, $completion)).a9();
  }
  function JsClientEngine$JsClientEngine$execute$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function JsClientEngine$createWebSocket$headers_capturingHack$1() {
  }
  function JsClientEngine$JsClientEngine$createWebSocket$lambda($headers_capturingHack) {
    return function (name, values) {
      $headers_capturingHack[name] = joinToString(values, ',');
      return Unit$instance;
    };
  }
  function JsClientEngine$$executeCOROUTINE$(_this__u8e3s4, data, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.c52_1 = _this__u8e3s4;
    this.d52_1 = data;
  }
  protoOf(JsClientEngine$$executeCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 6;
            this.s8_1 = 1;
            suspendResult = callContext(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.e52_1 = suspendResult;
            this.g52_1 = this.d52_1.l43_1.w2c(get_CLIENT_CONFIG());
            if (isUpgradeRequest(this.d52_1)) {
              this.s8_1 = 5;
              suspendResult = JsClientEngine$executeWebSocketRequest(this.c52_1, this.d52_1, this.e52_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 2;
              continue $sm;
            }

          case 2:
            this.f52_1 = GMTDate();
            this.s8_1 = 3;
            suspendResult = ktor_toRaw(this.d52_1, this.g52_1, this.e52_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            var rawRequest = suspendResult;
            var tmp0_safe_receiver = this.d52_1.l43_1.x2c(FetchOptions$Companion$getInstance().e50_1);
            var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.f50_1;
            var tmp_0;
            if (tmp1_elvis_lhs == null) {
              tmp_0 = JsClientEngine$JsClientEngine$execute$lambda;
            } else {
              tmp_0 = tmp1_elvis_lhs;
            }

            var fetchOptions = tmp_0;
            this.s8_1 = 4;
            suspendResult = commonFetch(this.d52_1.g43_1.toString(), rawRequest, fetchOptions, this.c52_1.m52_1, get_job(this.e52_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            var rawResponse = suspendResult;
            var status = new HttpStatusCode(rawResponse.status, rawResponse.statusText);
            var headers = mapToKtor(rawResponse.headers, this.d52_1.h43_1, this.d52_1.l43_1);
            var version = HttpProtocolVersion$Companion$getInstance().x2s_1;
            var body = readBody(CoroutineScope_0(this.e52_1), rawResponse);
            var tmp2_safe_receiver = this.d52_1.l43_1.x2c(get_ResponseAdapterAttributeKey());
            var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.k4u(this.d52_1, status, headers, body, this.d52_1.j43_1, this.e52_1);
            var responseBody = tmp3_elvis_lhs == null ? body : tmp3_elvis_lhs;
            return new HttpResponseData(status, this.f52_1, headers, version, responseBody, this.e52_1);
          case 5:
            return suspendResult;
          case 6:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 6) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function JsClientEngine$$createWebSocketCOROUTINE$(_this__u8e3s4, urlString_capturingHack, headers, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y50_1 = _this__u8e3s4;
    this.z50_1 = urlString_capturingHack;
    this.a51_1 = headers;
  }
  protoOf(JsClientEngine$$createWebSocketCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            var tmp0 = this.a51_1.i2f();
            var destination = ArrayList$ArrayList_init_$Create$();
            var _iterator__ex2g4s = tmp0.t();
            while (_iterator__ex2g4s.u()) {
              var element = _iterator__ex2g4s.v();
              if (equals_0(element, 'Sec-WebSocket-Protocol', true)) {
                destination.c1(element);
              }
            }

            var protocolHeaderNames = destination;
            var destination_0 = ArrayList$ArrayList_init_$Create$();
            var _iterator__ex2g4s_0 = protocolHeaderNames.t();
            while (_iterator__ex2g4s_0.u()) {
              var element_0 = _iterator__ex2g4s_0.v();
              var tmp0_safe_receiver = this.a51_1.h2f(element_0);
              if (tmp0_safe_receiver == null)
                null;
              else {
                destination_0.c1(tmp0_safe_receiver);
              }
            }

            var this_0 = flatten(destination_0);
            this.c51_1 = copyToArray(this_0);
            if (PlatformUtils$getInstance().v2e_1) {
              this.b51_1 = new WebSocket(this.z50_1, this.c51_1);
              this.s8_1 = 2;
              continue $sm;
            } else {
              var ws_import = import('ws');
              this.s8_1 = 1;
              suspendResult = await_0(ws_import, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            var ws_capturingHack = suspendResult.default;
            var headers_capturingHack = new JsClientEngine$createWebSocket$headers_capturingHack$1();
            this.a51_1.j2f(JsClientEngine$JsClientEngine$createWebSocket$lambda(headers_capturingHack));
            this.b51_1 = new ws_capturingHack(this.z50_1, this.c51_1, {headers: headers_capturingHack});
            this.s8_1 = 2;
            continue $sm;
          case 2:
            return this.b51_1;
          case 3:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 3) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function JsClientEngine$$executeWebSocketRequestCOROUTINE$(_this__u8e3s4, request, callContext, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l51_1 = _this__u8e3s4;
    this.m51_1 = request;
    this.n51_1 = callContext;
  }
  protoOf(JsClientEngine$$executeWebSocketRequestCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 5;
            this.p51_1 = GMTDate();
            this.s51_1 = this.m51_1.g43_1.toString();
            this.t51_1 = this.m51_1.l43_1.w2c(get_WEBSOCKETS_KEY());
            this.s8_1 = 1;
            suspendResult = JsClientEngine$createWebSocket(this.l51_1, this.s51_1, this.m51_1.i43_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.q51_1 = suspendResult;
            this.o51_1 = new JsWebSocketSession(this.n51_1, this.q51_1, this.t51_1.r4t_1);
            this.t8_1 = 3;
            this.s8_1 = 2;
            suspendResult = awaitConnection(this.q51_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.r51_1 = suspendResult;
            this.t8_1 = 5;
            this.s8_1 = 4;
            continue $sm;
          case 3:
            this.t8_1 = 5;
            if (this.v8_1 instanceof Error) {
              var cause = this.v8_1;
              cancel_3(this.n51_1, CancellationException_0('Failed to connect to ' + this.s51_1, cause));
              throw cause;
            } else {
              throw this.v8_1;
            }

          case 4:
            this.t8_1 = 5;
            var this_0 = this.q51_1.protocol;
            var tmp_0;
            if (charSequenceLength(this_0) > 0) {
              tmp_0 = this_0;
            } else {
              tmp_0 = null;
            }

            var protocol = tmp_0;
            var headers = !(protocol == null) ? headersOf('Sec-WebSocket-Protocol', protocol) : Headers$Companion$getInstance().z2n_1;
            return new HttpResponseData(HttpStatusCode$Companion$getInstance().f2t_1, this.p51_1, headers, HttpProtocolVersion$Companion$getInstance().x2s_1, this.o51_1, this.n51_1);
          case 5:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 5) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function JsClientEngine(config) {
    HttpClientEngineBase.call(this, 'ktor-js');
    this.m52_1 = config;
    this.n52_1 = setOf_0([HttpTimeoutCapability$instance, WebSocketCapability$instance, SSECapability$instance]);
    // Inline function 'kotlin.check' call
    if (!(this.m52_1.t44_1 == null)) {
      var message = 'Proxy unsupported in Js engine.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
  }
  protoOf(JsClientEngine).n3y = function () {
    return this.m52_1;
  };
  protoOf(JsClientEngine).n43 = function () {
    return this.n52_1;
  };
  protoOf(JsClientEngine).p44 = function (data, $completion) {
    return (new JsClientEngine$$executeCOROUTINE$(this, data, $completion)).a9();
  };
  function mapToKtor(_this__u8e3s4, method, attributes) {
    return buildHeaders(mapToKtor$lambda(_this__u8e3s4, method, attributes));
  }
  function awaitConnection(_this__u8e3s4, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.i1j();
    $l$block: {
      if (cancellable.f1f()) {
        break $l$block;
      }
      // Inline function 'io.ktor.client.utils.addEventListener' call
      var events = ['error'];
      var events_0 = listOf(arrayConcat([['open'], events]));
      var callback = {_v: null};
      var tmp = awaitConnection$lambda(events_0, _this__u8e3s4, callback);
      var disposable = new sam$kotlinx_coroutines_DisposableHandle$0(tmp);
      callback._v = awaitConnection$lambda_0(true, disposable, cancellable, _this__u8e3s4);
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = events_0.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        var tmp_0;
        if (callback._v == null) {
          throwUninitializedPropertyAccessException('callback');
        } else {
          tmp_0 = callback._v;
        }
        _this__u8e3s4.addEventListener(element, tmp_0);
      }
      var disposable_0 = disposable;
      cancellable.u1h(awaitConnection$lambda_1(disposable_0, _this__u8e3s4));
    }
    return cancellable.o1g();
  }
  function sam$kotlinx_coroutines_DisposableHandle$0(function_0) {
    this.o52_1 = function_0;
  }
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).f1i = function () {
    return this.o52_1();
  };
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).l3 = function () {
    return this.o52_1;
  };
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, DisposableHandle)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.l3(), other.l3());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).hashCode = function () {
    return hashCode(this.l3());
  };
  function mapToKtor$lambda$lambda($this_buildHeaders) {
    return function (value, key) {
      $this_buildHeaders.p2f(key, value);
      return Unit$instance;
    };
  }
  function mapToKtor$lambda($this_mapToKtor, $method, $attributes) {
    return function ($this$buildHeaders) {
      // Inline function 'kotlin.js.asDynamic' call
      $this_mapToKtor.forEach(mapToKtor$lambda$lambda($this$buildHeaders));
      dropCompressionHeaders($this$buildHeaders, $method, $attributes, PlatformUtils$getInstance().v2e_1);
      return Unit$instance;
    };
  }
  function awaitConnection$lambda($events, $this, $callback) {
    return function () {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = $events.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        var tmp;
        if ($callback._v == null) {
          throwUninitializedPropertyAccessException('callback');
        } else {
          tmp = $callback._v;
        }
        $this.removeEventListener(element, tmp);
      }
      return Unit$instance;
    };
  }
  function awaitConnection$lambda_0($once, $disposable, $continuation, $this_awaitConnection) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      if ($once) {
        $disposable.f1i();
      }
      var tmp0_subject = event.type;
      if (tmp0_subject === 'open') {
        var tmp0 = $continuation;
        // Inline function 'kotlin.coroutines.resume' call
        // Inline function 'kotlin.Result$Companion.success' call
        var value = $this_awaitConnection;
        var tmp$ret$5 = Result$__init__impl__6qmjmw(value);
        tmp0.d9(tmp$ret$5);
      } else if (tmp0_subject === 'error') {
        var tmp0_0 = $continuation;
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception = WebSocketException$WebSocketException_init_$Create$(asString(event));
        var tmp$ret$7 = Result$__init__impl__6qmjmw(createFailure(exception));
        tmp0_0.d9(tmp$ret$7);
      }
      return Unit$instance;
    };
  }
  function awaitConnection$lambda_1($disposable, $this_awaitConnection) {
    return function (cause) {
      $disposable.f1i();
      if (!(cause == null)) {
        $this_awaitConnection.close();
      }
      return Unit$instance;
    };
  }
  function asByteArray(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    return new Int8Array(_this__u8e3s4.buffer, _this__u8e3s4.byteOffset, _this__u8e3s4.length);
  }
  function readBodyBrowser(_this__u8e3s4, response) {
    var tmp0_elvis_lhs = response.body;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return ByteReadChannel$Companion$getInstance().y23_1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var stream = tmp;
    return channelFromStream(_this__u8e3s4, stream);
  }
  function channelFromStream(_this__u8e3s4, stream) {
    return writer(_this__u8e3s4, VOID, VOID, channelFromStream$slambda_0(stream, null)).u23_1;
  }
  function readChunk(_this__u8e3s4, $completion) {
    var safe = SafeContinuation$SafeContinuation_init_$Create$(intercepted($completion));
    _this__u8e3s4.read().then(readChunk$lambda(safe)).catch(readChunk$lambda_0(safe));
    return safe.k9();
  }
  function channelFromStream$slambda$channelFromStream$slambda$lambda(it) {
    return Unit$instance;
  }
  function channelFromStream$slambda($stream, resultContinuation) {
    this.x52_1 = $stream;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(channelFromStream$slambda).l3u = function ($this$writer, $completion) {
    return this.m3u($this$writer, $completion).a9();
  };
  protoOf(channelFromStream$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.l3u(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(channelFromStream$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 9;
            this.a53_1 = this.x52_1.getReader();
            this.t8_1 = 7;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.s8_1 = 6;
              continue $sm;
            }

            this.s8_1 = 2;
            suspendResult = readChunk(this.a53_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var tmp0_elvis_lhs = suspendResult;
            if (tmp0_elvis_lhs == null) {
              this.s8_1 = 6;
              continue $sm;
            } else {
              this.b53_1 = tmp0_elvis_lhs;
              this.s8_1 = 3;
              continue $sm;
            }

          case 3:
            var chunk = this.b53_1;
            this.s8_1 = 4;
            suspendResult = writeFully_0(this.y52_1.p29_1, asByteArray(chunk), VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.s8_1 = 5;
            suspendResult = this.y52_1.p29_1.r21(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.s8_1 = 1;
            continue $sm;
          case 6:
            this.t8_1 = 9;
            this.s8_1 = 10;
            continue $sm;
          case 7:
            this.t8_1 = 9;
            if (this.v8_1 instanceof Error) {
              this.z52_1 = this.v8_1;
              this.s8_1 = 8;
              var tmp_0 = this.a53_1.cancel(this.z52_1);
              suspendResult = await_0(tmp_0.catch(channelFromStream$slambda$channelFromStream$slambda$lambda), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              throw this.v8_1;
            }

          case 8:
            throw this.z52_1;
          case 9:
            throw this.v8_1;
          case 10:
            this.t8_1 = 9;
            return Unit$instance;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 9) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(channelFromStream$slambda).m3u = function ($this$writer, completion) {
    var i = new channelFromStream$slambda(this.x52_1, completion);
    i.y52_1 = $this$writer;
    return i;
  };
  function channelFromStream$slambda_0($stream, resultContinuation) {
    var i = new channelFromStream$slambda($stream, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.l3u($this$writer, $completion);
    }, 1);
  }
  function readChunk$lambda($continuation) {
    return function (it) {
      var chunk = it.value;
      var result = it.done ? null : chunk;
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $continuation;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(result);
      this_0.d9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function readChunk$lambda_0($continuation) {
    return function (cause) {
      // Inline function 'kotlin.coroutines.resumeWithException' call
      var this_0 = $continuation;
      // Inline function 'kotlin.Result$Companion.failure' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(cause));
      this_0.d9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function commonFetch(input, init, requestConfig, config, callJob, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.i1j();
    var controller = AbortController_0();
    init.signal = controller.signal;
    config.l50_1(init);
    requestConfig(init);
    callJob.n1f(true, VOID, commonFetch$lambda(controller));
    var tmp;
    if (PlatformUtils$getInstance().v2e_1) {
      tmp = config.m50_1(input, init);
    } else {
      var options = Object.assign(Object.create(null), init, config.n50_1);
      tmp = config.m50_1(input, options);
    }
    var promise = tmp;
    var tmp_0 = commonFetch$lambda_0(cancellable);
    promise.then(tmp_0, commonFetch$lambda_1(cancellable));
    return cancellable.o1g();
  }
  function readBody(_this__u8e3s4, response) {
    return readBodyBrowser(_this__u8e3s4, response);
  }
  function AbortController_0() {
    return new AbortController();
  }
  function commonFetch$lambda($controller) {
    return function (it) {
      $controller.abort();
      return Unit$instance;
    };
  }
  function commonFetch$lambda_0($continuation) {
    return function (it) {
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $continuation;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(it);
      this_0.d9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function commonFetch$lambda_1($continuation) {
    return function (it) {
      var tmp0 = $continuation;
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = Error$Error_init_$Create$('Fail to fetch', it);
      var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
      tmp0.d9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function JsClientEngineConfig$fetch$ref() {
    return constructCallableReference(function (p0, p1) {
      return fetch(p0, p1);
    }, 2, 0, 32, 'fetch');
  }
  function JsWebSocketSession$isReservedStatusCode($this, $receiver) {
    // Inline function 'kotlin.let' call
    var resolved = CloseReason$Codes$Companion$getInstance().m3h($receiver);
    return resolved == null || equals(resolved, CloseReason$Codes$CLOSED_ABNORMALLY$getInstance());
  }
  function JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(function_0) {
    this.c53_1 = function_0;
  }
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).f1i = function () {
    return this.c53_1();
  };
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).l3 = function () {
    return this.c53_1;
  };
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, DisposableHandle)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.l3(), other.l3());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).hashCode = function () {
    return hashCode(this.l3());
  };
  function JsWebSocketSession$JsWebSocketSession$lambda(this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var data = event.data;
      var tmp;
      if (data instanceof ArrayBuffer) {
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$3 = new Int8Array(data);
        tmp = Frame$Binary$Binary_init_$Create$(true, tmp$ret$3);
      } else {
        if (!(data == null) && typeof data === 'string') {
          tmp = Frame$Text$Text_init_$Create$(data);
        } else {
          var error = IllegalStateException$IllegalStateException_init_$Create$('Unknown frame type: ' + event.type);
          this$0.f53_1.k1l(error);
          throw error;
        }
      }
      var frame = tmp;
      this$0.g53_1.n1v(frame);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_0($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_1(this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var cause = WebSocketException$WebSocketException_init_$Create$(asString(event));
      this$0.f53_1.k1l(cause);
      this$0.g53_1.r1v(cause);
      this$0.h53_1.v1v();
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_2($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_3(this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var reason = new CloseReason(event.code, event.reason);
      this$0.f53_1.j1l(reason);
      this$0.g53_1.n1v(Frame$Close$Close_init_$Create$(reason));
      this$0.g53_1.t1v();
      this$0.h53_1.v1v();
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_4($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda$lambda($cause, this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      if ($cause == null) {
        this$0.e53_1.close();
      } else {
        this$0.e53_1.close(CloseReason$Codes$NORMAL$getInstance().j3h_1, 'Client failed');
      }
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda$lambda_0($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_5(this$0, $onMessage, $onError) {
    return function (cause) {
      var tmp0 = this$0;
      $l$block: {
        // Inline function 'io.ktor.client.plugins.websocket.JsWebSocketSession.runWhenOpen' call
        if (tmp0.e53_1.readyState === WebSocket.OPEN) {
          if (cause == null) {
            this$0.e53_1.close();
          } else {
            this$0.e53_1.close(CloseReason$Codes$NORMAL$getInstance().j3h_1, 'Client failed');
          }
          break $l$block;
        }
        // Inline function 'io.ktor.client.utils.addEventListener' call
        var this_0 = tmp0.e53_1;
        var callback = JsWebSocketSession$JsWebSocketSession$lambda$lambda(cause, this$0);
        // Inline function 'org.w3c.dom.AddEventListenerOptions' call
        var o = {};
        o['passive'] = false;
        o['once'] = true;
        o['capture'] = false;
        var options = ensureNotNull(o);
        this_0.addEventListener('open', callback, options);
        var tmp = JsWebSocketSession$JsWebSocketSession$lambda$lambda_0(this_0, 'open', callback);
        new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp);
      }
      $onMessage.f1i();
      $onError.f1i();
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$slambda(this$0, resultContinuation) {
    this.t53_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).t2a = function ($this$launch, $completion) {
    return this.u2a($this$launch, $completion).a9();
  };
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t2a(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 10;
            this.y53_1 = this.t53_1.h53_1;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.w53_1 = this.y53_1;
            this.v53_1 = null;
            this.s8_1 = 2;
            continue $sm;
          case 2:
            this.s8_1 = 3;
            continue $sm;
          case 3:
            this.t8_1 = 9;
            this.t8_1 = 8;
            this.x53_1 = this.w53_1.t();
            this.s8_1 = 4;
            continue $sm;
          case 4:
            this.s8_1 = 5;
            suspendResult = this.x53_1.p1t(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            if (!suspendResult) {
              this.s8_1 = 6;
              continue $sm;
            }

            var e = this.x53_1.v();
            switch (e.v3h_1.a1_1) {
              case 0:
                var text = e.w3h_1;
                this.t53_1.e53_1.send(decodeToString(text, 0, 0 + text.length | 0));
                break;
              case 1:
                var tmp_0 = e.w3h_1;
                var source = tmp_0 instanceof Int8Array ? tmp_0 : THROW_CCE();
                var frameData = source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength | 0);
                this.t53_1.e53_1.send(frameData);
                break;
              case 2:
                var builder = new Buffer();
                writeFully(builder, e.w3h_1);
                var data = builder;
                var code = data.l1b();
                var reason = readText(data);
                this.t53_1.f53_1.j1l(new CloseReason(code, reason));
                if (JsWebSocketSession$isReservedStatusCode(this.t53_1, code)) {
                  this.t53_1.e53_1.close();
                } else {
                  this.t53_1.e53_1.close(code, reason);
                }

                break;
              case 3:
              case 4:
                break;
              default:
                noWhenBranchMatchedException();
                break;
            }

            this.s8_1 = 4;
            continue $sm;
          case 6:
            this.t8_1 = 10;
            this.s8_1 = 7;
            continue $sm;
          case 7:
            this.t8_1 = 10;
            cancelConsumed(this.w53_1, this.v53_1);
            this.s8_1 = 12;
            continue $sm;
          case 8:
            this.t8_1 = 9;
            if (this.v8_1 instanceof Error) {
              var e_0 = this.v8_1;
              this.v53_1 = e_0;
              throw e_0;
            } else {
              throw this.v8_1;
            }

          case 9:
            this.t8_1 = 10;
            var t = this.v8_1;
            cancelConsumed(this.w53_1, this.v53_1);
            throw t;
          case 10:
            throw this.v8_1;
          case 11:
            this.t8_1 = 10;
            cancelConsumed(this.w53_1, this.v53_1);
            if (false) {
              this.s8_1 = 1;
              continue $sm;
            }

            this.s8_1 = 12;
            continue $sm;
          case 12:
            return Unit$instance;
        }
      } catch ($p) {
        var e_1 = $p;
        if (this.t8_1 === 10) {
          throw e_1;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e_1;
        }
      }
     while (true);
  };
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).u2a = function ($this$launch, completion) {
    var i = new JsWebSocketSession$JsWebSocketSession$slambda(this.t53_1, completion);
    i.u53_1 = $this$launch;
    return i;
  };
  function JsWebSocketSession$JsWebSocketSession$slambda_0(this$0, resultContinuation) {
    var i = new JsWebSocketSession$JsWebSocketSession$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.t2a($this$launch, $completion);
    }, 1);
  }
  function JsWebSocketSession(coroutineContext, websocket, channelsConfig) {
    this.d53_1 = coroutineContext;
    this.e53_1 = websocket;
    this.f53_1 = CompletableDeferred();
    this.g53_1 = from(Channel$Factory$getInstance(), channelsConfig.i3i_1);
    this.h53_1 = from(Channel$Factory$getInstance(), channelsConfig.j3i_1);
    this.i53_1 = this.g53_1;
    this.j53_1 = this.h53_1;
    this.k53_1 = this.f53_1;
    // Inline function 'io.ktor.client.utils.addEventListener' call
    var this_0 = this.e53_1;
    var callback = JsWebSocketSession$JsWebSocketSession$lambda(this);
    // Inline function 'org.w3c.dom.AddEventListenerOptions' call
    var o = {};
    o['passive'] = false;
    o['once'] = false;
    o['capture'] = false;
    var options = ensureNotNull(o);
    this_0.addEventListener('message', callback, options);
    var tmp = JsWebSocketSession$JsWebSocketSession$lambda_0(this_0, 'message', callback);
    var onMessage = new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp);
    // Inline function 'io.ktor.client.utils.addEventListener' call
    var this_1 = this.e53_1;
    var callback_0 = JsWebSocketSession$JsWebSocketSession$lambda_1(this);
    // Inline function 'org.w3c.dom.AddEventListenerOptions' call
    var o_0 = {};
    o_0['passive'] = false;
    o_0['once'] = false;
    o_0['capture'] = false;
    var options_0 = ensureNotNull(o_0);
    this_1.addEventListener('error', callback_0, options_0);
    var tmp_0 = JsWebSocketSession$JsWebSocketSession$lambda_2(this_1, 'error', callback_0);
    var onError = new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp_0);
    // Inline function 'io.ktor.client.utils.addEventListener' call
    var this_2 = this.e53_1;
    var callback_1 = JsWebSocketSession$JsWebSocketSession$lambda_3(this);
    // Inline function 'org.w3c.dom.AddEventListenerOptions' call
    var o_1 = {};
    o_1['passive'] = false;
    o_1['once'] = true;
    o_1['capture'] = false;
    var options_1 = ensureNotNull(o_1);
    this_2.addEventListener('close', callback_1, options_1);
    var tmp_1 = JsWebSocketSession$JsWebSocketSession$lambda_4(this_2, 'close', callback_1);
    new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp_1);
    var tmp0_safe_receiver = this.d53_1.f9(Job$Key$instance);
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.l1f(JsWebSocketSession$JsWebSocketSession$lambda_5(this, onMessage, onError));
    }
    // Inline function 'org.w3c.dom.ARRAYBUFFER' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$9 = 'arraybuffer';
    this.e53_1.binaryType = tmp$ret$9;
    launch(this, VOID, VOID, JsWebSocketSession$JsWebSocketSession$slambda_0(this, null));
    // Inline function 'kotlin.require' call
    if (!!channelsConfig.i3i_1.d3p()) {
      var message = 'Suspendable channels are not supported in JS.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  protoOf(JsWebSocketSession).j1e = function () {
    return this.d53_1;
  };
  protoOf(JsWebSocketSession).e3i = function () {
    return this.i53_1;
  };
  protoOf(JsWebSocketSession).f3i = function () {
    return this.j53_1;
  };
  protoOf(JsWebSocketSession).c3i = function (_) {
    throw WebSocketException$WebSocketException_init_$Create$('Max frame size switch is not supported in Js engine.');
  };
  protoOf(JsWebSocketSession).d3i = function () {
    return new Long(-1, 2147483647);
  };
  protoOf(JsWebSocketSession).b3i = function (negotiatedExtensions) {
    // Inline function 'kotlin.require' call
    if (!negotiatedExtensions.r()) {
      var message = 'Extensions are not supported.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  };
  protoOf(JsWebSocketSession).r21 = function ($completion) {
    return Unit$instance;
  };
  function ktor_toRaw(_this__u8e3s4, clientConfig, callContext, $completion) {
    return (new $toRawCOROUTINE$(_this__u8e3s4, clientConfig, callContext, $completion)).a9();
  }
  function asString(_this__u8e3s4) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = ['message', 'target', 'type', 'isTrusted'];
    return JSON.stringify(_this__u8e3s4, tmp$ret$0);
  }
  function getBodyBytes(content, callContext, $completion) {
    return (new $getBodyBytesCOROUTINE$(content, callContext, $completion)).a9();
  }
  function buildObject(block) {
    // Inline function 'kotlin.apply' call
    var this_0 = {};
    block(this_0);
    return this_0;
  }
  function toRaw$lambda($skipContentLengthHeader, $jsHeaders) {
    return function (key, value) {
      if ($skipContentLengthHeader && key === 'Content-Length') {
        return Unit$instance;
      }
      $jsHeaders[key] = value;
      return Unit$instance;
    };
  }
  function toRaw$lambda_0($this_toRaw, $jsHeaders, $clientConfig, $bodyBytes) {
    return function ($this$buildObject) {
      $this$buildObject.method = $this_toRaw.h43_1.u2s_1;
      $this$buildObject.headers = $jsHeaders;
      var tmp;
      if ($clientConfig.y3y_1) {
        // Inline function 'org.w3c.fetch.FOLLOW' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        tmp = 'follow';
      } else {
        // Inline function 'org.w3c.fetch.MANUAL' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        tmp = 'manual';
      }
      $this$buildObject.redirect = tmp;
      var tmp0_safe_receiver = $bodyBytes;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        $this$buildObject.body = new Uint8Array(toTypedArray(tmp0_safe_receiver));
      }
      return Unit$instance;
    };
  }
  function getBodyBytes$slambda($content, resultContinuation) {
    this.e55_1 = $content;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(getBodyBytes$slambda).l3u = function ($this$writer, $completion) {
    return this.m3u($this$writer, $completion).a9();
  };
  protoOf(getBodyBytes$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.l3u(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(getBodyBytes$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.e55_1.z2z(this.f55_1.p29_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(getBodyBytes$slambda).m3u = function ($this$writer, completion) {
    var i = new getBodyBytes$slambda(this.e55_1, completion);
    i.f55_1 = $this$writer;
    return i;
  };
  function getBodyBytes$slambda_0($content, resultContinuation) {
    var i = new getBodyBytes$slambda($content, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.l3u($this$writer, $completion);
    }, 1);
  }
  function $toRawCOROUTINE$(_this__u8e3s4, clientConfig, callContext, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.h54_1 = _this__u8e3s4;
    this.i54_1 = clientConfig;
    this.j54_1 = callContext;
  }
  protoOf($toRawCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.k54_1 = {};
            var this_0 = this.h54_1;
            var skipContentLengthHeader = !get_supportsRequestBody(this_0.h43_1) && isEmpty(this_0.j43_1);
            mergeHeaders(this_0.i43_1, this_0.j43_1, toRaw$lambda(skipContentLengthHeader, this.k54_1));
            this.s8_1 = 1;
            suspendResult = getBodyBytes(this.h54_1.j43_1, this.j54_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var bodyBytes = suspendResult;
            return buildObject(toRaw$lambda_0(this.h54_1, this.k54_1, this.i54_1, bodyBytes));
          case 2:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 2) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function $getBodyBytesCOROUTINE$(content, callContext, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.t54_1 = content;
    this.u54_1 = callContext;
  }
  protoOf($getBodyBytesCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 4;
            var tmp0_subject = this.t54_1;
            if (tmp0_subject instanceof OutgoingContent$ByteArrayContent) {
              this.v54_1 = this.t54_1.z2x();
              this.s8_1 = 5;
              continue $sm;
            } else {
              if (tmp0_subject instanceof OutgoingContent$ReadChannelContent) {
                this.s8_1 = 3;
                suspendResult = readBuffer(this.t54_1.x2z(), this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                if (tmp0_subject instanceof OutgoingContent$WriteChannelContent) {
                  this.s8_1 = 2;
                  suspendResult = readBuffer(writer(GlobalScope$instance, this.u54_1, VOID, getBodyBytes$slambda_0(this.t54_1, null)).u23_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject instanceof OutgoingContent$ContentWrapper) {
                    this.s8_1 = 1;
                    suspendResult = getBodyBytes(this.t54_1.d30(), this.u54_1, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    if (tmp0_subject instanceof OutgoingContent$NoContent) {
                      this.v54_1 = null;
                      this.s8_1 = 5;
                      continue $sm;
                    } else {
                      if (tmp0_subject instanceof OutgoingContent$ProtocolUpgrade) {
                        throw new UnsupportedContentTypeException(this.t54_1);
                      } else {
                        noWhenBranchMatchedException();
                      }
                    }
                  }
                }
              }
            }

            break;
          case 1:
            this.v54_1 = suspendResult;
            this.s8_1 = 5;
            continue $sm;
          case 2:
            var ARGUMENT = suspendResult;
            this.v54_1 = readByteArray(ARGUMENT);
            this.s8_1 = 5;
            continue $sm;
          case 3:
            var ARGUMENT_0 = suspendResult;
            this.v54_1 = readByteArray(ARGUMENT_0);
            this.s8_1 = 5;
            continue $sm;
          case 4:
            throw this.v8_1;
          case 5:
            return this.v54_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 4) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  var engines$instance;
  function engines$getInstance() {
    if (engines$instance == null)
      new engines();
    return engines$instance;
  }
  function engines$Node(entry, next) {
    this.g55_1 = entry;
    this.h55_1 = next;
  }
  function engines$iterator$1() {
    this.i55_1 = engines$getInstance().o50_1.kotlinx$atomicfu$value;
  }
  protoOf(engines$iterator$1).v = function () {
    var result = ensureNotNull(this.i55_1);
    this.i55_1 = result.h55_1;
    return result.g55_1.j55_1;
  };
  protoOf(engines$iterator$1).u = function () {
    return !(null == this.i55_1);
  };
  function engines() {
    engines$instance = this;
    this.o50_1 = atomic$ref$1(null);
  }
  protoOf(engines).p50 = function (item) {
    this.l55(item, 1.0);
  };
  protoOf(engines).l55 = function (item, priority) {
    $l$loop: while (true) {
      var current = this.o50_1.kotlinx$atomicfu$value;
      var new_0 = new engines$Node(new EngineEntry(item, priority), current);
      if (this.o50_1.atomicfu$compareAndSet(current, new_0))
        break $l$loop;
    }
  };
  protoOf(engines).t = function () {
    return new engines$iterator$1();
  };
  function EngineEntry(factory, priority) {
    priority = priority === VOID ? 1.0 : priority;
    this.j55_1 = factory;
    this.k55_1 = priority;
    // Inline function 'kotlin.require' call
    if (!!isNaN_0(this.k55_1)) {
      var message = 'Priority cannot be NaN';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  function ProxyConfig$ProxyConfig_init_$Init$($this) {
    // Inline function 'kotlin.error' call
    var message = 'ProxyConfig should accept a url';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function ProxyConfig$ProxyConfig_init_$Create$() {
    return ProxyConfig$ProxyConfig_init_$Init$(objectCreate(protoOf(ProxyConfig)));
  }
  function ProxyConfig(url) {
    this.m55_1 = url;
  }
  protoOf(ProxyConfig).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    // Inline function 'kotlin.apply' call
    var this_1 = this.m55_1;
    this_0.q(this_1.n2w_1.y2v_1);
    this_0.q('://');
    if (!(this_1.f2w_1 == null)) {
      this_0.q(encodeURLParameter(ensureNotNull(this_1.f2w_1)));
      if (!(this_1.g2w_1 == null)) {
        this_0.s(Char$__init__impl__fq95zl(58));
        this_0.q(encodeURLParameter(ensureNotNull(this_1.g2w_1)));
      }
      this_0.s(Char$__init__impl__fq95zl(64));
    }
    this_0.q(get_hostWithPort(this_1));
    return this_0.toString();
  };
  var ProxyBuilder$instance;
  function ProxyBuilder() {
  }
  protoOf(ProxyBuilder).n55 = function (url) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!equals_0(url.n2w_1.y2v_1, URLProtocol$Companion$getInstance().y2w_1.y2v_1, true)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return new ProxyConfig(url);
  };
  function ConnectTimeoutException() {
  }
  function SocketTimeoutException() {
  }
  function InterruptedIOException() {
  }
  function platformRequestDefaultTransform(contentType, context, body) {
    return null;
  }
  function platformResponseDefaultTransformers(_this__u8e3s4) {
  }
  var useEngineDispatcher;
  function unwrapCancellationException(_this__u8e3s4) {
    var exception = _this__u8e3s4;
    while (!!(exception instanceof CancellationException)) {
      if (equals(exception, exception.cause)) {
        return _this__u8e3s4;
      }
      exception = exception.cause;
    }
    var tmp0_elvis_lhs = exception;
    return tmp0_elvis_lhs == null ? _this__u8e3s4 : tmp0_elvis_lhs;
  }
  function get_FACTORY() {
    _init_properties_HttpClient_web_kt__pyfqvb();
    return FACTORY;
  }
  var FACTORY;
  function HttpClient_1(block) {
    var tmp;
    if (block === VOID) {
      tmp = HttpClient$lambda_0;
    } else {
      tmp = block;
    }
    block = tmp;
    _init_properties_HttpClient_web_kt__pyfqvb();
    return HttpClient_0(get_FACTORY(), block);
  }
  function HttpClient$lambda_0(_this__u8e3s4) {
    _init_properties_HttpClient_web_kt__pyfqvb();
    return Unit$instance;
  }
  var properties_initialized_HttpClient_web_kt_zbb0cl;
  function _init_properties_HttpClient_web_kt__pyfqvb() {
    var state = properties_initialized_HttpClient_web_kt_zbb0cl;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClient_web_kt_zbb0cl = 0;
    try {
      var tmp0 = engines$getInstance();
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (!equals(element, Js$instance)) {
            tmp$ret$0 = element;
            break $l$block;
          }
        }
        tmp$ret$0 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$0;
      FACTORY = tmp0_elvis_lhs == null ? Js$instance : tmp0_elvis_lhs;
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpClient_web_kt_zbb0cl = 2;
      staticInitializationFailure(reason);
    }
  }
  function checkContentLength(contentLength, bodySize, method) {
  }
  //region block: post-declaration
  defineProp(protoOf(DoubleReceiveException), 'message', function () {
    return this.e();
  });
  defineProp(protoOf(NoTransformationFoundException), 'message', function () {
    return this.e();
  });
  protoOf(HttpClientEngineBase).n43 = get_supportedCapabilities;
  protoOf(HttpClientEngineBase).o3y = install;
  defineProp(protoOf(ClientEngineClosedException), 'cause', function () {
    return this.f();
  });
  protoOf(KtorCallContextElement).f9 = get;
  protoOf(KtorCallContextElement).nh = fold;
  protoOf(KtorCallContextElement).mh = minusKey;
  protoOf(KtorCallContextElement).oh = plus;
  defineProp(protoOf(RedirectResponseException), 'message', function () {
    return this.e();
  });
  defineProp(protoOf(ClientRequestException), 'message', function () {
    return this.e();
  });
  defineProp(protoOf(ServerResponseException), 'message', function () {
    return this.e();
  });
  protoOf(HttpRequest$1).j1e = get_coroutineContext;
  protoOf(JsWebSocketSession).g3i = send;
  //endregion
  //region block: init
  DelegatedCall$static_init_state = 1;
  HttpClientCall$static_init_state = 1;
  SavedHttpCall$static_init_state = 1;
  properties_initialized_HttpClientEngine_kt_5uiebb = 1;
  properties_initialized_HttpClientEngineCapability_kt_qarzcf = 1;
  KtorCallContextElement$Companion$instance = new KtorCallContextElement$Companion();
  KtorCallContextElement$static_init_state = 1;
  properties_initialized_Utils_kt_xvi83j = 1;
  AfterRenderHook$instance = new AfterRenderHook();
  AfterReceiveHook$instance = new AfterReceiveHook();
  properties_initialized_BodyProgress_kt_pmfrhr = 1;
  properties_initialized_DefaultRequest_kt_au5efk = 1;
  properties_initialized_DefaultResponseValidation_kt_akvzqt = 1;
  properties_initialized_DefaultTransform_kt_ossax9 = 1;
  RequestError$instance = new RequestError();
  ReceiveError$instance = new ReceiveError();
  properties_initialized_HttpCallValidator_kt_xrx49w = 1;
  properties_initialized_HttpClientPlugin_kt_p98320 = 1;
  RenderRequestHook$instance = new RenderRequestHook();
  properties_initialized_HttpPlainText_kt_2nx4ox = 1;
  properties_initialized_HttpRedirect_kt_klj746 = 1;
  SetupRequestContext$instance = new SetupRequestContext();
  properties_initialized_HttpRequestLifecycle_kt_3hmcrf = 1;
  properties_initialized_HttpRequestRetry_kt_jcpv6l = 1;
  HttpSend$static_init_state = 1;
  HttpTimeoutCapability$instance = new HttpTimeoutCapability();
  HttpTimeoutConfig$static_init_state = 1;
  properties_initialized_HttpTimeout_kt_9oyjbd = 1;
  properties_initialized_SaveBody_kt_hzvee7 = 1;
  properties_initialized_UserAgent_kt_pu3g16 = 1;
  SetupRequest$instance = new SetupRequest();
  Send$instance = new Send();
  RequestHook$instance = new RequestHook();
  TransformResponseBodyHook$instance = new TransformResponseBodyHook();
  properties_initialized_HttpCache_kt_wph2h6 = 1;
  properties_initialized_HttpCacheStorage_kt_bvj7s3 = 1;
  properties_initialized_HttpCookies_kt_8twc09 = 1;
  properties_initialized_ResponseObserver_kt_f8skbd = 1;
  SSECapability$instance = new SSECapability();
  properties_initialized_SSE_kt_scp42z = 1;
  properties_initialized_SSEBufferPolicy_kt_up6r5l = 1;
  properties_initialized_builders_kt_nukecm = 1;
  WebSockets$static_init_state = 1;
  WebSocketExtensionsCapability$instance = new WebSocketExtensionsCapability();
  WebSocketCapability$instance = new WebSocketCapability();
  properties_initialized_WebSockets_kt_2t2hw2 = 1;
  HttpRequestBuilder$Companion$instance = new HttpRequestBuilder$Companion();
  properties_initialized_HttpRequest_kt_zh09pz = 1;
  HttpRequestPipeline$static_init_state = 1;
  HttpSendPipeline$static_init_state = 1;
  properties_initialized_RequestBody_kt_agyv1b = 1;
  properties_initialized_FormDataContent_kt_w3e0rf = 1;
  HttpReceivePipeline$static_init_state = 1;
  HttpResponsePipeline$static_init_state = 1;
  properties_initialized_ClientEvents_kt_rdee4m = 1;
  properties_initialized_HeadersUtils_kt_8c3zal = 1;
  FetchOptions$static_init_state = 1;
  Js$instance = new Js();
  ProxyBuilder$instance = new ProxyBuilder();
  useEngineDispatcher = true;
  properties_initialized_HttpClient_web_kt_zbb0cl = 1;
  //endregion
  //region block: eager init
  initHook = initHook$init$();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var io = _.io || (_.io = {});
    var ktor = io.ktor || (io.ktor = {});
    var client = ktor.client || (ktor.client = {});
    var engine = client.engine || (client.engine = {});
    var js = engine.js || (engine.js = {});
    defineProp(js, 'initHook', get_initHook, VOID, true);
  }
  $jsExportAll$(_);
  _.$jsExportAll$ = $jsExportAll$;
  _.$_$ = _.$_$ || {};
  _.$_$.a = ProxyBuilder$instance;
  _.$_$.b = timeout;
  _.$_$.c = FormBuilder;
  _.$_$.d = FormDataContent;
  _.$_$.e = MultiPartFormDataContent;
  _.$_$.f = formData;
  _.$_$.g = HttpRequestBuilder;
  _.$_$.h = headers;
  _.$_$.i = url;
  _.$_$.j = HttpStatement;
  _.$_$.k = HttpClient_1;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-client-core.js.map
