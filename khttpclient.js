(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './ktor-ktor-io.js', './ktor-ktor-http.js', './ktor-ktor-client-core.js', './ktor-ktor-utils.js', './kotlinx-serialization-kotlinx-serialization-json.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./ktor-ktor-io.js'), require('./ktor-ktor-http.js'), require('./ktor-ktor-client-core.js'), require('./ktor-ktor-utils.js'), require('./kotlinx-serialization-kotlinx-serialization-json.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-io'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-io' was not found. Please, check whether 'ktor-ktor-io' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-http'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-http' was not found. Please, check whether 'ktor-ktor-http' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-client-core'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-client-core' was not found. Please, check whether 'ktor-ktor-client-core' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'kotlinx-serialization-kotlinx-serialization-json' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-json' is loaded prior to 'khttpclient'.");
    }
    globalThis.khttpclient = factory(typeof khttpclient === 'undefined' ? {} : khttpclient, globalThis['kotlin-kotlin-stdlib'], globalThis['ktor-ktor-io'], globalThis['ktor-ktor-http'], globalThis['ktor-ktor-client-core'], globalThis['ktor-ktor-utils'], globalThis['kotlinx-serialization-kotlinx-serialization-json']);
  }
}(function (_, kotlin_kotlin, kotlin_io_ktor_ktor_io, kotlin_io_ktor_ktor_http, kotlin_io_ktor_ktor_client_core, kotlin_io_ktor_ktor_utils, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json) {
  'use strict';
  //region block: imports
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.lc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var Enum = kotlin_kotlin.$_$.eg;
  var protoOf = kotlin_kotlin.$_$.kc;
  var initMetadataForClass = kotlin_kotlin.$_$.kb;
  var VOID = kotlin_kotlin.$_$.c;
  var toByteArray = kotlin_io_ktor_ktor_io.$_$.c1;
  var initMetadataForCompanion = kotlin_kotlin.$_$.lb;
  var split = kotlin_kotlin.$_$.qe;
  var lastOrNull = kotlin_kotlin.$_$.p7;
  var ContentType$Text$getInstance = kotlin_io_ktor_ktor_http.$_$.f;
  var ContentType$Image$getInstance = kotlin_io_ktor_ktor_http.$_$.d;
  var ContentType$Video$getInstance = kotlin_io_ktor_ktor_http.$_$.g;
  var ContentType$ContentType_init_$Create$ = kotlin_io_ktor_ktor_http.$_$.o;
  var ContentType$Application$getInstance = kotlin_io_ktor_ktor_http.$_$.b;
  var CoroutineImpl = kotlin_kotlin.$_$.o9;
  var HttpClient = kotlin_io_ktor_ktor_client_core.$_$.k;
  var HttpRequestBuilder = kotlin_io_ktor_ktor_client_core.$_$.g;
  var url = kotlin_io_ktor_ktor_client_core.$_$.i;
  var toString = kotlin_kotlin.$_$.oc;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.s4;
  var URLBuilder = kotlin_io_ktor_ktor_http.$_$.i1;
  var takeFrom = kotlin_io_ktor_ktor_http.$_$.f2;
  var headers = kotlin_io_ktor_ktor_client_core.$_$.h;
  var timeout = kotlin_io_ktor_ktor_client_core.$_$.b;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var ensureNotNull = kotlin_kotlin.$_$.fh;
  var ContentType$MultiPart$getInstance = kotlin_io_ktor_ktor_http.$_$.e;
  var contentType = kotlin_io_ktor_ktor_http.$_$.s1;
  var FormBuilder = kotlin_io_ktor_ktor_client_core.$_$.c;
  var Headers$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.h;
  var HeadersBuilder = kotlin_io_ktor_ktor_http.$_$.f1;
  var append = kotlin_io_ktor_ktor_http.$_$.m1;
  var copyToArray = kotlin_kotlin.$_$.u6;
  var formData = kotlin_io_ktor_ktor_client_core.$_$.f;
  var MultiPartFormDataContent = kotlin_io_ktor_ktor_client_core.$_$.e;
  var getKClass = kotlin_kotlin.$_$.fd;
  var arrayOf = kotlin_kotlin.$_$.bh;
  var createKType = kotlin_kotlin.$_$.dd;
  var TypeInfo = kotlin_io_ktor_ktor_utils.$_$.p;
  var OutgoingContent = kotlin_io_ktor_ktor_http.$_$.y;
  var NullBody$instance = kotlin_io_ktor_ktor_http.$_$.a;
  var Parameters$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.m;
  var ParametersBuilder = kotlin_io_ktor_ktor_http.$_$.h1;
  var FormDataContent = kotlin_io_ktor_ktor_client_core.$_$.d;
  var HttpMethod$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.j;
  var first = kotlin_kotlin.$_$.e7;
  var ByteArrayContent = kotlin_io_ktor_ktor_http.$_$.p;
  var HttpStatement = kotlin_io_ktor_ktor_client_core.$_$.j;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w8;
  var closeFinally = kotlin_kotlin.$_$.ch;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.mb;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var toMap = kotlin_io_ktor_ktor_utils.$_$.h1;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.s2;
  var isByteArray = kotlin_kotlin.$_$.tb;
  var THROW_CCE = kotlin_kotlin.$_$.og;
  var Json = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.j;
  var decodeToString = kotlin_kotlin.$_$.sd;
  var constructCallableReference = kotlin_kotlin.$_$.cb;
  var lazy = kotlin_kotlin.$_$.lh;
  var KProperty1 = kotlin_kotlin.$_$.kd;
  var getPropertyCallableRef = kotlin_kotlin.$_$.hb;
  var isBlank = kotlin_kotlin.$_$.ce;
  var ProxyBuilder$instance = kotlin_io_ktor_ktor_client_core.$_$.a;
  var Url = kotlin_io_ktor_ktor_http.$_$.l1;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(HttpParameter$Type, 'Type', VOID, Enum);
  initMetadataForCompanion(HttpParameter$Companion);
  initMetadataForClass(HttpParameter, 'HttpParameter');
  initMetadataForCoroutine(HttpRequest$$proceedCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpRequest, 'HttpRequest', HttpRequest, VOID, VOID, [0, 1]);
  initMetadataForCoroutine(HttpResponse$Companion$$fromCOROUTINE$, CoroutineImpl);
  initMetadataForCompanion(HttpResponse$Companion, VOID, VOID, [1]);
  initMetadataForClass(HttpResponse, 'HttpResponse');
  //endregion
  var HttpParameter$Type$static_init_state;
  function HttpParameter$Type$static_init() {
    var state = HttpParameter$Type$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpParameter$Type);
    }
    HttpParameter$Type$static_init_state = 0;
    try {
      HttpParameter$Type$QUERY$instance = new HttpParameter$Type('QUERY', 0);
      HttpParameter$Type$PARAM$instance = new HttpParameter$Type('PARAM', 1);
      HttpParameter$Type$FILE$instance = new HttpParameter$Type('FILE', 2);
      HttpParameter$Type$JSON$instance = new HttpParameter$Type('JSON', 3);
    } catch ($p) {
      var reason = $p;
      HttpParameter$Type$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var HttpParameter$Type$QUERY$instance;
  var HttpParameter$Type$PARAM$instance;
  var HttpParameter$Type$FILE$instance;
  var HttpParameter$Type$JSON$instance;
  function HttpParameter$Type$QUERY$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$QUERY$instance;
  }
  function HttpParameter$Type$PARAM$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$PARAM$instance;
  }
  function HttpParameter$Type$FILE$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$FILE$instance;
  }
  function HttpParameter$Type$JSON$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$JSON$instance;
  }
  var HttpParameter$Companion$instance;
  function HttpParameter$Type(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function HttpParameter$Companion() {
  }
  protoOf(HttpParameter$Companion).o55 = function (key, value) {
    return new HttpParameter(HttpParameter$Type$PARAM$getInstance(), key, value);
  };
  protoOf(HttpParameter$Companion).p55 = function (key, fileName, fileBody) {
    return new HttpParameter(HttpParameter$Type$FILE$getInstance(), key, null, fileName, fileBody);
  };
  protoOf(HttpParameter$Companion).q55 = function (json) {
    return new HttpParameter(HttpParameter$Type$JSON$getInstance(), 'json', null, 'file.json', toByteArray(json));
  };
  function HttpParameter(type, key, value, fileName, fileBody) {
    value = value === VOID ? null : value;
    fileName = fileName === VOID ? null : fileName;
    fileBody = fileBody === VOID ? null : fileBody;
    this.r55_1 = type;
    this.s55_1 = key;
    this.t55_1 = value;
    this.u55_1 = fileName;
    this.v55_1 = fileBody;
  }
  protoOf(HttpParameter).w55 = function () {
    var tmp0_safe_receiver = this.u55_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, ['.']);
    return tmp1_safe_receiver == null ? null : lastOrNull(tmp1_safe_receiver);
  };
  protoOf(HttpParameter).x55 = function () {
    switch (this.w55()) {
      case 'txt':
        return ContentType$Text$getInstance().e2n_1;
      case 'html':
        return ContentType$Text$getInstance().h2n_1;
      case 'css':
        return ContentType$Text$getInstance().f2n_1;
      case 'csv':
        return ContentType$Text$getInstance().g2n_1;
      case 'jpg':
      case 'jpeg':
        return ContentType$Image$getInstance().l2m_1;
      case 'png':
        return ContentType$Image$getInstance().n2m_1;
      case 'gif':
        return ContentType$Image$getInstance().i2m_1;
      case 'svg':
        return ContentType$Image$getInstance().o2m_1;
      case 'mpeg':
        return ContentType$Video$getInstance().p2n_1;
      case 'mp4':
        return ContentType$Video$getInstance().q2n_1;
      case 'mov':
        return ContentType$Video$getInstance().s2n_1;
      case 'webm':
        return ContentType$ContentType_init_$Create$('video', 'webm');
      case 'json':
        return ContentType$Application$getInstance().j2l_1;
      case 'xml':
        return ContentType$Application$getInstance().p2l_1;
      case 'zip':
        return ContentType$Application$getInstance().s2l_1;
      case 'pdf':
        return ContentType$Application$getInstance().v2l_1;
    }
    return ContentType$Application$getInstance().m2l_1;
  };
  function HttpRequest$proceed($this, method, $completion) {
    return (new HttpRequest$$proceedCOROUTINE$($this, method, $completion)).a9();
  }
  function HttpRequest$canSendOnly($this, param) {
    if (param.r55_1.equals(HttpParameter$Type$JSON$getInstance()))
      return true;
    var tmp0_subject = param.x55();
    return tmp0_subject.equals(ContentType$Application$getInstance().j2l_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().l2m_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().n2m_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().i2m_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().p2n_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().q2n_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().s2n_1) ? true : tmp0_subject.equals(ContentType$ContentType_init_$Create$('video', 'webm')) ? true : false;
  }
  function HttpRequest$HttpRequest$proceed$lambda($req) {
    return function ($this$HttpClient) {
      applySystemProxy($this$HttpClient);
      if ($req.b57_1) {
        applySkipSSLValidation($this$HttpClient);
      }
      $this$HttpClient.y3y_1 = $req.a57_1;
      return Unit$instance;
    };
  }
  function HttpRequest$HttpRequest$proceed$lambda_0($req) {
    return function ($this$headers) {
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s = $req.x56_1.l1().t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        // Inline function 'kotlin.collections.component1' call
        var k = element.m1();
        // Inline function 'kotlin.collections.component2' call
        var v = element.n1();
        $this$headers.p2f(k, v);
      }
      return Unit$instance;
    };
  }
  function HttpRequest$HttpRequest$proceed$lambda_1($req) {
    return function ($this$timeout) {
      $this$timeout.a4o($req.c57_1);
      $this$timeout.b4o($req.d57_1);
      $this$timeout.c4o($req.e57_1);
      return Unit$instance;
    };
  }
  function HttpRequest$$proceedCOROUTINE$(_this__u8e3s4, method, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g56_1 = _this__u8e3s4;
    this.h56_1 = method;
  }
  protoOf(HttpRequest$$proceedCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 9;
            this.n56_1 = this.g56_1;
            this.o56_1 = HttpClient(HttpRequest$HttpRequest$proceed$lambda(this.n56_1));
            this.s8_1 = 1;
            continue $sm;
          case 1:
            this.k56_1 = this.o56_1;
            this.j56_1 = null;
            this.s8_1 = 2;
            continue $sm;
          case 2:
            this.s8_1 = 3;
            continue $sm;
          case 3:
            this.t8_1 = 8;
            this.t8_1 = 7;
            var client = this.k56_1;
            var tmp0_safe_receiver = this.g56_1.u56_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              this.g56_1.x56_1.a3('Accept', tmp0_safe_receiver);
            }

            var tmp1_safe_receiver = this.g56_1.v56_1;
            if (tmp1_safe_receiver == null)
              null;
            else {
              var tmp0 = this.g56_1.x56_1;
              var key = 'User-Agent';
              tmp0.a3(key, tmp1_safe_receiver);
            }

            this.m56_1 = HttpResponse$Companion$getInstance();
            var this_0 = new HttpRequestBuilder();
            this_0.i3y_1 = this.h56_1;
            if (!(this.n56_1.t56_1 == null)) {
              var tmp0_0 = this.n56_1.t56_1;
              var tmp$ret$0 = Unit$instance;
              l$ret$1: do {
                if (tmp0_0 == null) {
                  var message = 'Required value was null.';
                  throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                } else {
                  tmp$ret$0 = tmp0_0;
                  break l$ret$1;
                }
              }
               while (false);
              var tmp_0 = tmp$ret$0;
              takeFrom(this_0.h3y_1, URLBuilder(tmp_0));
            } else {
              url(this_0, this.n56_1.p56_1, this.n56_1.q56_1, this.n56_1.s56_1, this.n56_1.r56_1);
            }

            headers(this_0, HttpRequest$HttpRequest$proceed$lambda_0(this.n56_1));
            timeout(this_0, HttpRequest$HttpRequest$proceed$lambda_1(this.n56_1));
            if (!this.g56_1.y56_1 && !this.g56_1.z56_1 && this.n56_1.w56_1.e1() === 1 && HttpRequest$canSendOnly(this.g56_1, first(this.n56_1.w56_1))) {
              var param = first(this.n56_1.w56_1);
              var body = new ByteArrayContent(ensureNotNull(param.v55_1), param.x55());
              if (body == null) {
                this_0.k3y_1 = NullBody$instance;
                var tmp_1 = getKClass(ByteArrayContent);
                var tmp_2 = null instanceof ByteArrayContent;
                var tmp_3;
                try {
                  tmp_3 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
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
                this_0.c44(new TypeInfo(tmp_1, tmp_2, tmp_3));
              } else {
                if (body instanceof OutgoingContent) {
                  this_0.k3y_1 = body;
                  this_0.c44(null);
                } else {
                  this_0.k3y_1 = body;
                  var tmp_5 = getKClass(ByteArrayContent);
                  var tmp_6 = null instanceof ByteArrayContent;
                  var tmp_7;
                  try {
                    tmp_7 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
                  } catch ($p_0) {
                    var tmp_8;
                    if ($p_0 instanceof Error) {
                      var _unused_var__etf5q3_0 = $p_0;
                      tmp_8 = null;
                    } else {
                      throw $p_0;
                    }
                    tmp_7 = tmp_8;
                  }
                  this_0.c44(new TypeInfo(tmp_5, tmp_6, tmp_7));
                }
              }
            } else {
              if (this.h56_1.equals(HttpMethod$Companion$getInstance().k2s_1)) {
                var _iterator__ex2g4s = this.n56_1.w56_1.t();
                while (_iterator__ex2g4s.u()) {
                  var element = _iterator__ex2g4s.v();
                  if (element.r55_1.a1_1 === 0) {
                    this_0.h3y_1.x2v_1.p2f(element.s55_1, ensureNotNull(element.t55_1));
                  } else {
                    throw IllegalStateException$IllegalStateException_init_$Create$('Request Body is not supported in the GET method.');
                  }
                }
              } else {
                var tmp0_1 = this.n56_1.w56_1;
                var destination = ArrayList$ArrayList_init_$Create$();
                var _iterator__ex2g4s_0 = tmp0_1.t();
                while (_iterator__ex2g4s_0.u()) {
                  var element_0 = _iterator__ex2g4s_0.v();
                  if (element_0.r55_1.equals(HttpParameter$Type$QUERY$getInstance())) {
                    destination.c1(element_0);
                  }
                }
                var queries = destination;
                var tmp0_2 = this.n56_1.w56_1;
                var destination_0 = ArrayList$ArrayList_init_$Create$();
                var _iterator__ex2g4s_1 = tmp0_2.t();
                while (_iterator__ex2g4s_1.u()) {
                  var element_1 = _iterator__ex2g4s_1.v();
                  if (element_1.r55_1.equals(HttpParameter$Type$PARAM$getInstance())) {
                    destination_0.c1(element_1);
                  }
                }
                var params = destination_0;
                var tmp0_3 = this.n56_1.w56_1;
                var destination_1 = ArrayList$ArrayList_init_$Create$();
                var _iterator__ex2g4s_2 = tmp0_3.t();
                while (_iterator__ex2g4s_2.u()) {
                  var element_2 = _iterator__ex2g4s_2.v();
                  if (element_2.r55_1.equals(HttpParameter$Type$FILE$getInstance())) {
                    destination_1.c1(element_2);
                  }
                }
                var files = destination_1;
                if (!queries.r()) {
                  var _iterator__ex2g4s_3 = queries.t();
                  while (_iterator__ex2g4s_3.u()) {
                    var element_3 = _iterator__ex2g4s_3.v();
                    this_0.h3y_1.x2v_1.p2f(element_3.s55_1, ensureNotNull(element_3.t55_1));
                  }
                }
                var tmp_9;
                if (!params.r()) {
                  tmp_9 = true;
                } else {
                  tmp_9 = !files.r();
                }
                if (tmp_9) {
                  if (this.g56_1.z56_1) {
                    if (!files.r()) {
                      throw IllegalStateException$IllegalStateException_init_$Create$('ApplicationFormUrlEncoded cannot send files.');
                    }
                    contentType(this_0, ContentType$Application$getInstance().u2l_1);
                    Parameters$Companion$getInstance();
                    var this_1 = ParametersBuilder();
                    var _iterator__ex2g4s_4 = params.t();
                    while (_iterator__ex2g4s_4.u()) {
                      var element_4 = _iterator__ex2g4s_4.v();
                      this_1.p2f(element_4.s55_1, ensureNotNull(element_4.t55_1));
                    }
                    var body_0 = new FormDataContent(this_1.c2o());
                    if (body_0 == null) {
                      this_0.k3y_1 = NullBody$instance;
                      var tmp_10 = getKClass(FormDataContent);
                      var tmp_11 = null instanceof FormDataContent;
                      var tmp_12;
                      try {
                        tmp_12 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                      } catch ($p_1) {
                        var tmp_13;
                        if ($p_1 instanceof Error) {
                          var _unused_var__etf5q3_1 = $p_1;
                          tmp_13 = null;
                        } else {
                          throw $p_1;
                        }
                        tmp_12 = tmp_13;
                      }
                      this_0.c44(new TypeInfo(tmp_10, tmp_11, tmp_12));
                    } else {
                      if (body_0 instanceof OutgoingContent) {
                        this_0.k3y_1 = body_0;
                        this_0.c44(null);
                      } else {
                        this_0.k3y_1 = body_0;
                        var tmp_14 = getKClass(FormDataContent);
                        var tmp_15 = null instanceof FormDataContent;
                        var tmp_16;
                        try {
                          tmp_16 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                        } catch ($p_2) {
                          var tmp_17;
                          if ($p_2 instanceof Error) {
                            var _unused_var__etf5q3_2 = $p_2;
                            tmp_17 = null;
                          } else {
                            throw $p_2;
                          }
                          tmp_16 = tmp_17;
                        }
                        this_0.c44(new TypeInfo(tmp_14, tmp_15, tmp_16));
                      }
                    }
                  } else {
                    contentType(this_0, ContentType$MultiPart$getInstance().x2m_1);
                    var this_2 = new FormBuilder();
                    var _iterator__ex2g4s_5 = params.t();
                    while (_iterator__ex2g4s_5.u()) {
                      var element_5 = _iterator__ex2g4s_5.v();
                      this_2.x4w(element_5.s55_1, ensureNotNull(element_5.t55_1));
                    }
                    var _iterator__ex2g4s_6 = files.t();
                    while (_iterator__ex2g4s_6.u()) {
                      var element_6 = _iterator__ex2g4s_6.v();
                      var tmp_18 = ensureNotNull(element_6.v55_1);
                      Headers$Companion$getInstance();
                      var this_3 = new HeadersBuilder();
                      append(this_3, 'Content-Type', element_6.x55());
                      this_3.p2f('Content-Disposition', 'filename=' + element_6.u55_1);
                      this_2.y4w(element_6.s55_1, tmp_18, this_3.c2o());
                    }
                    var this_4 = this_2.z4w();
                    var body_1 = new MultiPartFormDataContent(formData(copyToArray(this_4).slice()));
                    if (body_1 == null) {
                      this_0.k3y_1 = NullBody$instance;
                      var tmp_19 = getKClass(MultiPartFormDataContent);
                      var tmp_20 = null instanceof MultiPartFormDataContent;
                      var tmp_21;
                      try {
                        tmp_21 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                      } catch ($p_3) {
                        var tmp_22;
                        if ($p_3 instanceof Error) {
                          var _unused_var__etf5q3_3 = $p_3;
                          tmp_22 = null;
                        } else {
                          throw $p_3;
                        }
                        tmp_21 = tmp_22;
                      }
                      this_0.c44(new TypeInfo(tmp_19, tmp_20, tmp_21));
                    } else {
                      if (body_1 instanceof OutgoingContent) {
                        this_0.k3y_1 = body_1;
                        this_0.c44(null);
                      } else {
                        this_0.k3y_1 = body_1;
                        var tmp_23 = getKClass(MultiPartFormDataContent);
                        var tmp_24 = null instanceof MultiPartFormDataContent;
                        var tmp_25;
                        try {
                          tmp_25 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                        } catch ($p_4) {
                          var tmp_26;
                          if ($p_4 instanceof Error) {
                            var _unused_var__etf5q3_4 = $p_4;
                            tmp_26 = null;
                          } else {
                            throw $p_4;
                          }
                          tmp_25 = tmp_26;
                        }
                        this_0.c44(new TypeInfo(tmp_23, tmp_24, tmp_25));
                      }
                    }
                  }
                }
              }
            }

            this.s8_1 = 4;
            suspendResult = (new HttpStatement(this_0, client)).g4z(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            var ARGUMENT = suspendResult;
            this.s8_1 = 5;
            suspendResult = this.m56_1.g57(ARGUMENT, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.l56_1 = suspendResult;
            this.t8_1 = 9;
            this.s8_1 = 6;
            continue $sm;
          case 6:
            var tmp_27 = this.l56_1;
            this.t8_1 = 9;
            closeFinally(this.k56_1, this.j56_1);
            this.i56_1 = tmp_27;
            this.s8_1 = 11;
            continue $sm;
          case 7:
            this.t8_1 = 8;
            if (this.v8_1 instanceof Error) {
              var e = this.v8_1;
              this.j56_1 = e;
              throw e;
            } else {
              throw this.v8_1;
            }

          case 8:
            this.t8_1 = 9;
            var t = this.v8_1;
            closeFinally(this.k56_1, this.j56_1);
            throw t;
          case 9:
            throw this.v8_1;
          case 10:
            this.t8_1 = 9;
            closeFinally(this.k56_1, this.j56_1);
            if (false) {
              this.s8_1 = 1;
              continue $sm;
            }

            this.s8_1 = 11;
            continue $sm;
          case 11:
            return this.i56_1;
        }
      } catch ($p_5) {
        var e_0 = $p_5;
        if (this.t8_1 === 9) {
          throw e_0;
        } else {
          this.s8_1 = this.t8_1;
          this.v8_1 = e_0;
        }
      }
     while (true);
  };
  function HttpRequest() {
    this.p56_1 = 'https';
    this.q56_1 = null;
    this.r56_1 = null;
    this.s56_1 = null;
    this.t56_1 = null;
    this.u56_1 = null;
    this.v56_1 = 'kHttpClient/1.0';
    // Inline function 'kotlin.collections.mutableListOf' call
    this.w56_1 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.x56_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.y56_1 = false;
    this.z56_1 = false;
    this.a57_1 = true;
    this.b57_1 = false;
    this.c57_1 = null;
    this.d57_1 = null;
    this.e57_1 = null;
  }
  protoOf(HttpRequest).h57 = function (url) {
    // Inline function 'kotlin.also' call
    this.t56_1 = url;
    return this;
  };
  protoOf(HttpRequest).i57 = function (accept) {
    // Inline function 'kotlin.also' call
    this.u56_1 = accept;
    return this;
  };
  protoOf(HttpRequest).j57 = function (key, value) {
    // Inline function 'kotlin.also' call
    this.w56_1.c1(HttpParameter$Companion$instance.o55(key, toString(value)));
    return this;
  };
  protoOf(HttpRequest).p55 = function (key, fileName, fileBody) {
    // Inline function 'kotlin.also' call
    this.w56_1.c1(HttpParameter$Companion$instance.p55(key, fileName, fileBody));
    return this;
  };
  protoOf(HttpRequest).q55 = function (json) {
    // Inline function 'kotlin.also' call
    this.w56_1.c1(HttpParameter$Companion$instance.q55(json));
    return this;
  };
  protoOf(HttpRequest).k57 = function ($completion) {
    return HttpRequest$proceed(this, HttpMethod$Companion$getInstance().l2s_1, $completion);
  };
  var HttpResponse$Companion$instance;
  function HttpResponse$Companion$getInstance() {
    HttpResponse$static_init();
    return HttpResponse$Companion$instance;
  }
  function HttpResponse$Companion$HttpResponse$Companion$mapper$lambda($this$Json) {
    $this$Json.j31_1 = true;
    return Unit$instance;
  }
  function HttpResponse$Companion$$fromCOROUTINE$(_this__u8e3s4, response, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.t57_1 = _this__u8e3s4;
    this.u57_1 = response;
  }
  protoOf(HttpResponse$Companion$$fromCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 2;
            this.w57_1 = this.u57_1.g40().i2v_1;
            this.v57_1 = toMap(this.u57_1.j2s());
            var this_0 = this.u57_1;
            this.s8_1 = 1;
            var tmp_0 = this_0.x3z();
            var tmp_1 = PrimitiveClasses$getInstance().dc();
            var tmp_2 = !(null == null) && isByteArray(null);
            var tmp_3;
            try {
              tmp_3 = createKType(PrimitiveClasses$getInstance().dc(), arrayOf([]), false);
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
            var ARGUMENT = isByteArray(tmp_5) ? tmp_5 : THROW_CCE();
            return new HttpResponse(this.w57_1, this.v57_1, ARGUMENT);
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
  var HttpResponse$static_init_state;
  function HttpResponse$static_init() {
    var state = HttpResponse$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpResponse);
    }
    HttpResponse$static_init_state = 0;
    try {
      if (HttpResponse$Companion$instance == null)
        new HttpResponse$Companion();
    } catch ($p) {
      var reason = $p;
      HttpResponse$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpResponse$Companion() {
    HttpResponse$Companion$instance = this;
    this.f57_1 = Json(VOID, HttpResponse$Companion$HttpResponse$Companion$mapper$lambda);
  }
  protoOf(HttpResponse$Companion).g57 = function (response, $completion) {
    return (new HttpResponse$Companion$$fromCOROUTINE$(this, response, $completion)).a9();
  };
  function HttpResponse$HttpResponse$stringBody$delegate$lambda(this$0) {
    return function () {
      return decodeToString(this$0.z57_1);
    };
  }
  function HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf() {
    return constructCallableReference(function (p0) {
      return p0.b58();
    }, 1, 0, 33);
  }
  function HttpResponse(status, headers, body) {
    HttpResponse$Companion$getInstance();
    HttpResponse$static_init();
    this.x57_1 = status;
    this.y57_1 = headers;
    this.z57_1 = body;
    this.a58_1 = lazy(HttpResponse$HttpResponse$stringBody$delegate$lambda(this));
  }
  protoOf(HttpResponse).b58 = function () {
    var tmp0 = this.a58_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('stringBody', 1, tmp, HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf(), null);
    return tmp0.n1();
  };
  function applySystemProxy(_this__u8e3s4) {
    var proxyUrl = proxyUrlFromEnv();
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(proxyUrl == null || isBlank(proxyUrl))) {
      _this__u8e3s4.o3z(applySystemProxy$lambda(proxyUrl));
    }
  }
  function applySystemProxy$lambda($proxyUrl) {
    return function ($this$engine) {
      $this$engine.t44_1 = ProxyBuilder$instance.n55(Url($proxyUrl));
      return Unit$instance;
    };
  }
  function applySkipSSLValidation(_this__u8e3s4) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Skip SSL Validation is not supported on JS target.');
  }
  function proxyUrlFromEnv() {
    return null;
  }
  //region block: init
  HttpParameter$Type$static_init_state = 1;
  HttpParameter$Companion$instance = new HttpParameter$Companion();
  HttpResponse$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = HttpRequest;
  //endregion
  return _;
}));

//# sourceMappingURL=khttpclient.js.map
