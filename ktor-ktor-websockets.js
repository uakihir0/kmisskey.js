(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-coroutines-core.js', './ktor-ktor-utils.js', './ktor-ktor-io.js', './kotlinx-io-kotlinx-io-core.js', './kotlinx-atomicfu.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-coroutines-core.js'), require('./ktor-ktor-utils.js'), require('./ktor-ktor-io.js'), require('./kotlinx-io-kotlinx-io-core.js'), require('./kotlinx-atomicfu.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-websockets'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'ktor-ktor-websockets'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'ktor-ktor-websockets'.");
    }
    if (typeof globalThis['ktor-ktor-io'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'ktor-ktor-io' was not found. Please, check whether 'ktor-ktor-io' is loaded prior to 'ktor-ktor-websockets'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'kotlinx-io-kotlinx-io-core' was not found. Please, check whether 'kotlinx-io-kotlinx-io-core' is loaded prior to 'ktor-ktor-websockets'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-websockets'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'ktor-ktor-websockets'.");
    }
    globalThis['ktor-ktor-websockets'] = factory(typeof globalThis['ktor-ktor-websockets'] === 'undefined' ? {} : globalThis['ktor-ktor-websockets'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-coroutines-core'], globalThis['ktor-ktor-utils'], globalThis['ktor-ktor-io'], globalThis['kotlinx-io-kotlinx-io-core'], globalThis['kotlinx-atomicfu']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_io_ktor_ktor_utils, kotlin_io_ktor_ktor_io, kotlin_org_jetbrains_kotlinx_kotlinx_io_core, kotlin_org_jetbrains_kotlinx_atomicfu) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.lc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.d6;
  var mapCapacity = kotlin_kotlin.$_$.t7;
  var coerceAtLeast = kotlin_kotlin.$_$.uc;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.q3;
  var protoOf = kotlin_kotlin.$_$.kc;
  var initMetadataForCompanion = kotlin_kotlin.$_$.lb;
  var enumEntries = kotlin_kotlin.$_$.q9;
  var objectCreate = kotlin_kotlin.$_$.jc;
  var Enum = kotlin_kotlin.$_$.eg;
  var initMetadataForClass = kotlin_kotlin.$_$.kb;
  var VOID = kotlin_kotlin.$_$.c;
  var toString = kotlin_kotlin.$_$.oc;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var getStringHashCode = kotlin_kotlin.$_$.ib;
  var substring = kotlin_kotlin.$_$.ye;
  var charCodeAt = kotlin_kotlin.$_$.xa;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  var isHighSurrogate = kotlin_kotlin.$_$.de;
  var isLowSurrogate = kotlin_kotlin.$_$.ee;
  var initMetadataForInterface = kotlin_kotlin.$_$.ob;
  var Long = kotlin_kotlin.$_$.jg;
  var isInterface = kotlin_kotlin.$_$.zb;
  var Dispatchers$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.t1;
  var CoroutineStart$UNDISPATCHED$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.e;
  var compare = kotlin_kotlin.$_$.y9;
  var ChannelResult = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.r;
  var ChannelResult$__get_isSuccess__impl__hfis29 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.b;
  var CoroutineImpl = kotlin_kotlin.$_$.o9;
  var ensureNotNull = kotlin_kotlin.$_$.fh;
  var THROW_CCE = kotlin_kotlin.$_$.og;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w8;
  var initMetadataForLambda = kotlin_kotlin.$_$.pb;
  var constructCallableReference = kotlin_kotlin.$_$.cb;
  var get_isTraceEnabled = kotlin_io_ktor_ktor_utils.$_$.l;
  var BytePacketBuilder = kotlin_io_ktor_ktor_io.$_$.u;
  var writeFully = kotlin_io_ktor_ktor_io.$_$.d1;
  var build = kotlin_io_ktor_ktor_io.$_$.w;
  var readByteArray = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.k;
  var cancelConsumed = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.x;
  var ClosedSendChannelException = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.v;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.z3;
  var ChannelIOException = kotlin_io_ktor_ktor_utils.$_$.f;
  var CancellationException = kotlin_kotlin.$_$.v8;
  var ClosedReceiveChannelException = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.u;
  var IOException$IOException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.c;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.mb;
  var toString_0 = kotlin_kotlin.$_$.ph;
  var get_size = kotlin_io_ktor_ktor_io.$_$.a1;
  var fromInt = kotlin_kotlin.$_$.ea;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var CompletableDeferred = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.d1;
  var Job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l1;
  var Job$Key$instance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j;
  var CoroutineName = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h1;
  var Channel$Factory$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.f;
  var atomic$boolean$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.b;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.s4;
  var joinToString = kotlin_kotlin.$_$.k7;
  var KtorSimpleLogger = kotlin_io_ktor_ktor_utils.$_$.k;
  var Buffer = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.f;
  var readText = kotlin_io_ktor_ktor_io.$_$.y;
  var DisposableHandle = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k1;
  var initMetadataForObject = kotlin_kotlin.$_$.qb;
  var Exception = kotlin_kotlin.$_$.gg;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.g4;
  var captureStack = kotlin_kotlin.$_$.ua;
  var defineProp = kotlin_kotlin.$_$.db;
  var CopyableThrowable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.f1;
  var compareTo = kotlin_kotlin.$_$.bb;
  var Channel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s;
  var Charsets$getInstance = kotlin_io_ktor_ktor_io.$_$.b;
  var toByteArray = kotlin_io_ktor_ktor_io.$_$.c1;
  var decodeToString = kotlin_kotlin.$_$.td;
  var getTimeMillis = kotlin_io_ktor_ktor_utils.$_$.i;
  var Random = kotlin_kotlin.$_$.sc;
  var withTimeoutOrNull = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.o;
  var toHexString = kotlin_kotlin.$_$.ef;
  var ClosedByteChannelException = kotlin_io_ktor_ktor_io.$_$.l1;
  var BufferOverflow$SUSPEND$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.d;
  var throwUninitializedPropertyAccessException = kotlin_kotlin.$_$.t9;
  var BufferOverflow$DROP_OLDEST$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.c;
  var ChannelResult$__get_isClosed__impl__kdsl42 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.a;
  var close$default = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.q;
  var cancel$default = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.p;
  var Channel_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.t;
  var RuntimeException = kotlin_kotlin.$_$.ng;
  var RuntimeException$RuntimeException_init_$Init$ = kotlin_kotlin.$_$.b5;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.h3;
  var split = kotlin_kotlin.$_$.qe;
  var first = kotlin_kotlin.$_$.e7;
  var isCharSequence = kotlin_kotlin.$_$.vb;
  var trim = kotlin_kotlin.$_$.sf;
  var drop = kotlin_kotlin.$_$.w6;
  var writeText = kotlin_io_ktor_ktor_io.$_$.e1;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.mh;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(CloseReason$Codes$Companion);
  initMetadataForClass(CloseReason$Codes, 'Codes', VOID, Enum);
  initMetadataForCompanion(CloseReason$Companion);
  initMetadataForClass(CloseReason, 'CloseReason');
  function send(frame, $completion) {
    return this.f3i().m1v(frame, $completion);
  }
  initMetadataForInterface(WebSocketSession, 'WebSocketSession', VOID, VOID, [CoroutineScope], [1, 0]);
  initMetadataForInterface(DefaultWebSocketSession, 'DefaultWebSocketSession', VOID, VOID, [WebSocketSession], [1, 0]);
  initMetadataForCompanion(DefaultWebSocketSessionImpl$Companion);
  initMetadataForLambda(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(DefaultWebSocketSessionImpl$$outgoingProcessorLoopCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(DefaultWebSocketSessionImpl$$sendCloseSequenceCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(DefaultWebSocketSessionImpl$$checkMaxFrameSizeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(DefaultWebSocketSessionImpl, 'DefaultWebSocketSessionImpl', VOID, VOID, [DefaultWebSocketSession, WebSocketSession], [1, 0, 2]);
  initMetadataForObject(NonDisposableHandle, 'NonDisposableHandle', VOID, VOID, [DisposableHandle]);
  initMetadataForClass(FrameTooBigException, 'FrameTooBigException', VOID, Exception, [CopyableThrowable]);
  initMetadataForCompanion(FrameType$Companion);
  initMetadataForClass(FrameType, 'FrameType', VOID, Enum);
  initMetadataForLambda(ponger$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(pinger$slambda$pinger$slambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(pinger$slambda$pinger$slambda$slambda_1, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(pinger$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCompanion(WebSocketChannelsConfig$Companion);
  initMetadataForClass(WebSocketChannelsConfig, 'WebSocketChannelsConfig', WebSocketChannelsConfig);
  initMetadataForCompanion(ChannelConfig$Companion);
  initMetadataForClass(ChannelConfig, 'ChannelConfig');
  initMetadataForClass(ChannelOverflow, 'ChannelOverflow', VOID, Enum);
  initMetadataForCompanion(BoundedChannel$Companion);
  initMetadataForClass(BoundedChannel, 'BoundedChannel', VOID, VOID, [Channel_0], [1, 0]);
  initMetadataForClass(ChannelOverflowException, 'ChannelOverflowException', VOID, RuntimeException);
  initMetadataForInterface(WebSocketExtension, 'WebSocketExtension');
  initMetadataForClass(WebSocketExtensionsConfig, 'WebSocketExtensionsConfig', WebSocketExtensionsConfig);
  initMetadataForClass(WebSocketExtensionHeader, 'WebSocketExtensionHeader');
  initMetadataForCoroutine($closeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(Frame, 'Frame');
  initMetadataForClass(Frame$Binary, 'Binary', VOID, Frame);
  initMetadataForClass(Frame$Text, 'Text', VOID, Frame);
  initMetadataForClass(Frame$Close, 'Close', Frame$Close$Close_init_$Create$_0, Frame);
  initMetadataForClass(Frame$Ping, 'Ping', VOID, Frame);
  initMetadataForClass(Frame$Pong, 'Pong', VOID, Frame);
  initMetadataForCompanion(Frame$Companion);
  //endregion
  var CloseReason$Codes$Companion$instance;
  function CloseReason$Codes$Companion$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$Companion$instance;
  }
  var CloseReason$Codes$static_init_state;
  function CloseReason$Codes$static_init() {
    var state = CloseReason$Codes$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CloseReason$Codes);
    }
    CloseReason$Codes$static_init_state = 0;
    try {
      CloseReason$Codes$NORMAL$instance = new CloseReason$Codes('NORMAL', 0, 1000);
      CloseReason$Codes$GOING_AWAY$instance = new CloseReason$Codes('GOING_AWAY', 1, 1001);
      CloseReason$Codes$PROTOCOL_ERROR$instance = new CloseReason$Codes('PROTOCOL_ERROR', 2, 1002);
      CloseReason$Codes$CANNOT_ACCEPT$instance = new CloseReason$Codes('CANNOT_ACCEPT', 3, 1003);
      CloseReason$Codes$CLOSED_ABNORMALLY$instance = new CloseReason$Codes('CLOSED_ABNORMALLY', 4, 1006);
      CloseReason$Codes$NOT_CONSISTENT$instance = new CloseReason$Codes('NOT_CONSISTENT', 5, 1007);
      CloseReason$Codes$VIOLATED_POLICY$instance = new CloseReason$Codes('VIOLATED_POLICY', 6, 1008);
      CloseReason$Codes$TOO_BIG$instance = new CloseReason$Codes('TOO_BIG', 7, 1009);
      CloseReason$Codes$NO_EXTENSION$instance = new CloseReason$Codes('NO_EXTENSION', 8, 1010);
      CloseReason$Codes$INTERNAL_ERROR$instance = new CloseReason$Codes('INTERNAL_ERROR', 9, 1011);
      CloseReason$Codes$SERVICE_RESTART$instance = new CloseReason$Codes('SERVICE_RESTART', 10, 1012);
      CloseReason$Codes$TRY_AGAIN_LATER$instance = new CloseReason$Codes('TRY_AGAIN_LATER', 11, 1013);
      if (CloseReason$Codes$Companion$instance == null)
        new CloseReason$Codes$Companion();
    } catch ($p) {
      var reason = $p;
      CloseReason$Codes$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var CloseReason$Codes$NORMAL$instance;
  var CloseReason$Codes$GOING_AWAY$instance;
  var CloseReason$Codes$PROTOCOL_ERROR$instance;
  var CloseReason$Codes$CANNOT_ACCEPT$instance;
  var CloseReason$Codes$CLOSED_ABNORMALLY$instance;
  var CloseReason$Codes$NOT_CONSISTENT$instance;
  var CloseReason$Codes$VIOLATED_POLICY$instance;
  var CloseReason$Codes$TOO_BIG$instance;
  var CloseReason$Codes$NO_EXTENSION$instance;
  var CloseReason$Codes$INTERNAL_ERROR$instance;
  var CloseReason$Codes$SERVICE_RESTART$instance;
  var CloseReason$Codes$TRY_AGAIN_LATER$instance;
  function CloseReason$Codes$Companion() {
    CloseReason$Codes$Companion$instance = this;
    // Inline function 'kotlin.collections.associateBy' call
    var this_0 = get_entries();
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination = LinkedHashMap$LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var tmp$ret$2 = element.j3h_1;
      destination.a3(tmp$ret$2, element);
    }
    this.k3h_1 = destination;
    this.l3h_1 = CloseReason$Codes$INTERNAL_ERROR$getInstance();
  }
  protoOf(CloseReason$Codes$Companion).m3h = function (code) {
    return this.k3h_1.t2(code);
  };
  function CloseReason$Codes$values() {
    CloseReason$Codes$static_init();
    return [CloseReason$Codes$NORMAL$getInstance(), CloseReason$Codes$GOING_AWAY$getInstance(), CloseReason$Codes$PROTOCOL_ERROR$getInstance(), CloseReason$Codes$CANNOT_ACCEPT$getInstance(), CloseReason$Codes$CLOSED_ABNORMALLY$getInstance(), CloseReason$Codes$NOT_CONSISTENT$getInstance(), CloseReason$Codes$VIOLATED_POLICY$getInstance(), CloseReason$Codes$TOO_BIG$getInstance(), CloseReason$Codes$NO_EXTENSION$getInstance(), CloseReason$Codes$INTERNAL_ERROR$getInstance(), CloseReason$Codes$SERVICE_RESTART$getInstance(), CloseReason$Codes$TRY_AGAIN_LATER$getInstance()];
  }
  function get_entries() {
    CloseReason$Codes$static_init();
    if (CloseReason$Codes$ENTRIES == null)
      CloseReason$Codes$ENTRIES = enumEntries(CloseReason$Codes$values());
    return CloseReason$Codes$ENTRIES;
  }
  function CloseReason$Codes$NORMAL$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$NORMAL$instance;
  }
  function CloseReason$Codes$GOING_AWAY$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$GOING_AWAY$instance;
  }
  function CloseReason$Codes$PROTOCOL_ERROR$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$PROTOCOL_ERROR$instance;
  }
  function CloseReason$Codes$CANNOT_ACCEPT$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$CANNOT_ACCEPT$instance;
  }
  function CloseReason$Codes$CLOSED_ABNORMALLY$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$CLOSED_ABNORMALLY$instance;
  }
  function CloseReason$Codes$NOT_CONSISTENT$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$NOT_CONSISTENT$instance;
  }
  function CloseReason$Codes$VIOLATED_POLICY$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$VIOLATED_POLICY$instance;
  }
  function CloseReason$Codes$TOO_BIG$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$TOO_BIG$instance;
  }
  function CloseReason$Codes$NO_EXTENSION$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$NO_EXTENSION$instance;
  }
  function CloseReason$Codes$INTERNAL_ERROR$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$INTERNAL_ERROR$instance;
  }
  function CloseReason$Codes$SERVICE_RESTART$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$SERVICE_RESTART$instance;
  }
  function CloseReason$Codes$TRY_AGAIN_LATER$getInstance() {
    CloseReason$Codes$static_init();
    return CloseReason$Codes$TRY_AGAIN_LATER$instance;
  }
  var CloseReason$Codes$ENTRIES;
  var CloseReason$Companion$instance;
  function CloseReason$CloseReason_init_$Init$(code, message, $this) {
    CloseReason.call($this, code.j3h_1, message);
    return $this;
  }
  function CloseReason$CloseReason_init_$Create$(code, message) {
    return CloseReason$CloseReason_init_$Init$(code, message, objectCreate(protoOf(CloseReason)));
  }
  function CloseReason$Codes(name, ordinal, code) {
    Enum.call(this, name, ordinal);
    this.j3h_1 = code;
  }
  function CloseReason$Companion() {
  }
  function CloseReason(code, message) {
    this.n3h_1 = code;
    this.o3h_1 = message;
    var size = utf8Size(this.o3h_1);
    // Inline function 'kotlin.require' call
    if (!(size <= 123)) {
      var message_0 = 'Close reason message is too long: ' + size + ' bytes, but must not exceed ' + '123 bytes when UTF-8-encoded';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
  }
  protoOf(CloseReason).p3h = function () {
    return CloseReason$Codes$Companion$getInstance().m3h(this.n3h_1);
  };
  protoOf(CloseReason).toString = function () {
    var tmp0_elvis_lhs = this.p3h();
    return 'CloseReason(reason=' + toString(tmp0_elvis_lhs == null ? this.n3h_1 : tmp0_elvis_lhs) + ', message=' + this.o3h_1 + ')';
  };
  protoOf(CloseReason).hashCode = function () {
    var result = this.n3h_1;
    result = imul(result, 31) + getStringHashCode(this.o3h_1) | 0;
    return result;
  };
  protoOf(CloseReason).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CloseReason))
      return false;
    if (!(this.n3h_1 === other.n3h_1))
      return false;
    if (!(this.o3h_1 === other.o3h_1))
      return false;
    return true;
  };
  function utf8Size(_this__u8e3s4) {
    var size = 0;
    var index = 0;
    while (index < _this__u8e3s4.length) {
      var bytes = utf8ByteCountAt(_this__u8e3s4, index);
      size = size + bytes | 0;
      index = index + (bytes === 4 ? 2 : 1) | 0;
    }
    return size;
  }
  function utf8Truncate(_this__u8e3s4, maxSize) {
    var size = 0;
    var index = 0;
    $l$loop: while (index < _this__u8e3s4.length) {
      var bytes = utf8ByteCountAt(_this__u8e3s4, index);
      if ((size + bytes | 0) > maxSize)
        break $l$loop;
      size = size + bytes | 0;
      index = index + (bytes === 4 ? 2 : 1) | 0;
    }
    return index === _this__u8e3s4.length ? _this__u8e3s4 : substring(_this__u8e3s4, 0, index);
  }
  function utf8ByteCountAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.code' call
    var this_0 = charCodeAt(_this__u8e3s4, index);
    var code = Char$toInt_impl_972ymf(this_0);
    return code < 128 ? 1 : code < 2048 ? 2 : isHighSurrogate(charCodeAt(_this__u8e3s4, index)) && (index + 1 | 0) < _this__u8e3s4.length && isLowSurrogate(charCodeAt(_this__u8e3s4, index + 1 | 0)) ? 4 : 3;
  }
  function validateSize(_this__u8e3s4) {
    // Inline function 'kotlin.require' call
    if (!(!_this__u8e3s4.v3h_1.s3h_1 || _this__u8e3s4.w3h_1.length <= 125)) {
      var message = 'Control frames must not exceed 125 bytes per RFC 6455, ' + ('but ' + _this__u8e3s4.v3h_1.toString() + ' frame has ' + _this__u8e3s4.w3h_1.length + ' bytes');
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  function get_LOGGER() {
    _init_properties_DefaultWebSocketSession_kt__469s0y();
    return LOGGER;
  }
  var LOGGER;
  function get_IncomingProcessorCoroutineName() {
    _init_properties_DefaultWebSocketSession_kt__469s0y();
    return IncomingProcessorCoroutineName;
  }
  var IncomingProcessorCoroutineName;
  function get_OutgoingProcessorCoroutineName() {
    _init_properties_DefaultWebSocketSession_kt__469s0y();
    return OutgoingProcessorCoroutineName;
  }
  var OutgoingProcessorCoroutineName;
  function get_NORMAL_CLOSE() {
    _init_properties_DefaultWebSocketSession_kt__469s0y();
    return NORMAL_CLOSE;
  }
  var NORMAL_CLOSE;
  var OUTGOING_CHANNEL_CONFIG;
  function DefaultWebSocketSession() {
  }
  function DefaultWebSocketSession_0(session, pingIntervalMillis, timeoutMillis, channelsConfig) {
    pingIntervalMillis = pingIntervalMillis === VOID ? new Long(0, 0) : pingIntervalMillis;
    timeoutMillis = timeoutMillis === VOID ? new Long(15000, 0) : timeoutMillis;
    channelsConfig = channelsConfig === VOID ? WebSocketChannelsConfig$Companion$getInstance().h3i_1 : channelsConfig;
    _init_properties_DefaultWebSocketSession_kt__469s0y();
    // Inline function 'kotlin.require' call
    if (!!isInterface(session, DefaultWebSocketSession)) {
      var message = 'Cannot wrap other DefaultWebSocketSession';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return new DefaultWebSocketSessionImpl(session, pingIntervalMillis, timeoutMillis, channelsConfig.i3i_1, channelsConfig.j3i_1);
  }
  var DefaultWebSocketSessionImpl$Companion$instance;
  function DefaultWebSocketSessionImpl$Companion$getInstance() {
    DefaultWebSocketSessionImpl$static_init();
    return DefaultWebSocketSessionImpl$Companion$instance;
  }
  var DefaultWebSocketSessionImpl$static_init_state;
  function DefaultWebSocketSessionImpl$static_init() {
    var state = DefaultWebSocketSessionImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(DefaultWebSocketSessionImpl);
    }
    DefaultWebSocketSessionImpl$static_init_state = 0;
    try {
      if (DefaultWebSocketSessionImpl$Companion$instance == null)
        new DefaultWebSocketSessionImpl$Companion();
    } catch ($p) {
      var reason = $p;
      DefaultWebSocketSessionImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function DefaultWebSocketSessionImpl$runIncomingProcessor($this, ponger) {
    var tmp = get_IncomingProcessorCoroutineName().oh(Dispatchers$getInstance().j1p_1);
    return launch($this, tmp, VOID, DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda_0($this, ponger, null));
  }
  function DefaultWebSocketSessionImpl$runOutgoingProcessor($this) {
    var tmp = get_OutgoingProcessorCoroutineName().oh(Dispatchers$getInstance().j1p_1);
    var tmp_0 = CoroutineStart$UNDISPATCHED$getInstance();
    return launch($this, tmp, tmp_0, DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda_0($this, null));
  }
  function DefaultWebSocketSessionImpl$outgoingProcessorLoop($this, $completion) {
    return (new DefaultWebSocketSessionImpl$$outgoingProcessorLoopCOROUTINE$($this, $completion)).a9();
  }
  function DefaultWebSocketSessionImpl$sendCloseSequence($this, reason, exception, $completion) {
    exception = exception === VOID ? null : exception;
    return (new DefaultWebSocketSessionImpl$$sendCloseSequenceCOROUTINE$($this, reason, exception, $completion)).a9();
  }
  function DefaultWebSocketSessionImpl$tryClose($this) {
    return $this.o3j_1.atomicfu$compareAndSet(false, true);
  }
  function DefaultWebSocketSessionImpl$runOrCancelPinger($this) {
    var interval = $this.r3j_1;
    var tmp;
    if ($this.o3j_1.kotlinx$atomicfu$value) {
      tmp = null;
    } else if (compare(interval, new Long(0, 0)) > 0) {
      var tmp_0 = $this.h3j_1.f3i();
      var tmp_1 = $this.s3j_1;
      tmp = pinger($this, tmp_0, interval, tmp_1, DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda_0($this, null));
    } else {
      tmp = null;
    }
    var newPinger = tmp;
    var tmp0_safe_receiver = $this.i3j_1.atomicfu$getAndSet(newPinger);
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver.t1v();
    var tmp2_safe_receiver = newPinger == null ? null : new ChannelResult(newPinger.n1v(DefaultWebSocketSessionImpl$Companion$getInstance().u3j_1));
    if (tmp2_safe_receiver == null)
      null;
    else
      ChannelResult$__get_isSuccess__impl__hfis29(tmp2_safe_receiver.x1t_1);
    if ($this.o3j_1.kotlinx$atomicfu$value && !(newPinger == null)) {
      DefaultWebSocketSessionImpl$runOrCancelPinger($this);
    }
  }
  function DefaultWebSocketSessionImpl$checkMaxFrameSize($this, packet, frame, $completion) {
    return (new DefaultWebSocketSessionImpl$$checkMaxFrameSizeCOROUTINE$($this, packet, frame, $completion)).a9();
  }
  function DefaultWebSocketSessionImpl$processIncomingExtensions($this, frame) {
    // Inline function 'kotlin.collections.fold' call
    var accumulator = frame;
    var _iterator__ex2g4s = $this.h3k().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var current = accumulator;
      accumulator = element.i3k(current);
    }
    return accumulator;
  }
  function DefaultWebSocketSessionImpl$processOutgoingExtensions($this, frame) {
    // Inline function 'kotlin.collections.fold' call
    var accumulator = frame;
    var _iterator__ex2g4s = $this.h3k().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var current = accumulator;
      accumulator = element.j3k(current);
    }
    return accumulator;
  }
  function DefaultWebSocketSessionImpl$Companion() {
    DefaultWebSocketSessionImpl$Companion$instance = this;
    this.u3j_1 = new Frame$Pong(new Int8Array(0), NonDisposableHandle$instance);
  }
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda($incomingJob, $outgoingJob, this$0, resultContinuation) {
    this.s3k_1 = $incomingJob;
    this.t3k_1 = $outgoingJob;
    this.u3k_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda).t2a = function ($this$launch, $completion) {
    return this.u2a($this$launch, $completion).a9();
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t2a(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            this.s8_1 = 1;
            suspendResult = this.s3k_1.p1f(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.s8_1 = 2;
            suspendResult = this.t3k_1.p1f(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.u3k_1.k3j_1.t1f();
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
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda).u2a = function ($this$launch, completion) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda(this.s3k_1, this.t3k_1, this.u3k_1, completion);
    i.v3k_1 = $this$launch;
    return i;
  };
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda_0($incomingJob, $outgoingJob, this$0, resultContinuation) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda($incomingJob, $outgoingJob, this$0, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.t2a($this$launch, $completion);
    }, 1);
  }
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda(this$0, $ponger, resultContinuation) {
    this.e3l_1 = this$0;
    this.f3l_1 = $ponger;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda).t2a = function ($this$launch, $completion) {
    return this.u2a($this$launch, $completion).a9();
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t2a(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 39;
            this.q3l_1 = null;
            this.j3l_1 = null;
            this.i3l_1 = false;
            this.k3l_1 = Unit$instance;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.s8_1 = 2;
            continue $sm;
          case 2:
            this.t8_1 = 33;
            this.t8_1 = 32;
            this.u3l_1 = this.e3l_1.h3j_1.e3i();
            this.s8_1 = 3;
            continue $sm;
          case 3:
            this.n3l_1 = this.u3l_1;
            this.m3l_1 = null;
            this.s8_1 = 4;
            continue $sm;
          case 4:
            this.s8_1 = 5;
            continue $sm;
          case 5:
            this.s8_1 = 6;
            continue $sm;
          case 6:
            this.t8_1 = 29;
            this.t8_1 = 28;
            this.t3l_1 = this.n3l_1.t();
            this.s8_1 = 7;
            continue $sm;
          case 7:
            this.s8_1 = 8;
            suspendResult = this.t3l_1.p1t(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            if (!suspendResult) {
              this.s8_1 = 26;
              continue $sm;
            }

            var e = this.t3l_1.v();
            this.s3l_1 = e;
            this.s8_1 = 9;
            continue $sm;
          case 9:
            this.r3l_1 = this.s3l_1;
            var this_0 = get_LOGGER();
            if (get_isTraceEnabled(this_0)) {
              this_0.u2j('WebSocketSession(' + toString(this.g3l_1) + ') receiving frame ' + this.r3l_1.toString());
            }

            var tmp0_subject = this.r3l_1;
            if (tmp0_subject instanceof Frame$Close) {
              if (!this.e3l_1.f3i().r1t()) {
                this.s8_1 = 18;
                var tmp_0 = this.e3l_1.f3i();
                var tmp1_elvis_lhs = readReason(this.r3l_1);
                suspendResult = tmp_0.m1v(Frame$Close$Close_init_$Create$(tmp1_elvis_lhs == null ? get_NORMAL_CLOSE() : tmp1_elvis_lhs), this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.s8_1 = 19;
                continue $sm;
              }
            } else {
              if (tmp0_subject instanceof Frame$Pong) {
                var tmp2_safe_receiver = this.e3l_1.i3j_1.kotlinx$atomicfu$value;
                if (tmp2_safe_receiver == null) {
                  this.p3l_1 = null;
                  this.s8_1 = 17;
                  continue $sm;
                } else {
                  this.s8_1 = 16;
                  suspendResult = tmp2_safe_receiver.m1v(this.r3l_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                }
              } else {
                if (tmp0_subject instanceof Frame$Ping) {
                  this.s8_1 = 15;
                  suspendResult = this.f3l_1.m1v(this.r3l_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.s8_1 = 10;
                  suspendResult = DefaultWebSocketSessionImpl$checkMaxFrameSize(this.e3l_1, this.j3l_1, this.r3l_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                }
              }
            }

          case 10:
            if (!this.r3l_1.u3h_1) {
              if (this.q3l_1 == null) {
                this.q3l_1 = this.r3l_1;
              }
              if (this.j3l_1 == null) {
                this.j3l_1 = BytePacketBuilder();
              }
              writeFully(this.j3l_1, this.r3l_1.w3h_1);
              this.s8_1 = 21;
              continue $sm;
            } else {
              this.s8_1 = 11;
              continue $sm;
            }

          case 11:
            if (this.q3l_1 == null) {
              this.s8_1 = 14;
              suspendResult = this.e3l_1.m3j_1.m1v(DefaultWebSocketSessionImpl$processIncomingExtensions(this.e3l_1, this.r3l_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 12;
              continue $sm;
            }

          case 12:
            writeFully(ensureNotNull(this.j3l_1), this.r3l_1.w3h_1);
            var defragmented = Frame$Companion$getInstance().w3l(true, this.q3l_1.v3h_1, readByteArray(build(this.j3l_1)), this.q3l_1.y3h_1, this.q3l_1.z3h_1, this.q3l_1.a3i_1);
            this.q3l_1 = null;
            this.s8_1 = 13;
            suspendResult = this.e3l_1.m3j_1.m1v(DefaultWebSocketSessionImpl$processIncomingExtensions(this.e3l_1, defragmented), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 13:
            this.o3l_1 = Unit$instance;
            this.s8_1 = 20;
            continue $sm;
          case 14:
            this.s8_1 = 21;
            continue $sm;
          case 15:
            this.o3l_1 = Unit$instance;
            this.s8_1 = 20;
            continue $sm;
          case 16:
            this.p3l_1 = Unit$instance;
            this.s8_1 = 17;
            continue $sm;
          case 17:
            this.o3l_1 = this.p3l_1;
            this.s8_1 = 20;
            continue $sm;
          case 18:
            this.s8_1 = 19;
            continue $sm;
          case 19:
            this.i3l_1 = true;
            this.s8_1 = 22;
            continue $sm;
          case 20:
            if (false) {
              this.s8_1 = 9;
              continue $sm;
            }

            this.s8_1 = 21;
            continue $sm;
          case 21:
            this.s8_1 = 7;
            continue $sm;
          case 22:
            this.t8_1 = 32;
            cancelConsumed(this.n3l_1, this.m3l_1);
            this.t8_1 = 39;
            this.s8_1 = 23;
            continue $sm;
          case 23:
            this.t8_1 = 39;
            this.f3l_1.t1v();
            var tmp0_safe_receiver = this.j3l_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              tmp0_safe_receiver.m4();
            }

            this.e3l_1.m3j_1.t1v();
            if (!this.i3l_1) {
              this.s8_1 = 24;
              suspendResult = close(this.e3l_1, CloseReason$CloseReason_init_$Create$(CloseReason$Codes$CLOSED_ABNORMALLY$getInstance(), 'Connection was closed without close frame'), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 25;
              continue $sm;
            }

          case 24:
            this.s8_1 = 25;
            continue $sm;
          case 25:
            return Unit$instance;
          case 26:
            this.s8_1 = 27;
            continue $sm;
          case 27:
            this.t8_1 = 32;
            cancelConsumed(this.n3l_1, this.m3l_1);
            this.s8_1 = 31;
            continue $sm;
          case 28:
            this.t8_1 = 29;
            if (this.v8_1 instanceof Error) {
              var e_0 = this.v8_1;
              this.m3l_1 = e_0;
              throw e_0;
            } else {
              throw this.v8_1;
            }

          case 29:
            this.t8_1 = 32;
            var t = this.v8_1;
            cancelConsumed(this.n3l_1, this.m3l_1);
            throw t;
          case 30:
            this.t8_1 = 32;
            cancelConsumed(this.n3l_1, this.m3l_1);
            if (false) {
              this.s8_1 = 3;
              continue $sm;
            }

            this.s8_1 = 31;
            continue $sm;
          case 31:
            this.k3l_1 = Unit$instance;
            this.t8_1 = 39;
            this.s8_1 = 36;
            continue $sm;
          case 32:
            this.t8_1 = 33;
            if (this.v8_1 instanceof ClosedSendChannelException) {
              var _unused_var__etf5q3 = this.v8_1;
              this.k3l_1 = Unit$instance;
              this.t8_1 = 39;
              this.s8_1 = 36;
              continue $sm;
            } else {
              if (this.v8_1 instanceof Error) {
                var cause = this.v8_1;
                this.f3l_1.t1v();
                this.k3l_1 = this.e3l_1.m3j_1.r1v(cause);
                this.t8_1 = 39;
                this.s8_1 = 36;
                continue $sm;
              } else {
                throw this.v8_1;
              }
            }

          case 33:
            this.t8_1 = 39;
            this.l3l_1 = this.v8_1;
            this.f3l_1.t1v();
            var tmp0_safe_receiver_0 = this.j3l_1;
            if (tmp0_safe_receiver_0 == null)
              null;
            else {
              tmp0_safe_receiver_0.m4();
            }

            this.e3l_1.m3j_1.t1v();
            if (!this.i3l_1) {
              this.s8_1 = 34;
              suspendResult = close(this.e3l_1, CloseReason$CloseReason_init_$Create$(CloseReason$Codes$CLOSED_ABNORMALLY$getInstance(), 'Connection was closed without close frame'), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 35;
              continue $sm;
            }

          case 34:
            this.s8_1 = 35;
            continue $sm;
          case 35:
            throw this.l3l_1;
          case 36:
            this.h3l_1 = this.k3l_1;
            this.t8_1 = 39;
            this.f3l_1.t1v();
            var tmp0_safe_receiver_1 = this.j3l_1;
            if (tmp0_safe_receiver_1 == null)
              null;
            else {
              tmp0_safe_receiver_1.m4();
            }

            this.e3l_1.m3j_1.t1v();
            if (!this.i3l_1) {
              this.s8_1 = 37;
              suspendResult = close(this.e3l_1, CloseReason$CloseReason_init_$Create$(CloseReason$Codes$CLOSED_ABNORMALLY$getInstance(), 'Connection was closed without close frame'), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 38;
              continue $sm;
            }

          case 37:
            this.s8_1 = 38;
            continue $sm;
          case 38:
            return Unit$instance;
          case 39:
            throw this.v8_1;
        }
      } catch ($p) {
        var e_1 = $p;
        if (this.t8_1 === 39) {
          throw e_1;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e_1;
        }
      }
     while (true);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda).u2a = function ($this$launch, completion) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda(this.e3l_1, this.f3l_1, completion);
    i.g3l_1 = $this$launch;
    return i;
  };
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda_0(this$0, $ponger, resultContinuation) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runIncomingProcessor$slambda(this$0, $ponger, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.t2a($this$launch, $completion);
    }, 1);
  }
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda(this$0, resultContinuation) {
    this.f3m_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda).t2a = function ($this$launch, $completion) {
    return this.u2a($this$launch, $completion).a9();
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t2a(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 13;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.s8_1 = 2;
            continue $sm;
          case 2:
            this.t8_1 = 9;
            this.t8_1 = 4;
            this.s8_1 = 3;
            suspendResult = DefaultWebSocketSessionImpl$outgoingProcessorLoop(this.f3m_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.t8_1 = 13;
            this.s8_1 = 11;
            continue $sm;
          case 4:
            this.t8_1 = 9;
            if (this.v8_1 instanceof ClosedSendChannelException) {
              var _unused_var__etf5q3 = this.v8_1;
              this.t8_1 = 13;
              this.s8_1 = 11;
              continue $sm;
            } else {
              if (this.v8_1 instanceof ClosedReceiveChannelException) {
                var _unused_var__etf5q3_0 = this.v8_1;
                this.t8_1 = 13;
                this.s8_1 = 11;
                continue $sm;
              } else {
                if (this.v8_1 instanceof CancellationException) {
                  var _unused_var__etf5q3_1 = this.v8_1;
                  this.s8_1 = 5;
                  suspendResult = DefaultWebSocketSessionImpl$sendCloseSequence(this.f3m_1, CloseReason$CloseReason_init_$Create$(CloseReason$Codes$NORMAL$getInstance(), ''), VOID, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (this.v8_1 instanceof ChannelIOException) {
                    var _unused_var__etf5q3_2 = this.v8_1;
                    this.t8_1 = 13;
                    this.s8_1 = 11;
                    continue $sm;
                  } else {
                    if (this.v8_1 instanceof Error) {
                      var cause = this.v8_1;
                      this.f3m_1.n3j_1.s1f(CancellationException$CancellationException_init_$Create$('Failed to send frame', cause));
                      this.s8_1 = 6;
                      suspendResult = closeExceptionally(this.f3m_1.h3j_1, cause, this);
                      if (suspendResult === get_COROUTINE_SUSPENDED()) {
                        return suspendResult;
                      }
                      continue $sm;
                    } else {
                      throw this.v8_1;
                    }
                  }
                }
              }
            }

          case 5:
            this.t8_1 = 13;
            this.s8_1 = 11;
            continue $sm;
          case 6:
            this.t8_1 = 13;
            this.s8_1 = 7;
            continue $sm;
          case 7:
            this.t8_1 = 13;
            this.f3m_1.n3j_1.v1v();
            this.s8_1 = 8;
            suspendResult = close(this.f3m_1.h3j_1, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            return Unit$instance;
          case 9:
            this.t8_1 = 13;
            this.h3m_1 = this.v8_1;
            this.f3m_1.n3j_1.v1v();
            this.s8_1 = 10;
            suspendResult = close(this.f3m_1.h3j_1, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            throw this.h3m_1;
          case 11:
            this.t8_1 = 13;
            this.f3m_1.n3j_1.v1v();
            this.s8_1 = 12;
            suspendResult = close(this.f3m_1.h3j_1, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 12:
            return Unit$instance;
          case 13:
            throw this.v8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 13) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda).u2a = function ($this$launch, completion) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda(this.f3m_1, completion);
    i.g3m_1 = $this$launch;
    return i;
  };
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda_0(this$0, resultContinuation) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOutgoingProcessor$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.t2a($this$launch, $completion);
    }, 1);
  }
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda(this$0, resultContinuation) {
    this.q3m_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda).s3m = function (it, $completion) {
    return this.t3m(it, $completion).a9();
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.s3m(tmp instanceof CloseReason ? tmp : THROW_CCE(), $completion);
  };
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = DefaultWebSocketSessionImpl$sendCloseSequence(this.q3m_1, this.r3m_1, IOException$IOException_init_$Create$('Ping timeout'), this);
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
  protoOf(DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda).t3m = function (it, completion) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda(this.q3m_1, completion);
    i.r3m_1 = it;
    return i;
  };
  function DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda_0(this$0, resultContinuation) {
    var i = new DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$runOrCancelPinger$slambda(this$0, resultContinuation);
    return constructCallableReference(function (it, $completion) {
      return i.s3m(it, $completion);
    }, 1);
  }
  function DefaultWebSocketSessionImpl$$outgoingProcessorLoopCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.s3i_1 = _this__u8e3s4;
  }
  protoOf(DefaultWebSocketSessionImpl$$outgoingProcessorLoopCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 7;
            this.u3i_1 = this.s3i_1.n3j_1.t();
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.s8_1 = 2;
            suspendResult = this.u3i_1.p1t(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            if (!suspendResult) {
              this.s8_1 = 6;
              continue $sm;
            }

            var frame = this.u3i_1.v();
            var this_0 = get_LOGGER();
            if (get_isTraceEnabled(this_0)) {
              this_0.u2j('Sending ' + frame.toString() + ' from session ' + toString(this.s3i_1));
            }

            if (frame instanceof Frame$Close) {
              this.s8_1 = 3;
              suspendResult = DefaultWebSocketSessionImpl$sendCloseSequence(this.s3i_1, readReason(frame), VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              var tmp_0;
              if (frame instanceof Frame$Text) {
                tmp_0 = true;
              } else {
                tmp_0 = frame instanceof Frame$Binary;
              }
              if (tmp_0) {
                this.t3i_1 = DefaultWebSocketSessionImpl$processOutgoingExtensions(this.s3i_1, frame);
                this.s8_1 = 4;
                continue $sm;
              } else {
                this.t3i_1 = frame;
                this.s8_1 = 4;
                continue $sm;
              }
            }

          case 3:
            this.s8_1 = 6;
            continue $sm;
          case 4:
            var processedFrame = this.t3i_1;
            this.s8_1 = 5;
            suspendResult = this.s3i_1.h3j_1.f3i().m1v(processedFrame, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.s8_1 = 1;
            continue $sm;
          case 6:
            return Unit$instance;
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
  function DefaultWebSocketSessionImpl$$sendCloseSequenceCOROUTINE$(_this__u8e3s4, reason, exception, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.d3j_1 = _this__u8e3s4;
    this.e3j_1 = reason;
    this.f3j_1 = exception;
  }
  protoOf(DefaultWebSocketSessionImpl$$sendCloseSequenceCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 6;
            if (!DefaultWebSocketSessionImpl$tryClose(this.d3j_1))
              return Unit$instance;
            var this_0 = get_LOGGER();
            if (get_isTraceEnabled(this_0)) {
              this_0.u2j('Sending Close Sequence for session ' + toString(this.d3j_1) + ' with reason ' + toString_0(this.e3j_1) + ' and exception ' + toString_0(this.f3j_1));
            }

            this.d3j_1.k3j_1.l1l();
            var tmp0_elvis_lhs = this.e3j_1;
            this.g3j_1 = tmp0_elvis_lhs == null ? CloseReason$CloseReason_init_$Create$(CloseReason$Codes$NORMAL$getInstance(), '') : tmp0_elvis_lhs;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.t8_1 = 5;
            DefaultWebSocketSessionImpl$runOrCancelPinger(this.d3j_1);
            if (!(this.g3j_1.n3h_1 === CloseReason$Codes$CLOSED_ABNORMALLY$getInstance().j3h_1)) {
              this.s8_1 = 2;
              suspendResult = this.d3j_1.h3j_1.f3i().m1v(Frame$Close$Close_init_$Create$(this.g3j_1), this);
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
            this.t8_1 = 6;
            this.s8_1 = 4;
            continue $sm;
          case 4:
            this.t8_1 = 6;
            this.d3j_1.j3j_1.j1l(this.g3j_1);
            if (!(this.f3j_1 == null)) {
              this.d3j_1.n3j_1.r1v(this.f3j_1);
              this.d3j_1.m3j_1.r1v(this.f3j_1);
            }

            return Unit$instance;
          case 5:
            this.t8_1 = 6;
            var t = this.v8_1;
            this.d3j_1.j3j_1.j1l(this.g3j_1);
            if (!(this.f3j_1 == null)) {
              this.d3j_1.n3j_1.r1v(this.f3j_1);
              this.d3j_1.m3j_1.r1v(this.f3j_1);
            }

            throw t;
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
  function DefaultWebSocketSessionImpl$$checkMaxFrameSizeCOROUTINE$(_this__u8e3s4, packet, frame, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.d3k_1 = _this__u8e3s4;
    this.e3k_1 = packet;
    this.f3k_1 = frame;
  }
  protoOf(DefaultWebSocketSessionImpl$$checkMaxFrameSizeCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            var tmp_0 = this.f3k_1.w3h_1.length;
            var tmp0_safe_receiver = this.e3k_1;
            var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : get_size(tmp0_safe_receiver);
            this.g3k_1 = tmp_0 + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
            if (compare(fromInt(this.g3k_1), this.d3k_1.d3i()) > 0) {
              var tmp2_safe_receiver = this.e3k_1;
              if (tmp2_safe_receiver == null)
                null;
              else {
                tmp2_safe_receiver.m4();
              }
              this.s8_1 = 2;
              suspendResult = close(this.d3k_1, CloseReason$CloseReason_init_$Create$(CloseReason$Codes$TOO_BIG$getInstance(), 'Frame is too big: ' + this.g3k_1 + '. Max size is ' + this.d3k_1.d3i().toString()), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 1;
              continue $sm;
            }

          case 1:
            return Unit$instance;
          case 2:
            throw new FrameTooBigException(fromInt(this.g3k_1));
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
  function DefaultWebSocketSessionImpl(raw, pingIntervalMillis, timeoutMillis, incomingFramesConfig, outgoingFramesConfig) {
    DefaultWebSocketSessionImpl$Companion$getInstance();
    DefaultWebSocketSessionImpl$static_init();
    this.h3j_1 = raw;
    this.i3j_1 = atomic$ref$1(null);
    this.j3j_1 = CompletableDeferred();
    this.k3j_1 = Job();
    this.l3j_1 = this.h3j_1.j1e().mh(Job$Key$instance).oh(this.k3j_1).oh(new CoroutineName('ws-default'));
    this.m3j_1 = from(Channel$Factory$getInstance(), incomingFramesConfig);
    this.n3j_1 = from(Channel$Factory$getInstance(), outgoingFramesConfig);
    this.o3j_1 = atomic$boolean$1(false);
    // Inline function 'kotlin.collections.mutableListOf' call
    this.p3j_1 = ArrayList$ArrayList_init_$Create$();
    this.q3j_1 = atomic$boolean$1(false);
    this.r3j_1 = pingIntervalMillis;
    this.s3j_1 = timeoutMillis;
    this.t3j_1 = this.j3j_1;
  }
  protoOf(DefaultWebSocketSessionImpl).j1e = function () {
    return this.l3j_1;
  };
  protoOf(DefaultWebSocketSessionImpl).e3i = function () {
    return this.m3j_1;
  };
  protoOf(DefaultWebSocketSessionImpl).f3i = function () {
    return this.n3j_1;
  };
  protoOf(DefaultWebSocketSessionImpl).h3k = function () {
    return this.p3j_1;
  };
  protoOf(DefaultWebSocketSessionImpl).c3i = function (value) {
    this.h3j_1.c3i(value);
  };
  protoOf(DefaultWebSocketSessionImpl).d3i = function () {
    return this.h3j_1.d3i();
  };
  protoOf(DefaultWebSocketSessionImpl).b3i = function (negotiatedExtensions) {
    if (!this.q3j_1.atomicfu$compareAndSet(false, true)) {
      // Inline function 'kotlin.error' call
      var message = 'WebSocket session ' + toString(this) + ' is already started.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$2 = 'Starting default WebSocketSession(' + toString(this) + ') ' + ('with negotiated extensions: ' + joinToString(negotiatedExtensions));
      this_0.u2j(tmp$ret$2);
    }
    this.p3j_1.i1(negotiatedExtensions);
    DefaultWebSocketSessionImpl$runOrCancelPinger(this);
    var incomingJob = DefaultWebSocketSessionImpl$runIncomingProcessor(this, ponger(this, this.f3i()));
    var outgoingJob = DefaultWebSocketSessionImpl$runOutgoingProcessor(this);
    launch(this, VOID, VOID, DefaultWebSocketSessionImpl$DefaultWebSocketSessionImpl$start$slambda_0(incomingJob, outgoingJob, this, null));
  };
  protoOf(DefaultWebSocketSessionImpl).r21 = function ($completion) {
    return this.h3j_1.r21($completion);
  };
  var properties_initialized_DefaultWebSocketSession_kt_6cjlhc;
  function _init_properties_DefaultWebSocketSession_kt__469s0y() {
    var state = properties_initialized_DefaultWebSocketSession_kt_6cjlhc;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DefaultWebSocketSession_kt_6cjlhc = 0;
    try {
      LOGGER = KtorSimpleLogger('io.ktor.websocket.WebSocket');
      IncomingProcessorCoroutineName = new CoroutineName('ws-incoming-processor');
      OutgoingProcessorCoroutineName = new CoroutineName('ws-outgoing-processor');
      NORMAL_CLOSE = CloseReason$CloseReason_init_$Create$(CloseReason$Codes$NORMAL$getInstance(), 'OK');
      var tmp0_safe_receiver = get_OUTGOING_CHANNEL_CAPACITY();
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = new ChannelConfig(tmp0_safe_receiver, ChannelOverflow$SUSPEND$getInstance());
      }
      OUTGOING_CHANNEL_CONFIG = tmp;
    } catch ($p) {
      var reason = $p;
      properties_initialized_DefaultWebSocketSession_kt_6cjlhc = 2;
      staticInitializationFailure(reason);
    }
  }
  function readReason(_this__u8e3s4) {
    if (_this__u8e3s4.w3h_1.length < 2) {
      return null;
    }
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    writeFully(builder, _this__u8e3s4.w3h_1);
    var packet = builder;
    var code = packet.l1b();
    var message = readText(packet);
    return new CloseReason(code, message);
  }
  var NonDisposableHandle$instance;
  function NonDisposableHandle() {
  }
  protoOf(NonDisposableHandle).f1i = function () {
    return Unit$instance;
  };
  protoOf(NonDisposableHandle).toString = function () {
    return 'NonDisposableHandle';
  };
  protoOf(NonDisposableHandle).hashCode = function () {
    return 207988788;
  };
  protoOf(NonDisposableHandle).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof NonDisposableHandle))
      return false;
    return true;
  };
  function FrameTooBigException(frameSize, cause) {
    cause = cause === VOID ? null : cause;
    Exception$Exception_init_$Init$(cause, this);
    captureStack(this, FrameTooBigException);
    this.u3m_1 = frameSize;
    delete this.message;
  }
  protoOf(FrameTooBigException).e = function () {
    var sizeSuffix = compare(this.u3m_1, new Long(0, 0)) >= 0 ? ': ' + this.u3m_1.toString() : '';
    return 'Frame is too big' + sizeSuffix;
  };
  protoOf(FrameTooBigException).u1l = function () {
    return new FrameTooBigException(this.u3m_1, this);
  };
  var FrameType$Companion$instance;
  var FrameType$static_init_state;
  function FrameType$static_init() {
    var state = FrameType$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(FrameType);
    }
    FrameType$static_init_state = 0;
    try {
      FrameType$TEXT$instance = new FrameType('TEXT', 0, false, 1);
      FrameType$BINARY$instance = new FrameType('BINARY', 1, false, 2);
      FrameType$CLOSE$instance = new FrameType('CLOSE', 2, true, 8);
      FrameType$PING$instance = new FrameType('PING', 3, true, 9);
      FrameType$PONG$instance = new FrameType('PONG', 4, true, 10);
      if (FrameType$Companion$instance == null)
        new FrameType$Companion();
    } catch ($p) {
      var reason = $p;
      FrameType$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var FrameType$TEXT$instance;
  var FrameType$BINARY$instance;
  var FrameType$CLOSE$instance;
  var FrameType$PING$instance;
  var FrameType$PONG$instance;
  function FrameType$Companion() {
    FrameType$Companion$instance = this;
    var tmp0 = get_entries_0();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.maxByOrNull' call
      var iterator = tmp0.t();
      if (!iterator.u()) {
        tmp$ret$0 = null;
        break $l$block_0;
      }
      var maxElem = iterator.v();
      if (!iterator.u()) {
        tmp$ret$0 = maxElem;
        break $l$block_0;
      }
      var maxValue = maxElem.t3h_1;
      do {
        var e = iterator.v();
        var v = e.t3h_1;
        if (compareTo(maxValue, v) < 0) {
          maxElem = e;
          maxValue = v;
        }
      }
       while (iterator.u());
      tmp$ret$0 = maxElem;
    }
    this.v3m_1 = ensureNotNull(tmp$ret$0).t3h_1;
    var tmp = 0;
    var tmp_0 = this.v3m_1 + 1 | 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      var tmp0_0 = get_entries_0();
      var tmp$ret$5;
      $l$block_2: {
        // Inline function 'kotlin.collections.singleOrNull' call
        var single = null;
        var found = false;
        var _iterator__ex2g4s = tmp0_0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element.t3h_1 === tmp_2) {
            if (found) {
              tmp$ret$5 = null;
              break $l$block_2;
            }
            single = element;
            found = true;
          }
        }
        if (!found) {
          tmp$ret$5 = null;
          break $l$block_2;
        }
        tmp$ret$5 = single;
      }
      tmp_1[tmp_2] = tmp$ret$5;
      tmp = tmp + 1 | 0;
    }
    this.w3m_1 = tmp_1;
  }
  function FrameType$values() {
    FrameType$static_init();
    return [FrameType$TEXT$getInstance(), FrameType$BINARY$getInstance(), FrameType$CLOSE$getInstance(), FrameType$PING$getInstance(), FrameType$PONG$getInstance()];
  }
  function get_entries_0() {
    FrameType$static_init();
    if (FrameType$ENTRIES == null)
      FrameType$ENTRIES = enumEntries(FrameType$values());
    return FrameType$ENTRIES;
  }
  function FrameType$TEXT$getInstance() {
    FrameType$static_init();
    return FrameType$TEXT$instance;
  }
  function FrameType$BINARY$getInstance() {
    FrameType$static_init();
    return FrameType$BINARY$instance;
  }
  function FrameType$CLOSE$getInstance() {
    FrameType$static_init();
    return FrameType$CLOSE$instance;
  }
  function FrameType$PING$getInstance() {
    FrameType$static_init();
    return FrameType$PING$instance;
  }
  function FrameType$PONG$getInstance() {
    FrameType$static_init();
    return FrameType$PONG$instance;
  }
  var FrameType$ENTRIES;
  function FrameType(name, ordinal, controlFrame, opcode) {
    Enum.call(this, name, ordinal);
    this.s3h_1 = controlFrame;
    this.t3h_1 = opcode;
  }
  function get_PongerCoroutineName() {
    _init_properties_PingPong_kt__9aqxey();
    return PongerCoroutineName;
  }
  var PongerCoroutineName;
  function get_PingerCoroutineName() {
    _init_properties_PingPong_kt__9aqxey();
    return PingerCoroutineName;
  }
  var PingerCoroutineName;
  function ponger(_this__u8e3s4, outgoing) {
    _init_properties_PingPong_kt__9aqxey();
    var channel = Channel(5);
    var tmp = get_PongerCoroutineName();
    launch(_this__u8e3s4, tmp, VOID, ponger$slambda_0(channel, outgoing, null));
    return channel;
  }
  function pinger(_this__u8e3s4, outgoing, periodMillis, timeoutMillis, onTimeout) {
    _init_properties_PingPong_kt__9aqxey();
    var actorJob = Job();
    var channel = Channel(2147483647);
    var tmp = actorJob.oh(get_PingerCoroutineName());
    launch(_this__u8e3s4, tmp, VOID, pinger$slambda_0(periodMillis, timeoutMillis, onTimeout, channel, outgoing, null));
    ensureNotNull(_this__u8e3s4.j1e().f9(Job$Key$instance)).l1f(pinger$lambda(actorJob));
    return channel;
  }
  function ponger$slambda($channel, $outgoing, resultContinuation) {
    this.f3n_1 = $channel;
    this.g3n_1 = $outgoing;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ponger$slambda).t2a = function ($this$launch, $completion) {
    return this.u2a($this$launch, $completion).a9();
  };
  protoOf(ponger$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t2a(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ponger$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 14;
            this.t8_1 = 13;
            this.l3n_1 = this.f3n_1;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.j3n_1 = this.l3n_1;
            this.i3n_1 = null;
            this.s8_1 = 2;
            continue $sm;
          case 2:
            this.s8_1 = 3;
            continue $sm;
          case 3:
            this.t8_1 = 10;
            this.t8_1 = 9;
            this.k3n_1 = this.j3n_1.t();
            this.s8_1 = 4;
            continue $sm;
          case 4:
            this.s8_1 = 5;
            suspendResult = this.k3n_1.p1t(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            if (!suspendResult) {
              this.s8_1 = 7;
              continue $sm;
            }

            var e = this.k3n_1.v();
            get_LOGGER().u2j('Received ping message, sending pong message');
            this.s8_1 = 6;
            suspendResult = this.g3n_1.m1v(new Frame$Pong(e.w3h_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 6:
            this.s8_1 = 4;
            continue $sm;
          case 7:
            this.s8_1 = 8;
            continue $sm;
          case 8:
            this.t8_1 = 13;
            cancelConsumed(this.j3n_1, this.i3n_1);
            this.s8_1 = 12;
            continue $sm;
          case 9:
            this.t8_1 = 10;
            if (this.v8_1 instanceof Error) {
              var e_0 = this.v8_1;
              this.i3n_1 = e_0;
              throw e_0;
            } else {
              throw this.v8_1;
            }

          case 10:
            this.t8_1 = 13;
            var t = this.v8_1;
            cancelConsumed(this.j3n_1, this.i3n_1);
            throw t;
          case 11:
            this.t8_1 = 13;
            cancelConsumed(this.j3n_1, this.i3n_1);
            if (false) {
              this.s8_1 = 1;
              continue $sm;
            }

            this.s8_1 = 12;
            continue $sm;
          case 12:
            this.t8_1 = 14;
            this.s8_1 = 15;
            continue $sm;
          case 13:
            this.t8_1 = 14;
            if (this.v8_1 instanceof ClosedSendChannelException) {
              var _unused_var__etf5q3 = this.v8_1;
              this.s8_1 = 15;
              continue $sm;
            } else {
              throw this.v8_1;
            }

          case 14:
            throw this.v8_1;
          case 15:
            this.t8_1 = 14;
            return Unit$instance;
        }
      } catch ($p) {
        var e_1 = $p;
        if (this.t8_1 === 14) {
          throw e_1;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e_1;
        }
      }
     while (true);
  };
  protoOf(ponger$slambda).u2a = function ($this$launch, completion) {
    var i = new ponger$slambda(this.f3n_1, this.g3n_1, completion);
    i.h3n_1 = $this$launch;
    return i;
  };
  function ponger$slambda_0($channel, $outgoing, resultContinuation) {
    var i = new ponger$slambda($channel, $outgoing, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.t2a($this$launch, $completion);
    }, 1);
  }
  function pinger$slambda$pinger$slambda$slambda($channel, resultContinuation) {
    this.u3n_1 = $channel;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(pinger$slambda$pinger$slambda$slambda).t2a = function ($this$withTimeoutOrNull, $completion) {
    return this.u2a($this$withTimeoutOrNull, $completion).a9();
  };
  protoOf(pinger$slambda$pinger$slambda$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t2a(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(pinger$slambda$pinger$slambda$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.s8_1 = 4;
              continue $sm;
            }

            this.s8_1 = 2;
            suspendResult = this.u3n_1.p1v(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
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
  protoOf(pinger$slambda$pinger$slambda$slambda).u2a = function ($this$withTimeoutOrNull, completion) {
    var i = new pinger$slambda$pinger$slambda$slambda(this.u3n_1, completion);
    i.v3n_1 = $this$withTimeoutOrNull;
    return i;
  };
  function pinger$slambda$pinger$slambda$slambda_0($channel, resultContinuation) {
    var i = new pinger$slambda$pinger$slambda$slambda($channel, resultContinuation);
    return constructCallableReference(function ($this$withTimeoutOrNull, $completion) {
      return i.t2a($this$withTimeoutOrNull, $completion);
    }, 1);
  }
  function pinger$slambda$pinger$slambda$slambda_1($outgoing, $pingMessage, $channel, resultContinuation) {
    this.e3o_1 = $outgoing;
    this.f3o_1 = $pingMessage;
    this.g3o_1 = $channel;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(pinger$slambda$pinger$slambda$slambda_1).t2a = function ($this$withTimeoutOrNull, $completion) {
    return this.u2a($this$withTimeoutOrNull, $completion).a9();
  };
  protoOf(pinger$slambda$pinger$slambda$slambda_1).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t2a(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(pinger$slambda$pinger$slambda$slambda_1).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 6;
            get_LOGGER().u2j('WebSocket Pinger: sending ping frame');
            this.s8_1 = 1;
            suspendResult = this.e3o_1.m1v(new Frame$Ping(toByteArray(this.f3o_1, Charsets$getInstance().t2b_1)), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.s8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.s8_1 = 5;
              continue $sm;
            }

            this.s8_1 = 3;
            suspendResult = this.g3o_1.p1v(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.i3o_1 = suspendResult;
            if (decodeToString(this.i3o_1.w3h_1, 0, 0 + this.i3o_1.w3h_1.length | 0) === this.f3o_1) {
              var this_0 = get_LOGGER();
              if (get_isTraceEnabled(this_0)) {
                this_0.u2j('WebSocket Pinger: received valid pong frame ' + this.i3o_1.toString());
              }
              this.s8_1 = 5;
              continue $sm;
            } else {
              this.s8_1 = 4;
              continue $sm;
            }

          case 4:
            var this_1 = get_LOGGER();
            if (get_isTraceEnabled(this_1)) {
              this_1.u2j('WebSocket Pinger: received invalid pong frame ' + this.i3o_1.toString() + ', continue waiting');
            }

            this.s8_1 = 2;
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
  protoOf(pinger$slambda$pinger$slambda$slambda_1).u2a = function ($this$withTimeoutOrNull, completion) {
    var i = new pinger$slambda$pinger$slambda$slambda_1(this.e3o_1, this.f3o_1, this.g3o_1, completion);
    i.h3o_1 = $this$withTimeoutOrNull;
    return i;
  };
  function pinger$slambda$pinger$slambda$slambda_2($outgoing, $pingMessage, $channel, resultContinuation) {
    var i = new pinger$slambda$pinger$slambda$slambda_1($outgoing, $pingMessage, $channel, resultContinuation);
    return constructCallableReference(function ($this$withTimeoutOrNull, $completion) {
      return i.t2a($this$withTimeoutOrNull, $completion);
    }, 1);
  }
  function pinger$slambda($periodMillis, $timeoutMillis, $onTimeout, $channel, $outgoing, resultContinuation) {
    this.r3o_1 = $periodMillis;
    this.s3o_1 = $timeoutMillis;
    this.t3o_1 = $onTimeout;
    this.u3o_1 = $channel;
    this.v3o_1 = $outgoing;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(pinger$slambda).t2a = function ($this$launch, $completion) {
    return this.u2a($this$launch, $completion).a9();
  };
  protoOf(pinger$slambda).o9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t2a(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(pinger$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 8;
            var this_0 = get_LOGGER();
            if (get_isTraceEnabled(this_0)) {
              this_0.u2j('Starting WebSocket pinger coroutine with period ' + this.r3o_1.toString() + ' ms and timeout ' + this.s3o_1.toString() + ' ms');
            }

            this.y3o_1 = Random(getTimeMillis());
            this.x3o_1 = new Int8Array(32);
            this.t8_1 = 7;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.s8_1 = 6;
              continue $sm;
            }

            this.s8_1 = 2;
            suspendResult = withTimeoutOrNull(this.r3o_1, pinger$slambda$pinger$slambda$slambda_0(this.u3o_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.y3o_1.dj(this.x3o_1);
            var pingMessage = '[ping ' + toHexString(this.x3o_1) + ' ping]';
            this.s8_1 = 3;
            suspendResult = withTimeoutOrNull(this.s3o_1, pinger$slambda$pinger$slambda$slambda_2(this.v3o_1, pingMessage, this.u3o_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            var rc = suspendResult;
            if (rc == null) {
              get_LOGGER().u2j('WebSocket pinger has timed out');
              this.s8_1 = 5;
              suspendResult = this.t3o_1(CloseReason$CloseReason_init_$Create$(CloseReason$Codes$INTERNAL_ERROR$getInstance(), 'Ping timeout'), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.s8_1 = 4;
              continue $sm;
            }

          case 4:
            this.s8_1 = 1;
            continue $sm;
          case 5:
            this.s8_1 = 6;
            continue $sm;
          case 6:
            this.t8_1 = 8;
            this.s8_1 = 9;
            continue $sm;
          case 7:
            this.t8_1 = 8;
            if (this.v8_1 instanceof CancellationException) {
              var ignore = this.v8_1;
              this.s8_1 = 9;
              continue $sm;
            } else {
              if (this.v8_1 instanceof ClosedReceiveChannelException) {
                var ignore_0 = this.v8_1;
                this.s8_1 = 9;
                continue $sm;
              } else {
                if (this.v8_1 instanceof ClosedSendChannelException) {
                  var ignore_1 = this.v8_1;
                  this.s8_1 = 9;
                  continue $sm;
                } else {
                  if (this.v8_1 instanceof ClosedByteChannelException) {
                    var ignore_2 = this.v8_1;
                    this.s8_1 = 9;
                    continue $sm;
                  } else {
                    throw this.v8_1;
                  }
                }
              }
            }

          case 8:
            throw this.v8_1;
          case 9:
            this.t8_1 = 8;
            return Unit$instance;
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
  protoOf(pinger$slambda).u2a = function ($this$launch, completion) {
    var i = new pinger$slambda(this.r3o_1, this.s3o_1, this.t3o_1, this.u3o_1, this.v3o_1, completion);
    i.w3o_1 = $this$launch;
    return i;
  };
  function pinger$slambda_0($periodMillis, $timeoutMillis, $onTimeout, $channel, $outgoing, resultContinuation) {
    var i = new pinger$slambda($periodMillis, $timeoutMillis, $onTimeout, $channel, $outgoing, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.t2a($this$launch, $completion);
    }, 1);
  }
  function pinger$lambda($actorJob) {
    return function (it) {
      $actorJob.t1f();
      return Unit$instance;
    };
  }
  var properties_initialized_PingPong_kt_fbfhmc;
  function _init_properties_PingPong_kt__9aqxey() {
    var state = properties_initialized_PingPong_kt_fbfhmc;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_PingPong_kt_fbfhmc = 0;
    try {
      PongerCoroutineName = new CoroutineName('ws-ponger');
      PingerCoroutineName = new CoroutineName('ws-pinger');
    } catch ($p) {
      var reason = $p;
      properties_initialized_PingPong_kt_fbfhmc = 2;
      staticInitializationFailure(reason);
    }
  }
  var WebSocketChannelsConfig$Companion$instance;
  function WebSocketChannelsConfig$Companion$getInstance() {
    WebSocketChannelsConfig$static_init();
    return WebSocketChannelsConfig$Companion$instance;
  }
  var WebSocketChannelsConfig$static_init_state;
  function WebSocketChannelsConfig$static_init() {
    var state = WebSocketChannelsConfig$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(WebSocketChannelsConfig);
    }
    WebSocketChannelsConfig$static_init_state = 0;
    try {
      if (WebSocketChannelsConfig$Companion$instance == null)
        new WebSocketChannelsConfig$Companion();
    } catch ($p) {
      var reason = $p;
      WebSocketChannelsConfig$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function WebSocketChannelsConfig$Companion() {
    WebSocketChannelsConfig$Companion$instance = this;
    // Inline function 'kotlin.apply' call
    var this_0 = new WebSocketChannelsConfig();
    this_0.i3i_1 = this_0.z3o();
    this_0.j3i_1 = this_0.z3o();
    this.h3i_1 = this_0;
  }
  function WebSocketChannelsConfig() {
    WebSocketChannelsConfig$Companion$getInstance();
    WebSocketChannelsConfig$static_init();
    this.i3i_1 = ChannelConfig$Companion$getInstance().a3p_1;
    this.j3i_1 = ChannelConfig$Companion$getInstance().a3p_1;
  }
  protoOf(WebSocketChannelsConfig).z3o = function () {
    return ChannelConfig$Companion$getInstance().a3p_1;
  };
  function from(_this__u8e3s4, config) {
    // Inline function 'kotlin.with' call
    var tmp;
    if (config.b3p_1 === 2147483647) {
      tmp = Channel(2147483647);
    } else if (config.c3p_1.equals(ChannelOverflow$SUSPEND$getInstance())) {
      tmp = Channel(config.b3p_1, BufferOverflow$SUSPEND$getInstance());
    } else if (config.c3p_1.equals(ChannelOverflow$CLOSE$getInstance())) {
      tmp = new BoundedChannel(config.b3p_1);
    } else {
      // Inline function 'kotlin.error' call
      var message = 'Unsupported channel config.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  }
  var ChannelConfig$Companion$instance;
  function ChannelConfig$Companion$getInstance() {
    ChannelConfig$static_init();
    return ChannelConfig$Companion$instance;
  }
  var ChannelConfig$static_init_state;
  function ChannelConfig$static_init() {
    var state = ChannelConfig$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelConfig);
    }
    ChannelConfig$static_init_state = 0;
    try {
      if (ChannelConfig$Companion$instance == null)
        new ChannelConfig$Companion();
    } catch ($p) {
      var reason = $p;
      ChannelConfig$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ChannelConfig$Companion() {
    ChannelConfig$Companion$instance = this;
    this.a3p_1 = new ChannelConfig(2147483647, ChannelOverflow$SUSPEND$getInstance());
  }
  function ChannelConfig(capacity, onOverflow) {
    ChannelConfig$Companion$getInstance();
    ChannelConfig$static_init();
    this.b3p_1 = capacity;
    this.c3p_1 = onOverflow;
  }
  protoOf(ChannelConfig).d3p = function () {
    return this.c3p_1.equals(ChannelOverflow$SUSPEND$getInstance()) && !(this.b3p_1 === 2147483647);
  };
  var ChannelOverflow$static_init_state;
  function ChannelOverflow$static_init() {
    var state = ChannelOverflow$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelOverflow);
    }
    ChannelOverflow$static_init_state = 0;
    try {
      ChannelOverflow$SUSPEND$instance = new ChannelOverflow('SUSPEND', 0);
      ChannelOverflow$CLOSE$instance = new ChannelOverflow('CLOSE', 1);
    } catch ($p) {
      var reason = $p;
      ChannelOverflow$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var ChannelOverflow$SUSPEND$instance;
  var ChannelOverflow$CLOSE$instance;
  function ChannelOverflow$SUSPEND$getInstance() {
    ChannelOverflow$static_init();
    return ChannelOverflow$SUSPEND$instance;
  }
  function ChannelOverflow$CLOSE$getInstance() {
    ChannelOverflow$static_init();
    return ChannelOverflow$CLOSE$instance;
  }
  function ChannelOverflow(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var BoundedChannel$Companion$instance;
  function BoundedChannel$Companion$BoundedChannel$Companion$createDelegate$lambda($channel) {
    return function (it) {
      var tmp;
      if ($channel._v == null) {
        throwUninitializedPropertyAccessException('channel');
      } else {
        tmp = $channel._v;
      }
      if (!tmp.r1t()) {
        var tmp_0;
        if ($channel._v == null) {
          throwUninitializedPropertyAccessException('channel');
        } else {
          tmp_0 = $channel._v;
        }
        tmp_0.r1v(new ChannelOverflowException('Channel overflowed'));
      }
      return Unit$instance;
    };
  }
  function BoundedChannel$Companion() {
  }
  protoOf(BoundedChannel$Companion).e3p = function (capacity) {
    var channel = {_v: null};
    var tmp = BufferOverflow$DROP_OLDEST$getInstance();
    // Inline function 'kotlin.also' call
    var this_0 = Channel(capacity, tmp, BoundedChannel$Companion$BoundedChannel$Companion$createDelegate$lambda(channel));
    channel._v = this_0;
    return this_0;
  };
  function BoundedChannel(capacity, delegate) {
    delegate = delegate === VOID ? BoundedChannel$Companion$instance.e3p(capacity) : delegate;
    this.f3p_1 = delegate;
  }
  protoOf(BoundedChannel).g3p = function (element) {
    var result = this.f3p_1.n1v(element);
    if (!ChannelResult$__get_isSuccess__impl__hfis29(result) && !ChannelResult$__get_isClosed__impl__kdsl42(result)) {
      this.r1v(new ChannelOverflowException('Channel overflowed'));
    }
    return result;
  };
  protoOf(BoundedChannel).n1v = function (element) {
    return this.g3p(element);
  };
  protoOf(BoundedChannel).h3p = function (element, $completion) {
    return this.f3p_1.m1v(element, $completion);
  };
  protoOf(BoundedChannel).m1v = function (element, $completion) {
    return this.h3p(element, $completion);
  };
  protoOf(BoundedChannel).r1v = function (cause) {
    return this.f3p_1.r1v(cause);
  };
  protoOf(BoundedChannel).r1t = function () {
    return this.f3p_1.r1t();
  };
  protoOf(BoundedChannel).i3p = function ($completion) {
    return this.f3p_1.p1v($completion);
  };
  protoOf(BoundedChannel).p1v = function ($completion) {
    return this.i3p($completion);
  };
  protoOf(BoundedChannel).t = function () {
    return this.f3p_1.t();
  };
  protoOf(BoundedChannel).s1f = function (cause) {
    this.f3p_1.s1f(cause);
  };
  function ChannelOverflowException(message) {
    RuntimeException$RuntimeException_init_$Init$(message, this);
    captureStack(this, ChannelOverflowException);
  }
  function WebSocketExtension() {
  }
  function WebSocketExtensionsConfig() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.l3p_1 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.m3p_1 = [false, false, false];
  }
  protoOf(WebSocketExtensionsConfig).c2o = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.l3p_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = item();
      destination.c1(tmp$ret$2);
    }
    return destination;
  };
  function WebSocketExtensionHeader$parametersToString($this) {
    return $this.o3p_1.r() ? '' : '; ' + joinToString($this.o3p_1, ';');
  }
  function WebSocketExtensionHeader(name, parameters) {
    this.n3p_1 = name;
    this.o3p_1 = parameters;
  }
  protoOf(WebSocketExtensionHeader).toString = function () {
    return this.n3p_1 + ' ' + WebSocketExtensionHeader$parametersToString(this);
  };
  function parseWebSocketExtensions(value) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = split(value, [',']);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var extension = split(item, [';']);
      // Inline function 'kotlin.text.trim' call
      var this_1 = first(extension);
      var name = toString(trim(isCharSequence(this_1) ? this_1 : THROW_CCE()));
      // Inline function 'kotlin.collections.map' call
      var this_2 = drop(extension, 1);
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
      var _iterator__ex2g4s_0 = this_2.t();
      while (_iterator__ex2g4s_0.u()) {
        var item_0 = _iterator__ex2g4s_0.v();
        // Inline function 'kotlin.text.trim' call
        var tmp$ret$6 = toString(trim(isCharSequence(item_0) ? item_0 : THROW_CCE()));
        destination_0.c1(tmp$ret$6);
      }
      var parameters = destination_0;
      var tmp$ret$2 = new WebSocketExtensionHeader(name, parameters);
      destination.c1(tmp$ret$2);
    }
    return destination;
  }
  function WebSocketSession() {
  }
  function close(_this__u8e3s4, reason, $completion) {
    reason = reason === VOID ? CloseReason$CloseReason_init_$Create$(CloseReason$Codes$NORMAL$getInstance(), '') : reason;
    return (new $closeCOROUTINE$(_this__u8e3s4, reason, $completion)).a9();
  }
  function closeExceptionally(_this__u8e3s4, cause, $completion) {
    var tmp;
    if (cause instanceof CancellationException) {
      tmp = CloseReason$CloseReason_init_$Create$(CloseReason$Codes$NORMAL$getInstance(), '');
    } else {
      var message = utf8Truncate(cause.toString(), 123);
      tmp = CloseReason$CloseReason_init_$Create$(CloseReason$Codes$INTERNAL_ERROR$getInstance(), message);
    }
    var reason = tmp;
    return close(_this__u8e3s4, reason, $completion);
  }
  function $closeCOROUTINE$(_this__u8e3s4, reason, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.x3p_1 = _this__u8e3s4;
    this.y3p_1 = reason;
  }
  protoOf($closeCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 4;
            this.t8_1 = 3;
            this.s8_1 = 1;
            suspendResult = this.x3p_1.g3i(Frame$Close$Close_init_$Create$(this.y3p_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.s8_1 = 2;
            suspendResult = this.x3p_1.r21(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.t8_1 = 4;
            this.s8_1 = 5;
            continue $sm;
          case 3:
            this.t8_1 = 4;
            if (this.v8_1 instanceof Error) {
              var _unused_var__etf5q3 = this.v8_1;
              this.s8_1 = 5;
              continue $sm;
            } else {
              throw this.v8_1;
            }

          case 4:
            throw this.v8_1;
          case 5:
            this.t8_1 = 4;
            return Unit$instance;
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
  var Frame$Binary$static_init_state;
  function Frame$Binary$static_init() {
    var state = Frame$Binary$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame$Binary);
    }
    Frame$Binary$static_init_state = 0;
    try {
      Frame$static_init();
    } catch ($p) {
      var reason = $p;
      Frame$Binary$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Frame$Binary$Binary_init_$Init$(fin, data, $this) {
    Frame$Binary$static_init();
    Frame$Binary.call($this, fin, data, false, false, false);
    return $this;
  }
  function Frame$Binary$Binary_init_$Create$(fin, data) {
    return Frame$Binary$Binary_init_$Init$(fin, data, objectCreate(protoOf(Frame$Binary)));
  }
  var Frame$Text$static_init_state;
  function Frame$Text$static_init() {
    var state = Frame$Text$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame$Text);
    }
    Frame$Text$static_init_state = 0;
    try {
      Frame$static_init();
    } catch ($p) {
      var reason = $p;
      Frame$Text$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Frame$Text$Text_init_$Init$(fin, data, $this) {
    Frame$Text$static_init();
    Frame$Text.call($this, fin, data, false, false, false);
    return $this;
  }
  function Frame$Text$Text_init_$Init$_0(text, $this) {
    Frame$Text$static_init();
    Frame$Text$Text_init_$Init$(true, toByteArray(text), $this);
    return $this;
  }
  function Frame$Text$Text_init_$Create$(text) {
    return Frame$Text$Text_init_$Init$_0(text, objectCreate(protoOf(Frame$Text)));
  }
  var Frame$Close$static_init_state;
  function Frame$Close$static_init() {
    var state = Frame$Close$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame$Close);
    }
    Frame$Close$static_init_state = 0;
    try {
      Frame$static_init();
    } catch ($p) {
      var reason = $p;
      Frame$Close$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Frame$Close$Close_init_$Init$(reason, $this) {
    Frame$Close$static_init();
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    builder.t1c(reason.n3h_1);
    writeText(builder, reason.o3h_1);
    Frame$Close$Close_init_$Init$_0(builder, $this);
    return $this;
  }
  function Frame$Close$Close_init_$Create$(reason) {
    return Frame$Close$Close_init_$Init$(reason, objectCreate(protoOf(Frame$Close)));
  }
  function Frame$Close$Close_init_$Init$_0(packet, $this) {
    Frame$Close$static_init();
    Frame$Close.call($this, readByteArray(packet));
    return $this;
  }
  function Frame$Close$Close_init_$Init$_1($this) {
    Frame$Close$static_init();
    Frame$Close.call($this, Frame$Companion$getInstance().v3l_1);
    return $this;
  }
  function Frame$Close$Close_init_$Create$_0() {
    return Frame$Close$Close_init_$Init$_1(objectCreate(protoOf(Frame$Close)));
  }
  var Frame$Ping$static_init_state;
  function Frame$Ping$static_init() {
    var state = Frame$Ping$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame$Ping);
    }
    Frame$Ping$static_init_state = 0;
    try {
      Frame$static_init();
    } catch ($p) {
      var reason = $p;
      Frame$Ping$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Frame$Pong$static_init_state;
  function Frame$Pong$static_init() {
    var state = Frame$Pong$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame$Pong);
    }
    Frame$Pong$static_init_state = 0;
    try {
      Frame$static_init();
    } catch ($p) {
      var reason = $p;
      Frame$Pong$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Frame$Companion$instance;
  function Frame$Companion$getInstance() {
    Frame$static_init();
    return Frame$Companion$instance;
  }
  var Frame$static_init_state;
  function Frame$static_init() {
    var state = Frame$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Frame);
    }
    Frame$static_init_state = 0;
    try {
      if (Frame$Companion$instance == null)
        new Frame$Companion();
    } catch ($p) {
      var reason = $p;
      Frame$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Frame$Binary(fin, data, rsv1, rsv2, rsv3) {
    rsv1 = rsv1 === VOID ? false : rsv1;
    rsv2 = rsv2 === VOID ? false : rsv2;
    rsv3 = rsv3 === VOID ? false : rsv3;
    Frame$Binary$static_init();
    Frame.call(this, fin, FrameType$BINARY$getInstance(), data, NonDisposableHandle$instance, rsv1, rsv2, rsv3);
  }
  function Frame$Text(fin, data, rsv1, rsv2, rsv3) {
    rsv1 = rsv1 === VOID ? false : rsv1;
    rsv2 = rsv2 === VOID ? false : rsv2;
    rsv3 = rsv3 === VOID ? false : rsv3;
    Frame$Text$static_init();
    Frame.call(this, fin, FrameType$TEXT$getInstance(), data, NonDisposableHandle$instance, rsv1, rsv2, rsv3);
  }
  function Frame$Close(data) {
    Frame$Close$static_init();
    Frame.call(this, true, FrameType$CLOSE$getInstance(), data, NonDisposableHandle$instance, false, false, false);
  }
  function Frame$Ping(data) {
    Frame$Ping$static_init();
    Frame.call(this, true, FrameType$PING$getInstance(), data, NonDisposableHandle$instance, false, false, false);
  }
  function Frame$Pong(data, disposableHandle) {
    disposableHandle = disposableHandle === VOID ? NonDisposableHandle$instance : disposableHandle;
    Frame$Pong$static_init();
    Frame.call(this, true, FrameType$PONG$getInstance(), data, disposableHandle, false, false, false);
  }
  function Frame$Companion() {
    Frame$Companion$instance = this;
    this.v3l_1 = new Int8Array(0);
  }
  protoOf(Frame$Companion).w3l = function (fin, frameType, data, rsv1, rsv2, rsv3) {
    switch (frameType.a1_1) {
      case 1:
        var tmp = new Frame$Binary(fin, data, rsv1, rsv2, rsv3);
        break;
      case 0:
        tmp = new Frame$Text(fin, data, rsv1, rsv2, rsv3);
        break;
      case 2:
        tmp = new Frame$Close(data);
        break;
      case 3:
        tmp = new Frame$Ping(data);
        break;
      case 4:
        tmp = new Frame$Pong(data, NonDisposableHandle$instance);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  function Frame(fin, frameType, data, disposableHandle, rsv1, rsv2, rsv3) {
    Frame$Companion$getInstance();
    disposableHandle = disposableHandle === VOID ? NonDisposableHandle$instance : disposableHandle;
    rsv1 = rsv1 === VOID ? false : rsv1;
    rsv2 = rsv2 === VOID ? false : rsv2;
    rsv3 = rsv3 === VOID ? false : rsv3;
    Frame$static_init();
    this.u3h_1 = fin;
    this.v3h_1 = frameType;
    this.w3h_1 = data;
    this.x3h_1 = disposableHandle;
    this.y3h_1 = rsv1;
    this.z3h_1 = rsv2;
    this.a3i_1 = rsv3;
    validateSize(this);
  }
  protoOf(Frame).toString = function () {
    return 'Frame ' + this.v3h_1.toString() + ' (fin=' + this.u3h_1 + ', buffer len = ' + this.w3h_1.length + ')';
  };
  function get_OUTGOING_CHANNEL_CAPACITY() {
    return OUTGOING_CHANNEL_CAPACITY;
  }
  var OUTGOING_CHANNEL_CAPACITY;
  //region block: post-declaration
  protoOf(DefaultWebSocketSessionImpl).g3i = send;
  defineProp(protoOf(FrameTooBigException), 'message', function () {
    return this.e();
  });
  protoOf(BoundedChannel).t1v = close$default;
  protoOf(BoundedChannel).v1v = cancel$default;
  //endregion
  //region block: init
  CloseReason$Codes$static_init_state = 1;
  CloseReason$Companion$instance = new CloseReason$Companion();
  DefaultWebSocketSessionImpl$static_init_state = 1;
  properties_initialized_DefaultWebSocketSession_kt_6cjlhc = 1;
  NonDisposableHandle$instance = new NonDisposableHandle();
  FrameType$static_init_state = 1;
  properties_initialized_PingPong_kt_fbfhmc = 1;
  WebSocketChannelsConfig$static_init_state = 1;
  ChannelConfig$static_init_state = 1;
  ChannelOverflow$static_init_state = 1;
  BoundedChannel$Companion$instance = new BoundedChannel$Companion();
  Frame$Binary$static_init_state = 1;
  Frame$Text$static_init_state = 1;
  Frame$Close$static_init_state = 1;
  Frame$Ping$static_init_state = 1;
  Frame$Pong$static_init_state = 1;
  Frame$static_init_state = 1;
  OUTGOING_CHANNEL_CAPACITY = null;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = CloseReason$Codes$CLOSED_ABNORMALLY$getInstance;
  _.$_$.b = CloseReason$Codes$NORMAL$getInstance;
  _.$_$.c = CloseReason$Codes$Companion$getInstance;
  _.$_$.d = WebSocketChannelsConfig$Companion$getInstance;
  _.$_$.e = send;
  _.$_$.f = Frame$Binary$Binary_init_$Create$;
  _.$_$.g = Frame$Close$Close_init_$Create$;
  _.$_$.h = Frame$Text$Text_init_$Create$;
  _.$_$.i = CloseReason;
  _.$_$.j = DefaultWebSocketSession_0;
  _.$_$.k = DefaultWebSocketSession;
  _.$_$.l = WebSocketChannelsConfig;
  _.$_$.m = WebSocketExtensionsConfig;
  _.$_$.n = WebSocketExtension;
  _.$_$.o = WebSocketSession;
  _.$_$.p = from;
  _.$_$.q = parseWebSocketExtensions;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-websockets.js.map
