(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-atomicfu.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-atomicfu.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-coroutines-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-coroutines-core'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-coroutines-core'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'kotlinx-coroutines-core'.");
    }
    globalThis['kotlinx-coroutines-core'] = factory(typeof globalThis['kotlinx-coroutines-core'] === 'undefined' ? {} : globalThis['kotlinx-coroutines-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-atomicfu']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_atomicfu) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.lc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var protoOf = kotlin_kotlin.$_$.kc;
  var Continuation = kotlin_kotlin.$_$.i9;
  var initMetadataForClass = kotlin_kotlin.$_$.kb;
  var VOID = kotlin_kotlin.$_$.c;
  var EmptyCoroutineContext$getInstance = kotlin_kotlin.$_$.i2;
  var ContinuationInterceptor$Key$instance = kotlin_kotlin.$_$.h2;
  var equals = kotlin_kotlin.$_$.eb;
  var createCoroutineUnintercepted = kotlin_kotlin.$_$.y8;
  var toString = kotlin_kotlin.$_$.oc;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.s4;
  var atomic$int$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.e;
  var intercepted = kotlin_kotlin.$_$.z8;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w8;
  var CoroutineImpl = kotlin_kotlin.$_$.o9;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.mb;
  var initMetadataForInterface = kotlin_kotlin.$_$.ob;
  var UnsupportedOperationException$UnsupportedOperationException_init_$Create$ = kotlin_kotlin.$_$.f5;
  var isInterface = kotlin_kotlin.$_$.zb;
  var THROW_CCE = kotlin_kotlin.$_$.og;
  var toString_0 = kotlin_kotlin.$_$.ph;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var initMetadataForObject = kotlin_kotlin.$_$.qb;
  var hashCode = kotlin_kotlin.$_$.jb;
  var Result$Companion$instance = kotlin_kotlin.$_$.y2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var createFailure = kotlin_kotlin.$_$.eh;
  var atomic$boolean$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.b;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.x3;
  var Result$exceptionOrNull_impl_zaq091 = kotlin_kotlin.$_$.q;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.s;
  var AbstractCoroutineContextKey = kotlin_kotlin.$_$.e9;
  var AbstractCoroutineContextElement = kotlin_kotlin.$_$.d9;
  var get = kotlin_kotlin.$_$.f9;
  var minusKey = kotlin_kotlin.$_$.g9;
  var ContinuationInterceptor = kotlin_kotlin.$_$.h9;
  var RuntimeException$RuntimeException_init_$Create$ = kotlin_kotlin.$_$.d5;
  var addSuppressed = kotlin_kotlin.$_$.ah;
  var getStringHashCode = kotlin_kotlin.$_$.ib;
  var Enum = kotlin_kotlin.$_$.eg;
  var startCoroutine = kotlin_kotlin.$_$.p9;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.mh;
  var Long = kotlin_kotlin.$_$.jg;
  var compare = kotlin_kotlin.$_$.y9;
  var Duration$isPositive_impl_ttj4hy = kotlin_kotlin.$_$.e;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.t2;
  var DurationUnit$NANOSECONDS$getInstance = kotlin_kotlin.$_$.e2;
  var toDuration = kotlin_kotlin.$_$.vf;
  var Duration$plus_impl_49wltv = kotlin_kotlin.$_$.f;
  var Duration$__get_inWholeMilliseconds__impl__2gww1a = kotlin_kotlin.$_$.d;
  var ArrayDeque$ArrayDeque_init_$Create$ = kotlin_kotlin.$_$.g3;
  var add = kotlin_kotlin.$_$.v9;
  var subtract = kotlin_kotlin.$_$.oa;
  var RuntimeException = kotlin_kotlin.$_$.ng;
  var RuntimeException$RuntimeException_init_$Init$ = kotlin_kotlin.$_$.c5;
  var captureStack = kotlin_kotlin.$_$.ua;
  var Error_0 = kotlin_kotlin.$_$.fg;
  var Error$Error_init_$Init$ = kotlin_kotlin.$_$.e4;
  var CoroutineContext$Element = kotlin_kotlin.$_$.m9;
  var throwUninitializedPropertyAccessException = kotlin_kotlin.$_$.t9;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.h3;
  var ensureNotNull = kotlin_kotlin.$_$.fh;
  var CancellationException = kotlin_kotlin.$_$.v8;
  var ArrayList = kotlin_kotlin.$_$.i5;
  var IllegalStateException$IllegalStateException_init_$Create$_0 = kotlin_kotlin.$_$.u4;
  var plus = kotlin_kotlin.$_$.n9;
  var get_0 = kotlin_kotlin.$_$.k9;
  var fold = kotlin_kotlin.$_$.j9;
  var minusKey_0 = kotlin_kotlin.$_$.l9;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.d4;
  var anyToString = kotlin_kotlin.$_$.ra;
  var constructCallableReference = kotlin_kotlin.$_$.cb;
  var UnsupportedOperationException = kotlin_kotlin.$_$.zg;
  var CancellationException$CancellationException_init_$Init$ = kotlin_kotlin.$_$.w3;
  var DurationUnit$MILLISECONDS$getInstance = kotlin_kotlin.$_$.d2;
  var charSequenceLength = kotlin_kotlin.$_$.za;
  var charCodeAt = kotlin_kotlin.$_$.xa;
  var toString_1 = kotlin_kotlin.$_$.o;
  var substring = kotlin_kotlin.$_$.xe;
  var returnIfSuspended = kotlin_kotlin.$_$.f3;
  var atomicfu$AtomicRefArray$ofNulls = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.a;
  var fromInt = kotlin_kotlin.$_$.ea;
  var multiply = kotlin_kotlin.$_$.ia;
  var divide = kotlin_kotlin.$_$.ca;
  var modulo = kotlin_kotlin.$_$.ha;
  var convertToInt = kotlin_kotlin.$_$.aa;
  var equalsLong = kotlin_kotlin.$_$.da;
  var bitwiseAnd = kotlin_kotlin.$_$.w9;
  var shiftRight = kotlin_kotlin.$_$.na;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var atomic$long$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.c;
  var listOf = kotlin_kotlin.$_$.s7;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.i3;
  var NoSuchElementException$NoSuchElementException_init_$Create$ = kotlin_kotlin.$_$.w4;
  var compareTo = kotlin_kotlin.$_$.bb;
  var last = kotlin_kotlin.$_$.je;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var shiftLeft = kotlin_kotlin.$_$.la;
  var initMetadataForCompanion = kotlin_kotlin.$_$.lb;
  var NoSuchElementException = kotlin_kotlin.$_$.kg;
  var NoSuchElementException$NoSuchElementException_init_$Init$ = kotlin_kotlin.$_$.x4;
  var IllegalStateException = kotlin_kotlin.$_$.ig;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.r4;
  var getKClass = kotlin_kotlin.$_$.fd;
  var Unit = kotlin_kotlin.$_$.yg;
  var Exception = kotlin_kotlin.$_$.gg;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.k4;
  var defineProp = kotlin_kotlin.$_$.db;
  var toLongOrNull = kotlin_kotlin.$_$.if;
  var createCoroutineUnintercepted_0 = kotlin_kotlin.$_$.x8;
  var startCoroutineUninterceptedOrReturnNonGeneratorVersion = kotlin_kotlin.$_$.b9;
  var plus_0 = kotlin_kotlin.$_$.y7;
  var KtList = kotlin_kotlin.$_$.o5;
  var listOf_0 = kotlin_kotlin.$_$.r7;
  var getKClassFromExpression = kotlin_kotlin.$_$.ed;
  var Exception$Exception_init_$Create$ = kotlin_kotlin.$_$.j4;
  var CancellationException$CancellationException_init_$Create$_0 = kotlin_kotlin.$_$.z3;
  var CancellationException$CancellationException_init_$Init$_0 = kotlin_kotlin.$_$.y3;
  var HashSet$HashSet_init_$Create$ = kotlin_kotlin.$_$.n3;
  var RuntimeException$RuntimeException_init_$Init$_0 = kotlin_kotlin.$_$.b5;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.u3;
  var stackTraceToString = kotlin_kotlin.$_$.oh;
  var removeFirstOrNull = kotlin_kotlin.$_$.z7;
  var KtMutableList = kotlin_kotlin.$_$.s5;
  var coerceIn = kotlin_kotlin.$_$.wc;
  //endregion
  //region block: pre-declaration
  function cancel$default(cause, $super) {
    cause = cause === VOID ? null : cause;
    var tmp;
    if ($super === VOID) {
      this.s1f(cause);
      tmp = Unit$instance;
    } else {
      tmp = $super.s1f.call(this, cause);
    }
    return tmp;
  }
  function invokeOnCompletion$default(onCancelling, invokeImmediately, handler, $super) {
    onCancelling = onCancelling === VOID ? false : onCancelling;
    invokeImmediately = invokeImmediately === VOID ? true : invokeImmediately;
    return $super === VOID ? this.m1f(onCancelling, invokeImmediately, handler) : $super.m1f.call(this, onCancelling, invokeImmediately, handler);
  }
  initMetadataForInterface(Job, 'Job', VOID, VOID, [CoroutineContext$Element], [0]);
  initMetadataForInterface(ParentJob, 'ParentJob', VOID, VOID, [Job], [0]);
  initMetadataForClass(JobSupport, 'JobSupport', VOID, VOID, [Job, ParentJob], [0]);
  initMetadataForInterface(CoroutineScope, 'CoroutineScope');
  initMetadataForClass(AbstractCoroutine, 'AbstractCoroutine', VOID, JobSupport, [Job, Continuation, CoroutineScope], [0]);
  initMetadataForClass(StandaloneCoroutine, 'StandaloneCoroutine', VOID, AbstractCoroutine, VOID, [0]);
  initMetadataForClass(LazyStandaloneCoroutine, 'LazyStandaloneCoroutine', VOID, StandaloneCoroutine, VOID, [0]);
  initMetadataForClass(ScopeCoroutine, 'ScopeCoroutine', VOID, AbstractCoroutine, VOID, [0]);
  initMetadataForClass(DispatchedCoroutine, 'DispatchedCoroutine', VOID, ScopeCoroutine, VOID, [0]);
  initMetadataForCoroutine(DeferredCoroutine$$awaitCOROUTINE$, CoroutineImpl);
  initMetadataForClass(DeferredCoroutine, 'DeferredCoroutine', VOID, AbstractCoroutine, [Job], [0]);
  initMetadataForClass(LazyDeferredCoroutine, 'LazyDeferredCoroutine', VOID, DeferredCoroutine, VOID, [0]);
  initMetadataForInterface(CancellableContinuation, 'CancellableContinuation', VOID, VOID, [Continuation]);
  initMetadataForInterface(NotCompleted, 'NotCompleted');
  initMetadataForInterface(CancelHandler, 'CancelHandler', VOID, VOID, [NotCompleted]);
  initMetadataForClass(DisposeOnCancel, 'DisposeOnCancel', VOID, VOID, [CancelHandler]);
  initMetadataForClass(CancelHandler$UserSupplied, 'UserSupplied', VOID, VOID, [CancelHandler]);
  initMetadataForInterface(Runnable, 'Runnable');
  initMetadataForClass(SchedulerTask, 'SchedulerTask', VOID, VOID, [Runnable]);
  initMetadataForClass(DispatchedTask, 'DispatchedTask', VOID, SchedulerTask);
  initMetadataForInterface(Waiter, 'Waiter');
  initMetadataForClass(CancellableContinuationImpl, 'CancellableContinuationImpl', VOID, DispatchedTask, [CancellableContinuation, Waiter]);
  initMetadataForObject(Active, 'Active', VOID, VOID, [NotCompleted]);
  initMetadataForClass(CompletedContinuation, 'CompletedContinuation');
  initMetadataForClass(LockFreeLinkedListNode, 'LockFreeLinkedListNode', LockFreeLinkedListNode);
  initMetadataForInterface(DisposableHandle, 'DisposableHandle');
  initMetadataForInterface(Incomplete, 'Incomplete');
  initMetadataForClass(JobNode, 'JobNode', VOID, LockFreeLinkedListNode, [DisposableHandle, Incomplete]);
  initMetadataForClass(ChildContinuation, 'ChildContinuation', VOID, JobNode);
  initMetadataForCoroutine(CompletableDeferredImpl$$awaitCOROUTINE$, CoroutineImpl);
  initMetadataForClass(CompletableDeferredImpl, 'CompletableDeferredImpl', VOID, JobSupport, [Job], [0]);
  initMetadataForInterface(CompletableJob, 'CompletableJob', VOID, VOID, [Job], [0]);
  initMetadataForClass(CompletedExceptionally, 'CompletedExceptionally');
  initMetadataForClass(CancelledContinuation, 'CancelledContinuation', VOID, CompletedExceptionally);
  initMetadataForObject(CoroutineDispatcher$Key, 'Key', VOID, AbstractCoroutineContextKey);
  initMetadataForClass(CoroutineDispatcher, 'CoroutineDispatcher', VOID, AbstractCoroutineContextElement, [ContinuationInterceptor]);
  initMetadataForObject(CoroutineExceptionHandler$Key, 'Key');
  initMetadataForObject(CoroutineName$Key, 'Key');
  initMetadataForClass(CoroutineName, 'CoroutineName', VOID, AbstractCoroutineContextElement);
  initMetadataForObject(GlobalScope, 'GlobalScope', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(CoroutineStart, 'CoroutineStart', VOID, Enum);
  initMetadataForInterface(CopyableThrowable, 'CopyableThrowable');
  function invokeOnTimeout(timeMillis, block, context) {
    return get_DefaultDelay().w1l(timeMillis, block, context);
  }
  initMetadataForInterface(Delay, 'Delay', VOID, VOID, VOID, [1]);
  initMetadataForInterface(DelayWithTimeoutDiagnostics, 'DelayWithTimeoutDiagnostics', VOID, VOID, [Delay], [1]);
  initMetadataForClass(EventLoop, 'EventLoop', VOID, CoroutineDispatcher);
  initMetadataForObject(ThreadLocalEventLoop, 'ThreadLocalEventLoop');
  initMetadataForClass(CompletionHandlerException, 'CompletionHandlerException', VOID, RuntimeException);
  initMetadataForClass(CoroutinesInternalError, 'CoroutinesInternalError', VOID, Error_0);
  initMetadataForObject(Job$Key, 'Key');
  initMetadataForObject(NonDisposableHandle, 'NonDisposableHandle', VOID, VOID, [DisposableHandle]);
  initMetadataForClass(DisposeOnCompletion, 'DisposeOnCompletion', VOID, JobNode);
  initMetadataForClass(SynchronizedObject, 'SynchronizedObject', SynchronizedObject);
  initMetadataForClass(JobSupport$Finishing, 'Finishing', VOID, SynchronizedObject, [Incomplete]);
  initMetadataForClass(JobSupport$ChildCompletion, 'ChildCompletion', VOID, JobNode);
  initMetadataForClass(JobSupport$AwaitContinuation, 'AwaitContinuation', VOID, CancellableContinuationImpl);
  initMetadataForClass(JobImpl, 'JobImpl', VOID, JobSupport, [CompletableJob], [0]);
  initMetadataForClass(Empty, 'Empty', VOID, VOID, [Incomplete]);
  initMetadataForClass(LockFreeLinkedListHead, 'LockFreeLinkedListHead', LockFreeLinkedListHead, LockFreeLinkedListNode);
  initMetadataForClass(NodeList, 'NodeList', NodeList, LockFreeLinkedListHead, [Incomplete]);
  initMetadataForClass(IncompleteStateBox, 'IncompleteStateBox');
  initMetadataForClass(InactiveNodeList, 'InactiveNodeList', VOID, VOID, [Incomplete]);
  initMetadataForClass(InvokeOnCompletion, 'InvokeOnCompletion', VOID, JobNode);
  initMetadataForClass(InvokeOnCancelling, 'InvokeOnCancelling', VOID, JobNode);
  initMetadataForClass(ResumeOnCompletion, 'ResumeOnCompletion', VOID, JobNode);
  initMetadataForClass(ChildHandleNode, 'ChildHandleNode', VOID, JobNode, [DisposableHandle]);
  initMetadataForClass(ResumeAwaitOnCompletion, 'ResumeAwaitOnCompletion', VOID, JobNode);
  initMetadataForClass(MainCoroutineDispatcher, 'MainCoroutineDispatcher', VOID, CoroutineDispatcher);
  initMetadataForClass(SupervisorJobImpl, 'SupervisorJobImpl', VOID, JobImpl, VOID, [0]);
  initMetadataForClass(TimeoutCancellationException, 'TimeoutCancellationException', VOID, CancellationException, [CopyableThrowable]);
  initMetadataForClass(TimeoutCoroutine, 'TimeoutCoroutine', VOID, ScopeCoroutine, [Runnable], [0]);
  initMetadataForCoroutine($withTimeoutOrNullCOROUTINE$, CoroutineImpl);
  initMetadataForObject(Unconfined, 'Unconfined', VOID, CoroutineDispatcher);
  initMetadataForObject(YieldContext$Key, 'Key');
  initMetadataForClass(BufferOverflow, 'BufferOverflow', VOID, Enum);
  initMetadataForClass(ConcurrentLinkedListNode, 'ConcurrentLinkedListNode');
  initMetadataForClass(Segment, 'Segment', VOID, ConcurrentLinkedListNode, [NotCompleted]);
  initMetadataForClass(ChannelSegment, 'ChannelSegment', VOID, Segment);
  initMetadataForCoroutine(BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$, CoroutineImpl);
  initMetadataForClass(BufferedChannel$SendBroadcast, 'SendBroadcast', VOID, VOID, [Waiter]);
  initMetadataForClass(BufferedChannel$BufferedChannelIterator, 'BufferedChannelIterator', VOID, VOID, [Waiter], [0, 3]);
  initMetadataForCoroutine(BufferedChannel$$sendCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(BufferedChannel$$receiveCOROUTINE$, CoroutineImpl);
  function close$default(cause, $super) {
    cause = cause === VOID ? null : cause;
    return $super === VOID ? this.r1v(cause) : $super.r1v.call(this, cause);
  }
  initMetadataForInterface(SendChannel, 'SendChannel', VOID, VOID, VOID, [1]);
  function cancel$default_0(cause, $super) {
    cause = cause === VOID ? null : cause;
    var tmp;
    if ($super === VOID) {
      this.s1f(cause);
      tmp = Unit$instance;
    } else {
      tmp = $super.s1f.call(this, cause);
    }
    return tmp;
  }
  initMetadataForInterface(ReceiveChannel, 'ReceiveChannel', VOID, VOID, VOID, [0]);
  initMetadataForInterface(Channel, 'Channel', VOID, VOID, [SendChannel, ReceiveChannel], [1, 0]);
  initMetadataForClass(BufferedChannel, 'BufferedChannel', VOID, VOID, [Channel], [1, 4, 0, 3]);
  initMetadataForClass(WaiterEB, 'WaiterEB');
  initMetadataForClass(ReceiveCatching, 'ReceiveCatching', VOID, VOID, [Waiter]);
  initMetadataForObject(Channel$Factory, 'Factory');
  initMetadataForClass(ChannelResult$Failed, 'Failed', ChannelResult$Failed);
  initMetadataForClass(ChannelResult$Closed, 'Closed', VOID, ChannelResult$Failed);
  initMetadataForCompanion(ChannelResult$Companion);
  initMetadataForClass(ChannelResult, 'ChannelResult');
  initMetadataForClass(ClosedReceiveChannelException, 'ClosedReceiveChannelException', VOID, NoSuchElementException);
  initMetadataForClass(ClosedSendChannelException, 'ClosedSendChannelException', VOID, IllegalStateException);
  initMetadataForClass(ChannelCoroutine, 'ChannelCoroutine', VOID, AbstractCoroutine, [Channel], [1, 0]);
  initMetadataForClass(ConflatedBufferedChannel, 'ConflatedBufferedChannel', VOID, BufferedChannel, VOID, [1, 0]);
  initMetadataForInterface(ProducerScope, 'ProducerScope', VOID, VOID, [CoroutineScope, SendChannel], [1]);
  initMetadataForClass(ProducerCoroutine, 'ProducerCoroutine', VOID, ChannelCoroutine, [ProducerScope], [1, 0]);
  initMetadataForClass(SegmentOrClosed, 'SegmentOrClosed');
  initMetadataForObject(ExceptionSuccessfullyProcessed, 'ExceptionSuccessfullyProcessed', VOID, Exception);
  initMetadataForClass(DispatchedContinuation, 'DispatchedContinuation', VOID, DispatchedTask, [Continuation]);
  initMetadataForClass(DispatchException, 'DispatchException', VOID, Exception);
  initMetadataForClass(UndeliveredElementException, 'UndeliveredElementException', VOID, RuntimeException);
  initMetadataForClass(ContextScope, 'ContextScope', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(Symbol, 'Symbol');
  initMetadataForInterface(SelectInstance, 'SelectInstance');
  initMetadataForClass(SelectImplementation$ClauseData, 'ClauseData', VOID, VOID, VOID, [1]);
  initMetadataForClass(SelectImplementation, 'SelectImplementation', VOID, VOID, [CancelHandler, SelectInstance, Waiter], [0, 2]);
  initMetadataForClass(TrySelectDetailedResult, 'TrySelectDetailedResult', VOID, Enum);
  initMetadataForClass(SetTimeoutBasedDispatcher, 'SetTimeoutBasedDispatcher', VOID, CoroutineDispatcher, [Delay], [1]);
  initMetadataForObject(NodeDispatcher, 'NodeDispatcher', VOID, SetTimeoutBasedDispatcher, VOID, [1]);
  initMetadataForClass(MessageQueue, 'MessageQueue', VOID, VOID, [KtMutableList]);
  initMetadataForClass(ScheduledMessageQueue, 'ScheduledMessageQueue', VOID, MessageQueue);
  initMetadataForClass(WindowMessageQueue, 'WindowMessageQueue', VOID, MessageQueue);
  initMetadataForClass(UndispatchedCoroutine, 'UndispatchedCoroutine', VOID, ScopeCoroutine, VOID, [0]);
  initMetadataForObject(Dispatchers, 'Dispatchers');
  initMetadataForClass(JsMainDispatcher, 'JsMainDispatcher', VOID, MainCoroutineDispatcher);
  initMetadataForClass(JobCancellationException, 'JobCancellationException', VOID, CancellationException);
  initMetadataForClass(DiagnosticCoroutineContextException, 'DiagnosticCoroutineContextException', VOID, RuntimeException);
  initMetadataForClass(ListClosed, 'ListClosed', VOID, LockFreeLinkedListNode);
  initMetadataForClass(CommonThreadLocal, 'CommonThreadLocal', CommonThreadLocal);
  initMetadataForClass(UnconfinedEventLoop, 'UnconfinedEventLoop', UnconfinedEventLoop, EventLoop);
  initMetadataForObject(SetTimeoutDispatcher, 'SetTimeoutDispatcher', VOID, SetTimeoutBasedDispatcher, VOID, [1]);
  initMetadataForClass(ClearTimeout, 'ClearTimeout', VOID, VOID, [CancelHandler, DisposableHandle]);
  initMetadataForClass(WindowDispatcher$WindowClearTimeout, 'WindowClearTimeout', VOID, ClearTimeout);
  initMetadataForClass(WindowDispatcher, 'WindowDispatcher', VOID, CoroutineDispatcher, [Delay], [1]);
  //endregion
  var AbstractCoroutine$static_init_state;
  function AbstractCoroutine$static_init() {
    var state = AbstractCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractCoroutine);
    }
    AbstractCoroutine$static_init_state = 0;
    try {
      JobSupport$static_init();
    } catch ($p) {
      var reason = $p;
      AbstractCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function AbstractCoroutine(parentContext, initParentJob, active) {
    AbstractCoroutine$static_init();
    JobSupport.call(this, active);
    if (initParentJob) {
      this.f1e(parentContext.f9(Job$Key$instance));
    }
    this.i1e_1 = parentContext.oh(this);
  }
  protoOf(AbstractCoroutine).y8 = function () {
    return this.i1e_1;
  };
  protoOf(AbstractCoroutine).j1e = function () {
    return this.i1e_1;
  };
  protoOf(AbstractCoroutine).k1e = function () {
    return protoOf(JobSupport).k1e.call(this);
  };
  protoOf(AbstractCoroutine).l1e = function (value) {
  };
  protoOf(AbstractCoroutine).m1e = function (cause, handled) {
  };
  protoOf(AbstractCoroutine).n1e = function () {
    return get_classSimpleName(this) + ' was cancelled';
  };
  protoOf(AbstractCoroutine).o1e = function (state) {
    if (state instanceof CompletedExceptionally) {
      this.m1e(state.p1e_1, state.r1e());
    } else {
      this.l1e(state);
    }
  };
  protoOf(AbstractCoroutine).d9 = function (result) {
    var state = this.s1e(toState_0(result));
    if (state === get_COMPLETING_WAITING_CHILDREN())
      return Unit$instance;
    this.t1e(state);
  };
  protoOf(AbstractCoroutine).t1e = function (state) {
    return this.u1e(state);
  };
  protoOf(AbstractCoroutine).v1e = function (exception) {
    handleCoroutineException(this.i1e_1, exception);
  };
  protoOf(AbstractCoroutine).w1e = function () {
    var tmp0_elvis_lhs = get_coroutineName(this.i1e_1);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return protoOf(JobSupport).w1e.call(this);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var coroutineName = tmp;
    return '"' + coroutineName + '":' + protoOf(JobSupport).w1e.call(this);
  };
  protoOf(AbstractCoroutine).x1e = function (start, receiver, block) {
    start.a1f(block, receiver, this);
  };
  function launch(_this__u8e3s4, context, start, block) {
    context = context === VOID ? EmptyCoroutineContext$getInstance() : context;
    start = start === VOID ? CoroutineStart$DEFAULT$getInstance() : start;
    var newContext = newCoroutineContext(_this__u8e3s4, context);
    var coroutine = start.i1g() ? new LazyStandaloneCoroutine(newContext, block) : new StandaloneCoroutine(newContext, true);
    coroutine.x1e(start, coroutine, block);
    return coroutine;
  }
  function withContext(context, block, $completion) {
    var tmp$ret$0;
    $l$block_0: {
      var oldContext = $completion.y8();
      var newContext = newCoroutineContext_0(oldContext, context);
      ensureActive(newContext);
      if (newContext === oldContext) {
        var coroutine = new ScopeCoroutine(newContext, $completion);
        tmp$ret$0 = startUndispatchedOrReturn(coroutine, coroutine, block);
        break $l$block_0;
      }
      if (equals(newContext.f9(ContinuationInterceptor$Key$instance), oldContext.f9(ContinuationInterceptor$Key$instance))) {
        var coroutine_0 = new UndispatchedCoroutine(newContext, $completion);
        // Inline function 'kotlinx.coroutines.withCoroutineContext' call
        coroutine_0.i1e_1;
        tmp$ret$0 = startUndispatchedOrReturn(coroutine_0, coroutine_0, block);
        break $l$block_0;
      }
      var coroutine_1 = new DispatchedCoroutine(newContext, $completion);
      startCoroutineCancellable_0(block, coroutine_1, coroutine_1);
      tmp$ret$0 = coroutine_1.o1g();
    }
    return tmp$ret$0;
  }
  function async(_this__u8e3s4, context, start, block) {
    context = context === VOID ? EmptyCoroutineContext$getInstance() : context;
    start = start === VOID ? CoroutineStart$DEFAULT$getInstance() : start;
    var newContext = newCoroutineContext(_this__u8e3s4, context);
    var coroutine = start.i1g() ? new LazyDeferredCoroutine(newContext, block) : new DeferredCoroutine(newContext, true);
    coroutine.x1e(start, coroutine, block);
    return coroutine;
  }
  var StandaloneCoroutine$static_init_state;
  function StandaloneCoroutine$static_init() {
    var state = StandaloneCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(StandaloneCoroutine);
    }
    StandaloneCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      StandaloneCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function StandaloneCoroutine(parentContext, active) {
    StandaloneCoroutine$static_init();
    AbstractCoroutine.call(this, parentContext, true, active);
  }
  protoOf(StandaloneCoroutine).f1g = function (exception) {
    handleCoroutineException(this.i1e_1, exception);
    return true;
  };
  var LazyStandaloneCoroutine$static_init_state;
  function LazyStandaloneCoroutine$static_init() {
    var state = LazyStandaloneCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LazyStandaloneCoroutine);
    }
    LazyStandaloneCoroutine$static_init_state = 0;
    try {
      StandaloneCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      LazyStandaloneCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function LazyStandaloneCoroutine(parentContext, block) {
    LazyStandaloneCoroutine$static_init();
    StandaloneCoroutine.call(this, parentContext, false);
    this.v1g_1 = createCoroutineUnintercepted(block, this, this);
  }
  protoOf(LazyStandaloneCoroutine).h1f = function () {
    startCoroutineCancellable_1(this.v1g_1, this);
  };
  var DispatchedCoroutine$static_init_state;
  function DispatchedCoroutine$static_init() {
    var state = DispatchedCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(DispatchedCoroutine);
    }
    DispatchedCoroutine$static_init_state = 0;
    try {
      ScopeCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      DispatchedCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function DispatchedCoroutine$trySuspend($this) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.n1g_1;
    while (true) {
      switch (this_0.kotlinx$atomicfu$value) {
        case 0:
          if ($this.n1g_1.atomicfu$compareAndSet(0, 1))
            return true;
          break;
        case 2:
          return false;
        default:
          // Inline function 'kotlin.error' call

          var message = 'Already suspended';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
    }
  }
  function DispatchedCoroutine$tryResume($this) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.n1g_1;
    while (true) {
      switch (this_0.kotlinx$atomicfu$value) {
        case 0:
          if ($this.n1g_1.atomicfu$compareAndSet(0, 2))
            return true;
          break;
        case 1:
          return false;
        default:
          // Inline function 'kotlin.error' call

          var message = 'Already resumed';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
    }
  }
  function DispatchedCoroutine(context, uCont) {
    DispatchedCoroutine$static_init();
    ScopeCoroutine.call(this, context, uCont);
    this.n1g_1 = atomic$int$1(0);
  }
  protoOf(DispatchedCoroutine).u1e = function (state) {
    this.t1e(state);
  };
  protoOf(DispatchedCoroutine).t1e = function (state) {
    if (DispatchedCoroutine$tryResume(this))
      return Unit$instance;
    resumeCancellableWithInternal(intercepted(this.z1g_1), recoverResult(state, this.z1g_1));
  };
  protoOf(DispatchedCoroutine).o1g = function () {
    if (DispatchedCoroutine$trySuspend(this))
      return get_COROUTINE_SUSPENDED();
    var state = unboxState(this.d1f());
    if (state instanceof CompletedExceptionally)
      throw state.p1e_1;
    return state;
  };
  var DeferredCoroutine$static_init_state;
  function DeferredCoroutine$static_init() {
    var state = DeferredCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(DeferredCoroutine);
    }
    DeferredCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      DeferredCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function DeferredCoroutine$$awaitCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.j1h_1 = _this__u8e3s4;
  }
  protoOf(DeferredCoroutine$$awaitCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.j1h_1.h1g(this);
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
  function DeferredCoroutine(parentContext, active) {
    DeferredCoroutine$static_init();
    AbstractCoroutine.call(this, parentContext, true, active);
  }
  protoOf(DeferredCoroutine).n1h = function ($completion) {
    return (new DeferredCoroutine$$awaitCOROUTINE$(this, $completion)).a9();
  };
  var LazyDeferredCoroutine$static_init_state;
  function LazyDeferredCoroutine$static_init() {
    var state = LazyDeferredCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LazyDeferredCoroutine);
    }
    LazyDeferredCoroutine$static_init_state = 0;
    try {
      DeferredCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      LazyDeferredCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function LazyDeferredCoroutine(parentContext, block) {
    LazyDeferredCoroutine$static_init();
    DeferredCoroutine.call(this, parentContext, false);
    this.r1h_1 = createCoroutineUnintercepted(block, this, this);
  }
  protoOf(LazyDeferredCoroutine).h1f = function () {
    startCoroutineCancellable_1(this.r1h_1, this);
  };
  function CancellableContinuation() {
  }
  function invokeOnCancellation(_this__u8e3s4, handler) {
    var tmp;
    if (_this__u8e3s4 instanceof CancellableContinuationImpl) {
      _this__u8e3s4.c1i(handler);
      tmp = Unit$instance;
    } else {
      throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$('third-party implementation of CancellableContinuation is not supported');
    }
    return tmp;
  }
  function disposeOnCancellation(_this__u8e3s4, handle) {
    return invokeOnCancellation(_this__u8e3s4, new DisposeOnCancel(handle));
  }
  function DisposeOnCancel(handle) {
    this.d1i_1 = handle;
  }
  protoOf(DisposeOnCancel).e1i = function (cause) {
    return this.d1i_1.f1i();
  };
  protoOf(DisposeOnCancel).toString = function () {
    return 'DisposeOnCancel[' + toString(this.d1i_1) + ']';
  };
  function getOrCreateCancellableContinuation(delegate) {
    if (!(delegate instanceof DispatchedContinuation)) {
      return new CancellableContinuationImpl(delegate, 1);
    }
    var tmp0_safe_receiver = delegate.m1i();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver.n1i()) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    var tmp_1;
    if (tmp1_elvis_lhs == null) {
      return new CancellableContinuationImpl(delegate, 2);
    } else {
      tmp_1 = tmp1_elvis_lhs;
    }
    return tmp_1;
  }
  function get_RESUME_TOKEN() {
    _init_properties_CancellableContinuationImpl_kt__6rrtdd();
    return RESUME_TOKEN;
  }
  var RESUME_TOKEN;
  function CancelHandler$UserSupplied(handler) {
    this.o1i_1 = handler;
  }
  protoOf(CancelHandler$UserSupplied).e1i = function (cause) {
    this.o1i_1(cause);
  };
  protoOf(CancelHandler$UserSupplied).toString = function () {
    return 'CancelHandler.UserSupplied[' + get_classSimpleName(this.o1i_1) + '@' + get_hexAddress(this) + ']';
  };
  function CancelHandler() {
  }
  function CancellableContinuationImpl$_get_parentHandle__vcyp5m($this) {
    return $this.b1i_1.kotlinx$atomicfu$value;
  }
  function CancellableContinuationImpl$_get_stateDebugRepresentation__t336t9($this) {
    var tmp0_subject = $this.d1f();
    var tmp;
    if (!(tmp0_subject == null) && isInterface(tmp0_subject, NotCompleted)) {
      tmp = 'Active';
    } else {
      if (tmp0_subject instanceof CancelledContinuation) {
        tmp = 'Cancelled';
      } else {
        tmp = 'Completed';
      }
    }
    return tmp;
  }
  function CancellableContinuationImpl$isReusable($this) {
    var tmp;
    if (get_isReusableMode($this.q1i_1)) {
      var tmp_0 = $this.x1h_1;
      tmp = (tmp_0 instanceof DispatchedContinuation ? tmp_0 : THROW_CCE()).p1i();
    } else {
      tmp = false;
    }
    return tmp;
  }
  function CancellableContinuationImpl$cancelLater($this, cause) {
    if (!CancellableContinuationImpl$isReusable($this))
      return false;
    var tmp = $this.x1h_1;
    var dispatched = tmp instanceof DispatchedContinuation ? tmp : THROW_CCE();
    return dispatched.r1i(cause);
  }
  function CancellableContinuationImpl$callSegmentOnCancellation($this, segment, cause) {
    // Inline function 'kotlinx.coroutines.index' call
    var index = $this.z1h_1.kotlinx$atomicfu$value & 536870911;
    // Inline function 'kotlin.check' call
    if (!!(index === 536870911)) {
      var message = 'The index for Segment.onCancellation(..) is broken';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlinx.coroutines.CancellableContinuationImpl.callCancelHandlerSafely' call
    try {
      segment.w1i(index, cause, $this.y8());
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        handleCoroutineException($this.y8(), new CompletionHandlerException('Exception in invokeOnCancellation handler for ' + $this.toString(), ex));
      } else {
        throw $p;
      }
    }
  }
  function CancellableContinuationImpl$trySuspend($this) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.z1h_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.decision' call
      switch (cur >> 29) {
        case 0:
          // Inline function 'kotlinx.coroutines.index' call

          // Inline function 'kotlinx.coroutines.decisionAndIndex' call

          var tmp$ret$4 = (1 << 29) + (cur & 536870911) | 0;
          if ($this.z1h_1.atomicfu$compareAndSet(cur, tmp$ret$4))
            return true;
          break;
        case 2:
          return false;
        default:
          // Inline function 'kotlin.error' call

          var message = 'Already suspended';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
    }
  }
  function CancellableContinuationImpl$tryResume($this) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.z1h_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.decision' call
      switch (cur >> 29) {
        case 0:
          // Inline function 'kotlinx.coroutines.index' call

          // Inline function 'kotlinx.coroutines.decisionAndIndex' call

          var tmp$ret$4 = (2 << 29) + (cur & 536870911) | 0;
          if ($this.z1h_1.atomicfu$compareAndSet(cur, tmp$ret$4))
            return true;
          break;
        case 1:
          return false;
        default:
          // Inline function 'kotlin.error' call

          var message = 'Already resumed';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
    }
  }
  function CancellableContinuationImpl$installParentHandle($this) {
    var tmp0_elvis_lhs = $this.y8().f9(Job$Key$instance);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var parent = tmp;
    var handle = invokeOnCompletion(parent, VOID, new ChildContinuation($this));
    $this.b1i_1.atomicfu$compareAndSet(null, handle);
    return handle;
  }
  function CancellableContinuationImpl$invokeOnCancellationImpl($this, handler) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.a1i_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (state instanceof Active) {
        if ($this.a1i_1.atomicfu$compareAndSet(state, handler))
          return Unit$instance;
      } else {
        var tmp;
        if (!(state == null) && isInterface(state, CancelHandler)) {
          tmp = true;
        } else {
          tmp = state instanceof Segment;
        }
        if (tmp) {
          CancellableContinuationImpl$multipleHandlersError($this, handler, state);
        } else {
          if (state instanceof CompletedExceptionally) {
            if (!state.f1j()) {
              CancellableContinuationImpl$multipleHandlersError($this, handler, state);
            }
            if (state instanceof CancelledContinuation) {
              var tmp1_safe_receiver = state instanceof CompletedExceptionally ? state : null;
              var cause = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.p1e_1;
              if (isInterface(handler, CancelHandler)) {
                $this.c1j(handler, cause);
              } else {
                var segment = handler instanceof Segment ? handler : THROW_CCE();
                CancellableContinuationImpl$callSegmentOnCancellation($this, segment, cause);
              }
            }
            return Unit$instance;
          } else {
            if (state instanceof CompletedContinuation) {
              if (!(state.y1i_1 == null)) {
                CancellableContinuationImpl$multipleHandlersError($this, handler, state);
              }
              if (handler instanceof Segment)
                return Unit$instance;
              if (!isInterface(handler, CancelHandler))
                THROW_CCE();
              if (state.d1j()) {
                $this.c1j(handler, state.b1j_1);
                return Unit$instance;
              }
              var update = state.e1j(VOID, handler);
              if ($this.a1i_1.atomicfu$compareAndSet(state, update))
                return Unit$instance;
            } else {
              if (handler instanceof Segment)
                return Unit$instance;
              if (!isInterface(handler, CancelHandler))
                THROW_CCE();
              var update_0 = new CompletedContinuation(state, handler);
              if ($this.a1i_1.atomicfu$compareAndSet(state, update_0))
                return Unit$instance;
            }
          }
        }
      }
    }
  }
  function CancellableContinuationImpl$multipleHandlersError($this, handler, state) {
    // Inline function 'kotlin.error' call
    var message = "It's prohibited to register multiple handlers, tried to register " + toString(handler) + ', already has ' + toString_0(state);
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function CancellableContinuationImpl$dispatchResume($this, mode) {
    if (CancellableContinuationImpl$tryResume($this))
      return Unit$instance;
    dispatch($this, mode);
  }
  function CancellableContinuationImpl$resumedState($this, state, proposedUpdate, resumeMode, onCancellation, idempotent) {
    var tmp;
    if (proposedUpdate instanceof CompletedExceptionally) {
      // Inline function 'kotlinx.coroutines.assert' call
      // Inline function 'kotlinx.coroutines.assert' call
      tmp = proposedUpdate;
    } else {
      if (!get_isCancellableMode(resumeMode) && idempotent == null) {
        tmp = proposedUpdate;
      } else {
        var tmp_0;
        var tmp_1;
        if (!(onCancellation == null)) {
          tmp_1 = true;
        } else {
          tmp_1 = isInterface(state, CancelHandler);
        }
        if (tmp_1) {
          tmp_0 = true;
        } else {
          tmp_0 = !(idempotent == null);
        }
        if (tmp_0) {
          tmp = new CompletedContinuation(proposedUpdate, isInterface(state, CancelHandler) ? state : null, onCancellation, idempotent);
        } else {
          tmp = proposedUpdate;
        }
      }
    }
    return tmp;
  }
  function CancellableContinuationImpl$tryResumeImpl($this, proposedUpdate, idempotent, onCancellation) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.a1i_1;
    while (true) {
      var tmp0 = this_0.kotlinx$atomicfu$value;
      $l$block: {
        if (!(tmp0 == null) && isInterface(tmp0, NotCompleted)) {
          var update = CancellableContinuationImpl$resumedState($this, tmp0, proposedUpdate, $this.q1i_1, onCancellation, idempotent);
          if (!$this.a1i_1.atomicfu$compareAndSet(tmp0, update)) {
            break $l$block;
          }
          CancellableContinuationImpl$detachChildIfNonReusable($this);
          return get_RESUME_TOKEN();
        } else {
          if (tmp0 instanceof CompletedContinuation) {
            var tmp;
            if (!(idempotent == null) && tmp0.a1j_1 === idempotent) {
              // Inline function 'kotlinx.coroutines.assert' call
              tmp = get_RESUME_TOKEN();
            } else {
              tmp = null;
            }
            return tmp;
          } else {
            return null;
          }
        }
      }
    }
  }
  function CancellableContinuationImpl$alreadyResumedError($this, proposedUpdate) {
    // Inline function 'kotlin.error' call
    var message = 'Already resumed, but proposed with update ' + toString_0(proposedUpdate);
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function CancellableContinuationImpl$detachChildIfNonReusable($this) {
    if (!CancellableContinuationImpl$isReusable($this)) {
      $this.g1j();
    }
  }
  function CancellableContinuationImpl(delegate, resumeMode) {
    DispatchedTask.call(this, resumeMode);
    this.x1h_1 = delegate;
    // Inline function 'kotlinx.coroutines.assert' call
    this.y1h_1 = this.x1h_1.y8();
    // Inline function 'kotlinx.coroutines.decisionAndIndex' call
    var tmp$ret$1 = (0 << 29) + 536870911 | 0;
    this.z1h_1 = atomic$int$1(tmp$ret$1);
    this.a1i_1 = atomic$ref$1(Active$instance);
    this.b1i_1 = atomic$ref$1(null);
  }
  protoOf(CancellableContinuationImpl).h1j = function () {
    return this.x1h_1;
  };
  protoOf(CancellableContinuationImpl).y8 = function () {
    return this.y1h_1;
  };
  protoOf(CancellableContinuationImpl).d1f = function () {
    return this.a1i_1.kotlinx$atomicfu$value;
  };
  protoOf(CancellableContinuationImpl).e1f = function () {
    var tmp = this.d1f();
    return !(!(tmp == null) && isInterface(tmp, NotCompleted));
  };
  protoOf(CancellableContinuationImpl).f1f = function () {
    return this.d1f() instanceof CancelledContinuation;
  };
  protoOf(CancellableContinuationImpl).i1j = function () {
    var tmp0_elvis_lhs = CancellableContinuationImpl$installParentHandle(this);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var handle = tmp;
    if (this.e1f()) {
      handle.f1i();
      this.b1i_1.kotlinx$atomicfu$value = NonDisposableHandle$instance;
    }
  };
  protoOf(CancellableContinuationImpl).n1i = function () {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    var state = this.a1i_1.kotlinx$atomicfu$value;
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp;
    if (state instanceof CompletedContinuation) {
      tmp = !(state.a1j_1 == null);
    } else {
      tmp = false;
    }
    if (tmp) {
      this.g1j();
      return false;
    }
    // Inline function 'kotlinx.coroutines.decisionAndIndex' call
    this.z1h_1.kotlinx$atomicfu$value = (0 << 29) + 536870911 | 0;
    this.a1i_1.kotlinx$atomicfu$value = Active$instance;
    return true;
  };
  protoOf(CancellableContinuationImpl).j1j = function () {
    return this.d1f();
  };
  protoOf(CancellableContinuationImpl).k1j = function (takenState, cause) {
    var tmp$ret$0;
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.a1i_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (!(state == null) && isInterface(state, NotCompleted)) {
        // Inline function 'kotlin.error' call
        var message = 'Not completed';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        if (state instanceof CompletedExceptionally)
          return Unit$instance;
        else {
          if (state instanceof CompletedContinuation) {
            // Inline function 'kotlin.check' call
            if (!!state.d1j()) {
              var message_0 = 'Must be called at most once';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
            }
            var update = state.e1j(VOID, VOID, VOID, VOID, cause);
            if (this.a1i_1.atomicfu$compareAndSet(state, update)) {
              state.l1j(this, cause);
              return Unit$instance;
            }
          } else {
            if (this.a1i_1.atomicfu$compareAndSet(state, new CompletedContinuation(state, VOID, VOID, VOID, cause))) {
              return Unit$instance;
            }
          }
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(CancellableContinuationImpl).m1j = function (cause) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.a1i_1;
    while (true) {
      var tmp0 = this_0.kotlinx$atomicfu$value;
      $l$block: {
        if (!(!(tmp0 == null) && isInterface(tmp0, NotCompleted)))
          return false;
        var tmp;
        if (isInterface(tmp0, CancelHandler)) {
          tmp = true;
        } else {
          tmp = tmp0 instanceof Segment;
        }
        var update = new CancelledContinuation(this, cause, tmp);
        if (!this.a1i_1.atomicfu$compareAndSet(tmp0, update)) {
          break $l$block;
        }
        if (isInterface(tmp0, CancelHandler)) {
          this.c1j(tmp0, cause);
        } else {
          if (tmp0 instanceof Segment) {
            CancellableContinuationImpl$callSegmentOnCancellation(this, tmp0, cause);
          }
        }
        CancellableContinuationImpl$detachChildIfNonReusable(this);
        CancellableContinuationImpl$dispatchResume(this, this.q1i_1);
        return true;
      }
    }
  };
  protoOf(CancellableContinuationImpl).n1j = function (cause) {
    if (CancellableContinuationImpl$cancelLater(this, cause))
      return Unit$instance;
    this.m1j(cause);
    CancellableContinuationImpl$detachChildIfNonReusable(this);
  };
  protoOf(CancellableContinuationImpl).c1j = function (handler, cause) {
    // Inline function 'kotlinx.coroutines.CancellableContinuationImpl.callCancelHandlerSafely' call
    try {
      handler.e1i(cause);
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        handleCoroutineException(this.y8(), new CompletionHandlerException('Exception in invokeOnCancellation handler for ' + this.toString(), ex));
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  };
  protoOf(CancellableContinuationImpl).o1j = function (onCancellation, cause, value) {
    try {
      onCancellation(cause, value, this.y8());
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        handleCoroutineException(this.y8(), new CompletionHandlerException('Exception in resume onCancellation handler for ' + this.toString(), ex));
      } else {
        throw $p;
      }
    }
  };
  protoOf(CancellableContinuationImpl).p1j = function (parent) {
    return parent.i1f();
  };
  protoOf(CancellableContinuationImpl).o1g = function () {
    var isReusable = CancellableContinuationImpl$isReusable(this);
    if (CancellableContinuationImpl$trySuspend(this)) {
      if (CancellableContinuationImpl$_get_parentHandle__vcyp5m(this) == null) {
        CancellableContinuationImpl$installParentHandle(this);
      }
      if (isReusable) {
        this.q1j();
      }
      return get_COROUTINE_SUSPENDED();
    }
    if (isReusable) {
      this.q1j();
    }
    var state = this.d1f();
    if (state instanceof CompletedExceptionally)
      throw recoverStackTrace(state.p1e_1, this);
    if (get_isCancellableMode(this.q1i_1)) {
      var job = this.y8().f9(Job$Key$instance);
      if (!(job == null) && !job.k1e()) {
        var cause = job.i1f();
        this.k1j(state, cause);
        throw recoverStackTrace(cause, this);
      }
    }
    return this.r1j(state);
  };
  protoOf(CancellableContinuationImpl).q1j = function () {
    var tmp = this.x1h_1;
    var tmp0_safe_receiver = tmp instanceof DispatchedContinuation ? tmp : null;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.s1j(this);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var cancellationCause = tmp_0;
    this.g1j();
    this.m1j(cancellationCause);
  };
  protoOf(CancellableContinuationImpl).d9 = function (result) {
    return this.t1j(toState(result, this), this.q1i_1);
  };
  protoOf(CancellableContinuationImpl).u1j = function (value, onCancellation) {
    return this.v1j(value, this.q1i_1, onCancellation);
  };
  protoOf(CancellableContinuationImpl).w1j = function (segment, index) {
    var tmp0 = this.z1h_1;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.index' call
        // Inline function 'kotlin.check' call
        if (!((cur & 536870911) === 536870911)) {
          var message = 'invokeOnCancellation should be called at most once';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
        // Inline function 'kotlinx.coroutines.decision' call
        // Inline function 'kotlinx.coroutines.decisionAndIndex' call
        var upd = (cur >> 29 << 29) + index | 0;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          break $l$block;
        }
      }
    }
    CancellableContinuationImpl$invokeOnCancellationImpl(this, segment);
  };
  protoOf(CancellableContinuationImpl).u1h = function (handler) {
    return invokeOnCancellation(this, new CancelHandler$UserSupplied(handler));
  };
  protoOf(CancellableContinuationImpl).c1i = function (handler) {
    return CancellableContinuationImpl$invokeOnCancellationImpl(this, handler);
  };
  protoOf(CancellableContinuationImpl).v1j = function (proposedUpdate, resumeMode, onCancellation) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.a1i_1;
    while (true) {
      var tmp0 = this_0.kotlinx$atomicfu$value;
      $l$block: {
        if (!(tmp0 == null) && isInterface(tmp0, NotCompleted)) {
          var update = CancellableContinuationImpl$resumedState(this, tmp0, proposedUpdate, resumeMode, onCancellation, null);
          if (!this.a1i_1.atomicfu$compareAndSet(tmp0, update)) {
            break $l$block;
          }
          CancellableContinuationImpl$detachChildIfNonReusable(this);
          CancellableContinuationImpl$dispatchResume(this, resumeMode);
          return Unit$instance;
        } else {
          if (tmp0 instanceof CancelledContinuation) {
            if (tmp0.a1k()) {
              if (onCancellation == null)
                null;
              else {
                // Inline function 'kotlin.let' call
                this.o1j(onCancellation, tmp0.p1e_1, proposedUpdate);
              }
              return Unit$instance;
            }
          }
        }
        CancellableContinuationImpl$alreadyResumedError(this, proposedUpdate);
      }
    }
  };
  protoOf(CancellableContinuationImpl).t1j = function (proposedUpdate, resumeMode, onCancellation, $super) {
    onCancellation = onCancellation === VOID ? null : onCancellation;
    var tmp;
    if ($super === VOID) {
      this.v1j(proposedUpdate, resumeMode, onCancellation);
      tmp = Unit$instance;
    } else {
      tmp = $super.v1j.call(this, proposedUpdate, resumeMode, onCancellation);
    }
    return tmp;
  };
  protoOf(CancellableContinuationImpl).g1j = function () {
    var tmp0_elvis_lhs = CancellableContinuationImpl$_get_parentHandle__vcyp5m(this);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var handle = tmp;
    handle.f1i();
    this.b1i_1.kotlinx$atomicfu$value = NonDisposableHandle$instance;
  };
  protoOf(CancellableContinuationImpl).s1h = function (value, idempotent, onCancellation) {
    return CancellableContinuationImpl$tryResumeImpl(this, value, idempotent, onCancellation);
  };
  protoOf(CancellableContinuationImpl).t1h = function (token) {
    // Inline function 'kotlinx.coroutines.assert' call
    CancellableContinuationImpl$dispatchResume(this, this.q1i_1);
  };
  protoOf(CancellableContinuationImpl).v1h = function (_this__u8e3s4, value) {
    var tmp = this.x1h_1;
    var dc = tmp instanceof DispatchedContinuation ? tmp : null;
    var tmp_0;
    if ((dc == null ? null : dc.h1i_1) === _this__u8e3s4) {
      tmp_0 = 4;
    } else {
      tmp_0 = this.q1i_1;
    }
    this.t1j(value, tmp_0);
  };
  protoOf(CancellableContinuationImpl).r1j = function (state) {
    var tmp;
    if (state instanceof CompletedContinuation) {
      tmp = state.x1i_1;
    } else {
      tmp = state;
    }
    return tmp;
  };
  protoOf(CancellableContinuationImpl).b1k = function (state) {
    var tmp0_safe_receiver = protoOf(DispatchedTask).b1k.call(this, state);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = recoverStackTrace(tmp0_safe_receiver, this.x1h_1);
    }
    return tmp;
  };
  protoOf(CancellableContinuationImpl).toString = function () {
    return this.c1k() + '(' + toDebugString(this.x1h_1) + '){' + CancellableContinuationImpl$_get_stateDebugRepresentation__t336t9(this) + '}@' + get_hexAddress(this);
  };
  protoOf(CancellableContinuationImpl).c1k = function () {
    return 'CancellableContinuation';
  };
  function NotCompleted() {
  }
  var Active$instance;
  function Active() {
  }
  protoOf(Active).toString = function () {
    return 'Active';
  };
  function CompletedContinuation(result, cancelHandler, onCancellation, idempotentResume, cancelCause) {
    cancelHandler = cancelHandler === VOID ? null : cancelHandler;
    onCancellation = onCancellation === VOID ? null : onCancellation;
    idempotentResume = idempotentResume === VOID ? null : idempotentResume;
    cancelCause = cancelCause === VOID ? null : cancelCause;
    this.x1i_1 = result;
    this.y1i_1 = cancelHandler;
    this.z1i_1 = onCancellation;
    this.a1j_1 = idempotentResume;
    this.b1j_1 = cancelCause;
  }
  protoOf(CompletedContinuation).d1j = function () {
    return !(this.b1j_1 == null);
  };
  protoOf(CompletedContinuation).l1j = function (cont, cause) {
    var tmp0_safe_receiver = this.y1i_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      cont.c1j(tmp0_safe_receiver, cause);
    }
    var tmp1_safe_receiver = this.z1i_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      cont.o1j(tmp1_safe_receiver, cause, this.x1i_1);
    }
  };
  protoOf(CompletedContinuation).f1k = function (result, cancelHandler, onCancellation, idempotentResume, cancelCause) {
    return new CompletedContinuation(result, cancelHandler, onCancellation, idempotentResume, cancelCause);
  };
  protoOf(CompletedContinuation).e1j = function (result, cancelHandler, onCancellation, idempotentResume, cancelCause, $super) {
    result = result === VOID ? this.x1i_1 : result;
    cancelHandler = cancelHandler === VOID ? this.y1i_1 : cancelHandler;
    onCancellation = onCancellation === VOID ? this.z1i_1 : onCancellation;
    idempotentResume = idempotentResume === VOID ? this.a1j_1 : idempotentResume;
    cancelCause = cancelCause === VOID ? this.b1j_1 : cancelCause;
    return $super === VOID ? this.f1k(result, cancelHandler, onCancellation, idempotentResume, cancelCause) : $super.f1k.call(this, result, cancelHandler, onCancellation, idempotentResume, cancelCause);
  };
  protoOf(CompletedContinuation).toString = function () {
    return 'CompletedContinuation(' + 'result=' + toString_0(this.x1i_1) + ', ' + 'cancelHandler=' + toString_0(this.y1i_1) + ', ' + 'onCancellation=' + toString_0(this.z1i_1) + ', ' + 'idempotentResume=' + toString_0(this.a1j_1) + ', ' + 'cancelCause=' + toString_0(this.b1j_1) + ')';
  };
  protoOf(CompletedContinuation).hashCode = function () {
    var result = this.x1i_1 == null ? 0 : hashCode(this.x1i_1);
    result = imul(result, 31) + (this.y1i_1 == null ? 0 : hashCode(this.y1i_1)) | 0;
    result = imul(result, 31) + (this.z1i_1 == null ? 0 : hashCode(this.z1i_1)) | 0;
    result = imul(result, 31) + (this.a1j_1 == null ? 0 : hashCode(this.a1j_1)) | 0;
    result = imul(result, 31) + (this.b1j_1 == null ? 0 : hashCode(this.b1j_1)) | 0;
    return result;
  };
  protoOf(CompletedContinuation).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CompletedContinuation))
      return false;
    if (!equals(this.x1i_1, other.x1i_1))
      return false;
    if (!equals(this.y1i_1, other.y1i_1))
      return false;
    if (!equals(this.z1i_1, other.z1i_1))
      return false;
    if (!equals(this.a1j_1, other.a1j_1))
      return false;
    if (!equals(this.b1j_1, other.b1j_1))
      return false;
    return true;
  };
  function ChildContinuation(child) {
    JobNode.call(this);
    this.k1k_1 = child;
  }
  protoOf(ChildContinuation).l1k = function () {
    return true;
  };
  protoOf(ChildContinuation).e1i = function (cause) {
    this.k1k_1.n1j(this.k1k_1.p1j(this.q1k()));
  };
  var properties_initialized_CancellableContinuationImpl_kt_xtzb03;
  function _init_properties_CancellableContinuationImpl_kt__6rrtdd() {
    var state = properties_initialized_CancellableContinuationImpl_kt_xtzb03;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CancellableContinuationImpl_kt_xtzb03 = 0;
    try {
      RESUME_TOKEN = new Symbol('RESUME_TOKEN');
    } catch ($p) {
      var reason = $p;
      properties_initialized_CancellableContinuationImpl_kt_xtzb03 = 2;
      staticInitializationFailure(reason);
    }
  }
  function CompletableDeferred(parent) {
    parent = parent === VOID ? null : parent;
    return new CompletableDeferredImpl(parent);
  }
  var CompletableDeferredImpl$static_init_state;
  function CompletableDeferredImpl$static_init() {
    var state = CompletableDeferredImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CompletableDeferredImpl);
    }
    CompletableDeferredImpl$static_init_state = 0;
    try {
      JobSupport$static_init();
    } catch ($p) {
      var reason = $p;
      CompletableDeferredImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function CompletableDeferredImpl$$awaitCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g1l_1 = _this__u8e3s4;
  }
  protoOf(CompletableDeferredImpl$$awaitCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.s8_1 = 1;
            suspendResult = this.g1l_1.h1g(this);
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
  function CompletableDeferredImpl(parent) {
    CompletableDeferredImpl$static_init();
    JobSupport.call(this, true);
    this.f1e(parent);
  }
  protoOf(CompletableDeferredImpl).r1f = function () {
    return true;
  };
  protoOf(CompletableDeferredImpl).n1h = function ($completion) {
    return (new CompletableDeferredImpl$$awaitCOROUTINE$(this, $completion)).a9();
  };
  protoOf(CompletableDeferredImpl).j1l = function (value) {
    return this.a1g(value);
  };
  protoOf(CompletableDeferredImpl).k1l = function (exception) {
    return this.a1g(new CompletedExceptionally(exception));
  };
  function CompletableJob() {
  }
  function recoverResult(state, uCont) {
    var tmp;
    if (state instanceof CompletedExceptionally) {
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = recoverStackTrace(state.p1e_1, uCont);
      tmp = Result$__init__impl__6qmjmw(createFailure(exception));
    } else {
      // Inline function 'kotlin.Result$Companion.success' call
      tmp = Result$__init__impl__6qmjmw(state);
    }
    return tmp;
  }
  function CompletedExceptionally(cause, handled) {
    handled = handled === VOID ? false : handled;
    this.p1e_1 = cause;
    this.q1e_1 = atomic$boolean$1(handled);
  }
  protoOf(CompletedExceptionally).r1e = function () {
    return this.q1e_1.kotlinx$atomicfu$value;
  };
  protoOf(CompletedExceptionally).f1j = function () {
    return this.q1e_1.atomicfu$compareAndSet(false, true);
  };
  protoOf(CompletedExceptionally).toString = function () {
    return get_classSimpleName(this) + '[' + this.p1e_1.toString() + ']';
  };
  function CancelledContinuation(continuation, cause, handled) {
    CompletedExceptionally.call(this, cause == null ? CancellationException$CancellationException_init_$Create$('Continuation ' + toString(continuation) + ' was cancelled normally') : cause, handled);
    this.z1j_1 = atomic$boolean$1(false);
  }
  protoOf(CancelledContinuation).a1k = function () {
    return this.z1j_1.atomicfu$compareAndSet(false, true);
  };
  function toState(_this__u8e3s4, caller) {
    // Inline function 'kotlin.getOrElse' call
    var exception = Result$exceptionOrNull_impl_zaq091(_this__u8e3s4);
    var tmp;
    if (exception == null) {
      tmp = Result$__get_value__impl__988e58(_this__u8e3s4);
    } else {
      tmp = new CompletedExceptionally(recoverStackTrace(exception, caller));
    }
    return tmp;
  }
  function toState_0(_this__u8e3s4) {
    // Inline function 'kotlin.getOrElse' call
    var exception = Result$exceptionOrNull_impl_zaq091(_this__u8e3s4);
    var tmp;
    if (exception == null) {
      tmp = Result$__get_value__impl__988e58(_this__u8e3s4);
    } else {
      tmp = new CompletedExceptionally(exception);
    }
    return tmp;
  }
  var CoroutineDispatcher$Key$instance;
  function CoroutineDispatcher$Key$getInstance() {
    CoroutineDispatcher$static_init();
    return CoroutineDispatcher$Key$instance;
  }
  function CoroutineDispatcher$Key$CoroutineDispatcher$Key$_init_$lambda_qwfvtn(it) {
    return it instanceof CoroutineDispatcher ? it : null;
  }
  var CoroutineDispatcher$static_init_state;
  function CoroutineDispatcher$static_init() {
    var state = CoroutineDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CoroutineDispatcher);
    }
    CoroutineDispatcher$static_init_state = 0;
    try {
      if (CoroutineDispatcher$Key$instance == null)
        new CoroutineDispatcher$Key();
    } catch ($p) {
      var reason = $p;
      CoroutineDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function CoroutineDispatcher$Key() {
    CoroutineDispatcher$Key$instance = this;
    AbstractCoroutineContextKey.call(this, ContinuationInterceptor$Key$instance, CoroutineDispatcher$Key$CoroutineDispatcher$Key$_init_$lambda_qwfvtn);
  }
  function CoroutineDispatcher() {
    CoroutineDispatcher$Key$getInstance();
    CoroutineDispatcher$static_init();
    AbstractCoroutineContextElement.call(this, ContinuationInterceptor$Key$instance);
  }
  protoOf(CoroutineDispatcher).n1l = function (context) {
    return true;
  };
  protoOf(CoroutineDispatcher).g9 = function (continuation) {
    return new DispatchedContinuation(this, continuation);
  };
  protoOf(CoroutineDispatcher).h9 = function (continuation) {
    var dispatched = continuation instanceof DispatchedContinuation ? continuation : THROW_CCE();
    dispatched.p1l();
  };
  protoOf(CoroutineDispatcher).toString = function () {
    return get_classSimpleName(this) + '@' + get_hexAddress(this);
  };
  var CoroutineExceptionHandler$Key$instance;
  function CoroutineExceptionHandler$Key() {
  }
  function handleCoroutineException(context, exception) {
    var tmp;
    if (exception instanceof DispatchException) {
      tmp = exception.q1l_1;
    } else {
      tmp = exception;
    }
    var reportException = tmp;
    try {
      var tmp0_safe_receiver = context.f9(CoroutineExceptionHandler$Key$instance);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        tmp0_safe_receiver.r1l(context, reportException);
        return Unit$instance;
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var t = $p;
        handleUncaughtCoroutineException(context, handlerException(reportException, t));
        return Unit$instance;
      } else {
        throw $p;
      }
    }
    handleUncaughtCoroutineException(context, reportException);
  }
  function handlerException(originalException, thrownException) {
    if (originalException === thrownException)
      return originalException;
    // Inline function 'kotlin.apply' call
    var this_0 = RuntimeException$RuntimeException_init_$Create$('Exception while trying to handle coroutine exception', thrownException);
    addSuppressed(this_0, originalException);
    return this_0;
  }
  var CoroutineName$Key$instance;
  function CoroutineName$Key() {
  }
  function CoroutineName(name) {
    AbstractCoroutineContextElement.call(this, CoroutineName$Key$instance);
    this.t1l_1 = name;
  }
  protoOf(CoroutineName).toString = function () {
    return 'CoroutineName(' + this.t1l_1 + ')';
  };
  protoOf(CoroutineName).hashCode = function () {
    return getStringHashCode(this.t1l_1);
  };
  protoOf(CoroutineName).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CoroutineName))
      return false;
    if (!(this.t1l_1 === other.t1l_1))
      return false;
    return true;
  };
  function CoroutineScope() {
  }
  var GlobalScope$instance;
  function GlobalScope() {
  }
  protoOf(GlobalScope).j1e = function () {
    return EmptyCoroutineContext$getInstance();
  };
  function CoroutineScope_0(context) {
    return new ContextScope(!(context.f9(Job$Key$instance) == null) ? context : context.oh(Job_0()));
  }
  function cancel(_this__u8e3s4, message, cause) {
    cause = cause === VOID ? null : cause;
    return cancel_0(_this__u8e3s4, CancellationException_0(message, cause));
  }
  function cancel_0(_this__u8e3s4, cause) {
    cause = cause === VOID ? null : cause;
    var tmp0_elvis_lhs = _this__u8e3s4.j1e().f9(Job$Key$instance);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'Scope cannot be cancelled because it does not have a job: ' + toString(_this__u8e3s4);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var job = tmp;
    job.s1f(cause);
  }
  var CoroutineStart$static_init_state;
  function CoroutineStart$static_init() {
    var state = CoroutineStart$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CoroutineStart);
    }
    CoroutineStart$static_init_state = 0;
    try {
      CoroutineStart$DEFAULT$instance = new CoroutineStart('DEFAULT', 0);
      CoroutineStart$LAZY$instance = new CoroutineStart('LAZY', 1);
      CoroutineStart$ATOMIC$instance = new CoroutineStart('ATOMIC', 2);
      CoroutineStart$UNDISPATCHED$instance = new CoroutineStart('UNDISPATCHED', 3);
    } catch ($p) {
      var reason = $p;
      CoroutineStart$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var CoroutineStart$DEFAULT$instance;
  var CoroutineStart$LAZY$instance;
  var CoroutineStart$ATOMIC$instance;
  var CoroutineStart$UNDISPATCHED$instance;
  function CoroutineStart$DEFAULT$getInstance() {
    CoroutineStart$static_init();
    return CoroutineStart$DEFAULT$instance;
  }
  function CoroutineStart$LAZY$getInstance() {
    CoroutineStart$static_init();
    return CoroutineStart$LAZY$instance;
  }
  function CoroutineStart$UNDISPATCHED$getInstance() {
    CoroutineStart$static_init();
    return CoroutineStart$UNDISPATCHED$instance;
  }
  function CoroutineStart(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  protoOf(CoroutineStart).a1f = function (block, receiver, completion) {
    switch (this.a1_1) {
      case 0:
        startCoroutineCancellable_0(block, receiver, completion);
        var tmp = Unit$instance;
        break;
      case 2:
        startCoroutine(block, receiver, completion);
        tmp = Unit$instance;
        break;
      case 3:
        startCoroutineUndispatched(block, receiver, completion);
        tmp = Unit$instance;
        break;
      case 1:
        tmp = Unit$instance;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  protoOf(CoroutineStart).i1g = function () {
    return this === CoroutineStart$LAZY$getInstance();
  };
  function CopyableThrowable() {
  }
  function delay(timeMillis, $completion) {
    if (compare(timeMillis, new Long(0, 0)) <= 0)
      return Unit$instance;
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.i1j();
    if (compare(timeMillis, new Long(-1, 2147483647)) < 0) {
      get_delay(cancellable.y8()).v1l(timeMillis, cancellable);
    }
    return cancellable.o1g();
  }
  function delay_0(duration, $completion) {
    return delay(toDelayMillis(duration), $completion);
  }
  function Delay() {
  }
  function get_delay(_this__u8e3s4) {
    var tmp = _this__u8e3s4.f9(ContinuationInterceptor$Key$instance);
    var tmp0_elvis_lhs = !(tmp == null) && isInterface(tmp, Delay) ? tmp : null;
    return tmp0_elvis_lhs == null ? get_DefaultDelay() : tmp0_elvis_lhs;
  }
  function toDelayMillis(_this__u8e3s4) {
    switch (Duration$isPositive_impl_ttj4hy(_this__u8e3s4)) {
      case true:
        Duration$Companion$getInstance();
        // Inline function 'kotlin.time.Duration$Companion.nanoseconds' call

        var this_0 = new Long(999999, 0);
        var tmp$ret$0 = toDuration(this_0, DurationUnit$NANOSECONDS$getInstance());
        var tmp = Duration$__get_inWholeMilliseconds__impl__2gww1a(Duration$plus_impl_49wltv(_this__u8e3s4, tmp$ret$0));
        break;
      case false:
        tmp = new Long(0, 0);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function DelayWithTimeoutDiagnostics() {
  }
  var EventLoop$static_init_state;
  function EventLoop$static_init() {
    var state = EventLoop$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(EventLoop);
    }
    EventLoop$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      EventLoop$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function EventLoop$delta($this, unconfined) {
    return unconfined ? new Long(0, 1) : new Long(1, 0);
  }
  function EventLoop() {
    EventLoop$static_init();
    CoroutineDispatcher.call(this);
    this.z1l_1 = new Long(0, 0);
    this.a1m_1 = false;
    this.b1m_1 = null;
  }
  protoOf(EventLoop).c1m = function () {
    var tmp0_elvis_lhs = this.b1m_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var queue = tmp;
    var tmp1_elvis_lhs = queue.kf();
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var task = tmp_0;
    task.d1k();
    return true;
  };
  protoOf(EventLoop).d1m = function (task) {
    var tmp0_elvis_lhs = this.b1m_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = ArrayDeque$ArrayDeque_init_$Create$();
      this.b1m_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var queue = tmp;
    queue.if(task);
  };
  protoOf(EventLoop).e1m = function () {
    return compare(this.z1l_1, EventLoop$delta(this, true)) >= 0;
  };
  protoOf(EventLoop).f1m = function () {
    var tmp0_safe_receiver = this.b1m_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r();
    return tmp1_elvis_lhs == null ? true : tmp1_elvis_lhs;
  };
  protoOf(EventLoop).g1m = function (unconfined) {
    this.z1l_1 = add(this.z1l_1, EventLoop$delta(this, unconfined));
    if (!unconfined)
      this.a1m_1 = true;
  };
  protoOf(EventLoop).h1m = function (unconfined) {
    this.z1l_1 = subtract(this.z1l_1, EventLoop$delta(this, unconfined));
    if (compare(this.z1l_1, new Long(0, 0)) > 0)
      return Unit$instance;
    // Inline function 'kotlinx.coroutines.assert' call
    if (this.a1m_1) {
      this.i1m();
    }
  };
  protoOf(EventLoop).i1m = function () {
  };
  var ThreadLocalEventLoop$instance;
  function ThreadLocalEventLoop$getInstance() {
    if (ThreadLocalEventLoop$instance == null)
      new ThreadLocalEventLoop();
    return ThreadLocalEventLoop$instance;
  }
  function ThreadLocalEventLoop() {
    ThreadLocalEventLoop$instance = this;
    this.j1m_1 = commonThreadLocal(new Symbol('ThreadLocalEventLoop'));
  }
  protoOf(ThreadLocalEventLoop).k1m = function () {
    var tmp0_elvis_lhs = this.j1m_1.m1m();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = createEventLoop();
      ThreadLocalEventLoop$getInstance().j1m_1.n1m(this_0);
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  function CompletionHandlerException(message, cause) {
    RuntimeException$RuntimeException_init_$Init$(message, cause, this);
    captureStack(this, CompletionHandlerException);
  }
  function CoroutinesInternalError(message, cause) {
    Error$Error_init_$Init$(message, cause, this);
    captureStack(this, CoroutinesInternalError);
  }
  var Job$Key$instance;
  function Job$Key() {
  }
  function Job() {
  }
  function DisposableHandle() {
  }
  function cancel_1(_this__u8e3s4, message, cause) {
    cause = cause === VOID ? null : cause;
    return _this__u8e3s4.s1f(CancellationException_0(message, cause));
  }
  function get_job(_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4.f9(Job$Key$instance);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = "Current context doesn't contain Job in it: " + toString(_this__u8e3s4);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function cancel_2(_this__u8e3s4, cause) {
    cause = cause === VOID ? null : cause;
    var tmp0_safe_receiver = _this__u8e3s4.f9(Job$Key$instance);
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.s1f(cause);
    }
  }
  function Job_0(parent) {
    parent = parent === VOID ? null : parent;
    return new JobImpl(parent);
  }
  function invokeOnCompletion(_this__u8e3s4, invokeImmediately, handler) {
    invokeImmediately = invokeImmediately === VOID ? true : invokeImmediately;
    var tmp;
    if (_this__u8e3s4 instanceof JobSupport) {
      tmp = _this__u8e3s4.o1f(invokeImmediately, handler);
    } else {
      var tmp_0 = handler.l1k();
      tmp = _this__u8e3s4.m1f(tmp_0, invokeImmediately, JobNode$invoke$ref(handler));
    }
    return tmp;
  }
  function ensureActive(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.f9(Job$Key$instance);
    if (tmp0_safe_receiver == null)
      null;
    else {
      ensureActive_0(tmp0_safe_receiver);
    }
  }
  var NonDisposableHandle$instance;
  function NonDisposableHandle() {
  }
  protoOf(NonDisposableHandle).f1i = function () {
  };
  protoOf(NonDisposableHandle).w1f = function (cause) {
    return false;
  };
  protoOf(NonDisposableHandle).toString = function () {
    return 'NonDisposableHandle';
  };
  function ensureActive_0(_this__u8e3s4) {
    if (!_this__u8e3s4.k1e())
      throw _this__u8e3s4.i1f();
  }
  function ParentJob() {
  }
  function disposeOnCompletion(_this__u8e3s4, handle) {
    return invokeOnCompletion(_this__u8e3s4, VOID, new DisposeOnCompletion(handle));
  }
  function DisposeOnCompletion(handle) {
    JobNode.call(this);
    this.s1m_1 = handle;
  }
  protoOf(DisposeOnCompletion).l1k = function () {
    return false;
  };
  protoOf(DisposeOnCompletion).e1i = function (cause) {
    return this.s1m_1.f1i();
  };
  function get_COMPLETING_ALREADY() {
    _init_properties_JobSupport_kt__68f172();
    return COMPLETING_ALREADY;
  }
  var COMPLETING_ALREADY;
  function get_COMPLETING_WAITING_CHILDREN() {
    _init_properties_JobSupport_kt__68f172();
    return COMPLETING_WAITING_CHILDREN;
  }
  var COMPLETING_WAITING_CHILDREN;
  function get_COMPLETING_RETRY() {
    _init_properties_JobSupport_kt__68f172();
    return COMPLETING_RETRY;
  }
  var COMPLETING_RETRY;
  function get_TOO_LATE_TO_CANCEL() {
    _init_properties_JobSupport_kt__68f172();
    return TOO_LATE_TO_CANCEL;
  }
  var TOO_LATE_TO_CANCEL;
  function get_SEALED() {
    _init_properties_JobSupport_kt__68f172();
    return SEALED;
  }
  var SEALED;
  function get_EMPTY_NEW() {
    _init_properties_JobSupport_kt__68f172();
    return EMPTY_NEW;
  }
  var EMPTY_NEW;
  function get_EMPTY_ACTIVE() {
    _init_properties_JobSupport_kt__68f172();
    return EMPTY_ACTIVE;
  }
  var EMPTY_ACTIVE;
  function JobNode() {
    LockFreeLinkedListNode.call(this);
  }
  protoOf(JobNode).q1k = function () {
    var tmp = this.p1k_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('job');
    }
  };
  protoOf(JobNode).k1e = function () {
    return true;
  };
  protoOf(JobNode).r1k = function () {
    return null;
  };
  protoOf(JobNode).f1i = function () {
    return this.q1k().q1f(this);
  };
  protoOf(JobNode).toString = function () {
    return get_classSimpleName(this) + '@' + get_hexAddress(this) + '[job@' + get_hexAddress(this.q1k()) + ']';
  };
  function unboxState(_this__u8e3s4) {
    _init_properties_JobSupport_kt__68f172();
    var tmp0_safe_receiver = _this__u8e3s4 instanceof IncompleteStateBox ? _this__u8e3s4 : null;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.t1m_1;
    return tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
  }
  function JobSupport$Finishing$_set_exceptionsHolder__n8dkwi($this, value) {
    $this.x1m_1.kotlinx$atomicfu$value = value;
  }
  function JobSupport$Finishing$_get_exceptionsHolder__5uqo6a($this) {
    return $this.x1m_1.kotlinx$atomicfu$value;
  }
  function JobSupport$Finishing$allocateList($this) {
    return ArrayList$ArrayList_init_$Create$(4);
  }
  var JobSupport$static_init_state;
  function JobSupport$static_init() {
    var state = JobSupport$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JobSupport);
    }
    JobSupport$static_init_state = 0;
  }
  function JobSupport$finalizeFinishingState($this, state, proposedUpdate) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp0_safe_receiver = proposedUpdate instanceof CompletedExceptionally ? proposedUpdate : null;
    var proposedException = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p1e_1;
    var wasCancelling;
    // Inline function 'kotlinx.coroutines.internal.synchronized' call
    // Inline function 'kotlinx.coroutines.internal.synchronizedImpl' call
    wasCancelling = state.y1m();
    var exceptions = state.z1m(proposedException);
    var finalCause = JobSupport$getFinalRootCause($this, state, exceptions);
    if (!(finalCause == null)) {
      JobSupport$addSuppressedExceptions($this, finalCause, exceptions);
    }
    var finalException = finalCause;
    var finalState = finalException == null ? proposedUpdate : finalException === proposedException ? proposedUpdate : new CompletedExceptionally(finalException);
    if (!(finalException == null)) {
      var handled = JobSupport$cancelParent($this, finalException) || $this.f1g(finalException);
      if (handled) {
        var tmp = ensureNotNull(finalState);
        (tmp instanceof CompletedExceptionally ? tmp : THROW_CCE()).f1j();
      }
    }
    if (!wasCancelling) {
      $this.c1g(finalException);
    }
    $this.o1e(finalState);
    var casSuccess = $this.d1e_1.atomicfu$compareAndSet(state, boxIncomplete(finalState));
    // Inline function 'kotlinx.coroutines.assert' call
    JobSupport$completeStateFinalization($this, state, finalState);
    return finalState;
  }
  function JobSupport$getFinalRootCause($this, state, exceptions) {
    if (exceptions.r()) {
      if (state.y1m()) {
        // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
        return new JobCancellationException(null == null ? $this.n1e() : null, null, $this);
      }
      return null;
    }
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = exceptions.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (!(element instanceof CancellationException)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var firstNonCancellation = tmp$ret$1;
    if (!(firstNonCancellation == null))
      return firstNonCancellation;
    var first = exceptions.d1(0);
    if (first instanceof TimeoutCancellationException) {
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_0 = exceptions.t();
        while (_iterator__ex2g4s_0.u()) {
          var element_0 = _iterator__ex2g4s_0.v();
          var tmp;
          if (!(element_0 === first)) {
            tmp = element_0 instanceof TimeoutCancellationException;
          } else {
            tmp = false;
          }
          if (tmp) {
            tmp$ret$3 = element_0;
            break $l$block_0;
          }
        }
        tmp$ret$3 = null;
      }
      var detailedTimeoutException = tmp$ret$3;
      if (!(detailedTimeoutException == null))
        return detailedTimeoutException;
    }
    return first;
  }
  function JobSupport$addSuppressedExceptions($this, rootCause, exceptions) {
    if (exceptions.e1() <= 1)
      return Unit$instance;
    var seenExceptions = identitySet(exceptions.e1());
    var unwrappedCause = unwrap(rootCause);
    var _iterator__ex2g4s = exceptions.t();
    while (_iterator__ex2g4s.u()) {
      var exception = _iterator__ex2g4s.v();
      var unwrapped = unwrap(exception);
      var tmp;
      var tmp_0;
      if (!(unwrapped === rootCause) && !(unwrapped === unwrappedCause)) {
        tmp_0 = !(unwrapped instanceof CancellationException);
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = seenExceptions.c1(unwrapped);
      } else {
        tmp = false;
      }
      if (tmp) {
        addSuppressed(rootCause, unwrapped);
      }
    }
  }
  function JobSupport$tryFinalizeSimpleState($this, state, update) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    if (!$this.d1e_1.atomicfu$compareAndSet(state, boxIncomplete(update)))
      return false;
    $this.c1g(null);
    $this.o1e(update);
    JobSupport$completeStateFinalization($this, state, update);
    return true;
  }
  function JobSupport$completeStateFinalization($this, state, update) {
    var tmp0_safe_receiver = $this.c1f();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      tmp0_safe_receiver.f1i();
      $this.b1f(NonDisposableHandle$instance);
    }
    var tmp1_safe_receiver = update instanceof CompletedExceptionally ? update : null;
    var cause = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.p1e_1;
    if (state instanceof JobNode) {
      try {
        state.e1i(cause);
      } catch ($p) {
        if ($p instanceof Error) {
          var ex = $p;
          $this.v1e(new CompletionHandlerException('Exception in completion handler ' + state.toString() + ' for ' + $this.toString(), ex));
        } else {
          throw $p;
        }
      }
    } else {
      var tmp2_safe_receiver = state.r1k();
      if (tmp2_safe_receiver == null)
        null;
      else {
        JobSupport$notifyCompletion($this, tmp2_safe_receiver, cause);
      }
    }
  }
  function JobSupport$notifyCancelling($this, list, cause) {
    $this.c1g(cause);
    list.a1n(4);
    // Inline function 'kotlinx.coroutines.JobSupport.notifyHandlers' call
    var exception = null;
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListHead.forEach' call
    var cur = list.s1k_1;
    while (!equals(cur, list)) {
      var node = cur;
      var tmp;
      if (node instanceof JobNode) {
        tmp = node.l1k();
      } else {
        tmp = false;
      }
      if (tmp) {
        try {
          node.e1i(cause);
        } catch ($p) {
          if ($p instanceof Error) {
            var ex = $p;
            var tmp0_safe_receiver = exception;
            var tmp_0;
            if (tmp0_safe_receiver == null) {
              tmp_0 = null;
            } else {
              // Inline function 'kotlin.apply' call
              addSuppressed(tmp0_safe_receiver, ex);
              tmp_0 = tmp0_safe_receiver;
            }
            if (tmp_0 == null) {
              // Inline function 'kotlin.run' call
              exception = new CompletionHandlerException('Exception in completion handler ' + node.toString() + ' for ' + $this.toString(), ex);
            }
          } else {
            throw $p;
          }
        }
      }
      cur = cur.s1k_1;
    }
    var tmp0_safe_receiver_0 = exception;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.v1e(tmp0_safe_receiver_0);
    }
    JobSupport$cancelParent($this, cause);
  }
  function JobSupport$cancelParent($this, cause) {
    if ($this.d1g())
      return true;
    var isCancellation = cause instanceof CancellationException;
    var parent = $this.c1f();
    if (parent === null || parent === NonDisposableHandle$instance) {
      return isCancellation;
    }
    return parent.w1f(cause) || isCancellation;
  }
  function JobSupport$notifyCompletion($this, $receiver, cause) {
    $receiver.a1n(1);
    // Inline function 'kotlinx.coroutines.JobSupport.notifyHandlers' call
    var exception = null;
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListHead.forEach' call
    var cur = $receiver.s1k_1;
    while (!equals(cur, $receiver)) {
      var node = cur;
      var tmp;
      if (node instanceof JobNode) {
        tmp = true;
      } else {
        tmp = false;
      }
      if (tmp) {
        try {
          node.e1i(cause);
        } catch ($p) {
          if ($p instanceof Error) {
            var ex = $p;
            var tmp0_safe_receiver = exception;
            var tmp_0;
            if (tmp0_safe_receiver == null) {
              tmp_0 = null;
            } else {
              // Inline function 'kotlin.apply' call
              addSuppressed(tmp0_safe_receiver, ex);
              tmp_0 = tmp0_safe_receiver;
            }
            if (tmp_0 == null) {
              // Inline function 'kotlin.run' call
              exception = new CompletionHandlerException('Exception in completion handler ' + node.toString() + ' for ' + $this.toString(), ex);
            }
          } else {
            throw $p;
          }
        }
      }
      cur = cur.s1k_1;
    }
    var tmp0_safe_receiver_0 = exception;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.v1e(tmp0_safe_receiver_0);
    }
  }
  function JobSupport$startInternal($this, state) {
    if (state instanceof Empty) {
      if (state.c1n_1)
        return 0;
      if (!$this.d1e_1.atomicfu$compareAndSet(state, get_EMPTY_ACTIVE()))
        return -1;
      $this.h1f();
      return 1;
    } else {
      if (state instanceof InactiveNodeList) {
        if (!$this.d1e_1.atomicfu$compareAndSet(state, state.b1n_1))
          return -1;
        $this.h1f();
        return 1;
      } else {
        return 0;
      }
    }
  }
  function JobSupport$promoteEmptyToNodeList($this, state) {
    var list = new NodeList();
    var update = state.c1n_1 ? list : new InactiveNodeList(list);
    $this.d1e_1.atomicfu$compareAndSet(state, update);
  }
  function JobSupport$promoteSingleToNodeList($this, state) {
    state.x1k(new NodeList());
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.nextNode' call
    var list = state.s1k_1;
    $this.d1e_1.atomicfu$compareAndSet(state, list);
  }
  function JobSupport$joinInternal($this) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = $this.d1f();
      if (!(!(state == null) && isInterface(state, Incomplete)))
        return false;
      if (JobSupport$startInternal($this, state) >= 0)
        return true;
    }
  }
  function JobSupport$joinSuspend($this, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.i1j();
    disposeOnCancellation(cancellable, invokeOnCompletion($this, VOID, new ResumeOnCompletion(cancellable)));
    return cancellable.o1g();
  }
  function JobSupport$cancelMakeCompleting($this, cause) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = $this.d1f();
      var tmp;
      if (!(!(state == null) && isInterface(state, Incomplete))) {
        tmp = true;
      } else {
        var tmp_0;
        if (state instanceof JobSupport$Finishing) {
          tmp_0 = state.d1n();
        } else {
          tmp_0 = false;
        }
        tmp = tmp_0;
      }
      if (tmp) {
        return get_COMPLETING_ALREADY();
      }
      var proposedUpdate = new CompletedExceptionally(JobSupport$createCauseException($this, cause));
      var finalState = JobSupport$tryMakeCompleting($this, state, proposedUpdate);
      if (!(finalState === get_COMPLETING_RETRY()))
        return finalState;
    }
  }
  function JobSupport$createCauseException($this, cause) {
    var tmp;
    if (cause == null || cause instanceof Error) {
      var tmp_0;
      if (cause == null) {
        // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
        tmp_0 = new JobCancellationException(null == null ? $this.n1e() : null, null, $this);
      } else {
        tmp_0 = cause;
      }
      tmp = tmp_0;
    } else {
      tmp = (isInterface(cause, ParentJob) ? cause : THROW_CCE()).z1f();
    }
    return tmp;
  }
  function JobSupport$makeCancelling($this, cause) {
    var causeExceptionCache = null;
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var tmp0 = $this.d1f();
      $l$block: {
        if (tmp0 instanceof JobSupport$Finishing) {
          // Inline function 'kotlinx.coroutines.internal.synchronized' call
          // Inline function 'kotlinx.coroutines.internal.synchronizedImpl' call
          if (tmp0.e1n())
            return get_TOO_LATE_TO_CANCEL();
          var wasCancelling = tmp0.y1m();
          if (!(cause == null) || !wasCancelling) {
            var tmp0_elvis_lhs = causeExceptionCache;
            var tmp;
            if (tmp0_elvis_lhs == null) {
              // Inline function 'kotlin.also' call
              var this_0 = JobSupport$createCauseException($this, cause);
              causeExceptionCache = this_0;
              tmp = this_0;
            } else {
              tmp = tmp0_elvis_lhs;
            }
            var causeException = tmp;
            tmp0.f1n(causeException);
          }
          // Inline function 'kotlin.takeIf' call
          var this_1 = tmp0.g1n();
          var tmp_0;
          if (!wasCancelling) {
            tmp_0 = this_1;
          } else {
            tmp_0 = null;
          }
          var notifyRootCause = tmp_0;
          if (notifyRootCause == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            JobSupport$notifyCancelling($this, tmp0.u1m_1, notifyRootCause);
          }
          return get_COMPLETING_ALREADY();
        } else {
          if (!(tmp0 == null) && isInterface(tmp0, Incomplete)) {
            var tmp2_elvis_lhs = causeExceptionCache;
            var tmp_1;
            if (tmp2_elvis_lhs == null) {
              // Inline function 'kotlin.also' call
              var this_2 = JobSupport$createCauseException($this, cause);
              causeExceptionCache = this_2;
              tmp_1 = this_2;
            } else {
              tmp_1 = tmp2_elvis_lhs;
            }
            var causeException_0 = tmp_1;
            if (tmp0.k1e()) {
              if (JobSupport$tryMakeCancelling($this, tmp0, causeException_0))
                return get_COMPLETING_ALREADY();
            } else {
              var finalState = JobSupport$tryMakeCompleting($this, tmp0, new CompletedExceptionally(causeException_0));
              if (finalState === get_COMPLETING_ALREADY()) {
                // Inline function 'kotlin.error' call
                var message = 'Cannot happen in ' + toString(tmp0);
                throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              } else if (finalState === get_COMPLETING_RETRY()) {
                break $l$block;
              } else
                return finalState;
            }
          } else {
            return get_TOO_LATE_TO_CANCEL();
          }
        }
      }
    }
  }
  function JobSupport$getOrPromoteCancellingList($this, state) {
    var tmp0_elvis_lhs = state.r1k();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      if (state instanceof Empty) {
        tmp_0 = new NodeList();
      } else {
        if (state instanceof JobNode) {
          JobSupport$promoteSingleToNodeList($this, state);
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.error' call
          var message = 'State should have list: ' + toString(state);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
      tmp = tmp_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function JobSupport$tryMakeCancelling($this, state, rootCause) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp0_elvis_lhs = JobSupport$getOrPromoteCancellingList($this, state);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var list = tmp;
    var cancelling = new JobSupport$Finishing(list, false, rootCause);
    if (!$this.d1e_1.atomicfu$compareAndSet(state, cancelling))
      return false;
    JobSupport$notifyCancelling($this, list, rootCause);
    return true;
  }
  function JobSupport$tryMakeCompleting($this, state, proposedUpdate) {
    if (!(!(state == null) && isInterface(state, Incomplete)))
      return get_COMPLETING_ALREADY();
    var tmp;
    var tmp_0;
    var tmp_1;
    if (state instanceof Empty) {
      tmp_1 = true;
    } else {
      tmp_1 = state instanceof JobNode;
    }
    if (tmp_1) {
      tmp_0 = !(state instanceof ChildHandleNode);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = !(proposedUpdate instanceof CompletedExceptionally);
    } else {
      tmp = false;
    }
    if (tmp) {
      if (JobSupport$tryFinalizeSimpleState($this, state, proposedUpdate)) {
        return proposedUpdate;
      }
      return get_COMPLETING_RETRY();
    }
    return JobSupport$tryMakeCompletingSlowPath($this, state, proposedUpdate);
  }
  function JobSupport$tryMakeCompletingSlowPath($this, state, proposedUpdate) {
    var tmp0_elvis_lhs = JobSupport$getOrPromoteCancellingList($this, state);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return get_COMPLETING_RETRY();
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var list = tmp;
    var tmp1_elvis_lhs = state instanceof JobSupport$Finishing ? state : null;
    var finishing = tmp1_elvis_lhs == null ? new JobSupport$Finishing(list, false, null) : tmp1_elvis_lhs;
    var notifyRootCause;
    // Inline function 'kotlinx.coroutines.internal.synchronized' call
    // Inline function 'kotlinx.coroutines.internal.synchronizedImpl' call
    if (finishing.d1n())
      return get_COMPLETING_ALREADY();
    finishing.h1n(true);
    if (!(finishing === state)) {
      if (!$this.d1e_1.atomicfu$compareAndSet(state, finishing))
        return get_COMPLETING_RETRY();
    }
    // Inline function 'kotlinx.coroutines.assert' call
    var wasCancelling = finishing.y1m();
    var tmp0_safe_receiver = proposedUpdate instanceof CompletedExceptionally ? proposedUpdate : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      finishing.f1n(tmp0_safe_receiver.p1e_1);
    }
    // Inline function 'kotlin.takeIf' call
    var this_0 = finishing.g1n();
    var tmp_0;
    if (!wasCancelling) {
      tmp_0 = this_0;
    } else {
      tmp_0 = null;
    }
    notifyRootCause = tmp_0;
    if (notifyRootCause == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      JobSupport$notifyCancelling($this, list, notifyRootCause);
    }
    var child = JobSupport$nextChild($this, list);
    if (!(child == null) && JobSupport$tryWaitForChild($this, finishing, child, proposedUpdate))
      return get_COMPLETING_WAITING_CHILDREN();
    list.a1n(2);
    var anotherChild = JobSupport$nextChild($this, list);
    if (!(anotherChild == null) && JobSupport$tryWaitForChild($this, finishing, anotherChild, proposedUpdate))
      return get_COMPLETING_WAITING_CHILDREN();
    return JobSupport$finalizeFinishingState($this, finishing, proposedUpdate);
  }
  function JobSupport$_get_exceptionOrNull__ik0h1i($this, $receiver) {
    var tmp0_safe_receiver = $receiver instanceof CompletedExceptionally ? $receiver : null;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p1e_1;
  }
  function JobSupport$tryWaitForChild($this, state, child, proposedUpdate) {
    var $this_0 = $this;
    var state_0 = state;
    var child_0 = child;
    var proposedUpdate_0 = proposedUpdate;
    $l$1: do {
      $l$0: do {
        var handle = invokeOnCompletion(child_0.m1n_1, false, new JobSupport$ChildCompletion($this_0, state_0, child_0, proposedUpdate_0));
        if (!(handle === NonDisposableHandle$instance))
          return true;
        var tmp0_elvis_lhs = JobSupport$nextChild($this_0, child_0);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          return false;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var nextChild = tmp;
        var tmp0 = $this_0;
        var tmp1 = state_0;
        var tmp3 = proposedUpdate_0;
        $this_0 = tmp0;
        state_0 = tmp1;
        child_0 = nextChild;
        proposedUpdate_0 = tmp3;
        continue $l$0;
      }
       while (false);
    }
     while (true);
  }
  function JobSupport$continueCompleting($this, state, lastChild, proposedUpdate) {
    // Inline function 'kotlinx.coroutines.assert' call
    var waitChild = JobSupport$nextChild($this, lastChild);
    if (!(waitChild == null) && JobSupport$tryWaitForChild($this, state, waitChild, proposedUpdate))
      return Unit$instance;
    state.u1m_1.a1n(2);
    var waitChildAgain = JobSupport$nextChild($this, lastChild);
    if (!(waitChildAgain == null) && JobSupport$tryWaitForChild($this, state, waitChildAgain, proposedUpdate)) {
      return Unit$instance;
    }
    var finalState = JobSupport$finalizeFinishingState($this, state, proposedUpdate);
    $this.u1e(finalState);
  }
  function JobSupport$nextChild($this, $receiver) {
    var cur = $receiver;
    $l$loop: while (true) {
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.isRemoved' call
      if (!cur.u1k_1) {
        break $l$loop;
      }
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.prevNode' call
      cur = cur.t1k_1;
    }
    $l$loop_0: while (true) {
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.nextNode' call
      cur = cur.s1k_1;
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.isRemoved' call
      if (cur.u1k_1)
        continue $l$loop_0;
      if (cur instanceof ChildHandleNode)
        return cur;
      if (cur instanceof NodeList)
        return null;
    }
  }
  function JobSupport$stateString($this, state) {
    var tmp;
    if (state instanceof JobSupport$Finishing) {
      tmp = state.y1m() ? 'Cancelling' : state.d1n() ? 'Completing' : 'Active';
    } else {
      if (!(state == null) && isInterface(state, Incomplete)) {
        tmp = state.k1e() ? 'Active' : 'New';
      } else {
        if (state instanceof CompletedExceptionally) {
          tmp = 'Cancelled';
        } else {
          tmp = 'Completed';
        }
      }
    }
    return tmp;
  }
  function JobSupport$Finishing(list, isCompleting, rootCause) {
    SynchronizedObject.call(this);
    this.u1m_1 = list;
    this.v1m_1 = atomic$boolean$1(isCompleting);
    this.w1m_1 = atomic$ref$1(rootCause);
    this.x1m_1 = atomic$ref$1(null);
  }
  protoOf(JobSupport$Finishing).r1k = function () {
    return this.u1m_1;
  };
  protoOf(JobSupport$Finishing).h1n = function (value) {
    this.v1m_1.kotlinx$atomicfu$value = value;
  };
  protoOf(JobSupport$Finishing).d1n = function () {
    return this.v1m_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport$Finishing).n1n = function (value) {
    this.w1m_1.kotlinx$atomicfu$value = value;
  };
  protoOf(JobSupport$Finishing).g1n = function () {
    return this.w1m_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport$Finishing).e1n = function () {
    return JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this) === get_SEALED();
  };
  protoOf(JobSupport$Finishing).y1m = function () {
    return !(this.g1n() == null);
  };
  protoOf(JobSupport$Finishing).k1e = function () {
    return this.g1n() == null;
  };
  protoOf(JobSupport$Finishing).z1m = function (proposedException) {
    var eh = JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this);
    var tmp;
    if (eh == null) {
      tmp = JobSupport$Finishing$allocateList(this);
    } else {
      if (eh instanceof Error) {
        // Inline function 'kotlin.also' call
        var this_0 = JobSupport$Finishing$allocateList(this);
        this_0.c1(eh);
        tmp = this_0;
      } else {
        if (eh instanceof ArrayList) {
          tmp = eh instanceof ArrayList ? eh : THROW_CCE();
        } else {
          // Inline function 'kotlin.error' call
          var message = 'State is ' + toString(eh);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    var list = tmp;
    var rootCause = this.g1n();
    if (rootCause == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      list.y2(0, rootCause);
    }
    if (!(proposedException == null) && !equals(proposedException, rootCause)) {
      list.c1(proposedException);
    }
    JobSupport$Finishing$_set_exceptionsHolder__n8dkwi(this, get_SEALED());
    return list;
  };
  protoOf(JobSupport$Finishing).f1n = function (exception) {
    var rootCause = this.g1n();
    if (rootCause == null) {
      this.n1n(exception);
      return Unit$instance;
    }
    if (exception === rootCause)
      return Unit$instance;
    var eh = JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this);
    if (eh == null) {
      JobSupport$Finishing$_set_exceptionsHolder__n8dkwi(this, exception);
    } else {
      if (eh instanceof Error) {
        if (exception === eh)
          return Unit$instance;
        // Inline function 'kotlin.apply' call
        var this_0 = JobSupport$Finishing$allocateList(this);
        this_0.c1(eh);
        this_0.c1(exception);
        JobSupport$Finishing$_set_exceptionsHolder__n8dkwi(this, this_0);
      } else {
        if (eh instanceof ArrayList) {
          (eh instanceof ArrayList ? eh : THROW_CCE()).c1(exception);
        } else {
          // Inline function 'kotlin.error' call
          var message = 'State is ' + toString(eh);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
  };
  protoOf(JobSupport$Finishing).toString = function () {
    return 'Finishing[cancelling=' + this.y1m() + ', completing=' + this.d1n() + ', rootCause=' + toString_0(this.g1n()) + ', exceptions=' + toString_0(JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this)) + ', list=' + this.u1m_1.toString() + ']';
  };
  function JobSupport$ChildCompletion(parent, state, child, proposedUpdate) {
    JobNode.call(this);
    this.s1n_1 = parent;
    this.t1n_1 = state;
    this.u1n_1 = child;
    this.v1n_1 = proposedUpdate;
  }
  protoOf(JobSupport$ChildCompletion).l1k = function () {
    return false;
  };
  protoOf(JobSupport$ChildCompletion).e1i = function (cause) {
    JobSupport$continueCompleting(this.s1n_1, this.t1n_1, this.u1n_1, this.v1n_1);
  };
  function JobSupport$AwaitContinuation(delegate, job) {
    CancellableContinuationImpl.call(this, delegate, 1);
    this.c1o_1 = job;
  }
  protoOf(JobSupport$AwaitContinuation).p1j = function (parent) {
    var state = this.c1o_1.d1f();
    if (state instanceof JobSupport$Finishing) {
      var tmp0_safe_receiver = state.g1n();
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        return tmp0_safe_receiver;
      }
    }
    if (state instanceof CompletedExceptionally)
      return state.p1e_1;
    return parent.i1f();
  };
  protoOf(JobSupport$AwaitContinuation).c1k = function () {
    return 'AwaitContinuation';
  };
  function JobSupport$awaitSuspend($this, $completion) {
    var cont = new JobSupport$AwaitContinuation(intercepted($completion), $this);
    cont.i1j();
    disposeOnCancellation(cont, invokeOnCompletion($this, VOID, new ResumeAwaitOnCompletion(cont)));
    return cont.o1g();
  }
  function JobSupport(active) {
    JobSupport$static_init();
    this.d1e_1 = atomic$ref$1(active ? get_EMPTY_ACTIVE() : get_EMPTY_NEW());
    this.e1e_1 = atomic$ref$1(null);
  }
  protoOf(JobSupport).m1 = function () {
    return Job$Key$instance;
  };
  protoOf(JobSupport).b1f = function (value) {
    this.e1e_1.kotlinx$atomicfu$value = value;
  };
  protoOf(JobSupport).c1f = function () {
    return this.e1e_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport).f1e = function (parent) {
    // Inline function 'kotlinx.coroutines.assert' call
    if (parent == null) {
      this.b1f(NonDisposableHandle$instance);
      return Unit$instance;
    }
    parent.g1f();
    var handle = parent.b1g(this);
    this.b1f(handle);
    if (this.e1f()) {
      handle.f1i();
      this.b1f(NonDisposableHandle$instance);
    }
  };
  protoOf(JobSupport).d1f = function () {
    return this.d1e_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport).k1e = function () {
    var state = this.d1f();
    var tmp;
    if (!(state == null) && isInterface(state, Incomplete)) {
      tmp = state.k1e();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(JobSupport).e1f = function () {
    var tmp = this.d1f();
    return !(!(tmp == null) && isInterface(tmp, Incomplete));
  };
  protoOf(JobSupport).f1f = function () {
    var state = this.d1f();
    var tmp;
    if (state instanceof CompletedExceptionally) {
      tmp = true;
    } else {
      var tmp_0;
      if (state instanceof JobSupport$Finishing) {
        tmp_0 = state.y1m();
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(JobSupport).g1f = function () {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = this.d1f();
      var tmp0_subject = JobSupport$startInternal(this, state);
      if (tmp0_subject === 0)
        return false;
      else if (tmp0_subject === 1)
        return true;
    }
  };
  protoOf(JobSupport).h1f = function () {
  };
  protoOf(JobSupport).i1f = function () {
    var state = this.d1f();
    var tmp;
    if (state instanceof JobSupport$Finishing) {
      var tmp0_safe_receiver = state.g1n();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : this.j1f(tmp0_safe_receiver, get_classSimpleName(this) + ' is cancelling');
      var tmp_0;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlin.error' call
        var message = 'Job is still new or active: ' + this.toString();
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp_0 = tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      if (!(state == null) && isInterface(state, Incomplete)) {
        // Inline function 'kotlin.error' call
        var message_0 = 'Job is still new or active: ' + this.toString();
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
      } else {
        if (state instanceof CompletedExceptionally) {
          tmp = this.k1f(state.p1e_1);
        } else {
          tmp = new JobCancellationException(get_classSimpleName(this) + ' has completed normally', null, this);
        }
      }
    }
    return tmp;
  };
  protoOf(JobSupport).j1f = function (_this__u8e3s4, message) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof CancellationException ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
      tmp = new JobCancellationException(message == null ? this.n1e() : message, _this__u8e3s4, this);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(JobSupport).k1f = function (_this__u8e3s4, message, $super) {
    message = message === VOID ? null : message;
    return $super === VOID ? this.j1f(_this__u8e3s4, message) : $super.j1f.call(this, _this__u8e3s4, message);
  };
  protoOf(JobSupport).l1f = function (handler) {
    return this.o1f(true, new InvokeOnCompletion(handler));
  };
  protoOf(JobSupport).m1f = function (onCancelling, invokeImmediately, handler) {
    var tmp;
    if (onCancelling) {
      tmp = new InvokeOnCancelling(handler);
    } else {
      tmp = new InvokeOnCompletion(handler);
    }
    return this.o1f(invokeImmediately, tmp);
  };
  protoOf(JobSupport).o1f = function (invokeImmediately, node) {
    node.p1k_1 = this;
    var tmp$ret$0;
    $l$block_1: {
      // Inline function 'kotlinx.coroutines.JobSupport.tryPutNodeIntoList' call
      // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
      while (true) {
        var state = this.d1f();
        if (state instanceof Empty) {
          if (state.c1n_1) {
            if (this.d1e_1.atomicfu$compareAndSet(state, node)) {
              tmp$ret$0 = true;
              break $l$block_1;
            }
          } else {
            JobSupport$promoteEmptyToNodeList(this, state);
          }
        } else {
          if (!(state == null) && isInterface(state, Incomplete)) {
            var list = state.r1k();
            if (list == null) {
              JobSupport$promoteSingleToNodeList(this, state instanceof JobNode ? state : THROW_CCE());
            } else {
              var tmp;
              if (node.l1k()) {
                var tmp0_safe_receiver = state instanceof JobSupport$Finishing ? state : null;
                var rootCause = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.g1n();
                var tmp_0;
                if (rootCause == null) {
                  tmp_0 = list.v1k(node, 5);
                } else {
                  if (invokeImmediately) {
                    node.e1i(rootCause);
                  }
                  return NonDisposableHandle$instance;
                }
                tmp = tmp_0;
              } else {
                tmp = list.v1k(node, 1);
              }
              if (tmp) {
                tmp$ret$0 = true;
                break $l$block_1;
              }
            }
          } else {
            tmp$ret$0 = false;
            break $l$block_1;
          }
        }
      }
    }
    var added = tmp$ret$0;
    if (added)
      return node;
    else if (invokeImmediately) {
      var tmp_1 = this.d1f();
      var tmp0_safe_receiver_0 = tmp_1 instanceof CompletedExceptionally ? tmp_1 : null;
      node.e1i(tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.p1e_1);
    }
    return NonDisposableHandle$instance;
  };
  protoOf(JobSupport).p1f = function ($completion) {
    if (!JobSupport$joinInternal(this)) {
      // Inline function 'kotlin.js.getCoroutineContext' call
      var tmp$ret$0 = $completion.y8();
      ensureActive(tmp$ret$0);
      return Unit$instance;
    }
    return JobSupport$joinSuspend(this, $completion);
  };
  protoOf(JobSupport).q1f = function (node) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = this.d1f();
      if (state instanceof JobNode) {
        if (!(state === node))
          return Unit$instance;
        if (this.d1e_1.atomicfu$compareAndSet(state, get_EMPTY_ACTIVE()))
          return Unit$instance;
      } else {
        if (!(state == null) && isInterface(state, Incomplete)) {
          if (!(state.r1k() == null)) {
            node.w1k();
          }
          return Unit$instance;
        } else {
          return Unit$instance;
        }
      }
    }
  };
  protoOf(JobSupport).r1f = function () {
    return false;
  };
  protoOf(JobSupport).s1f = function (cause) {
    var tmp;
    if (cause == null) {
      // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
      tmp = new JobCancellationException(null == null ? this.n1e() : null, null, this);
    } else {
      tmp = cause;
    }
    this.u1f(tmp);
  };
  protoOf(JobSupport).n1e = function () {
    return 'Job was cancelled';
  };
  protoOf(JobSupport).u1f = function (cause) {
    this.y1f(cause);
  };
  protoOf(JobSupport).v1f = function (parentJob) {
    this.y1f(parentJob);
  };
  protoOf(JobSupport).w1f = function (cause) {
    if (cause instanceof CancellationException)
      return true;
    return this.y1f(cause) && this.e1g();
  };
  protoOf(JobSupport).x1f = function (cause) {
    return this.y1f(cause);
  };
  protoOf(JobSupport).y1f = function (cause) {
    var finalState = get_COMPLETING_ALREADY();
    if (this.r1f()) {
      finalState = JobSupport$cancelMakeCompleting(this, cause);
      if (finalState === get_COMPLETING_WAITING_CHILDREN())
        return true;
    }
    if (finalState === get_COMPLETING_ALREADY()) {
      finalState = JobSupport$makeCancelling(this, cause);
    }
    var tmp;
    if (finalState === get_COMPLETING_ALREADY()) {
      tmp = true;
    } else if (finalState === get_COMPLETING_WAITING_CHILDREN()) {
      tmp = true;
    } else if (finalState === get_TOO_LATE_TO_CANCEL()) {
      tmp = false;
    } else {
      this.u1e(finalState);
      tmp = true;
    }
    return tmp;
  };
  protoOf(JobSupport).z1f = function () {
    var state = this.d1f();
    var tmp;
    if (state instanceof JobSupport$Finishing) {
      tmp = state.g1n();
    } else {
      if (state instanceof CompletedExceptionally) {
        tmp = state.p1e_1;
      } else {
        if (!(state == null) && isInterface(state, Incomplete)) {
          // Inline function 'kotlin.error' call
          var message = 'Cannot be cancelling child in this state: ' + toString(state);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        } else {
          tmp = null;
        }
      }
    }
    var rootCause = tmp;
    var tmp1_elvis_lhs = rootCause instanceof CancellationException ? rootCause : null;
    return tmp1_elvis_lhs == null ? new JobCancellationException('Parent job is ' + JobSupport$stateString(this, state), rootCause, this) : tmp1_elvis_lhs;
  };
  protoOf(JobSupport).a1g = function (proposedUpdate) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var tmp0 = this.d1f();
      $l$block: {
        var finalState = JobSupport$tryMakeCompleting(this, tmp0, proposedUpdate);
        if (finalState === get_COMPLETING_ALREADY())
          return false;
        else if (finalState === get_COMPLETING_WAITING_CHILDREN())
          return true;
        else if (finalState === get_COMPLETING_RETRY()) {
          break $l$block;
        } else {
          this.u1e(finalState);
          return true;
        }
      }
    }
  };
  protoOf(JobSupport).s1e = function (proposedUpdate) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var tmp0 = this.d1f();
      $l$block: {
        var finalState = JobSupport$tryMakeCompleting(this, tmp0, proposedUpdate);
        if (finalState === get_COMPLETING_ALREADY())
          throw IllegalStateException$IllegalStateException_init_$Create$_0('Job ' + this.toString() + ' is already complete or completing, ' + ('but is being completed with ' + toString_0(proposedUpdate)), JobSupport$_get_exceptionOrNull__ik0h1i(this, proposedUpdate));
        else if (finalState === get_COMPLETING_RETRY()) {
          break $l$block;
        } else
          return finalState;
      }
    }
  };
  protoOf(JobSupport).b1g = function (child) {
    // Inline function 'kotlin.also' call
    var this_0 = new ChildHandleNode(child);
    this_0.p1k_1 = this;
    var node = this_0;
    var tmp$ret$2;
    $l$block_1: {
      // Inline function 'kotlinx.coroutines.JobSupport.tryPutNodeIntoList' call
      // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
      while (true) {
        var state = this.d1f();
        if (state instanceof Empty) {
          if (state.c1n_1) {
            if (this.d1e_1.atomicfu$compareAndSet(state, node)) {
              tmp$ret$2 = true;
              break $l$block_1;
            }
          } else {
            JobSupport$promoteEmptyToNodeList(this, state);
          }
        } else {
          if (!(state == null) && isInterface(state, Incomplete)) {
            var list = state.r1k();
            if (list == null) {
              JobSupport$promoteSingleToNodeList(this, state instanceof JobNode ? state : THROW_CCE());
            } else {
              var addedBeforeCancellation = list.v1k(node, 7);
              var tmp;
              if (addedBeforeCancellation) {
                tmp = true;
              } else {
                var addedBeforeCompletion = list.v1k(node, 3);
                var latestState = this.d1f();
                var tmp_0;
                if (latestState instanceof JobSupport$Finishing) {
                  tmp_0 = latestState.g1n();
                } else {
                  // Inline function 'kotlinx.coroutines.assert' call
                  var tmp0_safe_receiver = latestState instanceof CompletedExceptionally ? latestState : null;
                  tmp_0 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p1e_1;
                }
                var rootCause = tmp_0;
                node.e1i(rootCause);
                var tmp_1;
                if (addedBeforeCompletion) {
                  // Inline function 'kotlinx.coroutines.assert' call
                  tmp_1 = true;
                } else {
                  return NonDisposableHandle$instance;
                }
                tmp = tmp_1;
              }
              if (tmp) {
                tmp$ret$2 = true;
                break $l$block_1;
              }
            }
          } else {
            tmp$ret$2 = false;
            break $l$block_1;
          }
        }
      }
    }
    var added = tmp$ret$2;
    if (added)
      return node;
    var tmp_2 = this.d1f();
    var tmp0_safe_receiver_0 = tmp_2 instanceof CompletedExceptionally ? tmp_2 : null;
    node.e1i(tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.p1e_1);
    return NonDisposableHandle$instance;
  };
  protoOf(JobSupport).v1e = function (exception) {
    throw exception;
  };
  protoOf(JobSupport).c1g = function (cause) {
  };
  protoOf(JobSupport).d1g = function () {
    return false;
  };
  protoOf(JobSupport).e1g = function () {
    return true;
  };
  protoOf(JobSupport).f1g = function (exception) {
    return false;
  };
  protoOf(JobSupport).o1e = function (state) {
  };
  protoOf(JobSupport).u1e = function (state) {
  };
  protoOf(JobSupport).toString = function () {
    return this.g1g() + '@' + get_hexAddress(this);
  };
  protoOf(JobSupport).g1g = function () {
    return this.w1e() + '{' + JobSupport$stateString(this, this.d1f()) + '}';
  };
  protoOf(JobSupport).w1e = function () {
    return get_classSimpleName(this);
  };
  protoOf(JobSupport).h1g = function ($completion) {
    $l$loop: while (true) {
      var state = this.d1f();
      if (!(!(state == null) && isInterface(state, Incomplete))) {
        if (state instanceof CompletedExceptionally) {
          // Inline function 'kotlinx.coroutines.internal.recoverAndThrow' call
          throw state.p1e_1;
        }
        return unboxState(state);
      }
      if (JobSupport$startInternal(this, state) >= 0)
        break $l$loop;
    }
    return JobSupport$awaitSuspend(this, $completion);
  };
  var JobImpl$static_init_state;
  function JobImpl$static_init() {
    var state = JobImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JobImpl);
    }
    JobImpl$static_init_state = 0;
    try {
      JobSupport$static_init();
    } catch ($p) {
      var reason = $p;
      JobImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function handlesExceptionF($this) {
    var tmp = $this.c1f();
    var tmp0_safe_receiver = tmp instanceof ChildHandleNode ? tmp : null;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.q1k();
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var parentJob = tmp_0;
    while (true) {
      if (parentJob.e1g())
        return true;
      var tmp_1 = parentJob.c1f();
      var tmp2_safe_receiver = tmp_1 instanceof ChildHandleNode ? tmp_1 : null;
      var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.q1k();
      var tmp_2;
      if (tmp3_elvis_lhs == null) {
        return false;
      } else {
        tmp_2 = tmp3_elvis_lhs;
      }
      parentJob = tmp_2;
    }
  }
  function JobImpl(parent) {
    JobImpl$static_init();
    JobSupport.call(this, true);
    this.f1e(parent);
    this.f1o_1 = handlesExceptionF(this);
  }
  protoOf(JobImpl).r1f = function () {
    return true;
  };
  protoOf(JobImpl).e1g = function () {
    return this.f1o_1;
  };
  protoOf(JobImpl).l1l = function () {
    return this.a1g(Unit$instance);
  };
  protoOf(JobImpl).k1l = function (exception) {
    return this.a1g(new CompletedExceptionally(exception));
  };
  function Empty(isActive) {
    this.c1n_1 = isActive;
  }
  protoOf(Empty).k1e = function () {
    return this.c1n_1;
  };
  protoOf(Empty).r1k = function () {
    return null;
  };
  protoOf(Empty).toString = function () {
    return 'Empty{' + (this.c1n_1 ? 'Active' : 'New') + '}';
  };
  function Incomplete() {
  }
  function NodeList() {
    LockFreeLinkedListHead.call(this);
  }
  protoOf(NodeList).k1e = function () {
    return true;
  };
  protoOf(NodeList).r1k = function () {
    return this;
  };
  protoOf(NodeList).j1o = function (state) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    this_0.q('List{');
    this_0.q(state);
    this_0.q('}[');
    var first = true;
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListHead.forEach' call
    var cur = this.s1k_1;
    while (!equals(cur, this)) {
      var node = cur;
      if (node instanceof JobNode) {
        if (first) {
          first = false;
        } else
          this_0.q(', ');
        this_0.w(node);
      }
      cur = cur.s1k_1;
    }
    this_0.q(']');
    return this_0.toString();
  };
  protoOf(NodeList).toString = function () {
    return get_DEBUG() ? this.j1o('Active') : protoOf(LockFreeLinkedListHead).toString.call(this);
  };
  function IncompleteStateBox(state) {
    this.t1m_1 = state;
  }
  function boxIncomplete(_this__u8e3s4) {
    _init_properties_JobSupport_kt__68f172();
    var tmp;
    if (!(_this__u8e3s4 == null) && isInterface(_this__u8e3s4, Incomplete)) {
      tmp = new IncompleteStateBox(_this__u8e3s4);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function InactiveNodeList(list) {
    this.b1n_1 = list;
  }
  protoOf(InactiveNodeList).r1k = function () {
    return this.b1n_1;
  };
  protoOf(InactiveNodeList).k1e = function () {
    return false;
  };
  protoOf(InactiveNodeList).toString = function () {
    return get_DEBUG() ? this.b1n_1.j1o('New') : anyToString(this);
  };
  function InvokeOnCompletion(handler) {
    JobNode.call(this);
    this.o1o_1 = handler;
  }
  protoOf(InvokeOnCompletion).l1k = function () {
    return false;
  };
  protoOf(InvokeOnCompletion).e1i = function (cause) {
    return this.o1o_1(cause);
  };
  function InvokeOnCancelling(handler) {
    JobNode.call(this);
    this.t1o_1 = handler;
    this.u1o_1 = atomic$boolean$1(false);
  }
  protoOf(InvokeOnCancelling).l1k = function () {
    return true;
  };
  protoOf(InvokeOnCancelling).e1i = function (cause) {
    if (this.u1o_1.atomicfu$compareAndSet(false, true))
      this.t1o_1(cause);
  };
  function ResumeOnCompletion(continuation) {
    JobNode.call(this);
    this.z1o_1 = continuation;
  }
  protoOf(ResumeOnCompletion).l1k = function () {
    return false;
  };
  protoOf(ResumeOnCompletion).e1i = function (cause) {
    // Inline function 'kotlin.coroutines.resume' call
    var this_0 = this.z1o_1;
    // Inline function 'kotlin.Result$Companion.success' call
    var tmp$ret$1 = Result$__init__impl__6qmjmw(Unit$instance);
    this_0.d9(tmp$ret$1);
    return Unit$instance;
  };
  function ChildHandleNode(childJob) {
    JobNode.call(this);
    this.m1n_1 = childJob;
  }
  protoOf(ChildHandleNode).l1k = function () {
    return true;
  };
  protoOf(ChildHandleNode).e1i = function (cause) {
    return this.m1n_1.v1f(this.q1k());
  };
  protoOf(ChildHandleNode).w1f = function (cause) {
    return this.q1k().w1f(cause);
  };
  function ResumeAwaitOnCompletion(continuation) {
    JobNode.call(this);
    this.e1p_1 = continuation;
  }
  protoOf(ResumeAwaitOnCompletion).l1k = function () {
    return false;
  };
  protoOf(ResumeAwaitOnCompletion).e1i = function (cause) {
    var state = this.q1k().d1f();
    // Inline function 'kotlinx.coroutines.assert' call
    if (state instanceof CompletedExceptionally) {
      var tmp0 = this.e1p_1;
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = state.p1e_1;
      var tmp$ret$2 = Result$__init__impl__6qmjmw(createFailure(exception));
      tmp0.d9(tmp$ret$2);
    } else {
      var tmp0_0 = this.e1p_1;
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var value = unboxState(state);
      var tmp$ret$4 = Result$__init__impl__6qmjmw(value);
      tmp0_0.d9(tmp$ret$4);
    }
  };
  var properties_initialized_JobSupport_kt_5iq8a4;
  function _init_properties_JobSupport_kt__68f172() {
    var state = properties_initialized_JobSupport_kt_5iq8a4;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JobSupport_kt_5iq8a4 = 0;
    try {
      COMPLETING_ALREADY = new Symbol('COMPLETING_ALREADY');
      COMPLETING_WAITING_CHILDREN = new Symbol('COMPLETING_WAITING_CHILDREN');
      COMPLETING_RETRY = new Symbol('COMPLETING_RETRY');
      TOO_LATE_TO_CANCEL = new Symbol('TOO_LATE_TO_CANCEL');
      SEALED = new Symbol('SEALED');
      EMPTY_NEW = new Empty(false);
      EMPTY_ACTIVE = new Empty(true);
    } catch ($p) {
      var reason = $p;
      properties_initialized_JobSupport_kt_5iq8a4 = 2;
      staticInitializationFailure(reason);
    }
  }
  function JobNode$invoke$ref(p0) {
    return constructCallableReference(function (p0_0) {
      p0.e1i(p0_0);
      return Unit$instance;
    }, 1, 0, 9, 'invoke', [p0]);
  }
  var MainCoroutineDispatcher$static_init_state;
  function MainCoroutineDispatcher$static_init() {
    var state = MainCoroutineDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(MainCoroutineDispatcher);
    }
    MainCoroutineDispatcher$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      MainCoroutineDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function MainCoroutineDispatcher() {
    MainCoroutineDispatcher$static_init();
    CoroutineDispatcher.call(this);
  }
  protoOf(MainCoroutineDispatcher).toString = function () {
    var tmp0_elvis_lhs = this.h1p();
    return tmp0_elvis_lhs == null ? get_classSimpleName(this) + '@' + get_hexAddress(this) : tmp0_elvis_lhs;
  };
  protoOf(MainCoroutineDispatcher).h1p = function () {
    var main = Dispatchers$getInstance().m1p();
    if (this === main)
      return 'Dispatchers.Main';
    var tmp;
    try {
      tmp = main.g1p();
    } catch ($p) {
      var tmp_0;
      if ($p instanceof UnsupportedOperationException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    var immediate = tmp;
    if (this === immediate)
      return 'Dispatchers.Main.immediate';
    return null;
  };
  function SupervisorJob(parent) {
    parent = parent === VOID ? null : parent;
    return new SupervisorJobImpl(parent);
  }
  var SupervisorJobImpl$static_init_state;
  function SupervisorJobImpl$static_init() {
    var state = SupervisorJobImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SupervisorJobImpl);
    }
    SupervisorJobImpl$static_init_state = 0;
    try {
      JobImpl$static_init();
    } catch ($p) {
      var reason = $p;
      SupervisorJobImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function SupervisorJobImpl(parent) {
    SupervisorJobImpl$static_init();
    JobImpl.call(this, parent);
  }
  protoOf(SupervisorJobImpl).w1f = function (cause) {
    return false;
  };
  function withTimeoutOrNull(timeMillis, block, $completion) {
    return (new $withTimeoutOrNullCOROUTINE$(timeMillis, block, $completion)).a9();
  }
  function TimeoutCancellationException(message, coroutine) {
    CancellationException$CancellationException_init_$Init$(message, this);
    captureStack(this, TimeoutCancellationException);
    this.b1q_1 = coroutine;
  }
  protoOf(TimeoutCancellationException).u1l = function () {
    var tmp0_elvis_lhs = this.message;
    // Inline function 'kotlin.also' call
    var this_0 = new TimeoutCancellationException(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, this.b1q_1);
    initCause(this_0, this);
    return this_0;
  };
  var TimeoutCoroutine$static_init_state;
  function TimeoutCoroutine$static_init() {
    var state = TimeoutCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TimeoutCoroutine);
    }
    TimeoutCoroutine$static_init_state = 0;
    try {
      ScopeCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      TimeoutCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function TimeoutCoroutine(time, uCont) {
    TimeoutCoroutine$static_init();
    ScopeCoroutine.call(this, uCont.y8(), uCont);
    this.g1q_1 = time;
  }
  protoOf(TimeoutCoroutine).d1k = function () {
    var delay = get_delay(this.i1e_1);
    var tmp0_safe_receiver = this.i1e_1.f9(CoroutineName$Key$instance);
    var name = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.t1l_1;
    this.x1f(TimeoutCancellationException_0(this.g1q_1, delay, this, name));
  };
  protoOf(TimeoutCoroutine).w1e = function () {
    return protoOf(ScopeCoroutine).w1e.call(this) + '(timeMillis=' + this.g1q_1.toString() + ')';
  };
  function setupTimeout(coroutine, block) {
    var cont = coroutine.z1g_1;
    var context = cont.y8();
    disposeOnCompletion(coroutine, get_delay(context).w1l(coroutine.g1q_1, coroutine, coroutine.i1e_1));
    return startUndispatchedOrReturnIgnoreTimeout(coroutine, coroutine, block);
  }
  function TimeoutCancellationException_0(time, delay, coroutine, coroutineName) {
    var tmp0_safe_receiver = isInterface(delay, DelayWithTimeoutDiagnostics) ? delay : null;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.time.Duration$Companion.milliseconds' call
      Duration$Companion$getInstance();
      var tmp$ret$0 = toDuration(time, DurationUnit$MILLISECONDS$getInstance());
      tmp = tmp0_safe_receiver.x1l(tmp$ret$0);
    }
    var tmp1_elvis_lhs = tmp;
    var baseMessage = tmp1_elvis_lhs == null ? 'Timed out waiting for ' + time.toString() + ' ms' : tmp1_elvis_lhs;
    var tmp_0;
    if (!(coroutineName == null)) {
      // Inline function 'kotlin.text.replaceFirstChar' call
      var tmp_1;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(baseMessage) > 0) {
        // Inline function 'kotlin.text.lowercaseChar' call
        // Inline function 'kotlin.text.lowercase' call
        var this_0 = charCodeAt(baseMessage, 0);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        var tmp$ret$5 = toString_1(this_0).toLowerCase();
        var tmp0 = charCodeAt(tmp$ret$5, 0);
        // Inline function 'kotlin.text.plus' call
        var other = substring(baseMessage, 1);
        tmp_1 = toString_1(tmp0) + other;
      } else {
        tmp_1 = baseMessage;
      }
      tmp_0 = 'Coroutine "' + coroutineName + '" ' + tmp_1;
    } else {
      tmp_0 = baseMessage;
    }
    var message = tmp_0;
    return new TimeoutCancellationException(message, coroutine);
  }
  function $withTimeoutOrNullCOROUTINE$(timeMillis, block, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y1p_1 = timeMillis;
    this.z1p_1 = block;
  }
  protoOf($withTimeoutOrNullCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            if (compare(this.y1p_1, new Long(0, 0)) <= 0)
              return null;
            this.a1q_1 = {_v: null};
            this.t8_1 = 2;
            this.s8_1 = 1;
            var timeoutCoroutine = new TimeoutCoroutine(this.y1p_1, this);
            this.a1q_1._v = timeoutCoroutine;
            suspendResult = returnIfSuspended(setupTimeout(timeoutCoroutine, this.z1p_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            this.t8_1 = 3;
            if (this.v8_1 instanceof TimeoutCancellationException) {
              var e = this.v8_1;
              if (e.b1q_1 === this.a1q_1._v) {
                return null;
              }
              throw e;
            } else {
              throw this.v8_1;
            }

          case 3:
            throw this.v8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.t8_1 === 3) {
          throw e_0;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e_0;
        }
      }
     while (true);
  };
  var Unconfined$static_init_state;
  function Unconfined$static_init() {
    var state = Unconfined$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Unconfined);
    }
    Unconfined$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      Unconfined$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Unconfined$instance;
  function Unconfined$getInstance() {
    Unconfined$static_init();
    if (Unconfined$instance == null)
      new Unconfined();
    return Unconfined$instance;
  }
  function Unconfined() {
    Unconfined$instance = this;
    Unconfined$static_init();
    CoroutineDispatcher.call(this);
  }
  protoOf(Unconfined).n1l = function (context) {
    return false;
  };
  protoOf(Unconfined).o1l = function (context, block) {
    var yieldContext = context.f9(YieldContext$Key$instance);
    if (!(yieldContext == null)) {
      yieldContext.j1q_1 = true;
      return Unit$instance;
    }
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$('Dispatchers.Unconfined.dispatch function can only be used by the yield function. If you wrap Unconfined dispatcher in your code, make sure you properly delegate isDispatchNeeded and dispatch calls.');
  };
  protoOf(Unconfined).toString = function () {
    return 'Dispatchers.Unconfined';
  };
  var YieldContext$Key$instance;
  function YieldContext$Key() {
  }
  function Waiter() {
  }
  var BufferOverflow$static_init_state;
  function BufferOverflow$static_init() {
    var state = BufferOverflow$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(BufferOverflow);
    }
    BufferOverflow$static_init_state = 0;
    try {
      BufferOverflow$SUSPEND$instance = new BufferOverflow('SUSPEND', 0);
      BufferOverflow$DROP_OLDEST$instance = new BufferOverflow('DROP_OLDEST', 1);
      BufferOverflow$DROP_LATEST$instance = new BufferOverflow('DROP_LATEST', 2);
    } catch ($p) {
      var reason = $p;
      BufferOverflow$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var BufferOverflow$SUSPEND$instance;
  var BufferOverflow$DROP_OLDEST$instance;
  var BufferOverflow$DROP_LATEST$instance;
  function BufferOverflow$SUSPEND$getInstance() {
    BufferOverflow$static_init();
    return BufferOverflow$SUSPEND$instance;
  }
  function BufferOverflow$DROP_OLDEST$getInstance() {
    BufferOverflow$static_init();
    return BufferOverflow$DROP_OLDEST$instance;
  }
  function BufferOverflow$DROP_LATEST$getInstance() {
    BufferOverflow$static_init();
    return BufferOverflow$DROP_LATEST$instance;
  }
  function BufferOverflow(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function get_NULL_SEGMENT() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return NULL_SEGMENT;
  }
  var NULL_SEGMENT;
  function get_SEGMENT_SIZE() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return SEGMENT_SIZE;
  }
  var SEGMENT_SIZE;
  function get_EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS;
  }
  var EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS;
  function get_BUFFERED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return BUFFERED;
  }
  var BUFFERED;
  function get_IN_BUFFER() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return IN_BUFFER;
  }
  var IN_BUFFER;
  function get_RESUMING_BY_RCV() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return RESUMING_BY_RCV;
  }
  var RESUMING_BY_RCV;
  function get_RESUMING_BY_EB() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return RESUMING_BY_EB;
  }
  var RESUMING_BY_EB;
  function get_POISONED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return POISONED;
  }
  var POISONED;
  function get_DONE_RCV() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return DONE_RCV;
  }
  var DONE_RCV;
  function get_INTERRUPTED_SEND() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return INTERRUPTED_SEND;
  }
  var INTERRUPTED_SEND;
  function get_INTERRUPTED_RCV() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return INTERRUPTED_RCV;
  }
  var INTERRUPTED_RCV;
  function get_CHANNEL_CLOSED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return CHANNEL_CLOSED;
  }
  var CHANNEL_CLOSED;
  function get_SUSPEND() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return SUSPEND;
  }
  var SUSPEND;
  function get_SUSPEND_NO_WAITER() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return SUSPEND_NO_WAITER;
  }
  var SUSPEND_NO_WAITER;
  function get_FAILED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return FAILED;
  }
  var FAILED;
  function get_NO_RECEIVE_RESULT() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return NO_RECEIVE_RESULT;
  }
  var NO_RECEIVE_RESULT;
  function get_CLOSE_HANDLER_CLOSED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return CLOSE_HANDLER_CLOSED;
  }
  var CLOSE_HANDLER_CLOSED;
  function get_CLOSE_HANDLER_INVOKED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return CLOSE_HANDLER_INVOKED;
  }
  var CLOSE_HANDLER_INVOKED;
  function get_NO_CLOSE_CAUSE() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return NO_CLOSE_CAUSE;
  }
  var NO_CLOSE_CAUSE;
  function ChannelSegment$setElementLazy($this, index, value) {
    // Inline function 'kotlinx.atomicfu.AtomicRef.lazySet' call
    $this.p1q_1.atomicfu$get(imul(index, 2)).kotlinx$atomicfu$value = value;
  }
  function ChannelSegment(id, prev, channel, pointers) {
    Segment.call(this, id, prev, pointers);
    this.o1q_1 = channel;
    this.p1q_1 = atomicfu$AtomicRefArray$ofNulls(imul(get_SEGMENT_SIZE(), 2));
  }
  protoOf(ChannelSegment).q1q = function () {
    return ensureNotNull(this.o1q_1);
  };
  protoOf(ChannelSegment).r1q = function () {
    return get_SEGMENT_SIZE();
  };
  protoOf(ChannelSegment).s1q = function (index, element) {
    ChannelSegment$setElementLazy(this, index, element);
  };
  protoOf(ChannelSegment).t1q = function (index) {
    return this.p1q_1.atomicfu$get(imul(index, 2)).kotlinx$atomicfu$value;
  };
  protoOf(ChannelSegment).u1q = function (index) {
    // Inline function 'kotlin.also' call
    var this_0 = this.t1q(index);
    this.v1q(index);
    return this_0;
  };
  protoOf(ChannelSegment).v1q = function (index) {
    ChannelSegment$setElementLazy(this, index, null);
  };
  protoOf(ChannelSegment).w1q = function (index) {
    return this.p1q_1.atomicfu$get(imul(index, 2) + 1 | 0).kotlinx$atomicfu$value;
  };
  protoOf(ChannelSegment).x1q = function (index, value) {
    this.p1q_1.atomicfu$get(imul(index, 2) + 1 | 0).kotlinx$atomicfu$value = value;
  };
  protoOf(ChannelSegment).y1q = function (index, from, to) {
    return this.p1q_1.atomicfu$get(imul(index, 2) + 1 | 0).atomicfu$compareAndSet(from, to);
  };
  protoOf(ChannelSegment).z1q = function (index, update) {
    return this.p1q_1.atomicfu$get(imul(index, 2) + 1 | 0).atomicfu$getAndSet(update);
  };
  protoOf(ChannelSegment).w1i = function (index, cause, context) {
    var isSender = index >= get_SEGMENT_SIZE();
    var index_0 = isSender ? index - get_SEGMENT_SIZE() | 0 : index;
    var element = this.t1q(index_0);
    $l$loop: while (true) {
      var cur = this.w1q(index_0);
      var tmp;
      if (!(cur == null) && isInterface(cur, Waiter)) {
        tmp = true;
      } else {
        tmp = cur instanceof WaiterEB;
      }
      if (tmp) {
        var update = isSender ? get_INTERRUPTED_SEND() : get_INTERRUPTED_RCV();
        if (this.y1q(index_0, cur, update)) {
          this.v1q(index_0);
          this.m1r(index_0, !isSender);
          if (isSender) {
            var tmp0_safe_receiver = this.q1q().b1r_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              callUndeliveredElement(tmp0_safe_receiver, element, context);
            }
          }
          return Unit$instance;
        }
      } else {
        if (cur === get_INTERRUPTED_SEND() || cur === get_INTERRUPTED_RCV()) {
          this.v1q(index_0);
          if (isSender) {
            var tmp1_safe_receiver = this.q1q().b1r_1;
            if (tmp1_safe_receiver == null)
              null;
            else {
              callUndeliveredElement(tmp1_safe_receiver, element, context);
            }
          }
          return Unit$instance;
        } else {
          if (cur === get_RESUMING_BY_EB() || cur === get_RESUMING_BY_RCV())
            continue $l$loop;
          else {
            if (cur === get_DONE_RCV() || cur === get_BUFFERED())
              return Unit$instance;
            else {
              if (cur === get_CHANNEL_CLOSED())
                return Unit$instance;
              else {
                // Inline function 'kotlin.error' call
                var message = 'unexpected state: ' + toString_0(cur);
                throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              }
            }
          }
        }
      }
    }
  };
  protoOf(ChannelSegment).m1r = function (index, receiver) {
    if (receiver) {
      var tmp = this.q1q();
      var tmp0 = this.u1i_1;
      // Inline function 'kotlin.Long.times' call
      var other = get_SEGMENT_SIZE();
      // Inline function 'kotlin.Long.plus' call
      var this_0 = multiply(tmp0, fromInt(other));
      var tmp$ret$1 = add(this_0, fromInt(index));
      tmp.n1r(tmp$ret$1);
    }
    this.o1r();
  };
  function BufferedChannel$BufferedChannelIterator$onClosedHasNext($this) {
    $this.a1s_1 = get_CHANNEL_CLOSED();
    var tmp0_elvis_lhs = $this.c1s_1.d1s();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var cause = tmp;
    throw recoverStackTrace_0(cause);
  }
  function BufferedChannel$BufferedChannelIterator$hasNextOnNoWaiterSuspend($this, segment, index, r, $completion) {
    var cancellable = getOrCreateCancellableContinuation(intercepted($completion));
    try {
      $this.b1s_1 = cancellable;
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImplOnNoWaiter' call
      var this_0 = $this.c1s_1;
      var updCellResult = BufferedChannel$updateCellReceive(this_0, segment, index, r, $this);
      if (updCellResult === get_SUSPEND()) {
        BufferedChannel$prepareReceiverForSuspension(this_0, $this, segment, index);
      } else if (updCellResult === get_FAILED()) {
        if (compare(r, this_0.e1s()) < 0) {
          segment.y1r();
        }
        $l$block_0: {
          // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImpl' call
          var segment_0 = this_0.h1r_1.kotlinx$atomicfu$value;
          $l$loop_0: while (true) {
            if (this_0.f1s()) {
              BufferedChannel$BufferedChannelIterator$onClosedHasNextNoWaiterSuspend($this);
              break $l$block_0;
            }
            var r_0 = this_0.d1r_1.atomicfu$getAndIncrement$long();
            // Inline function 'kotlin.Long.div' call
            var other = get_SEGMENT_SIZE();
            var id = divide(r_0, fromInt(other));
            // Inline function 'kotlin.Long.rem' call
            var other_0 = get_SEGMENT_SIZE();
            var tmp$ret$6 = modulo(r_0, fromInt(other_0));
            var i = convertToInt(tmp$ret$6);
            if (!equalsLong(segment_0.u1i_1, id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this_0, id, segment_0);
              var tmp;
              if (tmp0_elvis_lhs == null) {
                continue $l$loop_0;
              } else {
                tmp = tmp0_elvis_lhs;
              }
              segment_0 = tmp;
            }
            var updCellResult_0 = BufferedChannel$updateCellReceive(this_0, segment_0, i, r_0, $this);
            if (updCellResult_0 === get_SUSPEND()) {
              var tmp1_safe_receiver = !($this == null) && isInterface($this, Waiter) ? $this : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension(this_0, tmp1_safe_receiver, segment_0, i);
              }
            } else if (updCellResult_0 === get_FAILED()) {
              if (compare(r_0, this_0.e1s()) < 0) {
                segment_0.y1r();
              }
              continue $l$loop_0;
            } else if (updCellResult_0 === get_SUSPEND_NO_WAITER()) {
              // Inline function 'kotlin.error' call
              var message = 'unexpected';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              segment_0.y1r();
              $this.a1s_1 = updCellResult_0;
              $this.b1s_1 = null;
              var tmp0_safe_receiver = $this.c1s_1.b1r_1;
              cancellable.u1j(true, tmp0_safe_receiver == null ? null : BufferedChannel$bindCancellationFun($this.c1s_1, tmp0_safe_receiver, updCellResult_0));
            }
            break $l$block_0;
          }
        }
      } else {
        segment.y1r();
        $this.a1s_1 = updCellResult;
        $this.b1s_1 = null;
        var tmp0_safe_receiver_0 = $this.c1s_1.b1r_1;
        cancellable.u1j(true, tmp0_safe_receiver_0 == null ? null : BufferedChannel$bindCancellationFun($this.c1s_1, tmp0_safe_receiver_0, updCellResult));
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        cancellable.q1j();
        throw e;
      } else {
        throw $p;
      }
    }
    return cancellable.o1g();
  }
  function BufferedChannel$BufferedChannelIterator$onClosedHasNextNoWaiterSuspend($this) {
    var cont = ensureNotNull($this.b1s_1);
    $this.b1s_1 = null;
    $this.a1s_1 = get_CHANNEL_CLOSED();
    var cause = $this.c1s_1.d1s();
    if (cause == null) {
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(false);
      cont.d9(tmp$ret$1);
    } else {
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = recoverStackTrace(cause, cont);
      var tmp$ret$3 = Result$__init__impl__6qmjmw(createFailure(exception));
      cont.d9(tmp$ret$3);
    }
  }
  function BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.o1s_1 = _this__u8e3s4;
  }
  protoOf(BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 8;
            if (!(this.o1s_1.a1s_1 === get_NO_RECEIVE_RESULT()) && !(this.o1s_1.a1s_1 === get_CHANNEL_CLOSED())) {
              this.p1s_1 = true;
              this.s8_1 = 11;
              continue $sm;
            } else {
              this.z1s_1 = this.o1s_1.c1s_1;
              this.y1s_1 = null;
              this.s8_1 = 1;
              continue $sm;
            }

          case 1:
            this.v1s_1 = this.z1s_1;
            this.w1s_1 = this.y1s_1;
            this.s1s_1 = this.v1s_1.h1r_1.kotlinx$atomicfu$value;
            this.s8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.s8_1 = 9;
              continue $sm;
            }

            if (this.v1s_1.f1s()) {
              this.q1s_1 = BufferedChannel$BufferedChannelIterator$onClosedHasNext(this.o1s_1);
              this.s8_1 = 10;
              continue $sm;
            } else {
              this.s8_1 = 3;
              continue $sm;
            }

          case 3:
            this.t1s_1 = this.v1s_1.d1r_1.atomicfu$getAndIncrement$long();
            var tmp0 = this.t1s_1;
            var other = get_SEGMENT_SIZE();
            var id = divide(tmp0, fromInt(other));
            var tmp0_0 = this.t1s_1;
            var other_0 = get_SEGMENT_SIZE();
            this.u1s_1 = convertToInt(modulo(tmp0_0, fromInt(other_0)));
            if (!equalsLong(this.s1s_1.u1i_1, id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this.v1s_1, id, this.s1s_1);
              if (tmp0_elvis_lhs == null) {
                this.s8_1 = 2;
                continue $sm;
              } else {
                this.x1s_1 = tmp0_elvis_lhs;
                this.s8_1 = 4;
                continue $sm;
              }
            } else {
              this.s8_1 = 5;
              continue $sm;
            }

          case 4:
            this.s1s_1 = this.x1s_1;
            this.s8_1 = 5;
            continue $sm;
          case 5:
            var updCellResult = BufferedChannel$updateCellReceive(this.v1s_1, this.s1s_1, this.u1s_1, this.t1s_1, this.w1s_1);
            if (updCellResult === get_SUSPEND()) {
              var tmp_0 = this.w1s_1;
              var tmp1_safe_receiver = !(tmp_0 == null) && isInterface(tmp_0, Waiter) ? tmp_0 : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension(this.v1s_1, tmp1_safe_receiver, this.s1s_1, this.u1s_1);
              }
              this.s1s_1;
              this.u1s_1;
              this.t1s_1;
              var message = 'unreachable';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              if (updCellResult === get_FAILED()) {
                if (compare(this.t1s_1, this.v1s_1.e1s()) < 0) {
                  this.s1s_1.y1r();
                }
                this.s8_1 = 2;
                continue $sm;
              } else {
                if (updCellResult === get_SUSPEND_NO_WAITER()) {
                  var tmp0_1 = this.s1s_1;
                  var tmp2 = this.u1s_1;
                  var r = this.t1s_1;
                  this.s8_1 = 6;
                  suspendResult = BufferedChannel$BufferedChannelIterator$hasNextOnNoWaiterSuspend(this.o1s_1, tmp0_1, tmp2, r, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.s1s_1.y1r();
                  this.o1s_1.a1s_1 = updCellResult;
                  this.r1s_1 = true;
                  this.s8_1 = 7;
                  continue $sm;
                }
              }
            }

          case 6:
            return suspendResult;
          case 7:
            this.q1s_1 = this.r1s_1;
            this.s8_1 = 10;
            continue $sm;
          case 8:
            throw this.v8_1;
          case 9:
            if (false) {
              this.s8_1 = 1;
              continue $sm;
            }

            this.s8_1 = 10;
            continue $sm;
          case 10:
            this.p1s_1 = this.q1s_1;
            this.s8_1 = 11;
            continue $sm;
          case 11:
            return this.p1s_1;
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
  function BufferedChannel$_get_bufferEndCounter__5q9ugm($this) {
    return $this.e1r_1.kotlinx$atomicfu$value;
  }
  function BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u($this) {
    // Inline function 'kotlin.let' call
    var it = BufferedChannel$_get_bufferEndCounter__5q9ugm($this);
    return equalsLong(it, new Long(0, 0)) || equalsLong(it, new Long(-1, 2147483647));
  }
  function BufferedChannel$onClosedSend($this, element, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.i1j();
    $l$block: {
      var tmp0_safe_receiver = $this.b1r_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp0_safe_receiver, element);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        addSuppressed(tmp1_safe_receiver, $this.a1t());
        // Inline function 'kotlinx.coroutines.resumeWithStackTrace' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception = recoverStackTrace(tmp1_safe_receiver, cancellable);
        var tmp$ret$5 = Result$__init__impl__6qmjmw(createFailure(exception));
        cancellable.d9(tmp$ret$5);
        break $l$block;
      }
      // Inline function 'kotlinx.coroutines.resumeWithStackTrace' call
      var exception_0 = $this.a1t();
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception_1 = recoverStackTrace(exception_0, cancellable);
      var tmp$ret$7 = Result$__init__impl__6qmjmw(createFailure(exception_1));
      cancellable.d9(tmp$ret$7);
    }
    return cancellable.o1g();
  }
  function BufferedChannel$sendOnNoWaiterSuspend($this, segment, index, element, s, $completion) {
    var cancellable = getOrCreateCancellableContinuation(intercepted($completion));
    try {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImplOnNoWaiter' call
      switch (BufferedChannel$updateCellSend($this, segment, index, element, s, cancellable, false)) {
        case 0:
          segment.y1r();
          // Inline function 'kotlin.coroutines.resume' call

          // Inline function 'kotlin.Result$Companion.success' call

          var tmp$ret$5 = Result$__init__impl__6qmjmw(Unit$instance);
          cancellable.d9(tmp$ret$5);
          break;
        case 1:
          // Inline function 'kotlin.coroutines.resume' call

          // Inline function 'kotlin.Result$Companion.success' call

          var tmp$ret$8 = Result$__init__impl__6qmjmw(Unit$instance);
          cancellable.d9(tmp$ret$8);
          break;
        case 2:
          BufferedChannel$prepareSenderForSuspension($this, cancellable, segment, index);
          break;
        case 4:
          if (compare(s, $this.b1t()) < 0) {
            segment.y1r();
          }

          BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
          break;
        case 5:
          segment.y1r();
          $l$block_5: {
            // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImpl' call
            var segment_0 = BufferedChannel$access$_get_sendSegment__wdza2u($this).kotlinx$atomicfu$value;
            $l$loop_0: while (true) {
              var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds($this).atomicfu$getAndIncrement$long();
              // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
              var s_0 = bitwiseAnd(sendersAndCloseStatusCur, new Long(-1, 268435455));
              var closed = BufferedChannel$access$_get_isClosedForSend0__v4n7ai($this, sendersAndCloseStatusCur);
              // Inline function 'kotlin.Long.div' call
              var other = get_SEGMENT_SIZE();
              var id = divide(s_0, fromInt(other));
              // Inline function 'kotlin.Long.rem' call
              var other_0 = get_SEGMENT_SIZE();
              var tmp$ret$13 = modulo(s_0, fromInt(other_0));
              var i = convertToInt(tmp$ret$13);
              if (!equalsLong(segment_0.u1i_1, id)) {
                var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend($this, id, segment_0);
                var tmp;
                if (tmp0_elvis_lhs == null) {
                  if (closed) {
                    BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
                    break $l$block_5;
                  } else {
                    continue $l$loop_0;
                  }
                } else {
                  tmp = tmp0_elvis_lhs;
                }
                segment_0 = tmp;
              }
              switch (BufferedChannel$access$updateCellSend($this, segment_0, i, element, s_0, cancellable, closed)) {
                case 0:
                  segment_0.y1r();
                  // Inline function 'kotlin.coroutines.resume' call

                  // Inline function 'kotlin.Result$Companion.success' call

                  var tmp$ret$17 = Result$__init__impl__6qmjmw(Unit$instance);
                  cancellable.d9(tmp$ret$17);
                  break $l$block_5;
                case 1:
                  // Inline function 'kotlin.coroutines.resume' call

                  // Inline function 'kotlin.Result$Companion.success' call

                  var tmp$ret$20 = Result$__init__impl__6qmjmw(Unit$instance);
                  cancellable.d9(tmp$ret$20);
                  break $l$block_5;
                case 2:
                  if (closed) {
                    segment_0.o1r();
                    BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
                    break $l$block_5;
                  }

                  var tmp2_safe_receiver = !(cancellable == null) && isInterface(cancellable, Waiter) ? cancellable : null;
                  if (tmp2_safe_receiver == null)
                    null;
                  else {
                    BufferedChannel$access$prepareSenderForSuspension($this, tmp2_safe_receiver, segment_0, i);
                  }

                  break $l$block_5;
                case 4:
                  if (compare(s_0, $this.b1t()) < 0) {
                    segment_0.y1r();
                  }

                  BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
                  break $l$block_5;
                case 5:
                  segment_0.y1r();
                  continue $l$loop_0;
                case 3:
                  // Inline function 'kotlin.error' call

                  var message = 'unexpected';
                  throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              }
            }
          }

          break;
        default:
          // Inline function 'kotlin.error' call

          var message_0 = 'unexpected';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        cancellable.q1j();
        throw e;
      } else {
        throw $p;
      }
    }
    return cancellable.o1g();
  }
  function BufferedChannel$prepareSenderForSuspension($this, $receiver, segment, index) {
    $receiver.w1j(segment, index + get_SEGMENT_SIZE() | 0);
  }
  function BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cont) {
    var tmp0_safe_receiver = $this.b1r_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      callUndeliveredElement(tmp0_safe_receiver, element, cont.y8());
    }
    // Inline function 'kotlin.coroutines.resumeWithException' call
    // Inline function 'kotlin.Result$Companion.failure' call
    var exception = recoverStackTrace($this.a1t(), cont);
    var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
    cont.d9(tmp$ret$1);
  }
  function BufferedChannel$SendBroadcast() {
  }
  function BufferedChannel$updateCellSend($this, segment, index, element, s, waiter, closed) {
    segment.s1q(index, element);
    if (closed)
      return BufferedChannel$updateCellSendSlow($this, segment, index, element, s, waiter, closed);
    var state = segment.w1q(index);
    if (state === null) {
      if (BufferedChannel$bufferOrRendezvousSend($this, s)) {
        if (segment.y1q(index, null, get_BUFFERED())) {
          return 1;
        }
      } else {
        if (waiter == null) {
          return 3;
        } else {
          if (segment.y1q(index, null, waiter))
            return 2;
        }
      }
    } else {
      if (isInterface(state, Waiter)) {
        segment.v1q(index);
        var tmp;
        if (BufferedChannel$tryResumeReceiver($this, state, element)) {
          segment.x1q(index, get_DONE_RCV());
          $this.c1t();
          tmp = 0;
        } else {
          if (!(segment.z1q(index, get_INTERRUPTED_RCV()) === get_INTERRUPTED_RCV())) {
            segment.m1r(index, true);
          }
          tmp = 5;
        }
        return tmp;
      }
    }
    return BufferedChannel$updateCellSendSlow($this, segment, index, element, s, waiter, closed);
  }
  function BufferedChannel$updateCellSendSlow($this, segment, index, element, s, waiter, closed) {
    while (true) {
      var state = segment.w1q(index);
      if (state === null) {
        if (BufferedChannel$bufferOrRendezvousSend($this, s) && !closed) {
          if (segment.y1q(index, null, get_BUFFERED())) {
            return 1;
          }
        } else {
          if (closed) {
            if (segment.y1q(index, null, get_INTERRUPTED_SEND())) {
              segment.m1r(index, false);
              return 4;
            }
          } else if (waiter == null)
            return 3;
          else if (segment.y1q(index, null, waiter))
            return 2;
        }
      } else if (state === get_IN_BUFFER()) {
        if (segment.y1q(index, state, get_BUFFERED())) {
          return 1;
        }
      } else if (state === get_INTERRUPTED_RCV()) {
        segment.v1q(index);
        return 5;
      } else if (state === get_POISONED()) {
        segment.v1q(index);
        return 5;
      } else if (state === get_CHANNEL_CLOSED()) {
        segment.v1q(index);
        BufferedChannel$completeCloseOrCancel($this);
        return 4;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        segment.v1q(index);
        var tmp;
        if (state instanceof WaiterEB) {
          tmp = state.d1t_1;
        } else {
          tmp = state;
        }
        var receiver = tmp;
        var tmp_0;
        if (BufferedChannel$tryResumeReceiver($this, receiver, element)) {
          segment.x1q(index, get_DONE_RCV());
          $this.c1t();
          tmp_0 = 0;
        } else {
          if (!(segment.z1q(index, get_INTERRUPTED_RCV()) === get_INTERRUPTED_RCV())) {
            segment.m1r(index, true);
          }
          tmp_0 = 5;
        }
        return tmp_0;
      }
    }
  }
  function shouldSendSuspend0($this, curSendersAndCloseStatus) {
    if (BufferedChannel$_get_isClosedForSend0__oalsbu($this, curSendersAndCloseStatus))
      return false;
    // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
    var tmp$ret$0 = bitwiseAnd(curSendersAndCloseStatus, new Long(-1, 268435455));
    return !BufferedChannel$bufferOrRendezvousSend($this, tmp$ret$0);
  }
  function BufferedChannel$bufferOrRendezvousSend($this, curSenders) {
    var tmp;
    if (compare(curSenders, BufferedChannel$_get_bufferEndCounter__5q9ugm($this)) < 0) {
      tmp = true;
    } else {
      var tmp0 = $this.b1t();
      // Inline function 'kotlin.Long.plus' call
      var other = $this.a1r_1;
      var tmp$ret$0 = add(tmp0, fromInt(other));
      tmp = compare(curSenders, tmp$ret$0) < 0;
    }
    return tmp;
  }
  function BufferedChannel$tryResumeReceiver($this, $receiver, element) {
    var tmp;
    if (isInterface($receiver, SelectInstance)) {
      tmp = $receiver.i1t($this, element);
    } else {
      if ($receiver instanceof ReceiveCatching) {
        if (!($receiver instanceof ReceiveCatching))
          THROW_CCE();
        var tmp_0 = ChannelResult$Companion$getInstance().g1t(element);
        var tmp1_safe_receiver = $this.b1r_1;
        tmp = tryResume0($receiver.h1t_1, new ChannelResult(tmp_0), tmp1_safe_receiver == null ? null : BufferedChannel$bindCancellationFunResult($this, tmp1_safe_receiver));
      } else {
        if ($receiver instanceof BufferedChannel$BufferedChannelIterator) {
          if (!($receiver instanceof BufferedChannel$BufferedChannelIterator))
            THROW_CCE();
          tmp = $receiver.e1t(element);
        } else {
          if (isInterface($receiver, CancellableContinuation)) {
            if (!isInterface($receiver, CancellableContinuation))
              THROW_CCE();
            var tmp2_safe_receiver = $this.b1r_1;
            tmp = tryResume0($receiver, element, tmp2_safe_receiver == null ? null : BufferedChannel$bindCancellationFun_0($this, tmp2_safe_receiver));
          } else {
            // Inline function 'kotlin.error' call
            var message = 'Unexpected receiver type: ' + toString($receiver);
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
          }
        }
      }
    }
    return tmp;
  }
  function BufferedChannel$receiveOnNoWaiterSuspend($this, segment, index, r, $completion) {
    var cancellable = getOrCreateCancellableContinuation(intercepted($completion));
    try {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImplOnNoWaiter' call
      var updCellResult = BufferedChannel$updateCellReceive($this, segment, index, r, cancellable);
      if (updCellResult === get_SUSPEND()) {
        BufferedChannel$prepareReceiverForSuspension($this, cancellable, segment, index);
      } else if (updCellResult === get_FAILED()) {
        if (compare(r, $this.e1s()) < 0) {
          segment.y1r();
        }
        $l$block_0: {
          // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImpl' call
          var segment_0 = $this.h1r_1.kotlinx$atomicfu$value;
          $l$loop_0: while (true) {
            if ($this.f1s()) {
              BufferedChannel$onClosedReceiveOnNoWaiterSuspend($this, cancellable);
              break $l$block_0;
            }
            var r_0 = $this.d1r_1.atomicfu$getAndIncrement$long();
            // Inline function 'kotlin.Long.div' call
            var other = get_SEGMENT_SIZE();
            var id = divide(r_0, fromInt(other));
            // Inline function 'kotlin.Long.rem' call
            var other_0 = get_SEGMENT_SIZE();
            var tmp$ret$6 = modulo(r_0, fromInt(other_0));
            var i = convertToInt(tmp$ret$6);
            if (!equalsLong(segment_0.u1i_1, id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive($this, id, segment_0);
              var tmp;
              if (tmp0_elvis_lhs == null) {
                continue $l$loop_0;
              } else {
                tmp = tmp0_elvis_lhs;
              }
              segment_0 = tmp;
            }
            var updCellResult_0 = BufferedChannel$updateCellReceive($this, segment_0, i, r_0, cancellable);
            if (updCellResult_0 === get_SUSPEND()) {
              var tmp1_safe_receiver = !(cancellable == null) && isInterface(cancellable, Waiter) ? cancellable : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension($this, tmp1_safe_receiver, segment_0, i);
              }
            } else if (updCellResult_0 === get_FAILED()) {
              if (compare(r_0, $this.e1s()) < 0) {
                segment_0.y1r();
              }
              continue $l$loop_0;
            } else if (updCellResult_0 === get_SUSPEND_NO_WAITER()) {
              // Inline function 'kotlin.error' call
              var message = 'unexpected';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              segment_0.y1r();
              var tmp0_safe_receiver = $this.b1r_1;
              var onCancellation = tmp0_safe_receiver == null ? null : BufferedChannel$bindCancellationFun_0($this, tmp0_safe_receiver);
              cancellable.u1j(updCellResult_0, onCancellation);
            }
            break $l$block_0;
          }
        }
      } else {
        segment.y1r();
        var tmp0_safe_receiver_0 = $this.b1r_1;
        var onCancellation_0 = tmp0_safe_receiver_0 == null ? null : BufferedChannel$bindCancellationFun_0($this, tmp0_safe_receiver_0);
        cancellable.u1j(updCellResult, onCancellation_0);
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        cancellable.q1j();
        throw e;
      } else {
        throw $p;
      }
    }
    return cancellable.o1g();
  }
  function BufferedChannel$prepareReceiverForSuspension($this, $receiver, segment, index) {
    $this.j1t();
    $receiver.w1j(segment, index);
  }
  function BufferedChannel$onClosedReceiveOnNoWaiterSuspend($this, cont) {
    // Inline function 'kotlin.coroutines.resumeWithException' call
    // Inline function 'kotlin.Result$Companion.failure' call
    var exception = BufferedChannel$_get_receiveException__j1u4e9($this);
    var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
    cont.d9(tmp$ret$1);
  }
  function BufferedChannel$updateCellReceive($this, segment, index, r, waiter) {
    var state = segment.w1q(index);
    if (state === null) {
      // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
      var this_0 = $this.c1r_1.kotlinx$atomicfu$value;
      var senders = bitwiseAnd(this_0, new Long(-1, 268435455));
      if (compare(r, senders) >= 0) {
        if (waiter === null) {
          return get_SUSPEND_NO_WAITER();
        }
        if (segment.y1q(index, state, waiter)) {
          BufferedChannel$expandBuffer($this);
          return get_SUSPEND();
        }
      }
    } else if (state === get_BUFFERED())
      if (segment.y1q(index, state, get_DONE_RCV())) {
        BufferedChannel$expandBuffer($this);
        return segment.u1q(index);
      }
    return BufferedChannel$updateCellReceiveSlow($this, segment, index, r, waiter);
  }
  function BufferedChannel$updateCellReceiveSlow($this, segment, index, r, waiter) {
    $l$loop: while (true) {
      var state = segment.w1q(index);
      if (state === null || state === get_IN_BUFFER()) {
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
        var this_0 = $this.c1r_1.kotlinx$atomicfu$value;
        var senders = bitwiseAnd(this_0, new Long(-1, 268435455));
        if (compare(r, senders) < 0) {
          if (segment.y1q(index, state, get_POISONED())) {
            BufferedChannel$expandBuffer($this);
            return get_FAILED();
          }
        } else {
          if (waiter === null) {
            return get_SUSPEND_NO_WAITER();
          }
          if (segment.y1q(index, state, waiter)) {
            BufferedChannel$expandBuffer($this);
            return get_SUSPEND();
          }
        }
      } else if (state === get_BUFFERED()) {
        if (segment.y1q(index, state, get_DONE_RCV())) {
          BufferedChannel$expandBuffer($this);
          return segment.u1q(index);
        }
      } else if (state === get_INTERRUPTED_SEND())
        return get_FAILED();
      else if (state === get_POISONED())
        return get_FAILED();
      else if (state === get_CHANNEL_CLOSED()) {
        BufferedChannel$expandBuffer($this);
        return get_FAILED();
      } else if (state === get_RESUMING_BY_EB())
        continue $l$loop;
      else {
        if (segment.y1q(index, state, get_RESUMING_BY_RCV())) {
          var helpExpandBuffer = state instanceof WaiterEB;
          var tmp;
          if (state instanceof WaiterEB) {
            tmp = state.d1t_1;
          } else {
            tmp = state;
          }
          var sender = tmp;
          var tmp_0;
          if (BufferedChannel$tryResumeSender($this, sender, segment, index)) {
            segment.x1q(index, get_DONE_RCV());
            BufferedChannel$expandBuffer($this);
            tmp_0 = segment.u1q(index);
          } else {
            segment.x1q(index, get_INTERRUPTED_SEND());
            segment.m1r(index, false);
            if (helpExpandBuffer) {
              BufferedChannel$expandBuffer($this);
            }
            tmp_0 = get_FAILED();
          }
          return tmp_0;
        }
      }
    }
  }
  function BufferedChannel$tryResumeSender($this, $receiver, segment, index) {
    var tmp;
    if (isInterface($receiver, CancellableContinuation)) {
      if (!isInterface($receiver, CancellableContinuation))
        THROW_CCE();
      tmp = tryResume0($receiver, Unit$instance);
    } else {
      if (isInterface($receiver, SelectInstance)) {
        if (!($receiver instanceof SelectImplementation))
          THROW_CCE();
        var trySelectResult = $receiver.o1t($this, Unit$instance);
        if (trySelectResult === TrySelectDetailedResult$REREGISTER$getInstance()) {
          segment.v1q(index);
        }
        tmp = trySelectResult === TrySelectDetailedResult$SUCCESSFUL$getInstance();
      } else {
        if ($receiver instanceof BufferedChannel$SendBroadcast) {
          tmp = tryResume0($receiver.k1t_1, true);
        } else {
          // Inline function 'kotlin.error' call
          var message = 'Unexpected waiter: ' + toString($receiver);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    return tmp;
  }
  function BufferedChannel$expandBuffer($this) {
    if (BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u($this))
      return Unit$instance;
    var segment = $this.i1r_1.kotlinx$atomicfu$value;
    try_again: while (true) {
      var b = $this.e1r_1.atomicfu$getAndIncrement$long();
      // Inline function 'kotlin.Long.div' call
      var other = get_SEGMENT_SIZE();
      var id = divide(b, fromInt(other));
      var s = $this.e1s();
      if (compare(s, b) <= 0) {
        if (compare(segment.u1i_1, id) < 0 && !(segment.u1r() == null)) {
          BufferedChannel$moveSegmentBufferEndToSpecifiedOrLast($this, id, segment);
        }
        BufferedChannel$incCompletedExpandBufferAttempts($this);
        return Unit$instance;
      }
      if (!equalsLong(segment.u1i_1, id)) {
        var tmp0_elvis_lhs = BufferedChannel$findSegmentBufferEnd($this, id, segment, b);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue try_again;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        segment = tmp;
      }
      // Inline function 'kotlin.Long.rem' call
      var other_0 = get_SEGMENT_SIZE();
      var tmp$ret$1 = modulo(b, fromInt(other_0));
      var i = convertToInt(tmp$ret$1);
      if (BufferedChannel$updateCellExpandBuffer($this, segment, i, b)) {
        BufferedChannel$incCompletedExpandBufferAttempts($this);
        return Unit$instance;
      } else {
        BufferedChannel$incCompletedExpandBufferAttempts($this);
        continue try_again;
      }
    }
  }
  function BufferedChannel$updateCellExpandBuffer($this, segment, index, b) {
    var state = segment.w1q(index);
    if (!(state == null) && isInterface(state, Waiter)) {
      if (compare(b, $this.d1r_1.kotlinx$atomicfu$value) >= 0) {
        if (segment.y1q(index, state, get_RESUMING_BY_EB())) {
          var tmp;
          if (BufferedChannel$tryResumeSender($this, state, segment, index)) {
            segment.x1q(index, get_BUFFERED());
            tmp = true;
          } else {
            segment.x1q(index, get_INTERRUPTED_SEND());
            segment.m1r(index, false);
            tmp = false;
          }
          return tmp;
        }
      }
    }
    return BufferedChannel$updateCellExpandBufferSlow($this, segment, index, b);
  }
  function BufferedChannel$updateCellExpandBufferSlow($this, segment, index, b) {
    $l$loop: while (true) {
      var state = segment.w1q(index);
      if (!(state == null) && isInterface(state, Waiter)) {
        if (compare(b, $this.d1r_1.kotlinx$atomicfu$value) < 0) {
          if (segment.y1q(index, state, new WaiterEB(state)))
            return true;
        } else {
          if (segment.y1q(index, state, get_RESUMING_BY_EB())) {
            var tmp;
            if (BufferedChannel$tryResumeSender($this, state, segment, index)) {
              segment.x1q(index, get_BUFFERED());
              tmp = true;
            } else {
              segment.x1q(index, get_INTERRUPTED_SEND());
              segment.m1r(index, false);
              tmp = false;
            }
            return tmp;
          }
        }
      } else {
        if (state === get_INTERRUPTED_SEND())
          return false;
        else {
          if (state === null) {
            if (segment.y1q(index, state, get_IN_BUFFER()))
              return true;
          } else {
            if (state === get_BUFFERED())
              return true;
            else {
              if (state === get_POISONED() || state === get_DONE_RCV() || state === get_INTERRUPTED_RCV())
                return true;
              else {
                if (state === get_CHANNEL_CLOSED())
                  return true;
                else {
                  if (state === get_RESUMING_BY_RCV())
                    continue $l$loop;
                  else {
                    // Inline function 'kotlin.error' call
                    var message = 'Unexpected cell state: ' + toString(state);
                    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  function BufferedChannel$incCompletedExpandBufferAttempts($this, nAttempts) {
    nAttempts = nAttempts === VOID ? new Long(1, 0) : nAttempts;
    // Inline function 'kotlin.also' call
    var this_0 = $this.f1r_1.atomicfu$addAndGet$long(nAttempts);
    // Inline function 'kotlinx.coroutines.channels.ebPauseExpandBuffers' call
    if (!equalsLong(bitwiseAnd(this_0, new Long(0, 1073741824)), new Long(0, 0))) {
      $l$loop: while (true) {
        // Inline function 'kotlinx.coroutines.channels.ebPauseExpandBuffers' call
        var this_1 = $this.f1r_1.kotlinx$atomicfu$value;
        if (!!equalsLong(bitwiseAnd(this_1, new Long(0, 1073741824)), new Long(0, 0))) {
          break $l$loop;
        }
      }
    }
  }
  function BufferedChannel$BufferedChannelIterator($outer) {
    this.c1s_1 = $outer;
    this.a1s_1 = get_NO_RECEIVE_RESULT();
    this.b1s_1 = null;
  }
  protoOf(BufferedChannel$BufferedChannelIterator).p1t = function ($completion) {
    return (new BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$(this, $completion)).a9();
  };
  protoOf(BufferedChannel$BufferedChannelIterator).w1j = function (segment, index) {
    var tmp0_safe_receiver = this.b1s_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.w1j(segment, index);
    }
  };
  protoOf(BufferedChannel$BufferedChannelIterator).v = function () {
    var result = this.a1s_1;
    // Inline function 'kotlin.check' call
    if (!!(result === get_NO_RECEIVE_RESULT())) {
      var message = '`hasNext()` has not been invoked';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    this.a1s_1 = get_NO_RECEIVE_RESULT();
    if (result === get_CHANNEL_CLOSED())
      throw recoverStackTrace_0(BufferedChannel$_get_receiveException__j1u4e9(this.c1s_1));
    return result;
  };
  protoOf(BufferedChannel$BufferedChannelIterator).e1t = function (element) {
    var cont = ensureNotNull(this.b1s_1);
    this.b1s_1 = null;
    this.a1s_1 = element;
    var tmp0_safe_receiver = this.c1s_1.b1r_1;
    return tryResume0(cont, true, tmp0_safe_receiver == null ? null : BufferedChannel$bindCancellationFun(this.c1s_1, tmp0_safe_receiver, element));
  };
  protoOf(BufferedChannel$BufferedChannelIterator).q1t = function () {
    var cont = ensureNotNull(this.b1s_1);
    this.b1s_1 = null;
    this.a1s_1 = get_CHANNEL_CLOSED();
    var cause = this.c1s_1.d1s();
    if (cause == null) {
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(false);
      cont.d9(tmp$ret$1);
    } else {
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = recoverStackTrace(cause, cont);
      var tmp$ret$3 = Result$__init__impl__6qmjmw(createFailure(exception));
      cont.d9(tmp$ret$3);
    }
  };
  function BufferedChannel$_get_receiveException__j1u4e9($this) {
    var tmp0_elvis_lhs = $this.d1s();
    return tmp0_elvis_lhs == null ? new ClosedReceiveChannelException('Channel was closed') : tmp0_elvis_lhs;
  }
  function BufferedChannel$invokeCloseHandler($this) {
    var tmp0 = $this.l1r_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.getAndUpdate' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        var tmp;
        if (cur === null) {
          tmp = get_CLOSE_HANDLER_CLOSED();
        } else {
          tmp = get_CLOSE_HANDLER_INVOKED();
        }
        var upd = tmp;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = cur;
          break $l$block;
        }
      }
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var closeHandler = tmp_0;
    if (typeof closeHandler !== 'function')
      THROW_CCE();
    closeHandler($this.d1s());
  }
  function BufferedChannel$markClosed($this) {
    var tmp0 = $this.c1r_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
        switch (convertToInt(shiftRight(cur, 60))) {
          case 0:
            // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

            var tmp$ret$3 = bitwiseAnd(cur, new Long(-1, 268435455));
            var tmp = constructSendersAndCloseStatus(tmp$ret$3, 2);
            break;
          case 1:
            // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

            var tmp$ret$4 = bitwiseAnd(cur, new Long(-1, 268435455));
            tmp = constructSendersAndCloseStatus(tmp$ret$4, 3);
            break;
          default:
            return Unit$instance;
        }
        var upd = tmp;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = Unit$instance;
          break $l$block;
        }
      }
      tmp$ret$0 = Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$markCancelled($this) {
    var tmp0 = $this.c1r_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
        var tmp$ret$2 = bitwiseAnd(cur, new Long(-1, 268435455));
        var upd = constructSendersAndCloseStatus(tmp$ret$2, 3);
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = Unit$instance;
          break $l$block;
        }
      }
      tmp$ret$0 = Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$markCancellationStarted($this) {
    var tmp0 = $this.c1r_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        var tmp;
        // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
        if (convertToInt(shiftRight(cur, 60)) === 0) {
          // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
          var tmp$ret$3 = bitwiseAnd(cur, new Long(-1, 268435455));
          tmp = constructSendersAndCloseStatus(tmp$ret$3, 1);
        } else {
          return Unit$instance;
        }
        var upd = tmp;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = Unit$instance;
          break $l$block;
        }
      }
      tmp$ret$0 = Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$completeCloseOrCancel($this) {
    $this.r1t();
  }
  function BufferedChannel$completeClose($this, sendersCur) {
    var lastSegment = BufferedChannel$closeLinkedList($this);
    if ($this.t1t()) {
      var lastBufferedCellGlobalIndex = BufferedChannel$markAllEmptyCellsAsClosed($this, lastSegment);
      if (!equalsLong(lastBufferedCellGlobalIndex, new Long(-1, -1))) {
        $this.s1t(lastBufferedCellGlobalIndex);
      }
    }
    BufferedChannel$cancelSuspendedReceiveRequests($this, lastSegment, sendersCur);
    return lastSegment;
  }
  function BufferedChannel$completeCancel($this, sendersCur) {
    var lastSegment = BufferedChannel$completeClose($this, sendersCur);
    BufferedChannel$removeUnprocessedElements($this, lastSegment);
  }
  function BufferedChannel$closeLinkedList($this) {
    var lastSegment = $this.i1r_1.kotlinx$atomicfu$value;
    // Inline function 'kotlin.let' call
    var it = $this.g1r_1.kotlinx$atomicfu$value;
    if (compare(it.u1i_1, lastSegment.u1i_1) > 0)
      lastSegment = it;
    // Inline function 'kotlin.let' call
    var it_0 = $this.h1r_1.kotlinx$atomicfu$value;
    if (compare(it_0.u1i_1, lastSegment.u1i_1) > 0)
      lastSegment = it_0;
    return close(lastSegment);
  }
  function BufferedChannel$markAllEmptyCellsAsClosed($this, lastSegment) {
    var segment = lastSegment;
    while (true) {
      var inductionVariable = get_SEGMENT_SIZE() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var tmp0 = segment.u1i_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_0 = multiply(tmp0, fromInt(other));
          var globalIndex = add(this_0, fromInt(index));
          if (compare(globalIndex, $this.b1t()) < 0)
            return new Long(-1, -1);
          cell_update: while (true) {
            var state = segment.w1q(index);
            if (state === null || state === get_IN_BUFFER()) {
              if (segment.y1q(index, state, get_CHANNEL_CLOSED())) {
                segment.o1r();
                break cell_update;
              }
            } else if (state === get_BUFFERED())
              return globalIndex;
            else
              break cell_update;
          }
        }
         while (0 <= inductionVariable);
      var tmp0_elvis_lhs = segment.x1r();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return new Long(-1, -1);
      } else {
        tmp = tmp0_elvis_lhs;
      }
      segment = tmp;
    }
  }
  function BufferedChannel$removeUnprocessedElements($this, lastSegment) {
    var onUndeliveredElement = $this.b1r_1;
    var undeliveredElementException = null;
    var suspendedSenders = InlineList$__init__impl__o68toy();
    var segment = lastSegment;
    process_segments: while (true) {
      var inductionVariable = get_SEGMENT_SIZE() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var tmp0 = segment.u1i_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_0 = multiply(tmp0, fromInt(other));
          var globalIndex = add(this_0, fromInt(index));
          update_cell: while (true) {
            var state = segment.w1q(index);
            if (state === get_DONE_RCV())
              break process_segments;
            else {
              if (state === get_BUFFERED()) {
                if (compare(globalIndex, $this.b1t()) < 0)
                  break process_segments;
                if (segment.y1q(index, state, get_CHANNEL_CLOSED())) {
                  if (!(onUndeliveredElement == null)) {
                    var element = segment.t1q(index);
                    undeliveredElementException = callUndeliveredElementCatchingException(onUndeliveredElement, element, undeliveredElementException);
                  }
                  segment.v1q(index);
                  segment.o1r();
                  break update_cell;
                }
              } else {
                if (state === get_IN_BUFFER() || state === null) {
                  if (segment.y1q(index, state, get_CHANNEL_CLOSED())) {
                    segment.o1r();
                    break update_cell;
                  }
                } else {
                  var tmp;
                  if (isInterface(state, Waiter)) {
                    tmp = true;
                  } else {
                    tmp = state instanceof WaiterEB;
                  }
                  if (tmp) {
                    if (compare(globalIndex, $this.b1t()) < 0)
                      break process_segments;
                    var tmp_0;
                    if (state instanceof WaiterEB) {
                      tmp_0 = state.d1t_1;
                    } else {
                      tmp_0 = isInterface(state, Waiter) ? state : THROW_CCE();
                    }
                    var sender = tmp_0;
                    if (segment.y1q(index, state, get_CHANNEL_CLOSED())) {
                      if (!(onUndeliveredElement == null)) {
                        var element_0 = segment.t1q(index);
                        undeliveredElementException = callUndeliveredElementCatchingException(onUndeliveredElement, element_0, undeliveredElementException);
                      }
                      suspendedSenders = InlineList$plus_impl_rekzju(suspendedSenders, sender);
                      segment.v1q(index);
                      segment.o1r();
                      break update_cell;
                    }
                  } else {
                    if (state === get_RESUMING_BY_EB() || state === get_RESUMING_BY_RCV())
                      break process_segments;
                    else {
                      if (state === get_RESUMING_BY_EB())
                        continue update_cell;
                      else {
                        break update_cell;
                      }
                    }
                  }
                }
              }
            }
          }
        }
         while (0 <= inductionVariable);
      var tmp0_elvis_lhs = segment.x1r();
      var tmp_1;
      if (tmp0_elvis_lhs == null) {
        break process_segments;
      } else {
        tmp_1 = tmp0_elvis_lhs;
      }
      segment = tmp_1;
    }
    var tmp0_0 = suspendedSenders;
    $l$block: {
      // Inline function 'kotlinx.coroutines.internal.InlineList.forEachReversed' call
      var tmp0_subject = InlineList$access$_get_holder__h2fieq(tmp0_0);
      if (tmp0_subject == null) {
        break $l$block;
      } else {
        if (!(tmp0_subject instanceof ArrayList)) {
          var tmp_2 = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var it = !(tmp_2 == null) ? tmp_2 : THROW_CCE();
          BufferedChannel$resumeSenderOnCancelledChannel($this, it);
        } else {
          var tmp_3 = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var list = tmp_3 instanceof ArrayList ? tmp_3 : THROW_CCE();
          var inductionVariable_0 = list.e1() - 1 | 0;
          if (0 <= inductionVariable_0)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + -1 | 0;
              var it_0 = list.d1(i);
              BufferedChannel$resumeSenderOnCancelledChannel($this, it_0);
            }
             while (0 <= inductionVariable_0);
        }
      }
    }
    var tmp1_safe_receiver = undeliveredElementException;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp1_safe_receiver;
    }
  }
  function BufferedChannel$cancelSuspendedReceiveRequests($this, lastSegment, sendersCounter) {
    var suspendedReceivers = InlineList$__init__impl__o68toy();
    var segment = lastSegment;
    process_segments: while (!(segment == null)) {
      var inductionVariable = get_SEGMENT_SIZE() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var tmp0 = segment.u1i_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_0 = multiply(tmp0, fromInt(other));
          var tmp$ret$1 = add(this_0, fromInt(index));
          if (compare(tmp$ret$1, sendersCounter) < 0)
            break process_segments;
          cell_update: while (true) {
            var state = segment.w1q(index);
            if (state === null || state === get_IN_BUFFER()) {
              if (segment.y1q(index, state, get_CHANNEL_CLOSED())) {
                segment.o1r();
                break cell_update;
              }
            } else {
              if (state instanceof WaiterEB) {
                if (segment.y1q(index, state, get_CHANNEL_CLOSED())) {
                  suspendedReceivers = InlineList$plus_impl_rekzju(suspendedReceivers, state.d1t_1);
                  segment.m1r(index, true);
                  break cell_update;
                }
              } else {
                if (isInterface(state, Waiter)) {
                  if (segment.y1q(index, state, get_CHANNEL_CLOSED())) {
                    suspendedReceivers = InlineList$plus_impl_rekzju(suspendedReceivers, state);
                    segment.m1r(index, true);
                    break cell_update;
                  }
                } else {
                  break cell_update;
                }
              }
            }
          }
        }
         while (0 <= inductionVariable);
      segment = segment.x1r();
    }
    var tmp0_0 = suspendedReceivers;
    $l$block: {
      // Inline function 'kotlinx.coroutines.internal.InlineList.forEachReversed' call
      var tmp0_subject = InlineList$access$_get_holder__h2fieq(tmp0_0);
      if (tmp0_subject == null) {
        break $l$block;
      } else {
        if (!(tmp0_subject instanceof ArrayList)) {
          var tmp = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var it = !(tmp == null) ? tmp : THROW_CCE();
          BufferedChannel$resumeReceiverOnClosedChannel($this, it);
        } else {
          var tmp_0 = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var list = tmp_0 instanceof ArrayList ? tmp_0 : THROW_CCE();
          var inductionVariable_0 = list.e1() - 1 | 0;
          if (0 <= inductionVariable_0)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + -1 | 0;
              var it_0 = list.d1(i);
              BufferedChannel$resumeReceiverOnClosedChannel($this, it_0);
            }
             while (0 <= inductionVariable_0);
        }
      }
    }
  }
  function BufferedChannel$resumeReceiverOnClosedChannel($this, $receiver) {
    return BufferedChannel$resumeWaiterOnClosedChannel($this, $receiver, true);
  }
  function BufferedChannel$resumeSenderOnCancelledChannel($this, $receiver) {
    return BufferedChannel$resumeWaiterOnClosedChannel($this, $receiver, false);
  }
  function BufferedChannel$resumeWaiterOnClosedChannel($this, $receiver, receiver) {
    if ($receiver instanceof BufferedChannel$SendBroadcast) {
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $receiver.k1t_1;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(false);
      this_0.d9(tmp$ret$1);
    } else {
      if (isInterface($receiver, CancellableContinuation)) {
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception = receiver ? BufferedChannel$_get_receiveException__j1u4e9($this) : $this.a1t();
        var tmp$ret$3 = Result$__init__impl__6qmjmw(createFailure(exception));
        $receiver.d9(tmp$ret$3);
      } else {
        if ($receiver instanceof ReceiveCatching) {
          var tmp0 = $receiver.h1t_1;
          // Inline function 'kotlin.coroutines.resume' call
          // Inline function 'kotlin.Result$Companion.success' call
          var value = new ChannelResult(ChannelResult$Companion$getInstance().u1t($this.d1s()));
          var tmp$ret$5 = Result$__init__impl__6qmjmw(value);
          tmp0.d9(tmp$ret$5);
        } else {
          if ($receiver instanceof BufferedChannel$BufferedChannelIterator) {
            $receiver.q1t();
          } else {
            if (isInterface($receiver, SelectInstance))
              $receiver.i1t($this, get_CHANNEL_CLOSED());
            else {
              // Inline function 'kotlin.error' call
              var message = 'Unexpected waiter: ' + toString($receiver);
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }
          }
        }
      }
    }
  }
  function BufferedChannel$_get_isClosedForSend0__oalsbu($this, $receiver) {
    return BufferedChannel$isClosed($this, $receiver, false);
  }
  function BufferedChannel$_get_isClosedForReceive0__eb7y4v($this, $receiver) {
    return BufferedChannel$isClosed($this, $receiver, true);
  }
  function BufferedChannel$isClosed($this, sendersAndCloseStatusCur, isClosedForReceive) {
    // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
    switch (convertToInt(shiftRight(sendersAndCloseStatusCur, 60))) {
      case 0:
        var tmp = false;
        break;
      case 1:
        tmp = false;
        break;
      case 2:
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

        var tmp$ret$1 = bitwiseAnd(sendersAndCloseStatusCur, new Long(-1, 268435455));
        BufferedChannel$completeClose($this, tmp$ret$1);
        tmp = isClosedForReceive ? !$this.v1t() : true;
        break;
      case 3:
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

        var tmp$ret$2 = bitwiseAnd(sendersAndCloseStatusCur, new Long(-1, 268435455));
        BufferedChannel$completeCancel($this, tmp$ret$2);
        tmp = true;
        break;
      default:
        // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call

        // Inline function 'kotlin.error' call

        var message = 'unexpected close status: ' + convertToInt(shiftRight(sendersAndCloseStatusCur, 60));
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  }
  function BufferedChannel$isCellNonEmpty($this, segment, index, globalIndex) {
    while (true) {
      var state = segment.w1q(index);
      if (state === null || state === get_IN_BUFFER()) {
        if (segment.y1q(index, state, get_POISONED())) {
          BufferedChannel$expandBuffer($this);
          return false;
        }
      } else if (state === get_BUFFERED())
        return true;
      else if (state === get_INTERRUPTED_SEND())
        return false;
      else if (state === get_CHANNEL_CLOSED())
        return false;
      else if (state === get_DONE_RCV())
        return false;
      else if (state === get_POISONED())
        return false;
      else if (state === get_RESUMING_BY_EB())
        return true;
      else if (state === get_RESUMING_BY_RCV())
        return false;
      else
        return equalsLong(globalIndex, $this.b1t());
    }
  }
  function BufferedChannel$findSegmentSend($this, id, startFrom) {
    var tmp0 = $this.g1r_1;
    var tmp6 = createSegmentFunction();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(startFrom, id, tmp6);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$1;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$2;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (compare(cur.u1i_1, tmp2.u1i_1) >= 0) {
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (!tmp2.q1r()) {
                tmp$ret$1 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
                if (cur.r1r()) {
                  cur.o4();
                }
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (tmp2.r1r()) {
                tmp2.o4();
              }
            }
            tmp$ret$1 = tmp$ret$2;
          }
          tmp = tmp$ret$1;
        }
        if (tmp) {
          tmp$ret$0 = s;
          break $l$block_2;
        }
      }
    }
    // Inline function 'kotlin.let' call
    var it = tmp$ret$0;
    var tmp_0;
    if (SegmentOrClosed$__get_isClosed__impl__begusg(it)) {
      BufferedChannel$completeCloseOrCancel($this);
      var tmp0_0 = startFrom.u1i_1;
      // Inline function 'kotlin.Long.times' call
      var other = get_SEGMENT_SIZE();
      var tmp$ret$6 = multiply(tmp0_0, fromInt(other));
      if (compare(tmp$ret$6, $this.b1t()) < 0) {
        startFrom.y1r();
      }
      tmp_0 = null;
    } else {
      var segment = SegmentOrClosed$__get_segment__impl__76qqdx(it);
      var tmp_1;
      if (compare(segment.u1i_1, id) > 0) {
        var tmp0_1 = segment.u1i_1;
        // Inline function 'kotlin.Long.times' call
        var other_0 = get_SEGMENT_SIZE();
        var tmp$ret$7 = multiply(tmp0_1, fromInt(other_0));
        BufferedChannel$updateSendersCounterIfLower($this, tmp$ret$7);
        var tmp0_2 = segment.u1i_1;
        // Inline function 'kotlin.Long.times' call
        var other_1 = get_SEGMENT_SIZE();
        var tmp$ret$8 = multiply(tmp0_2, fromInt(other_1));
        if (compare(tmp$ret$8, $this.b1t()) < 0) {
          segment.y1r();
        }
        tmp_1 = null;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        tmp_1 = segment;
      }
      tmp_0 = tmp_1;
    }
    return tmp_0;
  }
  function BufferedChannel$findSegmentReceive($this, id, startFrom) {
    var tmp0 = $this.h1r_1;
    var tmp6 = createSegmentFunction();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(startFrom, id, tmp6);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$1;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$2;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (compare(cur.u1i_1, tmp2.u1i_1) >= 0) {
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (!tmp2.q1r()) {
                tmp$ret$1 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
                if (cur.r1r()) {
                  cur.o4();
                }
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (tmp2.r1r()) {
                tmp2.o4();
              }
            }
            tmp$ret$1 = tmp$ret$2;
          }
          tmp = tmp$ret$1;
        }
        if (tmp) {
          tmp$ret$0 = s;
          break $l$block_2;
        }
      }
    }
    // Inline function 'kotlin.let' call
    var it = tmp$ret$0;
    var tmp_0;
    if (SegmentOrClosed$__get_isClosed__impl__begusg(it)) {
      BufferedChannel$completeCloseOrCancel($this);
      var tmp0_0 = startFrom.u1i_1;
      // Inline function 'kotlin.Long.times' call
      var other = get_SEGMENT_SIZE();
      var tmp$ret$6 = multiply(tmp0_0, fromInt(other));
      if (compare(tmp$ret$6, $this.e1s()) < 0) {
        startFrom.y1r();
      }
      tmp_0 = null;
    } else {
      var segment = SegmentOrClosed$__get_segment__impl__76qqdx(it);
      var tmp_1;
      if (!BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u($this)) {
        var tmp0_1 = BufferedChannel$_get_bufferEndCounter__5q9ugm($this);
        // Inline function 'kotlin.Long.div' call
        var other_0 = get_SEGMENT_SIZE();
        var tmp$ret$7 = divide(tmp0_1, fromInt(other_0));
        tmp_1 = compare(id, tmp$ret$7) <= 0;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        var tmp0_2 = $this.i1r_1;
        $l$block_5: {
          // Inline function 'kotlinx.coroutines.internal.moveForward' call
          // Inline function 'kotlinx.atomicfu.loop' call
          while (true) {
            var cur_0 = tmp0_2.kotlinx$atomicfu$value;
            if (compare(cur_0.u1i_1, segment.u1i_1) >= 0) {
              break $l$block_5;
            }
            if (!segment.q1r()) {
              break $l$block_5;
            }
            if (tmp0_2.atomicfu$compareAndSet(cur_0, segment)) {
              if (cur_0.r1r()) {
                cur_0.o4();
              }
              break $l$block_5;
            }
            if (segment.r1r()) {
              segment.o4();
            }
          }
        }
      }
      var tmp_2;
      if (compare(segment.u1i_1, id) > 0) {
        var tmp0_3 = segment.u1i_1;
        // Inline function 'kotlin.Long.times' call
        var other_1 = get_SEGMENT_SIZE();
        var tmp$ret$11 = multiply(tmp0_3, fromInt(other_1));
        BufferedChannel$updateReceiversCounterIfLower($this, tmp$ret$11);
        var tmp0_4 = segment.u1i_1;
        // Inline function 'kotlin.Long.times' call
        var other_2 = get_SEGMENT_SIZE();
        var tmp$ret$12 = multiply(tmp0_4, fromInt(other_2));
        if (compare(tmp$ret$12, $this.e1s()) < 0) {
          segment.y1r();
        }
        tmp_2 = null;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        tmp_2 = segment;
      }
      tmp_0 = tmp_2;
    }
    return tmp_0;
  }
  function BufferedChannel$findSegmentBufferEnd($this, id, startFrom, currentBufferEndCounter) {
    var tmp0 = $this.i1r_1;
    var tmp6 = createSegmentFunction();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(startFrom, id, tmp6);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$1;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$2;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (compare(cur.u1i_1, tmp2.u1i_1) >= 0) {
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (!tmp2.q1r()) {
                tmp$ret$1 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
                if (cur.r1r()) {
                  cur.o4();
                }
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (tmp2.r1r()) {
                tmp2.o4();
              }
            }
            tmp$ret$1 = tmp$ret$2;
          }
          tmp = tmp$ret$1;
        }
        if (tmp) {
          tmp$ret$0 = s;
          break $l$block_2;
        }
      }
    }
    // Inline function 'kotlin.let' call
    var it = tmp$ret$0;
    var tmp_0;
    if (SegmentOrClosed$__get_isClosed__impl__begusg(it)) {
      BufferedChannel$completeCloseOrCancel($this);
      BufferedChannel$moveSegmentBufferEndToSpecifiedOrLast($this, id, startFrom);
      BufferedChannel$incCompletedExpandBufferAttempts($this);
      tmp_0 = null;
    } else {
      var segment = SegmentOrClosed$__get_segment__impl__76qqdx(it);
      var tmp_1;
      if (compare(segment.u1i_1, id) > 0) {
        // Inline function 'kotlin.Long.plus' call
        var tmp_2 = add(currentBufferEndCounter, fromInt(1));
        var tmp0_0 = segment.u1i_1;
        // Inline function 'kotlin.Long.times' call
        var other = get_SEGMENT_SIZE();
        var tmp$ret$7 = multiply(tmp0_0, fromInt(other));
        if ($this.e1r_1.atomicfu$compareAndSet(tmp_2, tmp$ret$7)) {
          var tmp0_1 = segment.u1i_1;
          // Inline function 'kotlin.Long.times' call
          var other_0 = get_SEGMENT_SIZE();
          var tmp$ret$8 = multiply(tmp0_1, fromInt(other_0));
          BufferedChannel$incCompletedExpandBufferAttempts($this, subtract(tmp$ret$8, currentBufferEndCounter));
        } else {
          BufferedChannel$incCompletedExpandBufferAttempts($this);
        }
        tmp_1 = null;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        tmp_1 = segment;
      }
      tmp_0 = tmp_1;
    }
    return tmp_0;
  }
  function BufferedChannel$moveSegmentBufferEndToSpecifiedOrLast($this, id, startFrom) {
    var segment = startFrom;
    $l$loop: while (compare(segment.u1i_1, id) < 0) {
      var tmp0_elvis_lhs = segment.u1r();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        break $l$loop;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      segment = tmp;
    }
    while (true) {
      $l$loop_0: while (segment.p1r()) {
        var tmp1_elvis_lhs = segment.u1r();
        var tmp_0;
        if (tmp1_elvis_lhs == null) {
          break $l$loop_0;
        } else {
          tmp_0 = tmp1_elvis_lhs;
        }
        segment = tmp_0;
      }
      var tmp0 = $this.i1r_1;
      var tmp2 = segment;
      var tmp$ret$0;
      $l$block_1: {
        // Inline function 'kotlinx.coroutines.internal.moveForward' call
        var tmp$ret$1;
        // Inline function 'kotlinx.atomicfu.loop' call
        while (true) {
          var cur = tmp0.kotlinx$atomicfu$value;
          if (compare(cur.u1i_1, tmp2.u1i_1) >= 0) {
            tmp$ret$0 = true;
            break $l$block_1;
          }
          if (!tmp2.q1r()) {
            tmp$ret$0 = false;
            break $l$block_1;
          }
          if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
            if (cur.r1r()) {
              cur.o4();
            }
            tmp$ret$0 = true;
            break $l$block_1;
          }
          if (tmp2.r1r()) {
            tmp2.o4();
          }
        }
        tmp$ret$0 = tmp$ret$1;
      }
      if (tmp$ret$0)
        return Unit$instance;
    }
  }
  function BufferedChannel$updateSendersCounterIfLower($this, value) {
    var tmp$ret$0;
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.c1r_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
      var curCounter = bitwiseAnd(cur, new Long(-1, 268435455));
      if (compare(curCounter, value) >= 0)
        return Unit$instance;
      // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
      var tmp$ret$3 = convertToInt(shiftRight(cur, 60));
      var update = constructSendersAndCloseStatus(curCounter, tmp$ret$3);
      if ($this.c1r_1.atomicfu$compareAndSet(cur, update))
        return Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$updateReceiversCounterIfLower($this, value) {
    var tmp$ret$0;
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.d1r_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      if (compare(cur, value) >= 0)
        return Unit$instance;
      if ($this.d1r_1.atomicfu$compareAndSet(cur, value))
        return Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$bindCancellationFunResult($this, $receiver) {
    return BufferedChannel$BufferedChannel$onCancellationChannelResultImplDoNotCall$ref($this);
  }
  function BufferedChannel$onCancellationChannelResultImplDoNotCall($this, cause, element, context) {
    callUndeliveredElement(ensureNotNull($this.b1r_1), ensureNotNull(ChannelResult$getOrNull_impl_wuf2zz(element)), context);
  }
  function BufferedChannel$bindCancellationFun($this, $receiver, element) {
    return BufferedChannel$BufferedChannel$bindCancellationFun$lambda($receiver, element);
  }
  function BufferedChannel$bindCancellationFun_0($this, $receiver) {
    return BufferedChannel$BufferedChannel$onCancellationImplDoNotCall$ref($this);
  }
  function BufferedChannel$onCancellationImplDoNotCall($this, cause, element, context) {
    callUndeliveredElement(ensureNotNull($this.b1r_1), element, context);
  }
  function BufferedChannel$access$_get_sendersAndCloseStatus__p41fds($this) {
    return $this.c1r_1;
  }
  function BufferedChannel$access$_get_sendSegment__wdza2u($this) {
    return $this.g1r_1;
  }
  function BufferedChannel$access$prepareSenderForSuspension($this, $receiver, segment, index) {
    return BufferedChannel$prepareSenderForSuspension($this, $receiver, segment, index);
  }
  function BufferedChannel$access$updateCellSend($this, segment, index, element, s, waiter, closed) {
    return BufferedChannel$updateCellSend($this, segment, index, element, s, waiter, closed);
  }
  function BufferedChannel$access$_get_isClosedForSend0__v4n7ai($this, $receiver) {
    return BufferedChannel$_get_isClosedForSend0__oalsbu($this, $receiver);
  }
  function BufferedChannel$access$findSegmentSend($this, id, startFrom) {
    return BufferedChannel$findSegmentSend($this, id, startFrom);
  }
  function BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda$lambda($element, this$0, $select) {
    return function (_unused_var__etf5q3, _unused_var__etf5q3_0, _unused_var__etf5q3_1) {
      if (!($element === get_CHANNEL_CLOSED())) {
        callUndeliveredElement(this$0.b1r_1, $element, $select.y8());
      }
      return Unit$instance;
    };
  }
  function BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda(this$0) {
    return function (select, _unused_var__etf5q3, element) {
      return BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda$lambda(element, this$0, select);
    };
  }
  function BufferedChannel$BufferedChannel$onCancellationChannelResultImplDoNotCall$ref(p0) {
    return constructCallableReference(function (p0_0, p1, p2) {
      var tmp0 = p0;
      BufferedChannel$onCancellationChannelResultImplDoNotCall(tmp0, p0_0, p1.x1t_1, p2);
      return Unit$instance;
    }, 3, 0, 10, 'onCancellationChannelResultImplDoNotCall', [p0]);
  }
  function BufferedChannel$BufferedChannel$bindCancellationFun$lambda($this_bindCancellationFun, $element) {
    return function (_unused_var__etf5q3, _unused_var__etf5q3_0, context) {
      callUndeliveredElement($this_bindCancellationFun, $element, context);
      return Unit$instance;
    };
  }
  function BufferedChannel$BufferedChannel$onCancellationImplDoNotCall$ref(p0) {
    return constructCallableReference(function (p0_0, p1, p2) {
      var tmp0 = p0;
      BufferedChannel$onCancellationImplDoNotCall(tmp0, p0_0, p1, p2);
      return Unit$instance;
    }, 3, 0, 11, 'onCancellationImplDoNotCall', [p0]);
  }
  function BufferedChannel$$sendCOROUTINE$(_this__u8e3s4, element, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g1u_1 = _this__u8e3s4;
    this.h1u_1 = element;
  }
  protoOf(BufferedChannel$$sendCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 11;
            this.s1u_1 = this.g1u_1;
            this.r1u_1 = this.h1u_1;
            this.q1u_1 = null;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.k1u_1 = this.s1u_1;
            this.n1u_1 = this.r1u_1;
            this.l1u_1 = this.q1u_1;
            this.j1u_1 = BufferedChannel$access$_get_sendSegment__wdza2u(this.k1u_1).kotlinx$atomicfu$value;
            this.s8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.s8_1 = 12;
              continue $sm;
            }

            var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds(this.k1u_1).atomicfu$getAndIncrement$long();
            this.m1u_1 = bitwiseAnd(sendersAndCloseStatusCur, new Long(-1, 268435455));
            this.o1u_1 = BufferedChannel$access$_get_isClosedForSend0__v4n7ai(this.k1u_1, sendersAndCloseStatusCur);
            var tmp0 = this.m1u_1;
            var other = get_SEGMENT_SIZE();
            var id = divide(tmp0, fromInt(other));
            var tmp0_0 = this.m1u_1;
            var other_0 = get_SEGMENT_SIZE();
            this.i1u_1 = convertToInt(modulo(tmp0_0, fromInt(other_0)));
            if (!equalsLong(this.j1u_1.u1i_1, id)) {
              var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend(this.k1u_1, id, this.j1u_1);
              if (tmp0_elvis_lhs == null) {
                if (this.o1u_1) {
                  this.s8_1 = 10;
                  suspendResult = BufferedChannel$onClosedSend(this.g1u_1, this.h1u_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.s8_1 = 2;
                  continue $sm;
                }
              } else {
                this.p1u_1 = tmp0_elvis_lhs;
                this.s8_1 = 3;
                continue $sm;
              }
            } else {
              this.s8_1 = 4;
              continue $sm;
            }

          case 3:
            this.j1u_1 = this.p1u_1;
            this.s8_1 = 4;
            continue $sm;
          case 4:
            var tmp1_subject = BufferedChannel$access$updateCellSend(this.k1u_1, this.j1u_1, this.i1u_1, this.n1u_1, this.m1u_1, this.l1u_1, this.o1u_1);
            if (tmp1_subject === 0) {
              this.j1u_1.y1r();
              this.s8_1 = 13;
              continue $sm;
            } else {
              if (tmp1_subject === 1) {
                this.s8_1 = 13;
                continue $sm;
              } else {
                if (tmp1_subject === 2) {
                  if (this.o1u_1) {
                    this.j1u_1.o1r();
                    this.s8_1 = 9;
                    suspendResult = BufferedChannel$onClosedSend(this.g1u_1, this.h1u_1, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    this.s8_1 = 8;
                    continue $sm;
                  }
                } else {
                  if (tmp1_subject === 4) {
                    if (compare(this.m1u_1, this.k1u_1.b1t()) < 0) {
                      this.j1u_1.y1r();
                    }
                    this.s8_1 = 7;
                    suspendResult = BufferedChannel$onClosedSend(this.g1u_1, this.h1u_1, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    if (tmp1_subject === 5) {
                      this.j1u_1.y1r();
                      this.s8_1 = 2;
                      continue $sm;
                    } else {
                      if (tmp1_subject === 3) {
                        var tmp0_1 = this.j1u_1;
                        var tmp2 = this.i1u_1;
                        var tmp4 = this.n1u_1;
                        var s = this.m1u_1;
                        this.s8_1 = 6;
                        suspendResult = BufferedChannel$sendOnNoWaiterSuspend(this.g1u_1, tmp0_1, tmp2, tmp4, s, this);
                        if (suspendResult === get_COROUTINE_SUSPENDED()) {
                          return suspendResult;
                        }
                        continue $sm;
                      } else {
                        this.s8_1 = 5;
                        continue $sm;
                      }
                    }
                  }
                }
              }
            }

          case 5:
            this.s8_1 = 2;
            continue $sm;
          case 6:
            this.s8_1 = 13;
            continue $sm;
          case 7:
            this.s8_1 = 13;
            continue $sm;
          case 8:
            var tmp_0 = this.l1u_1;
            var tmp2_safe_receiver = !(tmp_0 == null) && isInterface(tmp_0, Waiter) ? tmp_0 : null;
            if (tmp2_safe_receiver == null)
              null;
            else {
              BufferedChannel$access$prepareSenderForSuspension(this.k1u_1, tmp2_safe_receiver, this.j1u_1, this.i1u_1);
            }

            this.j1u_1;
            this.i1u_1;
            this.s8_1 = 13;
            continue $sm;
          case 9:
            this.s8_1 = 13;
            continue $sm;
          case 10:
            this.s8_1 = 13;
            continue $sm;
          case 11:
            throw this.v8_1;
          case 12:
            if (false) {
              this.s8_1 = 1;
              continue $sm;
            }

            this.s8_1 = 13;
            continue $sm;
          case 13:
            return Unit$instance;
        }
      } catch ($p) {
        var e = $p;
        if (this.t8_1 === 11) {
          throw e;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e;
        }
      }
     while (true);
  };
  function BufferedChannel$$receiveCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b1v_1 = _this__u8e3s4;
  }
  protoOf(BufferedChannel$$receiveCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 8;
            this.l1v_1 = this.b1v_1;
            this.k1v_1 = null;
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.h1v_1 = this.l1v_1;
            this.i1v_1 = this.k1v_1;
            this.e1v_1 = this.h1v_1.h1r_1.kotlinx$atomicfu$value;
            this.s8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.s8_1 = 9;
              continue $sm;
            }

            if (this.h1v_1.f1s()) {
              throw recoverStackTrace_0(BufferedChannel$_get_receiveException__j1u4e9(this.b1v_1));
            } else {
              this.s8_1 = 3;
              continue $sm;
            }

          case 3:
            this.f1v_1 = this.h1v_1.d1r_1.atomicfu$getAndIncrement$long();
            var tmp0 = this.f1v_1;
            var other = get_SEGMENT_SIZE();
            var id = divide(tmp0, fromInt(other));
            var tmp0_0 = this.f1v_1;
            var other_0 = get_SEGMENT_SIZE();
            this.g1v_1 = convertToInt(modulo(tmp0_0, fromInt(other_0)));
            if (!equalsLong(this.e1v_1.u1i_1, id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this.h1v_1, id, this.e1v_1);
              if (tmp0_elvis_lhs == null) {
                this.s8_1 = 2;
                continue $sm;
              } else {
                this.j1v_1 = tmp0_elvis_lhs;
                this.s8_1 = 4;
                continue $sm;
              }
            } else {
              this.s8_1 = 5;
              continue $sm;
            }

          case 4:
            this.e1v_1 = this.j1v_1;
            this.s8_1 = 5;
            continue $sm;
          case 5:
            var updCellResult = BufferedChannel$updateCellReceive(this.h1v_1, this.e1v_1, this.g1v_1, this.f1v_1, this.i1v_1);
            if (updCellResult === get_SUSPEND()) {
              var tmp_0 = this.i1v_1;
              var tmp1_safe_receiver = !(tmp_0 == null) && isInterface(tmp_0, Waiter) ? tmp_0 : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension(this.h1v_1, tmp1_safe_receiver, this.e1v_1, this.g1v_1);
              }
              this.e1v_1;
              this.g1v_1;
              this.f1v_1;
              var message = 'unexpected';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              if (updCellResult === get_FAILED()) {
                if (compare(this.f1v_1, this.h1v_1.e1s()) < 0) {
                  this.e1v_1.y1r();
                }
                this.s8_1 = 2;
                continue $sm;
              } else {
                if (updCellResult === get_SUSPEND_NO_WAITER()) {
                  var tmp0_1 = this.e1v_1;
                  var tmp2 = this.g1v_1;
                  var r = this.f1v_1;
                  this.s8_1 = 6;
                  suspendResult = BufferedChannel$receiveOnNoWaiterSuspend(this.b1v_1, tmp0_1, tmp2, r, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.e1v_1.y1r();
                  return updCellResult;
                }
              }
            }

          case 6:
            this.d1v_1 = suspendResult;
            this.s8_1 = 7;
            continue $sm;
          case 7:
            this.c1v_1 = this.d1v_1;
            this.s8_1 = 10;
            continue $sm;
          case 8:
            throw this.v8_1;
          case 9:
            if (false) {
              this.s8_1 = 1;
              continue $sm;
            }

            this.s8_1 = 10;
            continue $sm;
          case 10:
            return this.c1v_1;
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
  function BufferedChannel(capacity, onUndeliveredElement) {
    onUndeliveredElement = onUndeliveredElement === VOID ? null : onUndeliveredElement;
    this.a1r_1 = capacity;
    this.b1r_1 = onUndeliveredElement;
    // Inline function 'kotlin.require' call
    if (!(this.a1r_1 >= 0)) {
      var message = 'Invalid channel capacity: ' + this.a1r_1 + ', should be >=0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    this.c1r_1 = atomic$long$1(new Long(0, 0));
    this.d1r_1 = atomic$long$1(new Long(0, 0));
    this.e1r_1 = atomic$long$1(initialBufferEnd(this.a1r_1));
    this.f1r_1 = atomic$long$1(BufferedChannel$_get_bufferEndCounter__5q9ugm(this));
    var firstSegment = new ChannelSegment(new Long(0, 0), null, this, 3);
    this.g1r_1 = atomic$ref$1(firstSegment);
    this.h1r_1 = atomic$ref$1(firstSegment);
    var tmp;
    if (BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u(this)) {
      var tmp_0 = get_NULL_SEGMENT();
      tmp = tmp_0 instanceof ChannelSegment ? tmp_0 : THROW_CCE();
    } else {
      tmp = firstSegment;
    }
    this.i1r_1 = atomic$ref$1(tmp);
    var tmp_1;
    if (this.b1r_1 == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_1 = BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda(this);
    }
    this.j1r_1 = tmp_1;
    this.k1r_1 = atomic$ref$1(get_NO_CLOSE_CAUSE());
    this.l1r_1 = atomic$ref$1(null);
  }
  protoOf(BufferedChannel).e1s = function () {
    // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
    var this_0 = this.c1r_1.kotlinx$atomicfu$value;
    return bitwiseAnd(this_0, new Long(-1, 268435455));
  };
  protoOf(BufferedChannel).b1t = function () {
    return this.d1r_1.kotlinx$atomicfu$value;
  };
  protoOf(BufferedChannel).m1v = function (element, $completion) {
    return (new BufferedChannel$$sendCOROUTINE$(this, element, $completion)).a9();
  };
  protoOf(BufferedChannel).n1v = function (element) {
    if (shouldSendSuspend0(this, this.c1r_1.kotlinx$atomicfu$value))
      return ChannelResult$Companion$getInstance().o1v();
    var tmp4 = get_INTERRUPTED_SEND();
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImpl' call
      var segment = BufferedChannel$access$_get_sendSegment__wdza2u(this).kotlinx$atomicfu$value;
      $l$loop_0: while (true) {
        var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds(this).atomicfu$getAndIncrement$long();
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
        var s = bitwiseAnd(sendersAndCloseStatusCur, new Long(-1, 268435455));
        var closed = BufferedChannel$access$_get_isClosedForSend0__v4n7ai(this, sendersAndCloseStatusCur);
        // Inline function 'kotlin.Long.div' call
        var other = get_SEGMENT_SIZE();
        var id = divide(s, fromInt(other));
        // Inline function 'kotlin.Long.rem' call
        var other_0 = get_SEGMENT_SIZE();
        var tmp$ret$3 = modulo(s, fromInt(other_0));
        var i = convertToInt(tmp$ret$3);
        if (!equalsLong(segment.u1i_1, id)) {
          var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend(this, id, segment);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            if (closed) {
              tmp$ret$0 = ChannelResult$Companion$getInstance().u1t(this.a1t());
              break $l$block_5;
            } else {
              continue $l$loop_0;
            }
          } else {
            tmp = tmp0_elvis_lhs;
          }
          segment = tmp;
        }
        switch (BufferedChannel$access$updateCellSend(this, segment, i, element, s, tmp4, closed)) {
          case 0:
            segment.y1r();
            tmp$ret$0 = ChannelResult$Companion$getInstance().g1t(Unit$instance);
            break $l$block_5;
          case 1:
            tmp$ret$0 = ChannelResult$Companion$getInstance().g1t(Unit$instance);
            break $l$block_5;
          case 2:
            if (closed) {
              segment.o1r();
              tmp$ret$0 = ChannelResult$Companion$getInstance().u1t(this.a1t());
              break $l$block_5;
            }

            var tmp2_safe_receiver = !(tmp4 == null) && isInterface(tmp4, Waiter) ? tmp4 : null;
            if (tmp2_safe_receiver == null)
              null;
            else {
              BufferedChannel$access$prepareSenderForSuspension(this, tmp2_safe_receiver, segment, i);
            }

            segment.o1r();
            tmp$ret$0 = ChannelResult$Companion$getInstance().o1v();
            break $l$block_5;
          case 4:
            if (compare(s, this.b1t()) < 0) {
              segment.y1r();
            }

            tmp$ret$0 = ChannelResult$Companion$getInstance().u1t(this.a1t());
            break $l$block_5;
          case 5:
            segment.y1r();
            continue $l$loop_0;
          case 3:
            // Inline function 'kotlin.error' call

            var message = 'unexpected';
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(BufferedChannel).j1t = function () {
  };
  protoOf(BufferedChannel).c1t = function () {
  };
  protoOf(BufferedChannel).p1v = function ($completion) {
    return (new BufferedChannel$$receiveCOROUTINE$(this, $completion)).a9();
  };
  protoOf(BufferedChannel).s1t = function (globalCellIndex) {
    // Inline function 'kotlinx.coroutines.assert' call
    var segment = this.h1r_1.kotlinx$atomicfu$value;
    $l$loop_0: while (true) {
      var r = this.d1r_1.kotlinx$atomicfu$value;
      // Inline function 'kotlin.Long.plus' call
      var other = this.a1r_1;
      var tmp0 = add(r, fromInt(other));
      // Inline function 'kotlin.math.max' call
      var b = BufferedChannel$_get_bufferEndCounter__5q9ugm(this);
      var tmp$ret$2 = compare(tmp0, b) >= 0 ? tmp0 : b;
      if (compare(globalCellIndex, tmp$ret$2) < 0)
        return Unit$instance;
      // Inline function 'kotlin.Long.plus' call
      var tmp$ret$3 = add(r, fromInt(1));
      if (!this.d1r_1.atomicfu$compareAndSet(r, tmp$ret$3))
        continue $l$loop_0;
      // Inline function 'kotlin.Long.div' call
      var other_0 = get_SEGMENT_SIZE();
      var id = divide(r, fromInt(other_0));
      // Inline function 'kotlin.Long.rem' call
      var other_1 = get_SEGMENT_SIZE();
      var tmp$ret$5 = modulo(r, fromInt(other_1));
      var i = convertToInt(tmp$ret$5);
      if (!equalsLong(segment.u1i_1, id)) {
        var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this, id, segment);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop_0;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        segment = tmp;
      }
      var updCellResult = BufferedChannel$updateCellReceive(this, segment, i, r, null);
      if (updCellResult === get_FAILED()) {
        if (compare(r, this.e1s()) < 0) {
          segment.y1r();
        }
      } else {
        segment.y1r();
        var tmp1_safe_receiver = this.b1r_1;
        var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp1_safe_receiver, updCellResult);
        if (tmp2_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          throw tmp2_safe_receiver;
        }
      }
    }
  };
  protoOf(BufferedChannel).n1r = function (globalIndex) {
    if (BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u(this))
      return Unit$instance;
    while (compare(BufferedChannel$_get_bufferEndCounter__5q9ugm(this), globalIndex) <= 0) {
    }
    // Inline function 'kotlin.repeat' call
    var times = get_EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS();
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var b = BufferedChannel$_get_bufferEndCounter__5q9ugm(this);
        // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
        var this_0 = this.f1r_1.kotlinx$atomicfu$value;
        var ebCompleted = bitwiseAnd(this_0, new Long(-1, 1073741823));
        if (equalsLong(b, ebCompleted) && equalsLong(b, BufferedChannel$_get_bufferEndCounter__5q9ugm(this)))
          return Unit$instance;
      }
       while (inductionVariable < times);
    var tmp0 = this.f1r_1;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
        var tmp$ret$5 = bitwiseAnd(cur, new Long(-1, 1073741823));
        var upd = constructEBCompletedAndPauseFlag(tmp$ret$5, true);
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          break $l$block;
        }
      }
    }
    while (true) {
      var b_0 = BufferedChannel$_get_bufferEndCounter__5q9ugm(this);
      var ebCompletedAndBit = this.f1r_1.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
      var ebCompleted_0 = bitwiseAnd(ebCompletedAndBit, new Long(-1, 1073741823));
      // Inline function 'kotlinx.coroutines.channels.ebPauseExpandBuffers' call
      var pauseExpandBuffers = !equalsLong(bitwiseAnd(ebCompletedAndBit, new Long(0, 1073741824)), new Long(0, 0));
      if (equalsLong(b_0, ebCompleted_0) && equalsLong(b_0, BufferedChannel$_get_bufferEndCounter__5q9ugm(this))) {
        var tmp0_0 = this.f1r_1;
        $l$block_0: {
          // Inline function 'kotlinx.atomicfu.update' call
          while (true) {
            var cur_0 = tmp0_0.kotlinx$atomicfu$value;
            // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
            var tmp$ret$10 = bitwiseAnd(cur_0, new Long(-1, 1073741823));
            var upd_0 = constructEBCompletedAndPauseFlag(tmp$ret$10, false);
            if (tmp0_0.atomicfu$compareAndSet(cur_0, upd_0)) {
              break $l$block_0;
            }
          }
        }
        return Unit$instance;
      }
      if (!pauseExpandBuffers) {
        this.f1r_1.atomicfu$compareAndSet(ebCompletedAndBit, constructEBCompletedAndPauseFlag(ebCompleted_0, true));
      }
    }
  };
  protoOf(BufferedChannel).t = function () {
    return new BufferedChannel$BufferedChannelIterator(this);
  };
  protoOf(BufferedChannel).d1s = function () {
    var tmp = this.k1r_1.kotlinx$atomicfu$value;
    return tmp == null || tmp instanceof Error ? tmp : THROW_CCE();
  };
  protoOf(BufferedChannel).a1t = function () {
    var tmp0_elvis_lhs = this.d1s();
    return tmp0_elvis_lhs == null ? new ClosedSendChannelException('Channel was closed') : tmp0_elvis_lhs;
  };
  protoOf(BufferedChannel).q1v = function () {
  };
  protoOf(BufferedChannel).r1v = function (cause) {
    return this.s1v(cause, false);
  };
  protoOf(BufferedChannel).s1f = function (cause) {
    this.u1v(cause);
  };
  protoOf(BufferedChannel).u1v = function (cause) {
    return this.s1v(cause == null ? CancellationException$CancellationException_init_$Create$('Channel was cancelled') : cause, true);
  };
  protoOf(BufferedChannel).s1v = function (cause, cancel) {
    if (cancel) {
      BufferedChannel$markCancellationStarted(this);
    }
    var closedByThisOperation = this.k1r_1.atomicfu$compareAndSet(get_NO_CLOSE_CAUSE(), cause);
    if (cancel) {
      BufferedChannel$markCancelled(this);
    } else {
      BufferedChannel$markClosed(this);
    }
    BufferedChannel$completeCloseOrCancel(this);
    // Inline function 'kotlin.also' call
    this.q1v();
    if (closedByThisOperation) {
      BufferedChannel$invokeCloseHandler(this);
    }
    return closedByThisOperation;
  };
  protoOf(BufferedChannel).t1t = function () {
    return false;
  };
  protoOf(BufferedChannel).r1t = function () {
    return BufferedChannel$_get_isClosedForSend0__oalsbu(this, this.c1r_1.kotlinx$atomicfu$value);
  };
  protoOf(BufferedChannel).f1s = function () {
    return BufferedChannel$_get_isClosedForReceive0__eb7y4v(this, this.c1r_1.kotlinx$atomicfu$value);
  };
  protoOf(BufferedChannel).v1t = function () {
    $l$loop: while (true) {
      var segment = this.h1r_1.kotlinx$atomicfu$value;
      var r = this.b1t();
      var s = this.e1s();
      if (compare(s, r) <= 0)
        return false;
      // Inline function 'kotlin.Long.div' call
      var other = get_SEGMENT_SIZE();
      var id = divide(r, fromInt(other));
      if (!equalsLong(segment.u1i_1, id)) {
        var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this, id, segment);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          if (compare(this.h1r_1.kotlinx$atomicfu$value.u1i_1, id) < 0) {
            return false;
          } else {
            continue $l$loop;
          }
        } else {
          tmp = tmp0_elvis_lhs;
        }
        segment = tmp;
      }
      segment.y1r();
      // Inline function 'kotlin.Long.rem' call
      var other_0 = get_SEGMENT_SIZE();
      var tmp$ret$1 = modulo(r, fromInt(other_0));
      var i = convertToInt(tmp$ret$1);
      if (BufferedChannel$isCellNonEmpty(this, segment, i, r))
        return true;
      // Inline function 'kotlin.Long.plus' call
      var tmp$ret$2 = add(r, fromInt(1));
      this.d1r_1.atomicfu$compareAndSet(r, tmp$ret$2);
    }
  };
  protoOf(BufferedChannel).toString = function () {
    var sb = StringBuilder$StringBuilder_init_$Create$();
    // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
    var this_0 = this.c1r_1.kotlinx$atomicfu$value;
    var tmp0_subject = convertToInt(shiftRight(this_0, 60));
    if (tmp0_subject === 2) {
      sb.q('closed,');
    } else if (tmp0_subject === 3) {
      sb.q('cancelled,');
    }
    sb.q('capacity=' + this.a1r_1 + ',');
    sb.q('data=[');
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = listOf([this.h1r_1.kotlinx$atomicfu$value, this.g1r_1.kotlinx$atomicfu$value, this.i1r_1.kotlinx$atomicfu$value]);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!(element === get_NULL_SEGMENT())) {
        destination.c1(element);
      }
    }
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlin.collections.minBy' call
      var iterator = destination.t();
      if (!iterator.u())
        throw NoSuchElementException$NoSuchElementException_init_$Create$();
      var minElem = iterator.v();
      if (!iterator.u()) {
        tmp$ret$4 = minElem;
        break $l$block;
      }
      var minValue = minElem.u1i_1;
      do {
        var e = iterator.v();
        var v = e.u1i_1;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.u());
      tmp$ret$4 = minElem;
    }
    var firstSegment = tmp$ret$4;
    var r = this.b1t();
    var s = this.e1s();
    var segment = firstSegment;
    append_elements: while (true) {
      var inductionVariable = 0;
      var last_0 = get_SEGMENT_SIZE();
      if (inductionVariable < last_0)
        process_cell: do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp0_0 = segment.u1i_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_1 = multiply(tmp0_0, fromInt(other));
          var globalCellIndex = add(this_1, fromInt(i));
          if (compare(globalCellIndex, s) >= 0 && compare(globalCellIndex, r) >= 0)
            break append_elements;
          var cellState = segment.w1q(i);
          var element_0 = segment.t1q(i);
          var tmp;
          if (!(cellState == null) && isInterface(cellState, CancellableContinuation)) {
            tmp = (compare(s, globalCellIndex) <= 0 ? compare(globalCellIndex, r) < 0 : false) ? 'receive' : (compare(r, globalCellIndex) <= 0 ? compare(globalCellIndex, s) < 0 : false) ? 'send' : 'cont';
          } else {
            if (!(cellState == null) && isInterface(cellState, SelectInstance)) {
              tmp = (compare(s, globalCellIndex) <= 0 ? compare(globalCellIndex, r) < 0 : false) ? 'onReceive' : (compare(r, globalCellIndex) <= 0 ? compare(globalCellIndex, s) < 0 : false) ? 'onSend' : 'select';
            } else {
              if (cellState instanceof ReceiveCatching) {
                tmp = 'receiveCatching';
              } else {
                if (cellState instanceof BufferedChannel$SendBroadcast) {
                  tmp = 'sendBroadcast';
                } else {
                  if (cellState instanceof WaiterEB) {
                    tmp = 'EB(' + cellState.toString() + ')';
                  } else {
                    if (equals(cellState, get_RESUMING_BY_RCV()) || equals(cellState, get_RESUMING_BY_EB())) {
                      tmp = 'resuming_sender';
                    } else {
                      if (cellState == null || (equals(cellState, get_IN_BUFFER()) || equals(cellState, get_DONE_RCV())) || (equals(cellState, get_POISONED()) || equals(cellState, get_INTERRUPTED_RCV()) || (equals(cellState, get_INTERRUPTED_SEND()) || equals(cellState, get_CHANNEL_CLOSED())))) {
                        continue process_cell;
                      } else {
                        tmp = toString(cellState);
                      }
                    }
                  }
                }
              }
            }
          }
          var cellStateString = tmp;
          if (!(element_0 == null)) {
            sb.q('(' + cellStateString + ',' + toString(element_0) + '),');
          } else {
            sb.q(cellStateString + ',');
          }
        }
         while (inductionVariable < last_0);
      var tmp4_elvis_lhs = segment.u1r();
      var tmp_0;
      if (tmp4_elvis_lhs == null) {
        break append_elements;
      } else {
        tmp_0 = tmp4_elvis_lhs;
      }
      segment = tmp_0;
    }
    if (last(sb) === Char$__init__impl__fq95zl(44)) {
      sb.sc(sb.a() - 1 | 0);
    }
    sb.q(']');
    return sb.toString();
  };
  function WaiterEB(waiter) {
    this.d1t_1 = waiter;
  }
  protoOf(WaiterEB).toString = function () {
    return 'WaiterEB(' + toString(this.d1t_1) + ')';
  };
  function initialBufferEnd(capacity) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    switch (capacity) {
      case 0:
        return new Long(0, 0);
      case 2147483647:
        return new Long(-1, 2147483647);
      default:
        return fromInt(capacity);
    }
  }
  function ReceiveCatching() {
  }
  function tryResume0(_this__u8e3s4, value, onCancellation) {
    onCancellation = onCancellation === VOID ? null : onCancellation;
    _init_properties_BufferedChannel_kt__d6uc4y();
    // Inline function 'kotlin.let' call
    var token = _this__u8e3s4.s1h(value, null, onCancellation);
    var tmp;
    if (!(token == null)) {
      _this__u8e3s4.t1h(token);
      tmp = true;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function constructEBCompletedAndPauseFlag(counter, pauseEB) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return add(pauseEB ? new Long(0, 1073741824) : new Long(0, 0), counter);
  }
  function constructSendersAndCloseStatus(counter, closeStatus) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return add(shiftLeft(fromInt(closeStatus), 60), counter);
  }
  function createSegmentFunction() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return createSegment$ref();
  }
  function createSegment(id, prev) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return new ChannelSegment(id, prev, prev.q1q(), 0);
  }
  function createSegment$ref() {
    return constructCallableReference(function (p0, p1) {
      return createSegment(p0, p1);
    }, 2, 0, 12, 'createSegment');
  }
  var properties_initialized_BufferedChannel_kt_58tjvw;
  function _init_properties_BufferedChannel_kt__d6uc4y() {
    var state = properties_initialized_BufferedChannel_kt_58tjvw;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_BufferedChannel_kt_58tjvw = 0;
    try {
      NULL_SEGMENT = new ChannelSegment(new Long(-1, -1), null, null, 0);
      SEGMENT_SIZE = systemProp('kotlinx.coroutines.bufferedChannel.segmentSize', 32);
      EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS = systemProp('kotlinx.coroutines.bufferedChannel.expandBufferCompletionWaitIterations', 10000);
      BUFFERED = new Symbol('BUFFERED');
      IN_BUFFER = new Symbol('SHOULD_BUFFER');
      RESUMING_BY_RCV = new Symbol('S_RESUMING_BY_RCV');
      RESUMING_BY_EB = new Symbol('RESUMING_BY_EB');
      POISONED = new Symbol('POISONED');
      DONE_RCV = new Symbol('DONE_RCV');
      INTERRUPTED_SEND = new Symbol('INTERRUPTED_SEND');
      INTERRUPTED_RCV = new Symbol('INTERRUPTED_RCV');
      CHANNEL_CLOSED = new Symbol('CHANNEL_CLOSED');
      SUSPEND = new Symbol('SUSPEND');
      SUSPEND_NO_WAITER = new Symbol('SUSPEND_NO_WAITER');
      FAILED = new Symbol('FAILED');
      NO_RECEIVE_RESULT = new Symbol('NO_RECEIVE_RESULT');
      CLOSE_HANDLER_CLOSED = new Symbol('CLOSE_HANDLER_CLOSED');
      CLOSE_HANDLER_INVOKED = new Symbol('CLOSE_HANDLER_INVOKED');
      NO_CLOSE_CAUSE = new Symbol('NO_CLOSE_CAUSE');
    } catch ($p) {
      var reason = $p;
      properties_initialized_BufferedChannel_kt_58tjvw = 2;
      staticInitializationFailure(reason);
    }
  }
  var Channel$Factory$instance;
  function Channel$Factory$getInstance() {
    Channel$static_init();
    return Channel$Factory$instance;
  }
  var Channel$static_init_state;
  function Channel$static_init() {
    var state = Channel$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Channel);
    }
    Channel$static_init_state = 0;
    try {
      if (Channel$Factory$instance == null)
        new Channel$Factory();
    } catch ($p) {
      var reason = $p;
      Channel$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Channel$Factory() {
    Channel$Factory$instance = this;
    this.w1v_1 = 2147483647;
    this.x1v_1 = 0;
    this.y1v_1 = -1;
    this.z1v_1 = -2;
    this.a1w_1 = -3;
    this.b1w_1 = 'kotlinx.coroutines.channels.defaultBuffer';
    this.c1w_1 = systemProp('kotlinx.coroutines.channels.defaultBuffer', 64, 1, 2147483646);
  }
  function Channel() {
  }
  function ReceiveChannel() {
  }
  function SendChannel() {
  }
  var ChannelResult$Companion$instance;
  function ChannelResult$Companion$getInstance() {
    ChannelResult$static_init();
    return ChannelResult$Companion$instance;
  }
  var ChannelResult$static_init_state;
  function ChannelResult$static_init() {
    var state = ChannelResult$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelResult);
    }
    ChannelResult$static_init_state = 0;
    try {
      if (ChannelResult$Companion$instance == null)
        new ChannelResult$Companion();
    } catch ($p) {
      var reason = $p;
      ChannelResult$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ChannelResult$__init__impl__l10mez(holder) {
    ChannelResult$static_init();
    return holder;
  }
  function ChannelResult$__get_holder__impl__df50ig($this) {
    return $this;
  }
  function ChannelResult$__get_isSuccess__impl__hfis29($this) {
    return !(ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Failed);
  }
  function ChannelResult$__get_isClosed__impl__kdsl42($this) {
    return ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Closed;
  }
  function ChannelResult$getOrNull_impl_wuf2zz($this) {
    var tmp;
    if (!(ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Failed)) {
      tmp = ChannelResult$__get_holder__impl__df50ig($this);
    } else {
      tmp = null;
    }
    return tmp;
  }
  function ChannelResult$exceptionOrNull_impl_s0ay60($this) {
    var tmp = ChannelResult$__get_holder__impl__df50ig($this);
    var tmp0_safe_receiver = tmp instanceof ChannelResult$Closed ? tmp : null;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.d1w_1;
  }
  function ChannelResult$Failed() {
  }
  protoOf(ChannelResult$Failed).toString = function () {
    return 'Failed';
  };
  function ChannelResult$Closed(cause) {
    ChannelResult$Failed.call(this);
    this.d1w_1 = cause;
  }
  protoOf(ChannelResult$Closed).equals = function (other) {
    var tmp;
    if (other instanceof ChannelResult$Closed) {
      tmp = equals(this.d1w_1, other.d1w_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ChannelResult$Closed).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.d1w_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(ChannelResult$Closed).toString = function () {
    return 'Closed(' + toString_0(this.d1w_1) + ')';
  };
  function ChannelResult$Companion() {
    ChannelResult$Companion$instance = this;
    this.f1t_1 = new ChannelResult$Failed();
  }
  protoOf(ChannelResult$Companion).g1t = function (value) {
    return ChannelResult$__init__impl__l10mez(value);
  };
  protoOf(ChannelResult$Companion).o1v = function () {
    return ChannelResult$__init__impl__l10mez(this.f1t_1);
  };
  protoOf(ChannelResult$Companion).u1t = function (cause) {
    return ChannelResult$__init__impl__l10mez(new ChannelResult$Closed(cause));
  };
  function ChannelResult$toString_impl_1t8moz($this) {
    var tmp;
    if (ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Closed) {
      tmp = ChannelResult$__get_holder__impl__df50ig($this).toString();
    } else {
      tmp = 'Value(' + toString_0(ChannelResult$__get_holder__impl__df50ig($this)) + ')';
    }
    return tmp;
  }
  function ChannelResult$hashCode_impl_nkejhu($this) {
    return $this == null ? 0 : hashCode($this);
  }
  function ChannelResult$equals_impl_8ya4pi($this, other) {
    if (!(other instanceof ChannelResult))
      return false;
    var tmp0_other_with_cast = other.x1t_1;
    if (!equals($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function ChannelResult(holder) {
    ChannelResult$Companion$getInstance();
    this.x1t_1 = holder;
  }
  protoOf(ChannelResult).toString = function () {
    return ChannelResult$toString_impl_1t8moz(this.x1t_1);
  };
  protoOf(ChannelResult).hashCode = function () {
    return ChannelResult$hashCode_impl_nkejhu(this.x1t_1);
  };
  protoOf(ChannelResult).equals = function (other) {
    return ChannelResult$equals_impl_8ya4pi(this.x1t_1, other);
  };
  function ClosedReceiveChannelException(message) {
    NoSuchElementException$NoSuchElementException_init_$Init$(message, this);
    captureStack(this, ClosedReceiveChannelException);
  }
  function ClosedSendChannelException(message) {
    IllegalStateException$IllegalStateException_init_$Init$(message, this);
    captureStack(this, ClosedSendChannelException);
  }
  function Channel_0(capacity, onBufferOverflow, onUndeliveredElement) {
    capacity = capacity === VOID ? 0 : capacity;
    onBufferOverflow = onBufferOverflow === VOID ? BufferOverflow$SUSPEND$getInstance() : onBufferOverflow;
    onUndeliveredElement = onUndeliveredElement === VOID ? null : onUndeliveredElement;
    switch (capacity) {
      case 0:
        var tmp = onBufferOverflow.equals(BufferOverflow$SUSPEND$getInstance()) ? new BufferedChannel(0, onUndeliveredElement) : new ConflatedBufferedChannel(1, onBufferOverflow, onUndeliveredElement);
        break;
      case -1:
        // Inline function 'kotlin.require' call

        if (!onBufferOverflow.equals(BufferOverflow$SUSPEND$getInstance())) {
          var message = 'CONFLATED capacity cannot be used with non-default onBufferOverflow';
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
        }

        tmp = new ConflatedBufferedChannel(1, BufferOverflow$DROP_OLDEST$getInstance(), onUndeliveredElement);
        break;
      case 2147483647:
        tmp = new BufferedChannel(2147483647, onUndeliveredElement);
        break;
      case -2:
        tmp = onBufferOverflow.equals(BufferOverflow$SUSPEND$getInstance()) ? new BufferedChannel(Channel$Factory$getInstance().c1w_1, onUndeliveredElement) : new ConflatedBufferedChannel(1, onBufferOverflow, onUndeliveredElement);
        break;
      default:
        tmp = onBufferOverflow === BufferOverflow$SUSPEND$getInstance() ? new BufferedChannel(capacity, onUndeliveredElement) : new ConflatedBufferedChannel(capacity, onBufferOverflow, onUndeliveredElement);
        break;
    }
    return tmp;
  }
  var ChannelCoroutine$static_init_state;
  function ChannelCoroutine$static_init() {
    var state = ChannelCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelCoroutine);
    }
    ChannelCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      ChannelCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ChannelCoroutine(parentContext, _channel, initParentJob, active) {
    ChannelCoroutine$static_init();
    AbstractCoroutine.call(this, parentContext, initParentJob, active);
    this.h1w_1 = _channel;
  }
  protoOf(ChannelCoroutine).s1f = function (cause) {
    if (this.f1f())
      return Unit$instance;
    var tmp;
    if (cause == null) {
      // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
      tmp = new JobCancellationException(null == null ? this.n1e() : null, null, this);
    } else {
      tmp = cause;
    }
    this.u1f(tmp);
  };
  protoOf(ChannelCoroutine).v1v = function (cause, $super) {
    return this.t1f(cause, $super == null || $super instanceof ChannelCoroutine ? $super : THROW_CCE());
  };
  protoOf(ChannelCoroutine).u1f = function (cause) {
    var exception = this.k1f(cause);
    this.h1w_1.s1f(exception);
    this.x1f(exception);
  };
  protoOf(ChannelCoroutine).r1t = function () {
    return this.h1w_1.r1t();
  };
  protoOf(ChannelCoroutine).m1v = function (element, $completion) {
    return this.h1w_1.m1v(element, $completion);
  };
  protoOf(ChannelCoroutine).n1v = function (element) {
    return this.h1w_1.n1v(element);
  };
  protoOf(ChannelCoroutine).r1v = function (cause) {
    return this.h1w_1.r1v(cause);
  };
  protoOf(ChannelCoroutine).p1v = function ($completion) {
    return this.h1w_1.p1v($completion);
  };
  protoOf(ChannelCoroutine).t = function () {
    return this.h1w_1.t();
  };
  function cancelConsumed(_this__u8e3s4, cause) {
    var tmp;
    if (cause == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0_elvis_lhs = cause instanceof CancellationException ? cause : null;
      tmp = tmp0_elvis_lhs == null ? CancellationException_0('Channel was consumed, consumer had failed', cause) : tmp0_elvis_lhs;
    }
    _this__u8e3s4.s1f(tmp);
  }
  function ConflatedBufferedChannel$trySendImpl($this, element, isSendOp) {
    return $this.v1w_1 === BufferOverflow$DROP_LATEST$getInstance() ? ConflatedBufferedChannel$trySendDropLatest($this, element, isSendOp) : ConflatedBufferedChannel$trySendDropOldest($this, element);
  }
  function ConflatedBufferedChannel$trySendDropLatest($this, element, isSendOp) {
    var result = protoOf(BufferedChannel).n1v.call($this, element);
    if (ChannelResult$__get_isSuccess__impl__hfis29(result) || ChannelResult$__get_isClosed__impl__kdsl42(result))
      return result;
    if (isSendOp) {
      var tmp0_safe_receiver = $this.b1r_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp0_safe_receiver, element);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        throw tmp1_safe_receiver;
      }
    }
    return ChannelResult$Companion$getInstance().g1t(Unit$instance);
  }
  function ConflatedBufferedChannel$trySendDropOldest($this, element) {
    var tmp4 = get_BUFFERED();
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImpl' call
      var segment = BufferedChannel$access$_get_sendSegment__wdza2u($this).kotlinx$atomicfu$value;
      $l$loop_0: while (true) {
        var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds($this).atomicfu$getAndIncrement$long();
        var s = bitwiseAnd(sendersAndCloseStatusCur, new Long(-1, 268435455));
        var closed = BufferedChannel$access$_get_isClosedForSend0__v4n7ai($this, sendersAndCloseStatusCur);
        // Inline function 'kotlin.Long.div' call
        var other = get_SEGMENT_SIZE();
        var id = divide(s, fromInt(other));
        // Inline function 'kotlin.Long.rem' call
        var other_0 = get_SEGMENT_SIZE();
        var tmp$ret$3 = modulo(s, fromInt(other_0));
        var i = convertToInt(tmp$ret$3);
        if (!equalsLong(segment.u1i_1, id)) {
          var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend($this, id, segment);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            if (closed) {
              return ChannelResult$Companion$getInstance().u1t($this.a1t());
            } else {
              continue $l$loop_0;
            }
          } else {
            tmp = tmp0_elvis_lhs;
          }
          segment = tmp;
        }
        switch (BufferedChannel$access$updateCellSend($this, segment, i, element, s, tmp4, closed)) {
          case 0:
            segment.y1r();
            return ChannelResult$Companion$getInstance().g1t(Unit$instance);
          case 1:
            return ChannelResult$Companion$getInstance().g1t(Unit$instance);
          case 2:
            if (closed) {
              segment.o1r();
              return ChannelResult$Companion$getInstance().u1t($this.a1t());
            }

            var tmp2_safe_receiver = !(tmp4 == null) && isInterface(tmp4, Waiter) ? tmp4 : null;
            if (tmp2_safe_receiver == null)
              null;
            else {
              BufferedChannel$access$prepareSenderForSuspension($this, tmp2_safe_receiver, segment, i);
            }

            var tmp0 = segment.u1i_1;
            // Inline function 'kotlin.Long.times' call

            var other_1 = get_SEGMENT_SIZE();
            // Inline function 'kotlin.Long.plus' call

            var this_0 = multiply(tmp0, fromInt(other_1));
            var tmp$ret$10 = add(this_0, fromInt(i));
            $this.s1t(tmp$ret$10);
            return ChannelResult$Companion$getInstance().g1t(Unit$instance);
          case 4:
            if (compare(s, $this.b1t()) < 0) {
              segment.y1r();
            }

            return ChannelResult$Companion$getInstance().u1t($this.a1t());
          case 5:
            segment.y1r();
            continue $l$loop_0;
          case 3:
            // Inline function 'kotlin.error' call

            var message = 'unexpected';
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    return tmp$ret$0;
  }
  function ConflatedBufferedChannel(capacity, onBufferOverflow, onUndeliveredElement) {
    onUndeliveredElement = onUndeliveredElement === VOID ? null : onUndeliveredElement;
    BufferedChannel.call(this, capacity, onUndeliveredElement);
    this.u1w_1 = capacity;
    this.v1w_1 = onBufferOverflow;
    // Inline function 'kotlin.require' call
    if (!!(this.v1w_1 === BufferOverflow$SUSPEND$getInstance())) {
      var message = 'This implementation does not support suspension for senders, use ' + getKClass(BufferedChannel).o() + ' instead';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(this.u1w_1 >= 1)) {
      var message_0 = 'Buffered channel capacity must be at least 1, but ' + this.u1w_1 + ' was specified';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
  }
  protoOf(ConflatedBufferedChannel).t1t = function () {
    return this.v1w_1.equals(BufferOverflow$DROP_OLDEST$getInstance());
  };
  protoOf(ConflatedBufferedChannel).m1v = function (element, $completion) {
    // Inline function 'kotlinx.coroutines.channels.onClosed' call
    var this_0 = ConflatedBufferedChannel$trySendImpl(this, element, true);
    if (ChannelResult$__get_holder__impl__df50ig(this_0) instanceof ChannelResult$Closed) {
      ChannelResult$exceptionOrNull_impl_s0ay60(this_0);
      var tmp0_safe_receiver = this.b1r_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp0_safe_receiver, element);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        addSuppressed(tmp1_safe_receiver, this.a1t());
        throw tmp1_safe_receiver;
      }
      throw this.a1t();
    }
    return Unit$instance;
  };
  protoOf(ConflatedBufferedChannel).n1v = function (element) {
    return ConflatedBufferedChannel$trySendImpl(this, element, false);
  };
  function produce(_this__u8e3s4, context, capacity, block) {
    context = context === VOID ? EmptyCoroutineContext$getInstance() : context;
    capacity = capacity === VOID ? 0 : capacity;
    return produce_0(_this__u8e3s4, context, capacity, BufferOverflow$SUSPEND$getInstance(), CoroutineStart$DEFAULT$getInstance(), null, block);
  }
  function ProducerScope() {
  }
  function produce_0(_this__u8e3s4, context, capacity, onBufferOverflow, start, onCompletion, block) {
    context = context === VOID ? EmptyCoroutineContext$getInstance() : context;
    capacity = capacity === VOID ? 0 : capacity;
    onBufferOverflow = onBufferOverflow === VOID ? BufferOverflow$SUSPEND$getInstance() : onBufferOverflow;
    start = start === VOID ? CoroutineStart$DEFAULT$getInstance() : start;
    onCompletion = onCompletion === VOID ? null : onCompletion;
    var channel = Channel_0(capacity, onBufferOverflow);
    var newContext = newCoroutineContext(_this__u8e3s4, context);
    var coroutine = new ProducerCoroutine(newContext, channel);
    if (!(onCompletion == null)) {
      coroutine.l1f(onCompletion);
    }
    coroutine.x1e(start, coroutine, block);
    return coroutine;
  }
  var ProducerCoroutine$static_init_state;
  function ProducerCoroutine$static_init() {
    var state = ProducerCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ProducerCoroutine);
    }
    ProducerCoroutine$static_init_state = 0;
    try {
      ChannelCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      ProducerCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ProducerCoroutine(parentContext, channel) {
    ProducerCoroutine$static_init();
    ChannelCoroutine.call(this, parentContext, channel, true, true);
  }
  protoOf(ProducerCoroutine).k1e = function () {
    return protoOf(ChannelCoroutine).k1e.call(this);
  };
  protoOf(ProducerCoroutine).a1x = function (value) {
    this.h1w_1.t1v();
  };
  protoOf(ProducerCoroutine).l1e = function (value) {
    var tmp = ensureNotNull(value);
    return this.a1x(tmp instanceof Unit ? tmp : THROW_CCE());
  };
  protoOf(ProducerCoroutine).m1e = function (cause, handled) {
    var processed = this.h1w_1.r1v(cause);
    if (!processed && !handled) {
      handleCoroutineException(this.i1e_1, cause);
    }
  };
  protoOf(ProducerCoroutine).v1v = function (cause, $super) {
    return this.t1f(cause, $super == null || $super instanceof ProducerCoroutine ? $super : THROW_CCE());
  };
  function get_CLOSED() {
    _init_properties_ConcurrentLinkedList_kt__5gcgzy();
    return CLOSED;
  }
  var CLOSED;
  function Segment(id, prev, pointers) {
    ConcurrentLinkedListNode.call(this, prev);
    this.u1i_1 = id;
    this.v1i_1 = atomic$int$1(pointers << 16);
  }
  protoOf(Segment).p1r = function () {
    return this.v1i_1.kotlinx$atomicfu$value === this.r1q() && !this.w1r();
  };
  protoOf(Segment).q1r = function () {
    var tmp0 = this.v1i_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlinx.coroutines.internal.addConditionally' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        if (!(!(cur === this.r1q()) || this.w1r())) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        if (tmp0.atomicfu$compareAndSet(cur, cur + 65536 | 0)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(Segment).r1r = function () {
    return this.v1i_1.atomicfu$addAndGet(-65536) === this.r1q() && !this.w1r();
  };
  protoOf(Segment).o1r = function () {
    if (this.v1i_1.atomicfu$incrementAndGet() === this.r1q()) {
      this.o4();
    }
  };
  function close(_this__u8e3s4) {
    _init_properties_ConcurrentLinkedList_kt__5gcgzy();
    var cur = _this__u8e3s4;
    while (true) {
      // Inline function 'kotlinx.coroutines.internal.ConcurrentLinkedListNode.nextOrIfClosed' call
      var this_0 = cur;
      // Inline function 'kotlin.let' call
      var it = ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9(this_0);
      var tmp;
      if (it === access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy()) {
        return cur;
      } else {
        tmp = it == null || it instanceof ConcurrentLinkedListNode ? it : THROW_CCE();
      }
      var next = tmp;
      if (next === null) {
        if (cur.z1r())
          return cur;
      } else {
        cur = next;
      }
    }
  }
  function SegmentOrClosed$__init__impl__70wtqb(value) {
    return value;
  }
  function SegmentOrClosed$_get_value__yn4urm($this) {
    return $this;
  }
  function SegmentOrClosed$__get_isClosed__impl__begusg($this) {
    return SegmentOrClosed$_get_value__yn4urm($this) === get_CLOSED();
  }
  function SegmentOrClosed$__get_segment__impl__76qqdx($this) {
    var tmp;
    if (SegmentOrClosed$_get_value__yn4urm($this) === get_CLOSED()) {
      // Inline function 'kotlin.error' call
      var message = 'Does not contain segment';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      var tmp_0 = ensureNotNull(SegmentOrClosed$_get_value__yn4urm($this));
      tmp = tmp_0 instanceof Segment ? tmp_0 : THROW_CCE();
    }
    return tmp;
  }
  function SegmentOrClosed$toString_impl_tv62u9($this) {
    return 'SegmentOrClosed(' + 'value=' + toString_0($this) + ')';
  }
  function SegmentOrClosed$hashCode_impl_jes2c0($this) {
    return $this == null ? 0 : hashCode($this);
  }
  function SegmentOrClosed$equals_impl_vlht7w($this, other) {
    if (!(other instanceof SegmentOrClosed))
      return false;
    var tmp0_other_with_cast = other.w1t_1;
    if (!equals($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function SegmentOrClosed(value) {
    this.w1t_1 = value;
  }
  protoOf(SegmentOrClosed).toString = function () {
    return SegmentOrClosed$toString_impl_tv62u9(this.w1t_1);
  };
  protoOf(SegmentOrClosed).hashCode = function () {
    return SegmentOrClosed$hashCode_impl_jes2c0(this.w1t_1);
  };
  protoOf(SegmentOrClosed).equals = function (other) {
    return SegmentOrClosed$equals_impl_vlht7w(this.w1t_1, other);
  };
  function ConcurrentLinkedListNode$_get_nextOrClosed__46i2wz($this) {
    return $this.s1r_1.kotlinx$atomicfu$value;
  }
  function ConcurrentLinkedListNode$_get_aliveSegmentLeft__fmgsgi($this) {
    var cur = $this.x1r();
    while (!(cur === null) && cur.p1r())
      cur = cur.t1r_1.kotlinx$atomicfu$value;
    return cur;
  }
  function ConcurrentLinkedListNode$_get_aliveSegmentRight__9yujg9($this) {
    // Inline function 'kotlinx.coroutines.assert' call
    var cur = ensureNotNull($this.u1r());
    while (cur.p1r()) {
      var tmp0_elvis_lhs = cur.u1r();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return cur;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      cur = tmp;
    }
    return cur;
  }
  function ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9($this) {
    return ConcurrentLinkedListNode$_get_nextOrClosed__46i2wz($this);
  }
  function ConcurrentLinkedListNode(prev) {
    this.s1r_1 = atomic$ref$1(null);
    this.t1r_1 = atomic$ref$1(prev);
  }
  protoOf(ConcurrentLinkedListNode).u1r = function () {
    // Inline function 'kotlinx.coroutines.internal.ConcurrentLinkedListNode.nextOrIfClosed' call
    // Inline function 'kotlin.let' call
    var it = ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9(this);
    var tmp;
    if (it === access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy()) {
      return null;
    } else {
      tmp = it == null || it instanceof ConcurrentLinkedListNode ? it : THROW_CCE();
    }
    return tmp;
  };
  protoOf(ConcurrentLinkedListNode).v1r = function (value) {
    return this.s1r_1.atomicfu$compareAndSet(null, value);
  };
  protoOf(ConcurrentLinkedListNode).w1r = function () {
    return this.u1r() == null;
  };
  protoOf(ConcurrentLinkedListNode).x1r = function () {
    return this.t1r_1.kotlinx$atomicfu$value;
  };
  protoOf(ConcurrentLinkedListNode).y1r = function () {
    // Inline function 'kotlinx.atomicfu.AtomicRef.lazySet' call
    this.t1r_1.kotlinx$atomicfu$value = null;
  };
  protoOf(ConcurrentLinkedListNode).z1r = function () {
    return this.s1r_1.atomicfu$compareAndSet(null, get_CLOSED());
  };
  protoOf(ConcurrentLinkedListNode).o4 = function () {
    // Inline function 'kotlinx.coroutines.assert' call
    if (this.w1r())
      return Unit$instance;
    $l$loop_0: while (true) {
      var prev = ConcurrentLinkedListNode$_get_aliveSegmentLeft__fmgsgi(this);
      var next = ConcurrentLinkedListNode$_get_aliveSegmentRight__9yujg9(this);
      var tmp0 = next.t1r_1;
      $l$block: {
        // Inline function 'kotlinx.atomicfu.update' call
        while (true) {
          var cur = tmp0.kotlinx$atomicfu$value;
          var upd = cur === null ? null : prev;
          if (tmp0.atomicfu$compareAndSet(cur, upd)) {
            break $l$block;
          }
        }
      }
      if (!(prev === null))
        prev.s1r_1.kotlinx$atomicfu$value = next;
      if (next.p1r() && !next.w1r())
        continue $l$loop_0;
      if (!(prev === null) && prev.p1r())
        continue $l$loop_0;
      return Unit$instance;
    }
  };
  function findSegmentInternal(_this__u8e3s4, id, createNewSegment) {
    _init_properties_ConcurrentLinkedList_kt__5gcgzy();
    var cur = _this__u8e3s4;
    $l$loop: while (compare(cur.u1i_1, id) < 0 || cur.p1r()) {
      // Inline function 'kotlinx.coroutines.internal.ConcurrentLinkedListNode.nextOrIfClosed' call
      var this_0 = cur;
      // Inline function 'kotlin.let' call
      var it = ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9(this_0);
      var tmp;
      if (it === access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy()) {
        return SegmentOrClosed$__init__impl__70wtqb(get_CLOSED());
      } else {
        tmp = it == null || it instanceof ConcurrentLinkedListNode ? it : THROW_CCE();
      }
      var next = tmp;
      if (!(next == null)) {
        cur = next;
        continue $l$loop;
      }
      // Inline function 'kotlin.Long.plus' call
      var this_1 = cur.u1i_1;
      var newTail = createNewSegment(add(this_1, fromInt(1)), cur);
      if (cur.v1r(newTail)) {
        if (cur.p1r()) {
          cur.o4();
        }
        cur = newTail;
      }
    }
    return SegmentOrClosed$__init__impl__70wtqb(cur);
  }
  function access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy() {
    return get_CLOSED();
  }
  var properties_initialized_ConcurrentLinkedList_kt_kwt434;
  function _init_properties_ConcurrentLinkedList_kt__5gcgzy() {
    var state = properties_initialized_ConcurrentLinkedList_kt_kwt434;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ConcurrentLinkedList_kt_kwt434 = 0;
    try {
      CLOSED = new Symbol('CLOSED');
    } catch ($p) {
      var reason = $p;
      properties_initialized_ConcurrentLinkedList_kt_kwt434 = 2;
      staticInitializationFailure(reason);
    }
  }
  function handleUncaughtCoroutineException(context, exception) {
    var _iterator__ex2g4s = get_platformExceptionHandlers().t();
    while (_iterator__ex2g4s.u()) {
      var handler = _iterator__ex2g4s.v();
      try {
        handler.r1l(context, exception);
      } catch ($p) {
        if ($p instanceof ExceptionSuccessfullyProcessed) {
          var _unused_var__etf5q3 = $p;
          return Unit$instance;
        } else {
          if ($p instanceof Error) {
            var t = $p;
            propagateExceptionFinalResort(handlerException(exception, t));
          } else {
            throw $p;
          }
        }
      }
    }
    try {
      addSuppressed(exception, new DiagnosticCoroutineContextException(context));
    } catch ($p_0) {
      if ($p_0 instanceof Error) {
        var e = $p_0;
      } else {
        throw $p_0;
      }
    }
    propagateExceptionFinalResort(exception);
  }
  function ExceptionSuccessfullyProcessed() {
  }
  function get_UNDEFINED() {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    return UNDEFINED;
  }
  var UNDEFINED;
  function get_REUSABLE_CLAIMED() {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    return REUSABLE_CLAIMED;
  }
  var REUSABLE_CLAIMED;
  function resumeCancellableWithInternal(_this__u8e3s4, result) {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    var tmp;
    if (_this__u8e3s4 instanceof DispatchedContinuation) {
      // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeCancellableWith' call
      var state = toState_0(result);
      if (safeIsDispatchNeeded(_this__u8e3s4.h1i_1, _this__u8e3s4.y8())) {
        _this__u8e3s4.j1i_1 = state;
        _this__u8e3s4.q1i_1 = 1;
        safeDispatch(_this__u8e3s4.h1i_1, _this__u8e3s4.y8(), _this__u8e3s4);
      } else {
        $l$block: {
          // Inline function 'kotlinx.coroutines.internal.executeUnconfined' call
          // Inline function 'kotlinx.coroutines.assert' call
          var eventLoop = ThreadLocalEventLoop$getInstance().k1m();
          if (false && eventLoop.f1m()) {
            break $l$block;
          }
          if (eventLoop.e1m()) {
            _this__u8e3s4.j1i_1 = state;
            _this__u8e3s4.q1i_1 = 1;
            eventLoop.d1m(_this__u8e3s4);
          } else {
            // Inline function 'kotlinx.coroutines.runUnconfinedEventLoop' call
            eventLoop.g1m(true);
            try {
              var tmp$ret$5;
              $l$block_0: {
                // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeCancelled' call
                var job = _this__u8e3s4.y8().f9(Job$Key$instance);
                if (!(job == null) && !job.k1e()) {
                  var cause = job.i1f();
                  _this__u8e3s4.k1j(state, cause);
                  // Inline function 'kotlin.coroutines.resumeWithException' call
                  // Inline function 'kotlin.Result$Companion.failure' call
                  var tmp$ret$7 = Result$__init__impl__6qmjmw(createFailure(cause));
                  _this__u8e3s4.d9(tmp$ret$7);
                  tmp$ret$5 = true;
                  break $l$block_0;
                }
                tmp$ret$5 = false;
              }
              if (!tmp$ret$5) {
                // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeUndispatchedWith' call
                _this__u8e3s4.i1i_1;
                // Inline function 'kotlinx.coroutines.withContinuationContext' call
                _this__u8e3s4.k1i_1;
                _this__u8e3s4.i1i_1.d9(result);
              }
              while (!!eventLoop.c1m()) {
              }
            } catch ($p) {
              if ($p instanceof Error) {
                var e = $p;
                _this__u8e3s4.e1k(e);
              } else {
                throw $p;
              }
            }
            finally {
              eventLoop.h1m(true);
            }
          }
        }
      }
      tmp = Unit$instance;
    } else {
      _this__u8e3s4.d9(result);
      tmp = Unit$instance;
    }
    return tmp;
  }
  function DispatchedContinuation$_get_reusableCancellableContinuation__77pdvf($this) {
    var tmp = $this.l1i_1.kotlinx$atomicfu$value;
    return tmp instanceof CancellableContinuationImpl ? tmp : null;
  }
  function DispatchedContinuation(dispatcher, continuation) {
    DispatchedTask.call(this, -1);
    this.h1i_1 = dispatcher;
    this.i1i_1 = continuation;
    this.j1i_1 = get_UNDEFINED();
    this.k1i_1 = threadContextElements(this.y8());
    this.l1i_1 = atomic$ref$1(null);
  }
  protoOf(DispatchedContinuation).p1i = function () {
    return !(this.l1i_1.kotlinx$atomicfu$value == null);
  };
  protoOf(DispatchedContinuation).b1x = function () {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.l1i_1;
    while (true) {
      if (!(this_0.kotlinx$atomicfu$value === get_REUSABLE_CLAIMED()))
        return Unit$instance;
    }
  };
  protoOf(DispatchedContinuation).p1l = function () {
    this.b1x();
    var tmp0_safe_receiver = DispatchedContinuation$_get_reusableCancellableContinuation__77pdvf(this);
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.g1j();
    }
  };
  protoOf(DispatchedContinuation).m1i = function () {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.l1i_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (state === null) {
        this.l1i_1.kotlinx$atomicfu$value = get_REUSABLE_CLAIMED();
        return null;
      } else {
        if (state instanceof CancellableContinuationImpl) {
          if (this.l1i_1.atomicfu$compareAndSet(state, get_REUSABLE_CLAIMED())) {
            return state instanceof CancellableContinuationImpl ? state : THROW_CCE();
          }
        } else {
          if (state !== get_REUSABLE_CLAIMED()) {
            if (!(state instanceof Error)) {
              // Inline function 'kotlin.error' call
              var message = 'Inconsistent state ' + toString(state);
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }
          }
        }
      }
    }
  };
  protoOf(DispatchedContinuation).s1j = function (continuation) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.l1i_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (state === get_REUSABLE_CLAIMED()) {
        if (this.l1i_1.atomicfu$compareAndSet(get_REUSABLE_CLAIMED(), continuation))
          return null;
      } else {
        if (state instanceof Error) {
          // Inline function 'kotlin.require' call
          // Inline function 'kotlin.require' call
          if (!this.l1i_1.atomicfu$compareAndSet(state, null)) {
            var message = 'Failed requirement.';
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
          }
          return state;
        } else {
          // Inline function 'kotlin.error' call
          var message_0 = 'Inconsistent state ' + toString_0(state);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
        }
      }
    }
  };
  protoOf(DispatchedContinuation).r1i = function (cause) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.l1i_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (equals(state, get_REUSABLE_CLAIMED())) {
        if (this.l1i_1.atomicfu$compareAndSet(get_REUSABLE_CLAIMED(), cause))
          return true;
      } else {
        if (state instanceof Error)
          return true;
        else {
          if (this.l1i_1.atomicfu$compareAndSet(state, null))
            return false;
        }
      }
    }
  };
  protoOf(DispatchedContinuation).j1j = function () {
    var state = this.j1i_1;
    // Inline function 'kotlinx.coroutines.assert' call
    this.j1i_1 = get_UNDEFINED();
    return state;
  };
  protoOf(DispatchedContinuation).h1j = function () {
    return this;
  };
  protoOf(DispatchedContinuation).d9 = function (result) {
    var state = toState_0(result);
    if (safeIsDispatchNeeded(this.h1i_1, this.y8())) {
      this.j1i_1 = state;
      this.q1i_1 = 0;
      safeDispatch(this.h1i_1, this.y8(), this);
    } else {
      $l$block: {
        // Inline function 'kotlinx.coroutines.internal.executeUnconfined' call
        // Inline function 'kotlinx.coroutines.assert' call
        var eventLoop = ThreadLocalEventLoop$getInstance().k1m();
        if (false && eventLoop.f1m()) {
          break $l$block;
        }
        if (eventLoop.e1m()) {
          this.j1i_1 = state;
          this.q1i_1 = 0;
          eventLoop.d1m(this);
        } else {
          // Inline function 'kotlinx.coroutines.runUnconfinedEventLoop' call
          eventLoop.g1m(true);
          try {
            this.y8();
            // Inline function 'kotlinx.coroutines.withCoroutineContext' call
            this.k1i_1;
            this.i1i_1.d9(result);
            while (!!eventLoop.c1m()) {
            }
          } catch ($p) {
            if ($p instanceof Error) {
              var e = $p;
              this.e1k(e);
            } else {
              throw $p;
            }
          }
          finally {
            eventLoop.h1m(true);
          }
        }
      }
    }
  };
  protoOf(DispatchedContinuation).toString = function () {
    return 'DispatchedContinuation[' + this.h1i_1.toString() + ', ' + toDebugString(this.i1i_1) + ']';
  };
  protoOf(DispatchedContinuation).y8 = function () {
    return this.i1i_1.y8();
  };
  function safeDispatch(_this__u8e3s4, context, runnable) {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    try {
      _this__u8e3s4.o1l(context, runnable);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        throw new DispatchException(e, _this__u8e3s4, context);
      } else {
        throw $p;
      }
    }
  }
  function safeIsDispatchNeeded(_this__u8e3s4, context) {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    try {
      return _this__u8e3s4.n1l(context);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        throw new DispatchException(e, _this__u8e3s4, context);
      } else {
        throw $p;
      }
    }
  }
  var properties_initialized_DispatchedContinuation_kt_2siadq;
  function _init_properties_DispatchedContinuation_kt__tnmqc0() {
    var state = properties_initialized_DispatchedContinuation_kt_2siadq;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DispatchedContinuation_kt_2siadq = 0;
    try {
      UNDEFINED = new Symbol('UNDEFINED');
      REUSABLE_CLAIMED = new Symbol('REUSABLE_CLAIMED');
    } catch ($p) {
      var reason = $p;
      properties_initialized_DispatchedContinuation_kt_2siadq = 2;
      staticInitializationFailure(reason);
    }
  }
  function DispatchedTask(resumeMode) {
    SchedulerTask.call(this);
    this.q1i_1 = resumeMode;
  }
  protoOf(DispatchedTask).k1j = function (takenState, cause) {
  };
  protoOf(DispatchedTask).r1j = function (state) {
    return state;
  };
  protoOf(DispatchedTask).b1k = function (state) {
    var tmp0_safe_receiver = state instanceof CompletedExceptionally ? state : null;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p1e_1;
  };
  protoOf(DispatchedTask).d1k = function () {
    // Inline function 'kotlinx.coroutines.assert' call
    try {
      var tmp = this.h1j();
      var delegate = tmp instanceof DispatchedContinuation ? tmp : THROW_CCE();
      var continuation = delegate.i1i_1;
      // Inline function 'kotlinx.coroutines.withContinuationContext' call
      delegate.k1i_1;
      var context = continuation.y8();
      var state = this.j1j();
      var exception = this.b1k(state);
      var job = exception == null && get_isCancellableMode(this.q1i_1) ? context.f9(Job$Key$instance) : null;
      if (!(job == null) && !job.k1e()) {
        var cause = job.i1f();
        this.k1j(state, cause);
        // Inline function 'kotlinx.coroutines.resumeWithStackTrace' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception_0 = recoverStackTrace(cause, continuation);
        var tmp$ret$4 = Result$__init__impl__6qmjmw(createFailure(exception_0));
        continuation.d9(tmp$ret$4);
      } else {
        if (!(exception == null)) {
          // Inline function 'kotlin.coroutines.resumeWithException' call
          // Inline function 'kotlin.Result$Companion.failure' call
          var tmp$ret$6 = Result$__init__impl__6qmjmw(createFailure(exception));
          continuation.d9(tmp$ret$6);
        } else {
          // Inline function 'kotlin.coroutines.resume' call
          // Inline function 'kotlin.Result$Companion.success' call
          var value = this.r1j(state);
          var tmp$ret$8 = Result$__init__impl__6qmjmw(value);
          continuation.d9(tmp$ret$8);
        }
      }
    } catch ($p) {
      if ($p instanceof DispatchException) {
        var e = $p;
        handleCoroutineException(this.h1j().y8(), e.q1l_1);
      } else {
        if ($p instanceof Error) {
          var e_0 = $p;
          this.e1k(e_0);
        } else {
          throw $p;
        }
      }
    }
  };
  protoOf(DispatchedTask).e1k = function (exception) {
    var reason = new CoroutinesInternalError('Fatal exception in coroutines machinery for ' + toString(this) + '. ' + "Please read KDoc to 'handleFatalException' method and report this incident to maintainers", exception);
    handleCoroutineException(this.h1j().y8(), reason);
  };
  function get_isReusableMode(_this__u8e3s4) {
    return _this__u8e3s4 === 2;
  }
  function get_isCancellableMode(_this__u8e3s4) {
    return _this__u8e3s4 === 1 || _this__u8e3s4 === 2;
  }
  function dispatch(_this__u8e3s4, mode) {
    // Inline function 'kotlinx.coroutines.assert' call
    var delegate = _this__u8e3s4.h1j();
    var undispatched = mode === 4;
    var tmp;
    var tmp_0;
    if (!undispatched) {
      tmp_0 = delegate instanceof DispatchedContinuation;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = get_isCancellableMode(mode) === get_isCancellableMode(_this__u8e3s4.q1i_1);
    } else {
      tmp = false;
    }
    if (tmp) {
      var dispatcher = delegate.h1i_1;
      var context = delegate.y8();
      if (safeIsDispatchNeeded(dispatcher, context)) {
        safeDispatch(dispatcher, context, _this__u8e3s4);
      } else {
        resumeUnconfined(_this__u8e3s4);
      }
    } else {
      resume(_this__u8e3s4, delegate, undispatched);
    }
  }
  function DispatchException(cause, dispatcher, context) {
    Exception$Exception_init_$Init$('Coroutine dispatcher ' + dispatcher.toString() + ' threw an exception, context = ' + toString(context), cause, this);
    captureStack(this, DispatchException);
    this.q1l_1 = cause;
    delete this.cause;
  }
  protoOf(DispatchException).f = function () {
    return this.q1l_1;
  };
  function resumeUnconfined(_this__u8e3s4) {
    var eventLoop = ThreadLocalEventLoop$getInstance().k1m();
    if (eventLoop.e1m()) {
      eventLoop.d1m(_this__u8e3s4);
    } else {
      // Inline function 'kotlinx.coroutines.runUnconfinedEventLoop' call
      eventLoop.g1m(true);
      try {
        resume(_this__u8e3s4, _this__u8e3s4.h1j(), true);
        while (!!eventLoop.c1m()) {
        }
      } catch ($p) {
        if ($p instanceof Error) {
          var e = $p;
          _this__u8e3s4.e1k(e);
        } else {
          throw $p;
        }
      }
      finally {
        eventLoop.h1m(true);
      }
    }
  }
  function resume(_this__u8e3s4, delegate, undispatched) {
    var state = _this__u8e3s4.j1j();
    var exception = _this__u8e3s4.b1k(state);
    var tmp;
    if (!(exception == null)) {
      // Inline function 'kotlin.Result$Companion.failure' call
      tmp = Result$__init__impl__6qmjmw(createFailure(exception));
    } else {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = _this__u8e3s4.r1j(state);
      tmp = Result$__init__impl__6qmjmw(value);
    }
    var result = tmp;
    if (undispatched) {
      // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeUndispatchedWith' call
      var this_0 = delegate instanceof DispatchedContinuation ? delegate : THROW_CCE();
      this_0.i1i_1;
      // Inline function 'kotlinx.coroutines.withContinuationContext' call
      this_0.k1i_1;
      this_0.i1i_1.d9(result);
    } else {
      delegate.d9(result);
    }
  }
  function InlineList$__init__impl__o68toy(holder) {
    holder = holder === VOID ? null : holder;
    return holder;
  }
  function InlineList$_get_holder__kpzvro($this) {
    return $this;
  }
  function InlineList$plus_impl_rekzju($this, element) {
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp0_subject = InlineList$_get_holder__kpzvro($this);
    var tmp;
    if (tmp0_subject == null) {
      tmp = InlineList$__init__impl__o68toy(element);
    } else {
      if (tmp0_subject instanceof ArrayList) {
        var tmp_0 = InlineList$_get_holder__kpzvro($this);
        (tmp_0 instanceof ArrayList ? tmp_0 : THROW_CCE()).c1(element);
        tmp = InlineList$__init__impl__o68toy(InlineList$_get_holder__kpzvro($this));
      } else {
        var list = ArrayList$ArrayList_init_$Create$(4);
        list.c1(InlineList$_get_holder__kpzvro($this));
        list.c1(element);
        tmp = InlineList$__init__impl__o68toy(list);
      }
    }
    return tmp;
  }
  function InlineList$access$_get_holder__h2fieq($this) {
    return InlineList$_get_holder__kpzvro($this);
  }
  function callUndeliveredElement(_this__u8e3s4, element, context) {
    var tmp0_safe_receiver = callUndeliveredElementCatchingException(_this__u8e3s4, element, null);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      handleCoroutineException(context, tmp0_safe_receiver);
    }
  }
  function UndeliveredElementException(message, cause) {
    RuntimeException$RuntimeException_init_$Init$(message, cause, this);
    captureStack(this, UndeliveredElementException);
  }
  function callUndeliveredElementCatchingException(_this__u8e3s4, element, undeliveredElementException) {
    undeliveredElementException = undeliveredElementException === VOID ? null : undeliveredElementException;
    try {
      _this__u8e3s4(element);
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        if (!(undeliveredElementException == null) && !(undeliveredElementException.cause === ex)) {
          addSuppressed(undeliveredElementException, ex);
        } else {
          return new UndeliveredElementException('Exception in undelivered element handler for ' + toString_0(element), ex);
        }
      } else {
        throw $p;
      }
    }
    return undeliveredElementException;
  }
  var ScopeCoroutine$static_init_state;
  function ScopeCoroutine$static_init() {
    var state = ScopeCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ScopeCoroutine);
    }
    ScopeCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      ScopeCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ScopeCoroutine(context, uCont) {
    ScopeCoroutine$static_init();
    AbstractCoroutine.call(this, context, true, true);
    this.z1g_1 = uCont;
  }
  protoOf(ScopeCoroutine).d1g = function () {
    return true;
  };
  protoOf(ScopeCoroutine).u1e = function (state) {
    resumeCancellableWithInternal(intercepted(this.z1g_1), recoverResult(state, this.z1g_1));
  };
  protoOf(ScopeCoroutine).a1h = function () {
  };
  protoOf(ScopeCoroutine).t1e = function (state) {
    this.z1g_1.d9(recoverResult(state, this.z1g_1));
  };
  function ContextScope(context) {
    this.c1x_1 = context;
  }
  protoOf(ContextScope).j1e = function () {
    return this.c1x_1;
  };
  protoOf(ContextScope).toString = function () {
    return 'CoroutineScope(coroutineContext=' + toString(this.c1x_1) + ')';
  };
  function Symbol(symbol) {
    this.d1x_1 = symbol;
  }
  protoOf(Symbol).toString = function () {
    return '<' + this.d1x_1 + '>';
  };
  function systemProp(propertyName, defaultValue, minValue, maxValue) {
    minValue = minValue === VOID ? 1 : minValue;
    maxValue = maxValue === VOID ? 2147483647 : maxValue;
    return convertToInt(systemProp_0(propertyName, fromInt(defaultValue), fromInt(minValue), fromInt(maxValue)));
  }
  function systemProp_0(propertyName, defaultValue, minValue, maxValue) {
    minValue = minValue === VOID ? new Long(1, 0) : minValue;
    maxValue = maxValue === VOID ? new Long(-1, 2147483647) : maxValue;
    var tmp0_elvis_lhs = systemProp_1(propertyName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return defaultValue;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var value = tmp;
    var tmp1_elvis_lhs = toLongOrNull(value);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = "System property '" + propertyName + "' has unrecognized value '" + value + "'";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var parsed = tmp_0;
    if (!(compare(minValue, parsed) <= 0 ? compare(parsed, maxValue) <= 0 : false)) {
      // Inline function 'kotlin.error' call
      var message_0 = "System property '" + propertyName + "' should be in range " + minValue.toString() + '..' + maxValue.toString() + ", but is '" + parsed.toString() + "'";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
    }
    return parsed;
  }
  function startCoroutineCancellable(_this__u8e3s4, completion) {
    // Inline function 'kotlinx.coroutines.intrinsics.runSafely' call
    try {
      var tmp = intercepted(createCoroutineUnintercepted_0(_this__u8e3s4, completion));
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$2 = Result$__init__impl__6qmjmw(Unit$instance);
      resumeCancellableWithInternal(tmp, tmp$ret$2);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        dispatcherFailure(completion, e);
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  }
  function startCoroutineCancellable_0(_this__u8e3s4, receiver, completion) {
    // Inline function 'kotlinx.coroutines.intrinsics.runSafely' call
    try {
      var tmp = intercepted(createCoroutineUnintercepted(_this__u8e3s4, receiver, completion));
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$2 = Result$__init__impl__6qmjmw(Unit$instance);
      resumeCancellableWithInternal(tmp, tmp$ret$2);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        dispatcherFailure(completion, e);
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  }
  function startCoroutineCancellable_1(_this__u8e3s4, fatalCompletion) {
    // Inline function 'kotlinx.coroutines.intrinsics.runSafely' call
    try {
      var tmp = intercepted(_this__u8e3s4);
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$2 = Result$__init__impl__6qmjmw(Unit$instance);
      resumeCancellableWithInternal(tmp, tmp$ret$2);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        dispatcherFailure(fatalCompletion, e);
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  }
  function dispatcherFailure(completion, e) {
    var tmp;
    if (e instanceof DispatchException) {
      tmp = e.q1l_1;
    } else {
      tmp = e;
    }
    var reportException = tmp;
    // Inline function 'kotlin.Result$Companion.failure' call
    var tmp$ret$0 = Result$__init__impl__6qmjmw(createFailure(reportException));
    completion.d9(tmp$ret$0);
    throw reportException;
  }
  function startUndispatchedOrReturn(_this__u8e3s4, receiver, block) {
    return startUndispatched(_this__u8e3s4, true, receiver, block);
  }
  function startCoroutineUndispatched(_this__u8e3s4, receiver, completion) {
    // Inline function 'kotlinx.coroutines.internal.probeCoroutineCreated' call
    var actualCompletion = completion;
    var tmp;
    try {
      // Inline function 'kotlinx.coroutines.withCoroutineContext' call
      actualCompletion.y8();
      // Inline function 'kotlinx.coroutines.internal.probeCoroutineResumed' call
      // Inline function 'kotlin.coroutines.intrinsics.startCoroutineUninterceptedOrReturn' call
      tmp = startCoroutineUninterceptedOrReturnNonGeneratorVersion(_this__u8e3s4, receiver, actualCompletion);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        var tmp_0;
        if (e instanceof DispatchException) {
          tmp_0 = e.q1l_1;
        } else {
          tmp_0 = e;
        }
        var reportException = tmp_0;
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var tmp$ret$6 = Result$__init__impl__6qmjmw(createFailure(reportException));
        actualCompletion.d9(tmp$ret$6);
        return Unit$instance;
      } else {
        throw $p;
      }
    }
    var value = tmp;
    if (!(value === get_COROUTINE_SUSPENDED())) {
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$8 = Result$__init__impl__6qmjmw(value);
      actualCompletion.d9(tmp$ret$8);
    }
  }
  function startUndispatchedOrReturnIgnoreTimeout(_this__u8e3s4, receiver, block) {
    return startUndispatched(_this__u8e3s4, false, receiver, block);
  }
  function startUndispatched(_this__u8e3s4, alwaysRethrow, receiver, block) {
    var tmp;
    try {
      // Inline function 'kotlin.coroutines.intrinsics.startCoroutineUninterceptedOrReturn' call
      tmp = startCoroutineUninterceptedOrReturnNonGeneratorVersion(block, receiver, _this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof DispatchException) {
        var e = $p;
        dispatchExceptionAndMakeCompleting(_this__u8e3s4, e);
      } else {
        if ($p instanceof Error) {
          var e_0 = $p;
          tmp_0 = new CompletedExceptionally(e_0);
        } else {
          throw $p;
        }
      }
      tmp = tmp_0;
    }
    var result = tmp;
    if (result === get_COROUTINE_SUSPENDED())
      return get_COROUTINE_SUSPENDED();
    var state = _this__u8e3s4.s1e(result);
    if (state === get_COMPLETING_WAITING_CHILDREN())
      return get_COROUTINE_SUSPENDED();
    _this__u8e3s4.a1h();
    var tmp_1;
    if (state instanceof CompletedExceptionally) {
      var tmp_2;
      if (alwaysRethrow || notOwnTimeout(_this__u8e3s4, state.p1e_1)) {
        throw recoverStackTrace(state.p1e_1, _this__u8e3s4.z1g_1);
      } else {
        if (result instanceof CompletedExceptionally) {
          throw recoverStackTrace(result.p1e_1, _this__u8e3s4.z1g_1);
        } else {
          tmp_2 = result;
        }
      }
      tmp_1 = tmp_2;
    } else {
      tmp_1 = unboxState(state);
    }
    return tmp_1;
  }
  function dispatchExceptionAndMakeCompleting(_this__u8e3s4, e) {
    _this__u8e3s4.a1g(new CompletedExceptionally(e.q1l_1));
    throw recoverStackTrace(e.q1l_1, _this__u8e3s4.z1g_1);
  }
  function notOwnTimeout(_this__u8e3s4, cause) {
    var tmp;
    if (!(cause instanceof TimeoutCancellationException)) {
      tmp = true;
    } else {
      tmp = !(cause.b1q_1 === _this__u8e3s4);
    }
    return tmp;
  }
  var DUMMY_PROCESS_RESULT_FUNCTION;
  function get_STATE_REG() {
    _init_properties_Select_kt__zhm2jg();
    return STATE_REG;
  }
  var STATE_REG;
  function get_STATE_COMPLETED() {
    _init_properties_Select_kt__zhm2jg();
    return STATE_COMPLETED;
  }
  var STATE_COMPLETED;
  function get_STATE_CANCELLED() {
    _init_properties_Select_kt__zhm2jg();
    return STATE_CANCELLED;
  }
  var STATE_CANCELLED;
  function get_NO_RESULT() {
    _init_properties_Select_kt__zhm2jg();
    return NO_RESULT;
  }
  var NO_RESULT;
  var PARAM_CLAUSE_0;
  function SelectInstance() {
  }
  function SelectImplementation$trySelectInternal($this, clauseObject, internalResult) {
    $l$loop: while (true) {
      var curState = $this.l1t_1.kotlinx$atomicfu$value;
      if (isInterface(curState, CancellableContinuation)) {
        var tmp0_elvis_lhs = SelectImplementation$findClause($this, clauseObject);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var clause = tmp;
        var onCancellation = clause.h1x($this, internalResult);
        if ($this.l1t_1.atomicfu$compareAndSet(curState, clause)) {
          var cont = isInterface(curState, CancellableContinuation) ? curState : THROW_CCE();
          $this.n1t_1 = internalResult;
          if (tryResume(cont, onCancellation))
            return 0;
          $this.n1t_1 = get_NO_RESULT();
          return 2;
        }
      } else {
        var tmp_0;
        if (equals(curState, get_STATE_COMPLETED())) {
          tmp_0 = true;
        } else {
          tmp_0 = curState instanceof SelectImplementation$ClauseData;
        }
        if (tmp_0)
          return 3;
        else {
          if (equals(curState, get_STATE_CANCELLED()))
            return 2;
          else {
            if (equals(curState, get_STATE_REG())) {
              if ($this.l1t_1.atomicfu$compareAndSet(curState, listOf_0(clauseObject)))
                return 1;
            } else {
              if (isInterface(curState, KtList)) {
                if ($this.l1t_1.atomicfu$compareAndSet(curState, plus_0(curState, clauseObject)))
                  return 1;
              } else {
                // Inline function 'kotlin.error' call
                var message = 'Unexpected state: ' + toString(curState);
                throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              }
            }
          }
        }
      }
    }
  }
  function SelectImplementation$findClause($this, clauseObject) {
    var tmp0_elvis_lhs = $this.m1t_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var clauses = tmp;
    // Inline function 'kotlin.collections.find' call
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = clauses.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (element.e1x_1 === clauseObject) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$1;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'Clause with object ' + toString(clauseObject) + ' is not found';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    return tmp_0;
  }
  function SelectImplementation$ClauseData() {
  }
  protoOf(SelectImplementation$ClauseData).h1x = function (select, internalResult) {
    var tmp0_safe_receiver = this.g1x_1;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver(select, this.f1x_1, internalResult);
  };
  function SelectImplementation() {
  }
  protoOf(SelectImplementation).o1t = function (clauseObject, result) {
    return TrySelectDetailedResult_0(SelectImplementation$trySelectInternal(this, clauseObject, result));
  };
  var TrySelectDetailedResult$static_init_state;
  function TrySelectDetailedResult$static_init() {
    var state = TrySelectDetailedResult$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TrySelectDetailedResult);
    }
    TrySelectDetailedResult$static_init_state = 0;
    try {
      TrySelectDetailedResult$SUCCESSFUL$instance = new TrySelectDetailedResult('SUCCESSFUL', 0);
      TrySelectDetailedResult$REREGISTER$instance = new TrySelectDetailedResult('REREGISTER', 1);
      TrySelectDetailedResult$CANCELLED$instance = new TrySelectDetailedResult('CANCELLED', 2);
      TrySelectDetailedResult$ALREADY_SELECTED$instance = new TrySelectDetailedResult('ALREADY_SELECTED', 3);
    } catch ($p) {
      var reason = $p;
      TrySelectDetailedResult$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var TrySelectDetailedResult$SUCCESSFUL$instance;
  var TrySelectDetailedResult$REREGISTER$instance;
  var TrySelectDetailedResult$CANCELLED$instance;
  var TrySelectDetailedResult$ALREADY_SELECTED$instance;
  function TrySelectDetailedResult$SUCCESSFUL$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$SUCCESSFUL$instance;
  }
  function TrySelectDetailedResult$REREGISTER$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$REREGISTER$instance;
  }
  function TrySelectDetailedResult$CANCELLED$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$CANCELLED$instance;
  }
  function TrySelectDetailedResult$ALREADY_SELECTED$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$ALREADY_SELECTED$instance;
  }
  function TrySelectDetailedResult(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function TrySelectDetailedResult_0(trySelectInternalResult) {
    _init_properties_Select_kt__zhm2jg();
    switch (trySelectInternalResult) {
      case 0:
        var tmp = TrySelectDetailedResult$SUCCESSFUL$getInstance();
        break;
      case 1:
        tmp = TrySelectDetailedResult$REREGISTER$getInstance();
        break;
      case 2:
        tmp = TrySelectDetailedResult$CANCELLED$getInstance();
        break;
      case 3:
        tmp = TrySelectDetailedResult$ALREADY_SELECTED$getInstance();
        break;
      default:
        // Inline function 'kotlin.error' call

        var message = 'Unexpected internal result: ' + trySelectInternalResult;
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  }
  function tryResume(_this__u8e3s4, onCancellation) {
    _init_properties_Select_kt__zhm2jg();
    var tmp0_elvis_lhs = _this__u8e3s4.s1h(Unit$instance, null, onCancellation);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var token = tmp;
    _this__u8e3s4.t1h(token);
    return true;
  }
  function DUMMY_PROCESS_RESULT_FUNCTION$lambda(_unused_var__etf5q3, _unused_var__etf5q3_0, _unused_var__etf5q3_1) {
    _init_properties_Select_kt__zhm2jg();
    return null;
  }
  var properties_initialized_Select_kt_7rpl36;
  function _init_properties_Select_kt__zhm2jg() {
    var state = properties_initialized_Select_kt_7rpl36;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Select_kt_7rpl36 = 0;
    try {
      DUMMY_PROCESS_RESULT_FUNCTION = DUMMY_PROCESS_RESULT_FUNCTION$lambda;
      STATE_REG = new Symbol('STATE_REG');
      STATE_COMPLETED = new Symbol('STATE_COMPLETED');
      STATE_CANCELLED = new Symbol('STATE_CANCELLED');
      NO_RESULT = new Symbol('NO_RESULT');
      PARAM_CLAUSE_0 = new Symbol('PARAM_CLAUSE_0');
    } catch ($p) {
      var reason = $p;
      properties_initialized_Select_kt_7rpl36 = 2;
      staticInitializationFailure(reason);
    }
  }
  function createDefaultDispatcher() {
    var tmp;
    if (isJsdom()) {
      tmp = NodeDispatcher$getInstance();
    } else {
      var tmp_0;
      var tmp_1;
      if (!(typeof window === 'undefined')) {
        // Inline function 'kotlin.js.asDynamic' call
        tmp_1 = window != null;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = !(typeof window.addEventListener === 'undefined');
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = asCoroutineDispatcher(window);
      } else {
        if (typeof process === 'undefined' || typeof process.nextTick === 'undefined') {
          tmp = SetTimeoutDispatcher$getInstance();
        } else {
          tmp = NodeDispatcher$getInstance();
        }
      }
    }
    return tmp;
  }
  function isJsdom() {
    return !(typeof navigator === 'undefined') && navigator != null && navigator.userAgent != null && !(typeof navigator.userAgent === 'undefined') && !(typeof navigator.userAgent.match === 'undefined') && navigator.userAgent.match('\\bjsdom\\b');
  }
  var counter;
  function get_DEBUG() {
    return DEBUG;
  }
  var DEBUG;
  function get_classSimpleName(_this__u8e3s4) {
    var tmp0_elvis_lhs = getKClassFromExpression(_this__u8e3s4).o();
    return tmp0_elvis_lhs == null ? 'Unknown' : tmp0_elvis_lhs;
  }
  function get_hexAddress(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var result = _this__u8e3s4.__debug_counter;
    if (!(typeof result === 'number')) {
      counter = counter + 1 | 0;
      result = counter;
      // Inline function 'kotlin.js.asDynamic' call
      _this__u8e3s4.__debug_counter = result;
    }
    var tmp = ensureNotNull(result);
    return (typeof tmp === 'number' ? tmp : THROW_CCE()).toString();
  }
  var NodeDispatcher$static_init_state;
  function NodeDispatcher$static_init() {
    var state = NodeDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(NodeDispatcher);
    }
    NodeDispatcher$static_init_state = 0;
    try {
      SetTimeoutBasedDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      NodeDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var NodeDispatcher$instance;
  function NodeDispatcher$getInstance() {
    NodeDispatcher$static_init();
    if (NodeDispatcher$instance == null)
      new NodeDispatcher();
    return NodeDispatcher$instance;
  }
  function NodeDispatcher() {
    NodeDispatcher$instance = this;
    NodeDispatcher$static_init();
    SetTimeoutBasedDispatcher.call(this);
  }
  protoOf(NodeDispatcher).k1x = function () {
    process.nextTick(this.r1x_1.p1x_1);
  };
  function ScheduledMessageQueue$ScheduledMessageQueue$processQueue$lambda(this$0) {
    return function () {
      this$0.v1x();
      return Unit$instance;
    };
  }
  function ScheduledMessageQueue(dispatcher) {
    MessageQueue.call(this);
    this.o1x_1 = dispatcher;
    this.p1x_1 = ScheduledMessageQueue$ScheduledMessageQueue$processQueue$lambda(this);
  }
  protoOf(ScheduledMessageQueue).w1x = function () {
    this.o1x_1.k1x();
  };
  protoOf(ScheduledMessageQueue).x1x = function () {
    setTimeout(this.p1x_1, 0);
  };
  protoOf(ScheduledMessageQueue).y1x = function (timeout) {
    setTimeout(this.p1x_1, timeout);
  };
  function w3cSetTimeout(handler, timeout) {
    return setTimeout(handler, timeout);
  }
  function WindowMessageQueue$WindowMessageQueue$lambda(this$0) {
    return function (event) {
      if (event.source == this$0.l1y_1 && event.data == this$0.m1y_1) {
        event.stopPropagation();
        this$0.v1x();
      }
      return Unit$instance;
    };
  }
  function WindowMessageQueue$WindowMessageQueue$schedule$lambda(this$0) {
    return function (it) {
      this$0.v1x();
      return Unit$instance;
    };
  }
  function WindowMessageQueue(window_0) {
    MessageQueue.call(this);
    this.l1y_1 = window_0;
    this.m1y_1 = 'dispatchCoroutine';
    this.l1y_1.addEventListener('message', WindowMessageQueue$WindowMessageQueue$lambda(this), true);
  }
  protoOf(WindowMessageQueue).w1x = function () {
    Promise.resolve(Unit$instance).then(WindowMessageQueue$WindowMessageQueue$schedule$lambda(this));
  };
  protoOf(WindowMessageQueue).x1x = function () {
    this.l1y_1.postMessage(this.m1y_1, '*');
  };
  function w3cSetTimeout_0(window_0, handler, timeout) {
    return setTimeout_0(window_0, handler, timeout);
  }
  function w3cClearTimeout(window_0, handle) {
    return window_0.clearTimeout(handle);
  }
  function w3cClearTimeout_0(handle) {
    return clearTimeout(handle);
  }
  function setTimeout_0(window_0, handler, timeout) {
    return window_0.setTimeout(handler, timeout);
  }
  function toThrowable(_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof Error ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? Exception$Exception_init_$Create$("Promise resolved with a non-Throwable exception '" + _this__u8e3s4.toString() + "' (type " + toString(getKClassFromExpression(_this__u8e3s4)) + ')') : tmp0_elvis_lhs;
  }
  function asCoroutineDispatcher(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_elvis_lhs = _this__u8e3s4.coroutineDispatcher;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new WindowDispatcher(_this__u8e3s4);
      // Inline function 'kotlin.js.asDynamic' call
      _this__u8e3s4.coroutineDispatcher = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function newCoroutineContext(_this__u8e3s4, context) {
    var combined = _this__u8e3s4.j1e().oh(context);
    return !(combined === Dispatchers$getInstance().i1p_1) && combined.f9(ContinuationInterceptor$Key$instance) == null ? combined.oh(Dispatchers$getInstance().i1p_1) : combined;
  }
  function newCoroutineContext_0(_this__u8e3s4, addedContext) {
    return _this__u8e3s4.oh(addedContext);
  }
  var UndispatchedCoroutine$static_init_state;
  function UndispatchedCoroutine$static_init() {
    var state = UndispatchedCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(UndispatchedCoroutine);
    }
    UndispatchedCoroutine$static_init_state = 0;
    try {
      ScopeCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      UndispatchedCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function UndispatchedCoroutine(context, uCont) {
    UndispatchedCoroutine$static_init();
    ScopeCoroutine.call(this, context, uCont);
  }
  protoOf(UndispatchedCoroutine).t1e = function (state) {
    return this.z1g_1.d9(recoverResult(state, this.z1g_1));
  };
  function toDebugString(_this__u8e3s4) {
    return toString(_this__u8e3s4);
  }
  function get_DefaultDelay() {
    var tmp = Dispatchers$getInstance().i1p_1;
    return isInterface(tmp, Delay) ? tmp : THROW_CCE();
  }
  function get_coroutineName(_this__u8e3s4) {
    return null;
  }
  var Dispatchers$instance;
  function Dispatchers$getInstance() {
    if (Dispatchers$instance == null)
      new Dispatchers();
    return Dispatchers$instance;
  }
  function Dispatchers() {
    Dispatchers$instance = this;
    this.i1p_1 = createDefaultDispatcher();
    this.j1p_1 = Unconfined$getInstance();
    this.k1p_1 = new JsMainDispatcher(this.i1p_1, false);
    this.l1p_1 = null;
  }
  protoOf(Dispatchers).m1p = function () {
    var tmp0_elvis_lhs = this.l1p_1;
    return tmp0_elvis_lhs == null ? this.k1p_1 : tmp0_elvis_lhs;
  };
  var JsMainDispatcher$static_init_state;
  function JsMainDispatcher$static_init() {
    var state = JsMainDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsMainDispatcher);
    }
    JsMainDispatcher$static_init_state = 0;
    try {
      MainCoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      JsMainDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsMainDispatcher(delegate, invokeImmediately) {
    JsMainDispatcher$static_init();
    MainCoroutineDispatcher.call(this);
    this.s1y_1 = delegate;
    this.t1y_1 = invokeImmediately;
    this.u1y_1 = this.t1y_1 ? this : new JsMainDispatcher(this.s1y_1, true);
  }
  protoOf(JsMainDispatcher).g1p = function () {
    return this.u1y_1;
  };
  protoOf(JsMainDispatcher).n1l = function (context) {
    return !this.t1y_1;
  };
  protoOf(JsMainDispatcher).o1l = function (context, block) {
    return this.s1y_1.o1l(context, block);
  };
  protoOf(JsMainDispatcher).toString = function () {
    var tmp0_elvis_lhs = this.h1p();
    return tmp0_elvis_lhs == null ? this.s1y_1.toString() : tmp0_elvis_lhs;
  };
  function CancellationException_0(message, cause) {
    return CancellationException$CancellationException_init_$Create$_0(message, cause);
  }
  function JobCancellationException(message, cause, job) {
    CancellationException$CancellationException_init_$Init$_0(message, cause, this);
    captureStack(this, JobCancellationException);
    this.v1y_1 = job;
  }
  protoOf(JobCancellationException).toString = function () {
    return protoOf(CancellationException).toString.call(this) + '; job=' + toString(this.v1y_1);
  };
  protoOf(JobCancellationException).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      var tmp_1;
      var tmp_2;
      if (other instanceof JobCancellationException) {
        tmp_2 = other.message == this.message;
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp_1 = equals(other.v1y_1, this.v1y_1);
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = equals(other.cause, this.cause);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(JobCancellationException).hashCode = function () {
    var tmp = imul(imul(getStringHashCode(ensureNotNull(this.message)), 31) + hashCode(this.v1y_1) | 0, 31);
    var tmp0_safe_receiver = this.cause;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    return tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  };
  function Runnable() {
  }
  function WindowDispatcher$Runnable$run$ref(p0) {
    return constructCallableReference(function () {
      p0.d1k();
      return Unit$instance;
    }, 0, 0, 13, 'run', [p0]);
  }
  function SchedulerTask() {
  }
  function identitySet(expectedSize) {
    return HashSet$HashSet_init_$Create$(expectedSize);
  }
  function get_platformExceptionHandlers_() {
    _init_properties_CoroutineExceptionHandlerImpl_kt__37d7wf();
    return platformExceptionHandlers_;
  }
  var platformExceptionHandlers_;
  function get_platformExceptionHandlers() {
    _init_properties_CoroutineExceptionHandlerImpl_kt__37d7wf();
    return get_platformExceptionHandlers_();
  }
  function DiagnosticCoroutineContextException(context) {
    RuntimeException$RuntimeException_init_$Init$_0(toString(context), this);
    captureStack(this, DiagnosticCoroutineContextException);
  }
  var properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx;
  function _init_properties_CoroutineExceptionHandlerImpl_kt__37d7wf() {
    var state = properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx = 0;
    try {
      // Inline function 'kotlin.collections.mutableSetOf' call
      platformExceptionHandlers_ = LinkedHashSet$LinkedHashSet_init_$Create$();
    } catch ($p) {
      var reason = $p;
      properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx = 2;
      staticInitializationFailure(reason);
    }
  }
  function LockFreeLinkedListNode() {
    this.s1k_1 = this;
    this.t1k_1 = this;
    this.u1k_1 = false;
  }
  protoOf(LockFreeLinkedListNode).v1k = function (node, permissionsBitmask) {
    var prev = this.t1k_1;
    var tmp;
    if (prev instanceof ListClosed) {
      tmp = ((prev.z1y_1 & permissionsBitmask) === 0 && prev.v1k(node, permissionsBitmask));
    } else {
      node.s1k_1 = this;
      node.t1k_1 = prev;
      prev.s1k_1 = node;
      this.t1k_1 = node;
      tmp = true;
    }
    return tmp;
  };
  protoOf(LockFreeLinkedListNode).a1n = function (forbiddenElementsBit) {
    this.v1k(new ListClosed(forbiddenElementsBit), forbiddenElementsBit);
  };
  protoOf(LockFreeLinkedListNode).w1k = function () {
    if (this.u1k_1)
      return false;
    var prev = this.t1k_1;
    var next = this.s1k_1;
    prev.s1k_1 = next;
    next.t1k_1 = prev;
    this.u1k_1 = true;
    return true;
  };
  protoOf(LockFreeLinkedListNode).x1k = function (node) {
    if (!(this.s1k_1 === this))
      return false;
    this.v1k(node, -2147483648);
    return true;
  };
  function LockFreeLinkedListHead() {
    LockFreeLinkedListNode.call(this);
  }
  function ListClosed(forbiddenElementsBitmask) {
    LockFreeLinkedListNode.call(this);
    this.z1y_1 = forbiddenElementsBitmask;
  }
  function recoverStackTrace(exception, continuation) {
    return exception;
  }
  function unwrap(exception) {
    return exception;
  }
  function initCause(_this__u8e3s4, cause) {
  }
  function recoverStackTrace_0(exception) {
    return exception;
  }
  function SynchronizedObject() {
  }
  function systemProp_1(propertyName) {
    return null;
  }
  function threadContextElements(context) {
    return 0;
  }
  function CommonThreadLocal() {
    this.l1m_1 = null;
  }
  protoOf(CommonThreadLocal).m1m = function () {
    return this.l1m_1;
  };
  protoOf(CommonThreadLocal).n1m = function (value) {
    this.l1m_1 = value;
  };
  function commonThreadLocal(name) {
    return new CommonThreadLocal();
  }
  function createEventLoop() {
    return new UnconfinedEventLoop();
  }
  var UnconfinedEventLoop$static_init_state;
  function UnconfinedEventLoop$static_init() {
    var state = UnconfinedEventLoop$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(UnconfinedEventLoop);
    }
    UnconfinedEventLoop$static_init_state = 0;
    try {
      EventLoop$static_init();
    } catch ($p) {
      var reason = $p;
      UnconfinedEventLoop$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function UnconfinedEventLoop() {
    UnconfinedEventLoop$static_init();
    EventLoop.call(this);
  }
  protoOf(UnconfinedEventLoop).o1l = function (context, block) {
    unsupported();
  };
  function unsupported() {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$('runBlocking event loop is not supported');
  }
  function await_0(_this__u8e3s4, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.i1j();
    var tmp = await$lambda(cancellable);
    _this__u8e3s4.then(tmp, await$lambda_0(cancellable));
    return cancellable.o1g();
  }
  function await$lambda($cont) {
    return function (it) {
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $cont;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(it);
      this_0.d9(tmp$ret$1);
      return null;
    };
  }
  function await$lambda_0($cont) {
    return function (it) {
      var tmp0 = $cont;
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = toThrowable(it);
      var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
      tmp0.d9(tmp$ret$1);
      return null;
    };
  }
  function propagateExceptionFinalResort(exception) {
    // Inline function 'kotlin.with' call
    throwAsyncJsError(exception.message, getKClassFromExpression(exception).o(), stackTraceToString(exception));
    return Unit$instance;
  }
  function throwAsyncJsError(message, className, stack) {
    var error = new Error();
    error.message = message;
    error.name = className;
    error.stack = stack;
    if (typeof globalThis.reportError === 'function') {
      // Up-to-date browsers and some non-browser JS runtimes (Deno, Bun)
      globalThis.reportError(error);
    } else {
      // Fallback for old browsers (pre-2022), Node.js
      setTimeout(function () {
        throw error;
      }, 0);
    }
  }
  var SetTimeoutDispatcher$static_init_state;
  function SetTimeoutDispatcher$static_init() {
    var state = SetTimeoutDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SetTimeoutDispatcher);
    }
    SetTimeoutDispatcher$static_init_state = 0;
    try {
      SetTimeoutBasedDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      SetTimeoutDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var SetTimeoutDispatcher$instance;
  function SetTimeoutDispatcher$getInstance() {
    SetTimeoutDispatcher$static_init();
    if (SetTimeoutDispatcher$instance == null)
      new SetTimeoutDispatcher();
    return SetTimeoutDispatcher$instance;
  }
  function SetTimeoutDispatcher() {
    SetTimeoutDispatcher$instance = this;
    SetTimeoutDispatcher$static_init();
    SetTimeoutBasedDispatcher.call(this);
  }
  protoOf(SetTimeoutDispatcher).k1x = function () {
    this.r1x_1.y1x(0);
  };
  var SetTimeoutBasedDispatcher$static_init_state;
  function SetTimeoutBasedDispatcher$static_init() {
    var state = SetTimeoutBasedDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SetTimeoutBasedDispatcher);
    }
    SetTimeoutBasedDispatcher$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      SetTimeoutBasedDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$invokeOnTimeout$lambda($block) {
    return function () {
      $block.d1k();
      return Unit$instance;
    };
  }
  function SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$scheduleResumeAfterDelay$lambda($continuation, this$0) {
    return function () {
      // Inline function 'kotlin.with' call
      $continuation.v1h(this$0, Unit$instance);
      return Unit$instance;
    };
  }
  function SetTimeoutBasedDispatcher() {
    SetTimeoutBasedDispatcher$static_init();
    CoroutineDispatcher.call(this);
    this.r1x_1 = new ScheduledMessageQueue(this);
  }
  protoOf(SetTimeoutBasedDispatcher).o1l = function (context, block) {
    this.r1x_1.z1x(block);
  };
  protoOf(SetTimeoutBasedDispatcher).w1l = function (timeMillis, block, context) {
    var handle = w3cSetTimeout(SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$invokeOnTimeout$lambda(block), delayToInt(timeMillis));
    return new ClearTimeout(handle);
  };
  protoOf(SetTimeoutBasedDispatcher).v1l = function (timeMillis, continuation) {
    var handle = w3cSetTimeout(SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$scheduleResumeAfterDelay$lambda(continuation, this), delayToInt(timeMillis));
    invokeOnCancellation(continuation, new ClearTimeout(handle));
  };
  function MessageQueue() {
    this.s1x_1 = ArrayDeque$ArrayDeque_init_$Create$();
    this.t1x_1 = 16;
    this.u1x_1 = false;
  }
  protoOf(MessageQueue).z1x = function (element) {
    this.a1y(element);
    if (!this.u1x_1) {
      this.u1x_1 = true;
      this.w1x();
    }
  };
  protoOf(MessageQueue).v1x = function () {
    try {
      // Inline function 'kotlin.repeat' call
      var times = this.t1x_1;
      var inductionVariable = 0;
      if (inductionVariable < times)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp0_elvis_lhs = removeFirstOrNull(this);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            return Unit$instance;
          } else {
            tmp = tmp0_elvis_lhs;
          }
          var element = tmp;
          element.d1k();
        }
         while (inductionVariable < times);
    }finally {
      if (this.r()) {
        this.u1x_1 = false;
      } else {
        this.x1x();
      }
    }
  };
  protoOf(MessageQueue).a1y = function (element) {
    return this.s1x_1.c1(element);
  };
  protoOf(MessageQueue).c1 = function (element) {
    var tmp = ensureNotNull(element);
    return this.a1y(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).b1y = function (index, element) {
    this.s1x_1.y2(index, element);
  };
  protoOf(MessageQueue).y2 = function (index, element) {
    var tmp = ensureNotNull(element);
    return this.b1y(index, isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).c1y = function (elements) {
    return this.s1x_1.i1(elements);
  };
  protoOf(MessageQueue).i1 = function (elements) {
    return this.c1y(elements);
  };
  protoOf(MessageQueue).w2 = function () {
    this.s1x_1.w2();
  };
  protoOf(MessageQueue).d1y = function (index, element) {
    return this.s1x_1.x2(index, element);
  };
  protoOf(MessageQueue).x2 = function (index, element) {
    var tmp = ensureNotNull(element);
    return this.d1y(index, isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).z2 = function (index) {
    return this.s1x_1.z2(index);
  };
  protoOf(MessageQueue).o2 = function () {
    return this.s1x_1.o2();
  };
  protoOf(MessageQueue).j1 = function (index) {
    return this.s1x_1.j1(index);
  };
  protoOf(MessageQueue).p2 = function (fromIndex, toIndex) {
    return this.s1x_1.p2(fromIndex, toIndex);
  };
  protoOf(MessageQueue).r = function () {
    return this.s1x_1.r();
  };
  protoOf(MessageQueue).e1y = function (element) {
    return this.s1x_1.j2(element);
  };
  protoOf(MessageQueue).j2 = function (element) {
    if (!(!(element == null) && isInterface(element, Runnable)))
      return false;
    var tmp = ensureNotNull(element);
    return this.e1y(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).t = function () {
    return this.s1x_1.t();
  };
  protoOf(MessageQueue).f1y = function (elements) {
    return this.s1x_1.k2(elements);
  };
  protoOf(MessageQueue).k2 = function (elements) {
    return this.f1y(elements);
  };
  protoOf(MessageQueue).d1 = function (index) {
    return this.s1x_1.d1(index);
  };
  protoOf(MessageQueue).g1y = function (element) {
    return this.s1x_1.m2(element);
  };
  protoOf(MessageQueue).m2 = function (element) {
    if (!(!(element == null) && isInterface(element, Runnable)))
      return -1;
    var tmp = ensureNotNull(element);
    return this.g1y(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).h1y = function (element) {
    return this.s1x_1.n2(element);
  };
  protoOf(MessageQueue).n2 = function (element) {
    if (!(!(element == null) && isInterface(element, Runnable)))
      return -1;
    var tmp = ensureNotNull(element);
    return this.h1y(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).asJsReadonlyArrayView = function () {
    return this.s1x_1.asJsReadonlyArrayView();
  };
  protoOf(MessageQueue).e1 = function () {
    return this.s1x_1.ef_1;
  };
  var WindowDispatcher$static_init_state;
  function WindowDispatcher$static_init() {
    var state = WindowDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(WindowDispatcher);
    }
    WindowDispatcher$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      WindowDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function WindowDispatcher$WindowClearTimeout($outer, handle) {
    this.h1z_1 = $outer;
    ClearTimeout.call(this, handle);
  }
  protoOf(WindowDispatcher$WindowClearTimeout).f1i = function () {
    w3cClearTimeout(this.h1z_1.j1z_1, this.l1z_1);
  };
  function WindowDispatcher$WindowDispatcher$scheduleResumeAfterDelay$lambda($continuation, this$0) {
    return function () {
      // Inline function 'kotlin.with' call
      $continuation.v1h(this$0, Unit$instance);
      return Unit$instance;
    };
  }
  function WindowDispatcher(window_0) {
    WindowDispatcher$static_init();
    CoroutineDispatcher.call(this);
    this.j1z_1 = window_0;
    this.k1z_1 = new WindowMessageQueue(this.j1z_1);
  }
  protoOf(WindowDispatcher).o1l = function (context, block) {
    return this.k1z_1.z1x(block);
  };
  protoOf(WindowDispatcher).v1l = function (timeMillis, continuation) {
    var handle = w3cSetTimeout_0(this.j1z_1, WindowDispatcher$WindowDispatcher$scheduleResumeAfterDelay$lambda(continuation, this), delayToInt(timeMillis));
    invokeOnCancellation(continuation, new WindowDispatcher$WindowClearTimeout(this, handle));
  };
  protoOf(WindowDispatcher).w1l = function (timeMillis, block, context) {
    var handle = w3cSetTimeout_0(this.j1z_1, WindowDispatcher$Runnable$run$ref(block), delayToInt(timeMillis));
    return new WindowDispatcher$WindowClearTimeout(this, handle);
  };
  function delayToInt(timeMillis) {
    return convertToInt(coerceIn(timeMillis, new Long(0, 0), new Long(2147483647, 0)));
  }
  function ClearTimeout(handle) {
    this.l1z_1 = handle;
  }
  protoOf(ClearTimeout).f1i = function () {
    w3cClearTimeout_0(this.l1z_1);
  };
  protoOf(ClearTimeout).e1i = function (cause) {
    this.f1i();
  };
  protoOf(ClearTimeout).toString = function () {
    return 'ClearTimeout[' + this.l1z_1 + ']';
  };
  //region block: post-declaration
  protoOf(JobSupport).n1f = invokeOnCompletion$default;
  protoOf(JobSupport).t1f = cancel$default;
  protoOf(JobSupport).oh = plus;
  protoOf(JobSupport).f9 = get_0;
  protoOf(JobSupport).nh = fold;
  protoOf(JobSupport).mh = minusKey_0;
  protoOf(CoroutineDispatcher).f9 = get;
  protoOf(CoroutineDispatcher).mh = minusKey;
  protoOf(BufferedChannel).t1v = close$default;
  protoOf(BufferedChannel).v1v = cancel$default_0;
  protoOf(ChannelCoroutine).t1v = close$default;
  defineProp(protoOf(DispatchException), 'cause', function () {
    return this.f();
  });
  //endregion
  //region block: init
  AbstractCoroutine$static_init_state = 1;
  StandaloneCoroutine$static_init_state = 1;
  LazyStandaloneCoroutine$static_init_state = 1;
  DispatchedCoroutine$static_init_state = 1;
  DeferredCoroutine$static_init_state = 1;
  LazyDeferredCoroutine$static_init_state = 1;
  Active$instance = new Active();
  properties_initialized_CancellableContinuationImpl_kt_xtzb03 = 1;
  CompletableDeferredImpl$static_init_state = 1;
  CoroutineDispatcher$static_init_state = 1;
  CoroutineExceptionHandler$Key$instance = new CoroutineExceptionHandler$Key();
  CoroutineName$Key$instance = new CoroutineName$Key();
  GlobalScope$instance = new GlobalScope();
  CoroutineStart$static_init_state = 1;
  EventLoop$static_init_state = 1;
  Job$Key$instance = new Job$Key();
  NonDisposableHandle$instance = new NonDisposableHandle();
  JobSupport$static_init_state = 1;
  JobImpl$static_init_state = 1;
  properties_initialized_JobSupport_kt_5iq8a4 = 1;
  MainCoroutineDispatcher$static_init_state = 1;
  SupervisorJobImpl$static_init_state = 1;
  TimeoutCoroutine$static_init_state = 1;
  Unconfined$static_init_state = 1;
  YieldContext$Key$instance = new YieldContext$Key();
  BufferOverflow$static_init_state = 1;
  properties_initialized_BufferedChannel_kt_58tjvw = 1;
  Channel$static_init_state = 1;
  ChannelResult$static_init_state = 1;
  ChannelCoroutine$static_init_state = 1;
  ProducerCoroutine$static_init_state = 1;
  properties_initialized_ConcurrentLinkedList_kt_kwt434 = 1;
  properties_initialized_DispatchedContinuation_kt_2siadq = 1;
  ScopeCoroutine$static_init_state = 1;
  TrySelectDetailedResult$static_init_state = 1;
  properties_initialized_Select_kt_7rpl36 = 1;
  counter = 0;
  DEBUG = false;
  NodeDispatcher$static_init_state = 1;
  UndispatchedCoroutine$static_init_state = 1;
  JsMainDispatcher$static_init_state = 1;
  properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx = 1;
  UnconfinedEventLoop$static_init_state = 1;
  SetTimeoutDispatcher$static_init_state = 1;
  SetTimeoutBasedDispatcher$static_init_state = 1;
  WindowDispatcher$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = ChannelResult$__get_isClosed__impl__kdsl42;
  _.$_$.b = ChannelResult$__get_isSuccess__impl__hfis29;
  _.$_$.c = BufferOverflow$DROP_OLDEST$getInstance;
  _.$_$.d = BufferOverflow$SUSPEND$getInstance;
  _.$_$.e = CoroutineStart$UNDISPATCHED$getInstance;
  _.$_$.f = Channel$Factory$getInstance;
  _.$_$.g = CoroutineExceptionHandler$Key$instance;
  _.$_$.h = Dispatchers$getInstance;
  _.$_$.i = GlobalScope$instance;
  _.$_$.j = Job$Key$instance;
  _.$_$.k = await_0;
  _.$_$.l = delay;
  _.$_$.m = delay_0;
  _.$_$.n = withContext;
  _.$_$.o = withTimeoutOrNull;
  _.$_$.p = cancel$default_0;
  _.$_$.q = close$default;
  _.$_$.r = ChannelResult;
  _.$_$.s = Channel_0;
  _.$_$.t = Channel;
  _.$_$.u = ClosedReceiveChannelException;
  _.$_$.v = ClosedSendChannelException;
  _.$_$.w = ProducerScope;
  _.$_$.x = cancelConsumed;
  _.$_$.y = produce;
  _.$_$.z = recoverStackTrace;
  _.$_$.a1 = startCoroutineCancellable;
  _.$_$.b1 = CancellableContinuationImpl;
  _.$_$.c1 = CancellationException_0;
  _.$_$.d1 = CompletableDeferred;
  _.$_$.e1 = CompletableJob;
  _.$_$.f1 = CopyableThrowable;
  _.$_$.g1 = CoroutineDispatcher;
  _.$_$.h1 = CoroutineName;
  _.$_$.i1 = CoroutineScope_0;
  _.$_$.j1 = CoroutineScope;
  _.$_$.k1 = DisposableHandle;
  _.$_$.l1 = Job_0;
  _.$_$.m1 = SupervisorJob;
  _.$_$.n1 = async;
  _.$_$.o1 = cancel_0;
  _.$_$.p1 = cancel_2;
  _.$_$.q1 = cancel;
  _.$_$.r1 = cancel_1;
  _.$_$.s1 = get_job;
  _.$_$.t1 = launch;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-coroutines-core.js.map
