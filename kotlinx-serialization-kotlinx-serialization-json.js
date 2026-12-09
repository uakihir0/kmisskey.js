(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-serialization-kotlinx-serialization-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-json'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-serialization-kotlinx-serialization-core']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.lc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var EmptySerializersModule = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l2;
  var protoOf = kotlin_kotlin.$_$.kc;
  var initMetadataForObject = kotlin_kotlin.$_$.qb;
  var VOID = kotlin_kotlin.$_$.c;
  var initMetadataForClass = kotlin_kotlin.$_$.kb;
  var toString = kotlin_kotlin.$_$.oc;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var charSequenceLength = kotlin_kotlin.$_$.za;
  var charSequenceGet = kotlin_kotlin.$_$.ya;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var equals = kotlin_kotlin.$_$.eb;
  var toString_0 = kotlin_kotlin.$_$.ph;
  var Enum = kotlin_kotlin.$_$.eg;
  var SerializationException$SerializationException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s;
  var PolymorphicKind$SEALED$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a;
  var buildSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m1;
  var getKClassFromExpression = kotlin_kotlin.$_$.ed;
  var serializerOrNull = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x2;
  var THROW_CCE = kotlin_kotlin.$_$.og;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q2;
  var isInterface = kotlin_kotlin.$_$.zb;
  var ensureNotNull = kotlin_kotlin.$_$.fh;
  var Decoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s1;
  var CompositeDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q1;
  var initMetadataForInterface = kotlin_kotlin.$_$.ob;
  var initMetadataForCompanion = kotlin_kotlin.$_$.lb;
  var hashCode = kotlin_kotlin.$_$.jb;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.c4;
  var KtList = kotlin_kotlin.$_$.o5;
  var KtMap = kotlin_kotlin.$_$.r5;
  var SerializerFactory = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f2;
  var getBooleanHashCode = kotlin_kotlin.$_$.gb;
  var getStringHashCode = kotlin_kotlin.$_$.ib;
  var toDouble = kotlin_kotlin.$_$.df;
  var numberRangeToNumber = kotlin_kotlin.$_$.gc;
  var ClosedRange = kotlin_kotlin.$_$.tc;
  var contains = kotlin_kotlin.$_$.xc;
  var convertToInt = kotlin_kotlin.$_$.aa;
  var NumberFormatException$NumberFormatException_init_$Create$ = kotlin_kotlin.$_$.z4;
  var toDoubleOrNull = kotlin_kotlin.$_$.cf;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.s4;
  var StringCompanionObject$instance = kotlin_kotlin.$_$.q2;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y;
  var InlinePrimitiveDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z1;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s2;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.mh;
  var ListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v;
  var SerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j1;
  var MapSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w;
  var PrimitiveKind$STRING$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var SerialKind$ENUM$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d;
  var PrimitiveSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f1;
  var toLongOrNull = kotlin_kotlin.$_$.if;
  var toULongOrNull = kotlin_kotlin.$_$.nf;
  var ULong = kotlin_kotlin.$_$.vg;
  var ULong$Companion$getInstance = kotlin_kotlin.$_$.b3;
  var serializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c1;
  var ULong$__get_data__impl__cmi1vp = kotlin_kotlin.$_$.m1;
  var toBooleanStrictOrNull = kotlin_kotlin.$_$.af;
  var KProperty1 = kotlin_kotlin.$_$.kd;
  var getPropertyCallableRef = kotlin_kotlin.$_$.hb;
  var constructCallableReference = kotlin_kotlin.$_$.cb;
  var lazy = kotlin_kotlin.$_$.lh;
  var get_isNullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i1;
  var get_isInline = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h1;
  var get_annotations = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g1;
  var Encoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t1;
  var CompositeEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r1;
  var captureStack = kotlin_kotlin.$_$.ua;
  var SerializationException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t2;
  var SerializationException$SerializationException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var defineProp = kotlin_kotlin.$_$.db;
  var fromInt = kotlin_kotlin.$_$.ea;
  var UInt$__init__impl__unqkj9 = kotlin_kotlin.$_$.c1;
  var UInt$toString_impl_7thbfb = kotlin_kotlin.$_$.e1;
  var ULong$__init__impl__fjierw = kotlin_kotlin.$_$.l1;
  var ULong$toString_impl_7aquc2 = kotlin_kotlin.$_$.n1;
  var UByte$__init__impl__jlrdug = kotlin_kotlin.$_$.t;
  var UByte$toString_impl_38hv9i = kotlin_kotlin.$_$.v;
  var UShort$__init__impl__7pn4oy = kotlin_kotlin.$_$.u1;
  var UShort$toString_impl_f4m4f0 = kotlin_kotlin.$_$.w1;
  var ElementMarker = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w1;
  var charSequenceSubSequence = kotlin_kotlin.$_$.ab;
  var coerceAtLeast = kotlin_kotlin.$_$.uc;
  var coerceAtMost = kotlin_kotlin.$_$.vc;
  var StringBuilder$StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.d4;
  var isBlank = kotlin_kotlin.$_$.ce;
  var Collection = kotlin_kotlin.$_$.j5;
  var toSet = kotlin_kotlin.$_$.r8;
  var jsonCachedSerialNames = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h2;
  var StructureKind$CLASS$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e;
  var singleOrNull = kotlin_kotlin.$_$.e8;
  var emptyMap = kotlin_kotlin.$_$.y6;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.u3;
  var getValue = kotlin_kotlin.$_$.g7;
  var copyOf = kotlin_kotlin.$_$.s6;
  var arrayCopy = kotlin_kotlin.$_$.z5;
  var StructureKind$LIST$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f;
  var SerialKind$CONTEXTUAL$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var PolymorphicKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d1;
  var PrimitiveKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e1;
  var StructureKind$MAP$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g;
  var SerialKind$ENUM = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k1;
  var contextual = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n2;
  var SerializersModuleCollector = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o2;
  var DeepRecursiveFunction = kotlin_kotlin.$_$.cg;
  var invoke = kotlin_kotlin.$_$.gh;
  var CoroutineImpl = kotlin_kotlin.$_$.o9;
  var DeepRecursiveScope = kotlin_kotlin.$_$.dg;
  var Unit = kotlin_kotlin.$_$.yg;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w8;
  var initMetadataForLambda = kotlin_kotlin.$_$.pb;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.mb;
  var enumEntries = kotlin_kotlin.$_$.q9;
  var getContextualDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n1;
  var AbstractDecoder$static_init = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p;
  var AbstractDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o1;
  var AbstractPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u1;
  var DeserializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p2;
  var getKClass = kotlin_kotlin.$_$.fd;
  var findPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.v2;
  var substringBefore = kotlin_kotlin.$_$.we;
  var removeSuffix = kotlin_kotlin.$_$.le;
  var substringAfter = kotlin_kotlin.$_$.ve;
  var contains_0 = kotlin_kotlin.$_$.qd;
  var plus = kotlin_kotlin.$_$.nh;
  var missingFieldExceptionWithNewMessage = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i2;
  var MissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r2;
  var convertToByte = kotlin_kotlin.$_$.z9;
  var equalsLong = kotlin_kotlin.$_$.da;
  var convertToShort = kotlin_kotlin.$_$.ba;
  var IllegalArgumentException = kotlin_kotlin.$_$.hg;
  var isFinite = kotlin_kotlin.$_$.ih;
  var isFinite_0 = kotlin_kotlin.$_$.hh;
  var charCodeAt = kotlin_kotlin.$_$.xa;
  var toUInt = kotlin_kotlin.$_$.mf;
  var UInt$__get_data__impl__yvdep0 = kotlin_kotlin.$_$.d1;
  var toULong = kotlin_kotlin.$_$.of;
  var toUByte = kotlin_kotlin.$_$.lf;
  var UByte$__get_data__impl__8eji49 = kotlin_kotlin.$_$.u;
  var toUShort = kotlin_kotlin.$_$.pf;
  var UShort$__get_data__impl__lsr6bz = kotlin_kotlin.$_$.v1;
  var objectCreate = kotlin_kotlin.$_$.jc;
  var AbstractEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p1;
  var StructureKind$OBJECT$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h;
  var findPolymorphicSerializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w2;
  var SerializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u2;
  var toString_1 = kotlin_kotlin.$_$.o;
  var UInt$Companion$getInstance = kotlin_kotlin.$_$.a3;
  var serializer_1 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a1;
  var UByte$Companion$getInstance = kotlin_kotlin.$_$.z2;
  var serializer_2 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b1;
  var UShort$Companion$getInstance = kotlin_kotlin.$_$.c3;
  var serializer_3 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z;
  var setOf = kotlin_kotlin.$_$.d8;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  var numberToChar = kotlin_kotlin.$_$.hc;
  var equals_0 = kotlin_kotlin.$_$.xd;
  var toByte = kotlin_kotlin.$_$.mc;
  var NamedValueDecoder$static_init = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q;
  var startsWith = kotlin_kotlin.$_$.re;
  var NamedValueDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b2;
  var single = kotlin_kotlin.$_$.oe;
  var Char = kotlin_kotlin.$_$.zf;
  var toInt = kotlin_kotlin.$_$.gf;
  var toList = kotlin_kotlin.$_$.l8;
  var throwUninitializedPropertyAccessException = kotlin_kotlin.$_$.t9;
  var NamedValueEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c2;
  var toNumber = kotlin_kotlin.$_$.pa;
  var last = kotlin_kotlin.$_$.q7;
  var removeLast = kotlin_kotlin.$_$.a8;
  var lastIndexOf = kotlin_kotlin.$_$.ie;
  var Long = kotlin_kotlin.$_$.jg;
  var Char$minus_impl_uffpsb = kotlin_kotlin.$_$.j;
  var multiply = kotlin_kotlin.$_$.ia;
  var add = kotlin_kotlin.$_$.v9;
  var subtract = kotlin_kotlin.$_$.oa;
  var compare = kotlin_kotlin.$_$.y9;
  var numberToLong = kotlin_kotlin.$_$.ka;
  var negate = kotlin_kotlin.$_$.ja;
  var charArray = kotlin_kotlin.$_$.wa;
  var indexOf = kotlin_kotlin.$_$.ae;
  var indexOf_0 = kotlin_kotlin.$_$.be;
  var substring = kotlin_kotlin.$_$.ye;
  var HashMap$HashMap_init_$Create$ = kotlin_kotlin.$_$.k3;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(Json, 'Json');
  initMetadataForObject(Json$Default, 'Default', VOID, Json);
  initMetadataForClass(JsonBuilder, 'JsonBuilder');
  initMetadataForClass(JsonImpl, 'JsonImpl', VOID, Json);
  initMetadataForClass(JsonClassDiscriminator, 'JsonClassDiscriminator');
  initMetadataForClass(JsonIgnoreUnknownKeys, 'JsonIgnoreUnknownKeys');
  initMetadataForClass(JsonNames, 'JsonNames');
  initMetadataForClass(JsonConfiguration, 'JsonConfiguration');
  initMetadataForClass(ClassDiscriminatorMode, 'ClassDiscriminatorMode', VOID, Enum);
  initMetadataForClass(JsonContentPolymorphicSerializer, 'JsonContentPolymorphicSerializer', VOID, VOID, [KSerializer]);
  initMetadataForInterface(JsonDecoder, 'JsonDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForCompanion(JsonElement$Companion);
  initMetadataForClass(JsonElement, 'JsonElement', VOID, VOID, VOID, VOID, VOID, {0: JsonElementSerializer$getInstance});
  initMetadataForCompanion(JsonArray$Companion);
  initMetadataForClass(JsonArray, 'JsonArray', VOID, JsonElement, [KtList], VOID, VOID, {0: JsonArraySerializer$getInstance});
  initMetadataForCompanion(JsonObject$Companion);
  initMetadataForClass(JsonObject, 'JsonObject', VOID, JsonElement, [KtMap], VOID, VOID, {0: JsonObjectSerializer$getInstance});
  initMetadataForCompanion(JsonPrimitive$Companion);
  initMetadataForClass(JsonPrimitive, 'JsonPrimitive', VOID, JsonElement, VOID, VOID, VOID, {0: JsonPrimitiveSerializer$getInstance});
  initMetadataForObject(JsonNull, 'JsonNull', VOID, JsonPrimitive, [SerializerFactory], VOID, VOID, {0: JsonNullSerializer$getInstance});
  initMetadataForClass(JsonLiteral, 'JsonLiteral', VOID, JsonPrimitive);
  initMetadataForClass(JsonObjectBuilder, 'JsonObjectBuilder');
  initMetadataForClass(JsonArrayBuilder, 'JsonArrayBuilder');
  initMetadataForObject(JsonElementSerializer, 'JsonElementSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonArraySerializer$JsonArrayDescriptor, 'JsonArrayDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonArraySerializer, 'JsonArraySerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonObjectSerializer$JsonObjectDescriptor, 'JsonObjectDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonObjectSerializer, 'JsonObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonPrimitiveSerializer, 'JsonPrimitiveSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonNullSerializer, 'JsonNullSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonLiteralSerializer, 'JsonLiteralSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(defer$1, VOID, VOID, VOID, [SerialDescriptor]);
  initMetadataForInterface(JsonEncoder, 'JsonEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForClass(JsonException, 'JsonException', VOID, SerializationException);
  initMetadataForClass(JsonDecodingException, 'JsonDecodingException', VOID, JsonException);
  initMetadataForClass(JsonEncodingException, 'JsonEncodingException', VOID, JsonException);
  initMetadataForClass(Composer, 'Composer');
  initMetadataForClass(ComposerForUnsignedNumbers, 'ComposerForUnsignedNumbers', VOID, Composer);
  initMetadataForClass(ComposerForUnquotedLiterals, 'ComposerForUnquotedLiterals', VOID, Composer);
  initMetadataForClass(ComposerWithPrettyPrint, 'ComposerWithPrettyPrint', VOID, Composer);
  initMetadataForClass(JsonElementMarker, 'JsonElementMarker');
  initMetadataForObject(JsonPath$Tombstone, 'Tombstone');
  initMetadataForObject(JsonPath$RedactedKey, 'RedactedKey');
  initMetadataForClass(JsonPath, 'JsonPath');
  initMetadataForClass(JsonSerializersModuleValidator, 'JsonSerializersModuleValidator', VOID, VOID, [SerializersModuleCollector]);
  initMetadataForLambda(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(JsonTreeReader$$readObjectCOROUTINE$, CoroutineImpl);
  initMetadataForClass(JsonTreeReader, 'JsonTreeReader', VOID, VOID, VOID, [1]);
  initMetadataForClass(LexerMode, 'LexerMode', VOID, Enum);
  initMetadataForInterface(PolymorphicJsonDecoder, 'PolymorphicJsonDecoder', VOID, VOID, [JsonDecoder]);
  initMetadataForClass(DescriptorSchemaCache$Key, 'Key', DescriptorSchemaCache$Key);
  initMetadataForClass(DescriptorSchemaCache, 'DescriptorSchemaCache', DescriptorSchemaCache);
  initMetadataForClass(StreamingJsonDecoder$DiscriminatorHolder, 'DiscriminatorHolder');
  initMetadataForClass(StreamingJsonDecoder, 'StreamingJsonDecoder', VOID, AbstractDecoder, [PolymorphicJsonDecoder]);
  initMetadataForClass(JsonDecoderForUnsignedTypes, 'JsonDecoderForUnsignedTypes', VOID, AbstractDecoder);
  initMetadataForClass(StreamingJsonEncoder, 'StreamingJsonEncoder', VOID, AbstractEncoder, [JsonEncoder]);
  initMetadataForClass(AbstractJsonTreeDecoder, 'AbstractJsonTreeDecoder', VOID, NamedValueDecoder, [PolymorphicJsonDecoder]);
  initMetadataForClass(JsonTreeDecoder, 'JsonTreeDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeListDecoder, 'JsonTreeListDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonPrimitiveDecoder, 'JsonPrimitiveDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeMapDecoder, 'JsonTreeMapDecoder', VOID, JsonTreeDecoder);
  initMetadataForClass(AbstractJsonTreeEncoder, 'AbstractJsonTreeEncoder', VOID, NamedValueEncoder, [JsonEncoder]);
  initMetadataForClass(JsonTreeEncoder, 'JsonTreeEncoder', VOID, AbstractJsonTreeEncoder);
  initMetadataForClass(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1, VOID, VOID, AbstractEncoder);
  initMetadataForClass(AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder$1, VOID, VOID, AbstractEncoder);
  initMetadataForClass(JsonPrimitiveEncoder, 'JsonPrimitiveEncoder', VOID, AbstractJsonTreeEncoder);
  initMetadataForClass(JsonTreeListEncoder, 'JsonTreeListEncoder', VOID, AbstractJsonTreeEncoder);
  initMetadataForClass(JsonTreeMapEncoder, 'JsonTreeMapEncoder', VOID, JsonTreeEncoder);
  initMetadataForClass(AbstractJsonLexer, 'AbstractJsonLexer');
  initMetadataForObject(CharMappings, 'CharMappings');
  initMetadataForClass(StringJsonLexer, 'StringJsonLexer', VOID, AbstractJsonLexer);
  initMetadataForClass(StringJsonLexerWithComments, 'StringJsonLexerWithComments', VOID, StringJsonLexer);
  initMetadataForClass(StringJsonWriter, 'StringJsonWriter', StringJsonWriter);
  //endregion
  var Json$Default$instance;
  function Json$Default$getInstance() {
    Json$static_init();
    return Json$Default$instance;
  }
  var Json$static_init_state;
  function Json$static_init() {
    var state = Json$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Json);
    }
    Json$static_init_state = 0;
    try {
      if (Json$Default$instance == null)
        new Json$Default();
    } catch ($p) {
      var reason = $p;
      Json$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Json$Default() {
    Json$Default$instance = this;
    Json.call(this, new JsonConfiguration(), EmptySerializersModule());
  }
  function Json(configuration, serializersModule) {
    Json$Default$getInstance();
    Json$static_init();
    this.j30_1 = configuration;
    this.k30_1 = serializersModule;
    this.l30_1 = new DescriptorSchemaCache();
  }
  protoOf(Json).ft = function () {
    return this.k30_1;
  };
  protoOf(Json).m30 = function (serializer, value) {
    var result = new StringJsonWriter();
    try {
      encodeByWriter(this, result, serializer, value);
      return result.toString();
    }finally {
      result.s30();
    }
  };
  protoOf(Json).n30 = function (deserializer, string) {
    var lexer = StringJsonLexer_0(this, string);
    var input = new StreamingJsonDecoder(this, LexerMode$OBJ$getInstance(), lexer, deserializer.op(), null);
    var result = input.ps(deserializer);
    lexer.g31();
    return result;
  };
  protoOf(Json).o30 = function (serializer, value) {
    return writeJson(this, value, serializer);
  };
  protoOf(Json).p30 = function (deserializer, element) {
    return readJson(this, element, deserializer);
  };
  protoOf(Json).q30 = function (string) {
    return this.n30(JsonElementSerializer$getInstance(), string);
  };
  function Json_0(from, builderAction) {
    from = from === VOID ? Json$Default$getInstance() : from;
    var builder = new JsonBuilder(from);
    builderAction(builder);
    var conf = builder.b32();
    return new JsonImpl(conf, builder.y31_1);
  }
  function JsonBuilder(json) {
    this.h31_1 = json.j30_1.c32_1;
    this.i31_1 = json.j30_1.h32_1;
    this.j31_1 = json.j30_1.d32_1;
    this.k31_1 = json.j30_1.e32_1;
    this.l31_1 = json.j30_1.g32_1;
    this.m31_1 = json.j30_1.i32_1;
    this.n31_1 = json.j30_1.j32_1;
    this.o31_1 = json.j30_1.l32_1;
    this.p31_1 = json.j30_1.s32_1;
    this.q31_1 = json.j30_1.n32_1;
    this.r31_1 = json.j30_1.o32_1;
    this.s31_1 = json.j30_1.p32_1;
    this.t31_1 = json.j30_1.q32_1;
    this.u31_1 = json.j30_1.r32_1;
    this.v31_1 = json.j30_1.m32_1;
    this.w31_1 = json.j30_1.f32_1;
    this.x31_1 = json.j30_1.k32_1;
    this.y31_1 = json.ft();
    this.z31_1 = json.j30_1.t32_1;
    this.a32_1 = json.j30_1.u32_1;
  }
  protoOf(JsonBuilder).b32 = function () {
    if (this.x31_1) {
      // Inline function 'kotlin.require' call
      if (!(this.o31_1 === 'type')) {
        var message = 'Class discriminator should not be specified when array polymorphism is specified';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
      // Inline function 'kotlin.require' call
      if (!this.p31_1.equals(ClassDiscriminatorMode$POLYMORPHIC$getInstance())) {
        var message_0 = 'useArrayPolymorphism option can only be used if classDiscriminatorMode in a default POLYMORPHIC state.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
      }
    }
    if (!this.l31_1) {
      // Inline function 'kotlin.require' call
      if (!(this.m31_1 === '    ')) {
        var message_1 = 'Indent should not be specified when default printing mode is used';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_1));
      }
    } else if (!(this.m31_1 === '    ')) {
      var tmp0 = this.m31_1;
      var tmp$ret$6;
      $l$block: {
        // Inline function 'kotlin.text.all' call
        var inductionVariable = 0;
        while (inductionVariable < charSequenceLength(tmp0)) {
          var element = charSequenceGet(tmp0, inductionVariable);
          inductionVariable = inductionVariable + 1 | 0;
          if (!(element === Char$__init__impl__fq95zl(32) || element === Char$__init__impl__fq95zl(9) || element === Char$__init__impl__fq95zl(13) || element === Char$__init__impl__fq95zl(10))) {
            tmp$ret$6 = false;
            break $l$block;
          }
        }
        tmp$ret$6 = true;
      }
      var allWhitespaces = tmp$ret$6;
      // Inline function 'kotlin.require' call
      if (!allWhitespaces) {
        var message_2 = 'Only whitespace, tab, newline and carriage return are allowed as pretty print symbols. Had ' + this.m31_1;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_2));
      }
    }
    return new JsonConfiguration(this.h31_1, this.j31_1, this.k31_1, this.w31_1, this.l31_1, this.i31_1, this.m31_1, this.n31_1, this.x31_1, this.o31_1, this.v31_1, this.q31_1, this.r31_1, this.s31_1, this.t31_1, this.u31_1, this.p31_1, this.z31_1, this.a32_1);
  };
  var JsonImpl$static_init_state;
  function JsonImpl$static_init() {
    var state = JsonImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonImpl);
    }
    JsonImpl$static_init_state = 0;
    try {
      Json$static_init();
    } catch ($p) {
      var reason = $p;
      JsonImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonImpl$validateConfiguration($this) {
    if (equals($this.ft(), EmptySerializersModule()))
      return Unit$instance;
    var collector = new JsonSerializersModuleValidator($this.j30_1);
    $this.ft().g19(collector);
  }
  function JsonImpl(configuration, module_0) {
    JsonImpl$static_init();
    Json.call(this, configuration, module_0);
    JsonImpl$validateConfiguration(this);
  }
  function JsonClassDiscriminator() {
  }
  function JsonIgnoreUnknownKeys() {
  }
  function JsonNames() {
  }
  function JsonConfiguration(encodeDefaults, ignoreUnknownKeys, isLenient, allowStructuredMapKeys, prettyPrint, explicitNulls, prettyPrintIndent, coerceInputValues, useArrayPolymorphism, classDiscriminator, allowSpecialFloatingPointValues, useAlternativeNames, namingStrategy, decodeEnumsCaseInsensitive, allowTrailingComma, allowComments, classDiscriminatorMode, exceptionsWithDebugInfo, maxNestingDepth) {
    encodeDefaults = encodeDefaults === VOID ? false : encodeDefaults;
    ignoreUnknownKeys = ignoreUnknownKeys === VOID ? false : ignoreUnknownKeys;
    isLenient = isLenient === VOID ? false : isLenient;
    allowStructuredMapKeys = allowStructuredMapKeys === VOID ? false : allowStructuredMapKeys;
    prettyPrint = prettyPrint === VOID ? false : prettyPrint;
    explicitNulls = explicitNulls === VOID ? true : explicitNulls;
    prettyPrintIndent = prettyPrintIndent === VOID ? '    ' : prettyPrintIndent;
    coerceInputValues = coerceInputValues === VOID ? false : coerceInputValues;
    useArrayPolymorphism = useArrayPolymorphism === VOID ? false : useArrayPolymorphism;
    classDiscriminator = classDiscriminator === VOID ? 'type' : classDiscriminator;
    allowSpecialFloatingPointValues = allowSpecialFloatingPointValues === VOID ? false : allowSpecialFloatingPointValues;
    useAlternativeNames = useAlternativeNames === VOID ? true : useAlternativeNames;
    namingStrategy = namingStrategy === VOID ? null : namingStrategy;
    decodeEnumsCaseInsensitive = decodeEnumsCaseInsensitive === VOID ? false : decodeEnumsCaseInsensitive;
    allowTrailingComma = allowTrailingComma === VOID ? false : allowTrailingComma;
    allowComments = allowComments === VOID ? false : allowComments;
    classDiscriminatorMode = classDiscriminatorMode === VOID ? ClassDiscriminatorMode$POLYMORPHIC$getInstance() : classDiscriminatorMode;
    exceptionsWithDebugInfo = exceptionsWithDebugInfo === VOID ? true : exceptionsWithDebugInfo;
    maxNestingDepth = maxNestingDepth === VOID ? 400 : maxNestingDepth;
    this.c32_1 = encodeDefaults;
    this.d32_1 = ignoreUnknownKeys;
    this.e32_1 = isLenient;
    this.f32_1 = allowStructuredMapKeys;
    this.g32_1 = prettyPrint;
    this.h32_1 = explicitNulls;
    this.i32_1 = prettyPrintIndent;
    this.j32_1 = coerceInputValues;
    this.k32_1 = useArrayPolymorphism;
    this.l32_1 = classDiscriminator;
    this.m32_1 = allowSpecialFloatingPointValues;
    this.n32_1 = useAlternativeNames;
    this.o32_1 = namingStrategy;
    this.p32_1 = decodeEnumsCaseInsensitive;
    this.q32_1 = allowTrailingComma;
    this.r32_1 = allowComments;
    this.s32_1 = classDiscriminatorMode;
    this.t32_1 = exceptionsWithDebugInfo;
    this.u32_1 = maxNestingDepth;
  }
  protoOf(JsonConfiguration).toString = function () {
    return 'JsonConfiguration(encodeDefaults=' + this.c32_1 + ', ignoreUnknownKeys=' + this.d32_1 + ', isLenient=' + this.e32_1 + ', ' + ('allowStructuredMapKeys=' + this.f32_1 + ', prettyPrint=' + this.g32_1 + ', explicitNulls=' + this.h32_1 + ', ') + ("prettyPrintIndent='" + this.i32_1 + "', coerceInputValues=" + this.j32_1 + ', useArrayPolymorphism=' + this.k32_1 + ', ') + ("classDiscriminator='" + this.l32_1 + "', allowSpecialFloatingPointValues=" + this.m32_1 + ', ') + ('useAlternativeNames=' + this.n32_1 + ', namingStrategy=' + toString_0(this.o32_1) + ', decodeEnumsCaseInsensitive=' + this.p32_1 + ', ') + ('allowTrailingComma=' + this.q32_1 + ', allowComments=' + this.r32_1 + ', classDiscriminatorMode=' + this.s32_1.toString() + ', ') + ('exceptionsWithDebugInfo=' + this.t32_1 + ', maxNestingDepth=' + this.u32_1 + ')');
  };
  var ClassDiscriminatorMode$static_init_state;
  function ClassDiscriminatorMode$static_init() {
    var state = ClassDiscriminatorMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ClassDiscriminatorMode);
    }
    ClassDiscriminatorMode$static_init_state = 0;
    try {
      ClassDiscriminatorMode$NONE$instance = new ClassDiscriminatorMode('NONE', 0);
      ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance = new ClassDiscriminatorMode('ALL_JSON_OBJECTS', 1);
      ClassDiscriminatorMode$POLYMORPHIC$instance = new ClassDiscriminatorMode('POLYMORPHIC', 2);
    } catch ($p) {
      var reason = $p;
      ClassDiscriminatorMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var ClassDiscriminatorMode$NONE$instance;
  var ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance;
  var ClassDiscriminatorMode$POLYMORPHIC$instance;
  function ClassDiscriminatorMode$NONE$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$NONE$instance;
  }
  function ClassDiscriminatorMode$ALL_JSON_OBJECTS$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance;
  }
  function ClassDiscriminatorMode$POLYMORPHIC$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$POLYMORPHIC$instance;
  }
  function ClassDiscriminatorMode(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function JsonContentPolymorphicSerializer$throwSubtypeNotRegistered($this, subClass, baseClass) {
    var tmp0_elvis_lhs = subClass.o();
    var subClassName = tmp0_elvis_lhs == null ? toString(subClass) : tmp0_elvis_lhs;
    var scope = "in the scope of '" + baseClass.o() + "'";
    throw SerializationException$SerializationException_init_$Create$("Class '" + subClassName + "' is not registered for polymorphic serialization " + scope + '.\n' + "Mark the base class as 'sealed' or register the serializer explicitly.");
  }
  function JsonContentPolymorphicSerializer(baseClass) {
    this.v32_1 = baseClass;
    this.w32_1 = buildSerialDescriptor('JsonContentPolymorphicSerializer<' + this.v32_1.o() + '>', PolymorphicKind$SEALED$getInstance(), []);
  }
  protoOf(JsonContentPolymorphicSerializer).op = function () {
    return this.w32_1;
  };
  protoOf(JsonContentPolymorphicSerializer).gq = function (encoder, value) {
    var tmp0_elvis_lhs = encoder.ft().pu(this.v32_1, value);
    var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? serializerOrNull(getKClassFromExpression(value)) : tmp0_elvis_lhs;
    var tmp;
    if (tmp1_elvis_lhs == null) {
      JsonContentPolymorphicSerializer$throwSubtypeNotRegistered(this, getKClassFromExpression(value), this.v32_1);
    } else {
      tmp = tmp1_elvis_lhs;
    }
    var actualSerializer = tmp;
    (isInterface(actualSerializer, KSerializer) ? actualSerializer : THROW_CCE()).pp(encoder, value);
  };
  protoOf(JsonContentPolymorphicSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.gq(encoder, tmp);
  };
  protoOf(JsonContentPolymorphicSerializer).qp = function (decoder) {
    var input = asJsonDecoder(decoder);
    var tree = input.x32();
    var tmp = this.y32(tree);
    var actualSerializer = isInterface(tmp, KSerializer) ? tmp : THROW_CCE();
    return input.z32().p30(actualSerializer, tree);
  };
  function JsonDecoder() {
  }
  function get_jsonUnquotedLiteralDescriptor() {
    _init_properties_JsonElement_kt__7cbdc2();
    return jsonUnquotedLiteralDescriptor;
  }
  var jsonUnquotedLiteralDescriptor;
  var JsonElement$Companion$instance;
  function JsonElement$Companion() {
  }
  function JsonElement() {
  }
  var JsonArray$Companion$instance;
  function JsonArray$Companion() {
  }
  function JsonArray(content) {
    JsonElement.call(this);
    this.b33_1 = content;
  }
  protoOf(JsonArray).equals = function (other) {
    return equals(this.b33_1, other);
  };
  protoOf(JsonArray).hashCode = function () {
    return hashCode(this.b33_1);
  };
  protoOf(JsonArray).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(this.b33_1.e1() + 1 | 0, 2);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    this.a33(this_0);
    return this_0.toString();
  };
  protoOf(JsonArray).a33 = function (builder) {
    builder.s(Char$__init__impl__fq95zl(91));
    var first = true;
    var _iterator__ex2g4s = this.b33_1.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!first) {
        builder.s(Char$__init__impl__fq95zl(44));
      }
      first = false;
      element.a33(builder);
    }
    builder.s(Char$__init__impl__fq95zl(93));
  };
  protoOf(JsonArray).r = function () {
    return this.b33_1.r();
  };
  protoOf(JsonArray).c33 = function (element) {
    return this.b33_1.j2(element);
  };
  protoOf(JsonArray).j2 = function (element) {
    if (!(element instanceof JsonElement))
      return false;
    var tmp = ensureNotNull(element);
    return this.c33(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).t = function () {
    return this.b33_1.t();
  };
  protoOf(JsonArray).d33 = function (elements) {
    return this.b33_1.k2(elements);
  };
  protoOf(JsonArray).k2 = function (elements) {
    return this.d33(elements);
  };
  protoOf(JsonArray).d1 = function (index) {
    return this.b33_1.d1(index);
  };
  protoOf(JsonArray).e33 = function (element) {
    return this.b33_1.m2(element);
  };
  protoOf(JsonArray).m2 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    var tmp = ensureNotNull(element);
    return this.e33(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).f33 = function (element) {
    return this.b33_1.n2(element);
  };
  protoOf(JsonArray).n2 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    var tmp = ensureNotNull(element);
    return this.f33(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).o2 = function () {
    return this.b33_1.o2();
  };
  protoOf(JsonArray).j1 = function (index) {
    return this.b33_1.j1(index);
  };
  protoOf(JsonArray).p2 = function (fromIndex, toIndex) {
    return this.b33_1.p2(fromIndex, toIndex);
  };
  protoOf(JsonArray).asJsReadonlyArrayView = function () {
    return this.b33_1.asJsReadonlyArrayView();
  };
  protoOf(JsonArray).e1 = function () {
    return this.b33_1.e1();
  };
  var JsonObject$Companion$instance;
  function JsonObject$Companion() {
  }
  function JsonObject(content) {
    JsonElement.call(this);
    this.g33_1 = content;
  }
  protoOf(JsonObject).equals = function (other) {
    return equals(this.g33_1, other);
  };
  protoOf(JsonObject).hashCode = function () {
    return hashCode(this.g33_1);
  };
  protoOf(JsonObject).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(this.g33_1.e1(), 6);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    this.a33(this_0);
    return this_0.toString();
  };
  protoOf(JsonObject).a33 = function (builder) {
    builder.s(Char$__init__impl__fq95zl(123));
    var first = true;
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this.g33_1.l1().t();
    while (_iterator__ex2g4s.u()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var key = _destruct__k2r9zo.m1();
      // Inline function 'kotlin.collections.component2' call
      var value = _destruct__k2r9zo.n1();
      if (!first) {
        builder.s(Char$__init__impl__fq95zl(44));
      }
      first = false;
      printQuoted(builder, key);
      builder.s(Char$__init__impl__fq95zl(58));
      value.a33(builder);
    }
    builder.s(Char$__init__impl__fq95zl(125));
  };
  protoOf(JsonObject).r = function () {
    return this.g33_1.r();
  };
  protoOf(JsonObject).a2e = function (key) {
    return this.g33_1.r2(key);
  };
  protoOf(JsonObject).r2 = function (key) {
    if (!(!(key == null) && typeof key === 'string'))
      return false;
    var tmp = ensureNotNull(key);
    return this.a2e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).h33 = function (value) {
    return this.g33_1.s2(value);
  };
  protoOf(JsonObject).s2 = function (value) {
    if (!(value instanceof JsonElement))
      return false;
    var tmp = ensureNotNull(value);
    return this.h33(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).n2e = function (key) {
    return this.g33_1.t2(key);
  };
  protoOf(JsonObject).t2 = function (key) {
    if (!(!(key == null) && typeof key === 'string'))
      return null;
    var tmp = ensureNotNull(key);
    return this.n2e(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).asJsReadonlyMapView = function () {
    return this.g33_1.asJsReadonlyMapView();
  };
  protoOf(JsonObject).e1 = function () {
    return this.g33_1.e1();
  };
  protoOf(JsonObject).u2 = function () {
    return this.g33_1.u2();
  };
  protoOf(JsonObject).v2 = function () {
    return this.g33_1.v2();
  };
  protoOf(JsonObject).l1 = function () {
    return this.g33_1.l1();
  };
  function get_jsonArray(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonArray ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonArray');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var JsonPrimitive$Companion$instance;
  function JsonPrimitive$Companion() {
  }
  function JsonPrimitive() {
    JsonElement.call(this);
  }
  protoOf(JsonPrimitive).toString = function () {
    return this.j33();
  };
  protoOf(JsonPrimitive).a33 = function (builder) {
    builder.q(this.j33());
  };
  function get_contentOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp;
    if (_this__u8e3s4 instanceof JsonNull) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4.j33();
    }
    return tmp;
  }
  function JsonPrimitive_0(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, true);
  }
  function get_jsonObject(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonObject ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonObject');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function error(_this__u8e3s4, element) {
    _init_properties_JsonElement_kt__7cbdc2();
    throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Element ' + toString(getKClassFromExpression(_this__u8e3s4)) + ' is not a ' + element);
  }
  var JsonNull$instance;
  function JsonNull$getInstance() {
    if (JsonNull$instance == null)
      new JsonNull();
    return JsonNull$instance;
  }
  function JsonNull() {
    JsonNull$instance = this;
    JsonPrimitive.call(this);
    this.k33_1 = 'null';
  }
  protoOf(JsonNull).i33 = function () {
    return false;
  };
  protoOf(JsonNull).j33 = function () {
    return this.k33_1;
  };
  protoOf(JsonNull).l33 = function () {
    return JsonNullSerializer$getInstance();
  };
  protoOf(JsonNull).z10 = function (typeParamsSerializers) {
    return this.l33();
  };
  function JsonLiteral(body, isString, coerceToInlineType) {
    coerceToInlineType = coerceToInlineType === VOID ? null : coerceToInlineType;
    JsonPrimitive.call(this);
    this.m33_1 = isString;
    this.n33_1 = coerceToInlineType;
    this.o33_1 = toString(body);
    if (!(this.n33_1 == null)) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!this.n33_1.yq()) {
        var message = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
    }
  }
  protoOf(JsonLiteral).i33 = function () {
    return this.m33_1;
  };
  protoOf(JsonLiteral).j33 = function () {
    return this.o33_1;
  };
  protoOf(JsonLiteral).toString = function () {
    var tmp;
    if (this.m33_1) {
      // Inline function 'kotlin.text.buildString' call
      var capacity = this.o33_1.length + 2 | 0;
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
      printQuoted(this_0, this.o33_1);
      tmp = this_0.toString();
    } else {
      tmp = this.o33_1;
    }
    return tmp;
  };
  protoOf(JsonLiteral).a33 = function (builder) {
    if (this.m33_1) {
      printQuoted(builder, this.o33_1);
    } else {
      builder.q(this.o33_1);
    }
  };
  protoOf(JsonLiteral).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof JsonLiteral))
      THROW_CCE();
    if (!(this.m33_1 === other.m33_1))
      return false;
    if (!(this.o33_1 === other.o33_1))
      return false;
    return true;
  };
  protoOf(JsonLiteral).hashCode = function () {
    var result = getBooleanHashCode(this.m33_1);
    result = imul(31, result) + getStringHashCode(this.o33_1) | 0;
    return result;
  };
  function get_jsonPrimitive(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonPrimitive ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonPrimitive');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function get_booleanOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toBooleanStrictOrNull_0(_this__u8e3s4.j33());
  }
  function parseLongImpl(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return StringJsonLexer_0(Json$Default$getInstance(), _this__u8e3s4.j33()).p33();
  }
  function get_float(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloat' call
    var this_0 = _this__u8e3s4.j33();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDouble(this_0);
  }
  function get_double(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDouble(_this__u8e3s4.j33());
  }
  function JsonPrimitive_1(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, false);
  }
  function JsonPrimitive_2(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, false);
  }
  function get_intOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNull' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    var tmp0_elvis_lhs = tmp;
    var tmp_1;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp_1 = tmp0_elvis_lhs;
    }
    var result = tmp_1;
    // Inline function 'kotlin.ranges.contains' call
    var this_0 = numberRangeToNumber(-2147483648, 2147483647);
    if (!contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result))
      return null;
    return convertToInt(result);
  }
  function get_int(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNumberFormatException' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        throw NumberFormatException$NumberFormatException_init_$Create$(e.e());
      } else {
        throw $p;
      }
    }
    var result = tmp;
    // Inline function 'kotlin.ranges.contains' call
    var this_0 = numberRangeToNumber(-2147483648, 2147483647);
    if (!contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result))
      throw NumberFormatException$NumberFormatException_init_$Create$(_this__u8e3s4.j33() + ' is not an Int');
    return convertToInt(result);
  }
  function get_longOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNull' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function get_long(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNumberFormatException' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        throw NumberFormatException$NumberFormatException_init_$Create$(e.e());
      } else {
        throw $p;
      }
    }
    return tmp;
  }
  function get_floatOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloatOrNull' call
    var this_0 = _this__u8e3s4.j33();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDoubleOrNull(this_0);
  }
  function get_doubleOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDoubleOrNull(_this__u8e3s4.j33());
  }
  function get_boolean(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = toBooleanStrictOrNull_0(_this__u8e3s4.j33());
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$(_this__u8e3s4.toString() + ' does not represent a Boolean');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var properties_initialized_JsonElement_kt_abxy8s;
  function _init_properties_JsonElement_kt__7cbdc2() {
    var state = properties_initialized_JsonElement_kt_abxy8s;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JsonElement_kt_abxy8s = 0;
    try {
      jsonUnquotedLiteralDescriptor = InlinePrimitiveDescriptor('kotlinx.serialization.json.JsonUnquotedLiteral', serializer(StringCompanionObject$instance));
    } catch ($p) {
      var reason = $p;
      properties_initialized_JsonElement_kt_abxy8s = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonObjectBuilder() {
    // Inline function 'kotlin.collections.linkedMapOf' call
    this.r33_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
  }
  protoOf(JsonObjectBuilder).s33 = function (key, element) {
    return this.r33_1.a3(key, element);
  };
  protoOf(JsonObjectBuilder).b32 = function () {
    return new JsonObject(this.r33_1);
  };
  function JsonArrayBuilder() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.t33_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(JsonArrayBuilder).u33 = function (element) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.t33_1.c1(element);
    return true;
  };
  protoOf(JsonArrayBuilder).b32 = function () {
    return new JsonArray(this.t33_1);
  };
  var JsonElementSerializer$instance;
  function JsonElementSerializer$getInstance() {
    if (JsonElementSerializer$instance == null)
      new JsonElementSerializer();
    return JsonElementSerializer$instance;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda($this$buildSerialDescriptor) {
    $this$buildSerialDescriptor.cq('JsonPrimitive', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda));
    $this$buildSerialDescriptor.cq('JsonNull', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_0));
    $this$buildSerialDescriptor.cq('JsonLiteral', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_1));
    $this$buildSerialDescriptor.cq('JsonObject', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_2));
    $this$buildSerialDescriptor.cq('JsonArray', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_3));
    return Unit$instance;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda() {
    return JsonPrimitiveSerializer$getInstance().v33_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_0() {
    return JsonNullSerializer$getInstance().w33_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_1() {
    return JsonLiteralSerializer$getInstance().x33_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_2() {
    return JsonObjectSerializer$getInstance().y33_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_3() {
    return JsonArraySerializer$getInstance().z33_1;
  }
  function JsonElementSerializer() {
    JsonElementSerializer$instance = this;
    var tmp = PolymorphicKind$SEALED$getInstance();
    this.a34_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonElement', tmp, [], JsonElementSerializer$JsonElementSerializer$descriptor$lambda);
  }
  protoOf(JsonElementSerializer).op = function () {
    return this.a34_1;
  };
  protoOf(JsonElementSerializer).b34 = function (encoder, value) {
    verify(encoder);
    if (value instanceof JsonPrimitive) {
      encoder.iu(JsonPrimitiveSerializer$getInstance(), value);
    } else {
      if (value instanceof JsonObject) {
        encoder.iu(JsonObjectSerializer$getInstance(), value);
      } else {
        if (value instanceof JsonArray) {
          encoder.iu(JsonArraySerializer$getInstance(), value);
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
  };
  protoOf(JsonElementSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.b34(encoder, tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonElementSerializer).qp = function (decoder) {
    var input = asJsonDecoder(decoder);
    return input.x32();
  };
  function asJsonDecoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonDecoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Decoder to be JsonDecoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var JsonArraySerializer$JsonArrayDescriptor$instance;
  function JsonArraySerializer$JsonArrayDescriptor$getInstance() {
    if (JsonArraySerializer$JsonArrayDescriptor$instance == null)
      new JsonArraySerializer$JsonArrayDescriptor();
    return JsonArraySerializer$JsonArrayDescriptor$instance;
  }
  var JsonArraySerializer$instance;
  function JsonArraySerializer$getInstance() {
    if (JsonArraySerializer$instance == null)
      new JsonArraySerializer();
    return JsonArraySerializer$instance;
  }
  function JsonArraySerializer$JsonArrayDescriptor() {
    JsonArraySerializer$JsonArrayDescriptor$instance = this;
    this.c34_1 = ListSerializer(JsonElementSerializer$getInstance()).op();
    this.d34_1 = 'kotlinx.serialization.json.JsonArray';
  }
  protoOf(JsonArraySerializer$JsonArrayDescriptor).wq = function () {
    return this.d34_1;
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).br = function (index) {
    return this.c34_1.br(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).cr = function (name) {
    return this.c34_1.cr(name);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).dr = function (index) {
    return this.c34_1.dr(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).er = function (index) {
    return this.c34_1.er(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).fr = function (index) {
    return this.c34_1.fr(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).xq = function () {
    return this.c34_1.xq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).pq = function () {
    return this.c34_1.pq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).yq = function () {
    return this.c34_1.yq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).zq = function () {
    return this.c34_1.zq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).ar = function () {
    return this.c34_1.ar();
  };
  function JsonArraySerializer() {
    JsonArraySerializer$instance = this;
    this.z33_1 = JsonArraySerializer$JsonArrayDescriptor$getInstance();
  }
  protoOf(JsonArraySerializer).op = function () {
    return this.z33_1;
  };
  protoOf(JsonArraySerializer).e34 = function (encoder, value) {
    verify(encoder);
    ListSerializer(JsonElementSerializer$getInstance()).pp(encoder, value);
  };
  protoOf(JsonArraySerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.e34(encoder, tmp instanceof JsonArray ? tmp : THROW_CCE());
  };
  protoOf(JsonArraySerializer).qp = function (decoder) {
    verify_0(decoder);
    return new JsonArray(ListSerializer(JsonElementSerializer$getInstance()).qp(decoder));
  };
  var JsonObjectSerializer$JsonObjectDescriptor$instance;
  function JsonObjectSerializer$JsonObjectDescriptor$getInstance() {
    if (JsonObjectSerializer$JsonObjectDescriptor$instance == null)
      new JsonObjectSerializer$JsonObjectDescriptor();
    return JsonObjectSerializer$JsonObjectDescriptor$instance;
  }
  var JsonObjectSerializer$instance;
  function JsonObjectSerializer$getInstance() {
    if (JsonObjectSerializer$instance == null)
      new JsonObjectSerializer();
    return JsonObjectSerializer$instance;
  }
  function JsonObjectSerializer$JsonObjectDescriptor() {
    JsonObjectSerializer$JsonObjectDescriptor$instance = this;
    this.f34_1 = MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).op();
    this.g34_1 = 'kotlinx.serialization.json.JsonObject';
  }
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).wq = function () {
    return this.g34_1;
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).br = function (index) {
    return this.f34_1.br(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).cr = function (name) {
    return this.f34_1.cr(name);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).dr = function (index) {
    return this.f34_1.dr(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).er = function (index) {
    return this.f34_1.er(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).fr = function (index) {
    return this.f34_1.fr(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).xq = function () {
    return this.f34_1.xq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).pq = function () {
    return this.f34_1.pq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).yq = function () {
    return this.f34_1.yq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).zq = function () {
    return this.f34_1.zq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).ar = function () {
    return this.f34_1.ar();
  };
  function JsonObjectSerializer() {
    JsonObjectSerializer$instance = this;
    this.y33_1 = JsonObjectSerializer$JsonObjectDescriptor$getInstance();
  }
  protoOf(JsonObjectSerializer).op = function () {
    return this.y33_1;
  };
  protoOf(JsonObjectSerializer).h34 = function (encoder, value) {
    verify(encoder);
    MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).pp(encoder, value);
  };
  protoOf(JsonObjectSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.h34(encoder, tmp instanceof JsonObject ? tmp : THROW_CCE());
  };
  protoOf(JsonObjectSerializer).qp = function (decoder) {
    verify_0(decoder);
    return new JsonObject(MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).qp(decoder));
  };
  var JsonPrimitiveSerializer$instance;
  function JsonPrimitiveSerializer$getInstance() {
    if (JsonPrimitiveSerializer$instance == null)
      new JsonPrimitiveSerializer();
    return JsonPrimitiveSerializer$instance;
  }
  function JsonPrimitiveSerializer() {
    JsonPrimitiveSerializer$instance = this;
    this.v33_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonPrimitive', PrimitiveKind$STRING$getInstance(), []);
  }
  protoOf(JsonPrimitiveSerializer).op = function () {
    return this.v33_1;
  };
  protoOf(JsonPrimitiveSerializer).i34 = function (encoder, value) {
    verify(encoder);
    var tmp;
    if (value instanceof JsonNull) {
      encoder.iu(JsonNullSerializer$getInstance(), JsonNull$getInstance());
      tmp = Unit$instance;
    } else {
      var tmp_0 = JsonLiteralSerializer$getInstance();
      encoder.iu(tmp_0, value instanceof JsonLiteral ? value : THROW_CCE());
      tmp = Unit$instance;
    }
    return tmp;
  };
  protoOf(JsonPrimitiveSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.i34(encoder, tmp instanceof JsonPrimitive ? tmp : THROW_CCE());
  };
  protoOf(JsonPrimitiveSerializer).qp = function (decoder) {
    var jsonDecoder = asJsonDecoder(decoder);
    var result = jsonDecoder.x32();
    if (!(result instanceof JsonPrimitive)) {
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var shortMessage = 'Unexpected JSON element, expected JsonPrimitive, had ' + toString(getKClassFromExpression(result));
      var tmp;
      if (jsonDecoder.z32().j30_1.t32_1) {
        var tmp$ret$3 = toString(result);
        tmp = toString(minify(tmp$ret$3));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue), shortMessage, -1, null, inputValue, null);
    }
    return result;
  };
  var JsonNullSerializer$instance;
  function JsonNullSerializer$getInstance() {
    if (JsonNullSerializer$instance == null)
      new JsonNullSerializer();
    return JsonNullSerializer$instance;
  }
  function JsonNullSerializer() {
    JsonNullSerializer$instance = this;
    this.w33_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonNull', SerialKind$ENUM$getInstance(), []);
  }
  protoOf(JsonNullSerializer).op = function () {
    return this.w33_1;
  };
  protoOf(JsonNullSerializer).j34 = function (encoder, value) {
    verify(encoder);
    encoder.lt();
  };
  protoOf(JsonNullSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.j34(encoder, tmp instanceof JsonNull ? tmp : THROW_CCE());
  };
  protoOf(JsonNullSerializer).qp = function (decoder) {
    verify_0(decoder);
    if (decoder.bs()) {
      throw decodingExceptionOf("Expected 'null' literal");
    }
    decoder.cs();
    return JsonNull$getInstance();
  };
  function defer(deferred) {
    return new defer$1(deferred);
  }
  var JsonLiteralSerializer$instance;
  function JsonLiteralSerializer$getInstance() {
    if (JsonLiteralSerializer$instance == null)
      new JsonLiteralSerializer();
    return JsonLiteralSerializer$instance;
  }
  function JsonLiteralSerializer() {
    JsonLiteralSerializer$instance = this;
    this.x33_1 = PrimitiveSerialDescriptor('kotlinx.serialization.json.JsonLiteral', PrimitiveKind$STRING$getInstance());
  }
  protoOf(JsonLiteralSerializer).op = function () {
    return this.x33_1;
  };
  protoOf(JsonLiteralSerializer).k34 = function (encoder, value) {
    verify(encoder);
    if (value.m33_1) {
      return encoder.ut(value.o33_1);
    }
    if (!(value.n33_1 == null)) {
      return encoder.wt(value.n33_1).ut(value.o33_1);
    }
    var tmp0_safe_receiver = toLongOrNull(value.o33_1);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.qt(tmp0_safe_receiver);
    }
    var tmp1_safe_receiver = toULongOrNull(value.o33_1);
    var tmp = tmp1_safe_receiver;
    if ((tmp == null ? null : new ULong(tmp)) == null)
      null;
    else {
      var tmp_0 = tmp1_safe_receiver;
      // Inline function 'kotlin.let' call
      var it = (tmp_0 == null ? null : new ULong(tmp_0)).ap_1;
      var tmp_1 = encoder.wt(serializer_0(ULong$Companion$getInstance()).op());
      // Inline function 'kotlin.ULong.toLong' call
      var tmp$ret$4 = ULong$__get_data__impl__cmi1vp(it);
      tmp_1.qt(tmp$ret$4);
      return Unit$instance;
    }
    var tmp2_safe_receiver = toDoubleOrNull(value.o33_1);
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.st(tmp2_safe_receiver);
    }
    var tmp3_safe_receiver = toBooleanStrictOrNull(value.o33_1);
    if (tmp3_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.mt(tmp3_safe_receiver);
    }
    encoder.ut(value.o33_1);
  };
  protoOf(JsonLiteralSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.k34(encoder, tmp instanceof JsonLiteral ? tmp : THROW_CCE());
  };
  protoOf(JsonLiteralSerializer).qp = function (decoder) {
    var jsonDecoder = asJsonDecoder(decoder);
    var result = jsonDecoder.x32();
    if (!(result instanceof JsonLiteral)) {
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var shortMessage = 'Unexpected JSON element, expected JsonLiteral, had ' + toString(getKClassFromExpression(result));
      var tmp;
      if (jsonDecoder.z32().j30_1.t32_1) {
        var tmp$ret$3 = toString(result);
        tmp = toString(minify(tmp$ret$3));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue), shortMessage, -1, null, inputValue, null);
    }
    return result;
  };
  function verify(encoder) {
    asJsonEncoder(encoder);
  }
  function verify_0(decoder) {
    asJsonDecoder(decoder);
  }
  function asJsonEncoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonEncoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Encoder to be JsonEncoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function _no_name_provided_$_get_original__fd135h($this) {
    var tmp0 = $this.l34_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('original', 1, tmp, _no_name_provided_$defer$o$_get_original_$ref_93zap7(), null);
    return tmp0.n1();
  }
  function _no_name_provided_$defer$o$_get_original_$ref_93zap7() {
    return constructCallableReference(function (p0) {
      return _no_name_provided_$_get_original__fd135h(p0);
    }, 1, 0, 20);
  }
  function defer$1($deferred) {
    this.l34_1 = lazy($deferred);
  }
  protoOf(defer$1).wq = function () {
    return _no_name_provided_$_get_original__fd135h(this).wq();
  };
  protoOf(defer$1).xq = function () {
    return _no_name_provided_$_get_original__fd135h(this).xq();
  };
  protoOf(defer$1).zq = function () {
    return _no_name_provided_$_get_original__fd135h(this).zq();
  };
  protoOf(defer$1).br = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).br(index);
  };
  protoOf(defer$1).cr = function (name) {
    return _no_name_provided_$_get_original__fd135h(this).cr(name);
  };
  protoOf(defer$1).dr = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).dr(index);
  };
  protoOf(defer$1).er = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).er(index);
  };
  protoOf(defer$1).fr = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).fr(index);
  };
  function JsonEncoder() {
  }
  function JsonDecodingException(fullMessage, shortMessage, offset, path, input, hint) {
    JsonException.call(this, fullMessage);
    captureStack(this, JsonDecodingException);
    this.o34_1 = shortMessage;
    this.p34_1 = offset;
    this.q34_1 = path;
    this.r34_1 = input;
    this.s34_1 = hint;
  }
  function JsonException(message) {
    SerializationException$SerializationException_init_$Init$(message, this);
    captureStack(this, JsonException);
    this.q33_1 = message;
    delete this.message;
  }
  protoOf(JsonException).e = function () {
    return this.q33_1;
  };
  function JsonEncodingException(shortMessage, classSerialName, hint) {
    classSerialName = classSerialName === VOID ? null : classSerialName;
    hint = hint === VOID ? null : hint;
    JsonException.call(this, formatEncodingException(shortMessage, hint));
    captureStack(this, JsonEncodingException);
    this.u34_1 = shortMessage;
    this.v34_1 = classSerialName;
    this.w34_1 = hint;
  }
  function Composer(writer) {
    this.x34_1 = writer;
    this.y34_1 = true;
  }
  protoOf(Composer).z34 = function () {
    this.y34_1 = true;
  };
  protoOf(Composer).a35 = function () {
    return Unit$instance;
  };
  protoOf(Composer).b35 = function () {
    this.y34_1 = false;
  };
  protoOf(Composer).c35 = function () {
    this.y34_1 = false;
  };
  protoOf(Composer).d35 = function () {
    return Unit$instance;
  };
  protoOf(Composer).e35 = function (v) {
    return this.x34_1.f35(v);
  };
  protoOf(Composer).g35 = function (v) {
    return this.x34_1.h35(v);
  };
  protoOf(Composer).i35 = function (v) {
    return this.x34_1.h35(v.toString());
  };
  protoOf(Composer).j35 = function (v) {
    return this.x34_1.h35(v.toString());
  };
  protoOf(Composer).k35 = function (v) {
    return this.x34_1.l35(fromInt(v));
  };
  protoOf(Composer).m35 = function (v) {
    return this.x34_1.l35(fromInt(v));
  };
  protoOf(Composer).n35 = function (v) {
    return this.x34_1.l35(fromInt(v));
  };
  protoOf(Composer).o35 = function (v) {
    return this.x34_1.l35(v);
  };
  protoOf(Composer).p35 = function (v) {
    return this.x34_1.h35(v.toString());
  };
  protoOf(Composer).q35 = function (value) {
    return this.x34_1.r35(value);
  };
  function Composer_0(sb, json) {
    return json.j30_1.g32_1 ? new ComposerWithPrettyPrint(sb, json) : new Composer(sb);
  }
  function ComposerForUnsignedNumbers(writer, forceQuoting) {
    Composer.call(this, writer);
    this.u35_1 = forceQuoting;
  }
  protoOf(ComposerForUnsignedNumbers).n35 = function (v) {
    if (this.u35_1) {
      // Inline function 'kotlin.toUInt' call
      var tmp$ret$0 = UInt$__init__impl__unqkj9(v);
      this.q35(UInt$toString_impl_7thbfb(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUInt' call
      var tmp$ret$1 = UInt$__init__impl__unqkj9(v);
      this.g35(UInt$toString_impl_7thbfb(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).o35 = function (v) {
    if (this.u35_1) {
      // Inline function 'kotlin.toULong' call
      var tmp$ret$0 = ULong$__init__impl__fjierw(v);
      this.q35(ULong$toString_impl_7aquc2(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toULong' call
      var tmp$ret$1 = ULong$__init__impl__fjierw(v);
      this.g35(ULong$toString_impl_7aquc2(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).k35 = function (v) {
    if (this.u35_1) {
      // Inline function 'kotlin.toUByte' call
      var tmp$ret$0 = UByte$__init__impl__jlrdug(v);
      this.q35(UByte$toString_impl_38hv9i(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUByte' call
      var tmp$ret$1 = UByte$__init__impl__jlrdug(v);
      this.g35(UByte$toString_impl_38hv9i(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).m35 = function (v) {
    if (this.u35_1) {
      // Inline function 'kotlin.toUShort' call
      var tmp$ret$0 = UShort$__init__impl__7pn4oy(v);
      this.q35(UShort$toString_impl_f4m4f0(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUShort' call
      var tmp$ret$1 = UShort$__init__impl__7pn4oy(v);
      this.g35(UShort$toString_impl_f4m4f0(tmp$ret$1));
    }
  };
  function ComposerForUnquotedLiterals(writer, forceQuoting) {
    Composer.call(this, writer);
    this.x35_1 = forceQuoting;
  }
  protoOf(ComposerForUnquotedLiterals).q35 = function (value) {
    if (this.x35_1) {
      protoOf(Composer).q35.call(this, value);
    } else {
      protoOf(Composer).g35.call(this, value);
    }
  };
  function ComposerWithPrettyPrint(writer, json) {
    Composer.call(this, writer);
    this.a36_1 = json;
    this.b36_1 = 0;
  }
  protoOf(ComposerWithPrettyPrint).z34 = function () {
    this.y34_1 = true;
    this.b36_1 = this.b36_1 + 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).a35 = function () {
    this.b36_1 = this.b36_1 - 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).b35 = function () {
    this.y34_1 = false;
    this.g35('\n');
    // Inline function 'kotlin.repeat' call
    var times = this.b36_1;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.g35(this.a36_1.j30_1.i32_1);
      }
       while (inductionVariable < times);
  };
  protoOf(ComposerWithPrettyPrint).c35 = function () {
    if (this.y34_1)
      this.y34_1 = false;
    else {
      this.b35();
    }
  };
  protoOf(ComposerWithPrettyPrint).d35 = function () {
    this.e35(Char$__init__impl__fq95zl(32));
  };
  function JsonElementMarker$readIfAbsent($this, descriptor, index) {
    $this.d36_1 = (!descriptor.fr(index) && descriptor.er(index).pq());
    return $this.d36_1;
  }
  function JsonElementMarker$JsonElementMarker$readIfAbsent$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      var tmp0 = p0;
      return JsonElementMarker$readIfAbsent(tmp0, p0_0, p1);
    }, 2, 0, 21, 'readIfAbsent', [p0]);
  }
  function JsonElementMarker(descriptor) {
    this.c36_1 = new ElementMarker(descriptor, JsonElementMarker$JsonElementMarker$readIfAbsent$ref(this));
    this.d36_1 = false;
  }
  protoOf(JsonElementMarker).e36 = function (index) {
    this.c36_1.ry(index);
  };
  protoOf(JsonElementMarker).f36 = function () {
    return this.c36_1.sy();
  };
  function minify(_this__u8e3s4, offset) {
    offset = offset === VOID ? -1 : offset;
    if (charSequenceLength(_this__u8e3s4) < 200)
      return _this__u8e3s4;
    if (offset === -1) {
      var start = charSequenceLength(_this__u8e3s4) - 60 | 0;
      if (start <= 0)
        return _this__u8e3s4;
      // Inline function 'kotlin.text.substring' call
      var endIndex = charSequenceLength(_this__u8e3s4);
      return '.....' + toString(charSequenceSubSequence(_this__u8e3s4, start, endIndex));
    }
    var start_0 = offset - 30 | 0;
    var end = offset + 30 | 0;
    var prefix = start_0 <= 0 ? '' : '.....';
    var suffix = end >= charSequenceLength(_this__u8e3s4) ? '' : '.....';
    var tmp2 = coerceAtLeast(start_0, 0);
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = coerceAtMost(end, charSequenceLength(_this__u8e3s4));
    return prefix + toString(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex_0)) + suffix;
  }
  function access$formatDecodingException$tJsonExceptionsKt(offset, shortMessage, path, hint, input) {
    return formatDecodingException(offset, shortMessage, path, hint, input);
  }
  function decodingExceptionOf(shortMessage, hint) {
    hint = hint === VOID ? null : hint;
    return new JsonDecodingException(formatDecodingException(-1, shortMessage, null, hint, null), shortMessage, -1, null, null, hint);
  }
  function formatDecodingException(offset, shortMessage, path, hint, input) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    if (offset >= 0) {
      this_0.q('Unexpected JSON token at offset ' + offset + ': ');
    }
    this_0.q(shortMessage);
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(path == null || isBlank(path))) {
      this_0.q(' at path: ');
      this_0.q(path);
    }
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(hint == null || isBlank(hint))) {
      this_0.q('\n' + hint);
    }
    if (!(input == null)) {
      this_0.q('\nJSON input: ');
      this_0.q(input);
    }
    return this_0.toString();
  }
  function invalidTrailingComma(_this__u8e3s4, entity) {
    entity = entity === VOID ? 'object' : entity;
    _this__u8e3s4.g36('Trailing comma before the end of JSON ' + entity, _this__u8e3s4.c31_1 - 1 | 0, "Trailing commas are non-complaint JSON and not allowed by default. Use 'allowTrailingComma = true' in 'Json {}' builder to support them.");
  }
  function throwInvalidFloatingPointDecoded(_this__u8e3s4, result) {
    _this__u8e3s4.h36(nonFiniteFpMessage(result, null), VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function InvalidFloatingPointEncoded(value, key) {
    key = key === VOID ? null : key;
    return new JsonEncodingException(nonFiniteFpMessage(value, key), VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function InvalidKeyKindException(keyDescriptor) {
    return new JsonEncodingException("Value of type '" + keyDescriptor.wq() + "' can't be used in JSON as a key in the map. " + ("It should have either primitive or enum kind, but its kind is '" + keyDescriptor.xq().toString() + "'"), keyDescriptor.wq(), "Use 'allowStructuredMapKeys = true' in 'Json {}' builder to convert such maps to [key1, value1, key2, value2,...] arrays.");
  }
  function access$nonFiniteFpMessage$tJsonExceptionsKt(value, key) {
    return nonFiniteFpMessage(value, key);
  }
  function decodingExceptionOf_0(_this__u8e3s4, shortMessage, offset, path, hint, input) {
    // Inline function 'kotlinx.serialization.json.internal.ifDebugInput' call
    var tmp;
    if (_this__u8e3s4.b31_1.t32_1) {
      tmp = toString(minify(input, offset));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    return new JsonDecodingException(formatDecodingException(offset, shortMessage, path, hint, inputValue), shortMessage, offset, path, inputValue, hint);
  }
  function formatEncodingException(shortMessage, hint) {
    var tmp;
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (hint == null || isBlank(hint)) {
      tmp = '';
    } else {
      tmp = '\n' + hint;
    }
    return shortMessage + tmp;
  }
  function nonFiniteFpMessage(value, key) {
    return 'Unexpected special floating-point value ' + toString(value) + (!(key == null) ? ' with key ' + key + '. ' : '. ') + 'By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification.';
  }
  function get_JsonDeserializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonDeserializationNamesKey;
  }
  var JsonDeserializationNamesKey;
  function get_JsonSerializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonSerializationNamesKey;
  }
  var JsonSerializationNamesKey;
  function ignoreUnknownKeys(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp;
    if (json.j30_1.d32_1) {
      tmp = true;
    } else {
      var tmp0 = _this__u8e3s4.ar();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.r();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element instanceof JsonIgnoreUnknownKeys) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    }
    return tmp;
  }
  function getJsonNameIndex(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    if (decodeCaseInsensitive(json, _this__u8e3s4)) {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = name.toLowerCase();
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, tmp$ret$0);
    }
    var strategy = namingStrategy(_this__u8e3s4, json);
    if (!(strategy == null))
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
    var index = _this__u8e3s4.cr(name);
    if (!(index === -3))
      return index;
    if (!json.j30_1.n32_1)
      return index;
    return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
  }
  function getJsonNameIndexOrThrow(_this__u8e3s4, json, name, suffix) {
    suffix = suffix === VOID ? '' : suffix;
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var index = getJsonNameIndex(_this__u8e3s4, json, name);
    if (index === -3)
      throw SerializationException$SerializationException_init_$Create$(_this__u8e3s4.wq() + " does not contain element with name '" + name + "'" + suffix);
    return index;
  }
  function getJsonElementName(_this__u8e3s4, json, index) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var strategy = namingStrategy(_this__u8e3s4, json);
    return strategy == null ? _this__u8e3s4.br(index) : serializationNamesIndices(_this__u8e3s4, json, strategy)[index];
  }
  function getJsonEncodedNames(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var strategy = namingStrategy(_this__u8e3s4, json);
    return strategy == null ? jsonCachedSerialNames(_this__u8e3s4) : toSet(serializationNamesIndices(_this__u8e3s4, json, strategy));
  }
  function decodeCaseInsensitive(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return _this__u8e3s4.j30_1.p32_1 && equals(descriptor.xq(), SerialKind$ENUM$getInstance());
  }
  function getJsonNameIndexSlowPath(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp0_elvis_lhs = deserializationNamesMap(json, _this__u8e3s4).t2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  }
  function namingStrategy(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return equals(_this__u8e3s4.xq(), StructureKind$CLASS$getInstance()) ? json.j30_1.o32_1 : null;
  }
  function serializationNamesIndices(_this__u8e3s4, json, strategy) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(json);
    var tmp_0 = get_JsonSerializationNamesKey();
    return tmp.j36(_this__u8e3s4, tmp_0, serializationNamesIndices$lambda(_this__u8e3s4, strategy));
  }
  function deserializationNamesMap(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(_this__u8e3s4);
    var tmp_0 = get_JsonDeserializationNamesKey();
    return tmp.j36(descriptor, tmp_0, deserializationNamesMap$lambda(descriptor, _this__u8e3s4));
  }
  function buildDeserializationNamesMap(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var builder = LinkedHashMap$LinkedHashMap_init_$Create$();
    var useLowercaseEnums = decodeCaseInsensitive(json, _this__u8e3s4);
    var strategyForClasses = namingStrategy(_this__u8e3s4, json);
    var inductionVariable = 0;
    var last = _this__u8e3s4.zq();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.filterIsInstance' call
        var tmp0 = _this__u8e3s4.dr(i);
        // Inline function 'kotlin.collections.filterIsInstanceTo' call
        var destination = ArrayList$ArrayList_init_$Create$();
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element instanceof JsonNames) {
            destination.c1(element);
          }
        }
        var tmp0_safe_receiver = singleOrNull(destination);
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.k36_1;
        if (tmp1_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.collections.forEach' call
          var inductionVariable_0 = 0;
          var last_0 = tmp1_safe_receiver.length;
          while (inductionVariable_0 < last_0) {
            var element_0 = tmp1_safe_receiver[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp;
            if (useLowercaseEnums) {
              // Inline function 'kotlin.text.lowercase' call
              // Inline function 'kotlin.js.asDynamic' call
              tmp = element_0.toLowerCase();
            } else {
              tmp = element_0;
            }
            buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, tmp, i);
          }
        }
        var tmp_0;
        if (useLowercaseEnums) {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = _this__u8e3s4.br(i).toLowerCase();
        } else if (!(strategyForClasses == null)) {
          tmp_0 = strategyForClasses.l36(_this__u8e3s4, i, _this__u8e3s4.br(i));
        } else {
          tmp_0 = null;
        }
        var nameToPut = tmp_0;
        if (nameToPut == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, nameToPut, i);
        }
      }
       while (inductionVariable < last);
    // Inline function 'kotlin.collections.ifEmpty' call
    var tmp_1;
    if (builder.r()) {
      tmp_1 = emptyMap();
    } else {
      tmp_1 = builder;
    }
    return tmp_1;
  }
  function serializationNamesIndices$lambda($this_serializationNamesIndices, $strategy) {
    return function () {
      // Inline function 'kotlin.collections.mutableSetOf' call
      var trackingSet = LinkedHashSet$LinkedHashSet_init_$Create$();
      var tmp = 0;
      var tmp_0 = $this_serializationNamesIndices.zq();
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        var baseName = $this_serializationNamesIndices.br(tmp_2);
        var name = $strategy.l36($this_serializationNamesIndices, tmp_2, baseName);
        if (!trackingSet.c1(name))
          throw new JsonEncodingException("The transformed name '" + name + "' for property " + baseName + ' already exists ' + ('in ' + toString($this_serializationNamesIndices)), $this_serializationNamesIndices.wq());
        tmp_1[tmp_2] = name;
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function deserializationNamesMap$lambda($descriptor, $this_deserializationNamesMap) {
    return function () {
      return buildDeserializationNamesMap($descriptor, $this_deserializationNamesMap);
    };
  }
  function buildDeserializationNamesMap$putOrThrow(_this__u8e3s4, $this_buildDeserializationNamesMap, name, index) {
    var entity = equals($this_buildDeserializationNamesMap.xq(), SerialKind$ENUM$getInstance()) ? 'enum value' : 'property';
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    if ((isInterface(_this__u8e3s4, KtMap) ? _this__u8e3s4 : THROW_CCE()).r2(name)) {
      throw decodingExceptionOf("The suggested name '" + name + "' for " + entity + ' ' + $this_buildDeserializationNamesMap.br(index) + ' is already one of the names for ' + entity + ' ' + ($this_buildDeserializationNamesMap.br(getValue(_this__u8e3s4, name)) + ' in ' + toString($this_buildDeserializationNamesMap)));
    }
    // Inline function 'kotlin.collections.set' call
    _this__u8e3s4.a3(name, index);
  }
  var properties_initialized_JsonNamesMap_kt_ljpf42;
  function _init_properties_JsonNamesMap_kt__cbbp0k() {
    var state = properties_initialized_JsonNamesMap_kt_ljpf42;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JsonNamesMap_kt_ljpf42 = 0;
    try {
      JsonDeserializationNamesKey = new DescriptorSchemaCache$Key();
      JsonSerializationNamesKey = new DescriptorSchemaCache$Key();
    } catch ($p) {
      var reason = $p;
      properties_initialized_JsonNamesMap_kt_ljpf42 = 2;
      staticInitializationFailure(reason);
    }
  }
  var JsonPath$Tombstone$instance;
  var JsonPath$RedactedKey$instance;
  function JsonPath$Tombstone() {
  }
  function JsonPath$RedactedKey() {
  }
  function JsonPath$resize($this) {
    var newSize = imul($this.q36_1, 2);
    $this.o36_1 = copyOf($this.o36_1, newSize);
    var tmp = 0;
    var tmp_0 = new Int32Array(newSize);
    while (tmp < newSize) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    var newIndices = tmp_0;
    // Inline function 'kotlin.collections.copyInto' call
    var this_0 = $this.p36_1;
    var endIndex = this_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(this_0, newIndices, 0, 0, endIndex);
    $this.p36_1 = newIndices;
  }
  function JsonPath(configuration) {
    this.m36_1 = configuration.u32_1;
    this.n36_1 = configuration.t32_1;
    // Inline function 'kotlin.arrayOfNulls' call
    this.o36_1 = Array(8);
    var tmp = 0;
    var tmp_0 = new Int32Array(8);
    while (tmp < 8) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    this.p36_1 = tmp_0;
    this.q36_1 = -1;
  }
  protoOf(JsonPath).r36 = function (sd) {
    this.q36_1 = this.q36_1 + 1 | 0;
    var depth = this.q36_1;
    if (depth >= this.m36_1) {
      jsonTooNested(this.m36_1);
    }
    if (depth === this.o36_1.length) {
      JsonPath$resize(this);
    }
    this.o36_1[depth] = sd;
  };
  protoOf(JsonPath).s36 = function (index) {
    this.p36_1[this.q36_1] = index;
  };
  protoOf(JsonPath).t36 = function (key) {
    var tmp;
    if (!(this.p36_1[this.q36_1] === -2)) {
      this.q36_1 = this.q36_1 + 1 | 0;
      tmp = this.q36_1 === this.o36_1.length;
    } else {
      tmp = false;
    }
    if (tmp) {
      JsonPath$resize(this);
    }
    this.o36_1[this.q36_1] = this.n36_1 ? key : JsonPath$RedactedKey$instance;
    this.p36_1[this.q36_1] = -2;
  };
  protoOf(JsonPath).u36 = function () {
    if (this.p36_1[this.q36_1] === -2) {
      this.o36_1[this.q36_1] = JsonPath$Tombstone$instance;
    }
  };
  protoOf(JsonPath).v36 = function () {
    var depth = this.q36_1;
    if (this.p36_1[depth] === -2) {
      this.p36_1[depth] = -1;
      this.q36_1 = this.q36_1 - 1 | 0;
    }
    if (!(this.q36_1 === -1)) {
      this.q36_1 = this.q36_1 - 1 | 0;
    }
  };
  protoOf(JsonPath).w36 = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    this_0.q('$');
    // Inline function 'kotlin.repeat' call
    var times = this.q36_1 + 1 | 0;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = this.o36_1[index];
        if (!(element == null) && isInterface(element, SerialDescriptor)) {
          if (equals(element.xq(), StructureKind$LIST$getInstance())) {
            if (!(this.p36_1[index] === -1)) {
              this_0.q('[');
              this_0.nc(this.p36_1[index]);
              this_0.q(']');
            }
          } else {
            var idx = this.p36_1[index];
            if (idx >= 0) {
              this_0.q('.');
              this_0.q(element.br(idx));
            }
          }
        } else {
          if (element === JsonPath$RedactedKey$instance) {
            this_0.q('[<debug info disabled>]');
          } else {
            if (!(element === JsonPath$Tombstone$instance)) {
              this_0.q('[');
              this_0.q("'");
              this_0.w(element);
              this_0.q("'");
              this_0.q(']');
            }
          }
        }
      }
       while (inductionVariable < times);
    return this_0.toString();
  };
  protoOf(JsonPath).toString = function () {
    return this.w36();
  };
  function JsonSerializersModuleValidator$checkKind($this, descriptor, actualClass) {
    var kind = descriptor.xq();
    var tmp;
    if (kind instanceof PolymorphicKind) {
      tmp = true;
    } else {
      tmp = equals(kind, SerialKind$CONTEXTUAL$getInstance());
    }
    if (tmp) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.o() + " can't be registered as a subclass for polymorphic serialization " + ('because its kind ' + kind.toString() + ' is not concrete. To work with multiple hierarchies, register it as a base class.'));
    }
    if ($this.x36_1)
      return Unit$instance;
    if (!$this.y36_1)
      return Unit$instance;
    var tmp_0;
    var tmp_1;
    if (equals(kind, StructureKind$LIST$getInstance()) || equals(kind, StructureKind$MAP$getInstance())) {
      tmp_1 = true;
    } else {
      tmp_1 = kind instanceof PrimitiveKind;
    }
    if (tmp_1) {
      tmp_0 = true;
    } else {
      tmp_0 = kind instanceof SerialKind$ENUM;
    }
    if (tmp_0) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.o() + ' of kind ' + kind.toString() + ' cannot be serialized polymorphically with class discriminator.');
    }
  }
  function JsonSerializersModuleValidator(configuration) {
    this.x36_1 = configuration.k32_1;
    this.y36_1 = !configuration.s32_1.equals(ClassDiscriminatorMode$NONE$getInstance());
  }
  protoOf(JsonSerializersModuleValidator).p19 = function (kClass, provider) {
  };
  protoOf(JsonSerializersModuleValidator).s19 = function (baseClass, actualClass, actualSerializer) {
    var descriptor = actualSerializer.op();
    JsonSerializersModuleValidator$checkKind(this, descriptor, actualClass);
  };
  protoOf(JsonSerializersModuleValidator).t19 = function (baseClass, defaultSerializerProvider) {
  };
  protoOf(JsonSerializersModuleValidator).u19 = function (baseClass, defaultDeserializerProvider) {
  };
  function encodeByWriter(json, writer, serializer, value) {
    var tmp = LexerMode$OBJ$getInstance();
    // Inline function 'kotlin.arrayOfNulls' call
    var size = get_entries().e1();
    var tmp$ret$0 = Array(size);
    var encoder = StreamingJsonEncoder$StreamingJsonEncoder_init_$Create$(writer, json, tmp, tmp$ret$0);
    encoder.iu(serializer, value);
  }
  function JsonTreeReader$readObject($this) {
    // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObjectImpl' call
    var lastToken = $this.i37_1.n37(6);
    if ($this.i37_1.o37() === 4) {
      $this.i37_1.h36('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.linkedMapOf' call
    var result = LinkedHashMap$LinkedHashMap_init_$Create$();
    $l$loop: while ($this.i37_1.p37()) {
      var key = $this.j37_1 ? $this.i37_1.r37() : $this.i37_1.q37();
      $this.i37_1.n37(5);
      var element = $this.s37();
      // Inline function 'kotlin.collections.set' call
      result.a3(key, element);
      lastToken = $this.i37_1.t37();
      var tmp0_subject = lastToken;
      if (tmp0_subject !== 4)
        if (tmp0_subject === 7)
          break $l$loop;
        else {
          $this.i37_1.h36('Expected end of the object or comma');
        }
    }
    if (lastToken === 6) {
      $this.i37_1.n37(7);
    } else if (lastToken === 4) {
      if (!$this.k37_1) {
        invalidTrailingComma($this.i37_1);
      }
      $this.i37_1.n37(7);
    }
    return new JsonObject(result);
  }
  function JsonTreeReader$readObject_0($this, $receiver, $completion) {
    return (new JsonTreeReader$$readObjectCOROUTINE$($this, $receiver, $completion)).a9();
  }
  function JsonTreeReader$readArray($this) {
    var lastToken = $this.i37_1.t37();
    if ($this.i37_1.o37() === 4) {
      $this.i37_1.h36('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.arrayListOf' call
    var result = ArrayList$ArrayList_init_$Create$();
    $l$loop: while ($this.i37_1.p37()) {
      var element = $this.s37();
      result.c1(element);
      lastToken = $this.i37_1.t37();
      if (!(lastToken === 4)) {
        var tmp0 = $this.i37_1;
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
        var condition = lastToken === 9;
        var position = tmp0.c31_1;
        if (!condition) {
          var tmp$ret$2 = 'Expected end of the array or comma';
          tmp0.h36(tmp$ret$2, position);
        }
        break $l$loop;
      }
    }
    if (lastToken === 8) {
      $this.i37_1.n37(9);
    } else if (lastToken === 4) {
      if (!$this.k37_1) {
        invalidTrailingComma($this.i37_1, 'array');
      }
      $this.i37_1.n37(9);
    }
    return new JsonArray(result);
  }
  function JsonTreeReader$readValue($this, isString) {
    var tmp;
    if ($this.j37_1 || !isString) {
      tmp = $this.i37_1.r37();
    } else {
      tmp = $this.i37_1.q37();
    }
    var string = tmp;
    if (!isString && string === 'null')
      return JsonNull$getInstance();
    return new JsonLiteral(string, isString);
  }
  function JsonTreeReader$readDeepRecursive($this) {
    return invoke(new DeepRecursiveFunction(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda_0($this, null)), Unit$instance);
  }
  function JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation) {
    this.q38_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).v38 = function ($this$DeepRecursiveFunction, it, $completion) {
    return this.w38($this$DeepRecursiveFunction, it, $completion).a9();
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).m9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof DeepRecursiveScope ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v38(tmp_0, tmp_1 instanceof Unit ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 3;
            var tmp0_subject = this.q38_1.i37_1.o37();
            if (tmp0_subject === 1) {
              this.t38_1 = JsonTreeReader$readValue(this.q38_1, true);
              this.s8_1 = 2;
              continue $sm;
            } else {
              if (tmp0_subject === 0) {
                this.t38_1 = JsonTreeReader$readValue(this.q38_1, false);
                this.s8_1 = 2;
                continue $sm;
              } else {
                if (tmp0_subject === 6) {
                  this.u38_1 = this.q38_1;
                  this.u38_1.m37_1 = this.u38_1.m37_1 + 1 | 0;
                  if (this.u38_1.m37_1 >= this.u38_1.l37_1) {
                    jsonTooNested(this.u38_1.l37_1);
                  }
                  this.s8_1 = 1;
                  suspendResult = JsonTreeReader$readObject_0(this.q38_1, this.r38_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject === 8) {
                    var this_0 = this.q38_1;
                    this_0.m37_1 = this_0.m37_1 + 1 | 0;
                    if (this_0.m37_1 >= this_0.l37_1) {
                      jsonTooNested(this_0.l37_1);
                    }
                    var result = JsonTreeReader$readArray(this.q38_1);
                    this_0.m37_1 = this_0.m37_1 - 1 | 0;
                    this.t38_1 = result;
                    this.s8_1 = 2;
                    continue $sm;
                  } else {
                    this.q38_1.i37_1.h36("Can't begin reading element, unexpected token");
                  }
                }
              }
            }

            break;
          case 1:
            var result_0 = suspendResult;
            this.u38_1.m37_1 = this.u38_1.m37_1 - 1 | 0;
            this.t38_1 = result_0;
            this.s8_1 = 2;
            continue $sm;
          case 2:
            return this.t38_1;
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
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).w38 = function ($this$DeepRecursiveFunction, it, completion) {
    var i = new JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this.q38_1, completion);
    i.r38_1 = $this$DeepRecursiveFunction;
    i.s38_1 = it;
    return i;
  };
  function JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda_0(this$0, resultContinuation) {
    var i = new JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$DeepRecursiveFunction, it, $completion) {
      return i.v38($this$DeepRecursiveFunction, it, $completion);
    }, 2);
  }
  function JsonTreeReader$$readObjectCOROUTINE$(_this__u8e3s4, _this__u8e3s4_0, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.c38_1 = _this__u8e3s4;
    this.d38_1 = _this__u8e3s4_0;
  }
  protoOf(JsonTreeReader$$readObjectCOROUTINE$).a9 = function () {
    var suspendResult = this.u8_1;
    $sm: do
      try {
        var tmp = this.s8_1;
        switch (tmp) {
          case 0:
            this.t8_1 = 5;
            this.f38_1 = this.c38_1;
            this.g38_1 = this.f38_1.i37_1.n37(6);
            if (this.f38_1.i37_1.o37() === 4) {
              this.f38_1.i37_1.h36('Unexpected leading comma');
            }

            this.e38_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
            this.s8_1 = 1;
            continue $sm;
          case 1:
            if (!this.f38_1.i37_1.p37()) {
              this.s8_1 = 4;
              continue $sm;
            }

            this.h38_1 = this.f38_1.j37_1 ? this.f38_1.i37_1.r37() : this.f38_1.i37_1.q37();
            this.f38_1.i37_1.n37(5);
            this.s8_1 = 2;
            suspendResult = this.d38_1.kn(Unit$instance, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var element = suspendResult;
            var tmp0 = this.e38_1;
            var key = this.h38_1;
            tmp0.a3(key, element);
            this.g38_1 = this.f38_1.i37_1.t37();
            var tmp0_subject = this.g38_1;
            if (tmp0_subject === 4) {
              this.s8_1 = 3;
              continue $sm;
            } else {
              if (tmp0_subject === 7) {
                this.s8_1 = 4;
                continue $sm;
              } else {
                this.f38_1.i37_1.h36('Expected end of the object or comma');
              }
            }

            break;
          case 3:
            this.s8_1 = 1;
            continue $sm;
          case 4:
            if (this.g38_1 === 6) {
              this.f38_1.i37_1.n37(7);
            } else if (this.g38_1 === 4) {
              if (!this.f38_1.k37_1) {
                invalidTrailingComma(this.f38_1.i37_1);
              }
              this.f38_1.i37_1.n37(7);
            }

            return new JsonObject(this.e38_1);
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
  function JsonTreeReader(configuration, lexer) {
    this.i37_1 = lexer;
    this.j37_1 = configuration.e32_1;
    this.k37_1 = configuration.q32_1;
    this.l37_1 = configuration.u32_1;
    this.m37_1 = this.i37_1.d31_1.q36_1;
  }
  protoOf(JsonTreeReader).s37 = function () {
    var token = this.i37_1.o37();
    var tmp;
    if (token === 1) {
      tmp = JsonTreeReader$readValue(this, true);
    } else if (token === 0) {
      tmp = JsonTreeReader$readValue(this, false);
    } else if (token === 6) {
      this.m37_1 = this.m37_1 + 1 | 0;
      if (this.m37_1 >= this.l37_1) {
        jsonTooNested(this.l37_1);
      }
      var result;
      if (this.m37_1 === 200) {
        this.m37_1 = this.m37_1 - 1 | 0;
        result = JsonTreeReader$readDeepRecursive(this);
      } else {
        result = JsonTreeReader$readObject(this);
        this.m37_1 = this.m37_1 - 1 | 0;
      }
      tmp = result;
    } else if (token === 8) {
      // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.withDepthControl' call
      this.m37_1 = this.m37_1 + 1 | 0;
      if (this.m37_1 >= this.l37_1) {
        jsonTooNested(this.l37_1);
      }
      var result_0 = JsonTreeReader$readArray(this);
      this.m37_1 = this.m37_1 - 1 | 0;
      tmp = result_0;
    } else {
      this.i37_1.h36('Cannot read Json element because of unexpected ' + tokenDescription(token));
    }
    return tmp;
  };
  function jsonTooNested(maxStackDepth) {
    throw decodingExceptionOf('Json input is too nested and may be impossible to parse without stack overflow.', 'Current nesting limit is ' + maxStackDepth + ". To adjust it, use 'maxNestingDepth' in 'Json {}' builder.");
  }
  var LexerMode$static_init_state;
  function LexerMode$static_init() {
    var state = LexerMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LexerMode);
    }
    LexerMode$static_init_state = 0;
    try {
      LexerMode$OBJ$instance = new LexerMode('OBJ', 0, Char$__init__impl__fq95zl(123), Char$__init__impl__fq95zl(125));
      LexerMode$LIST$instance = new LexerMode('LIST', 1, Char$__init__impl__fq95zl(91), Char$__init__impl__fq95zl(93));
      LexerMode$MAP$instance = new LexerMode('MAP', 2, Char$__init__impl__fq95zl(123), Char$__init__impl__fq95zl(125));
      LexerMode$POLY_OBJ$instance = new LexerMode('POLY_OBJ', 3, Char$__init__impl__fq95zl(91), Char$__init__impl__fq95zl(93));
    } catch ($p) {
      var reason = $p;
      LexerMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var LexerMode$OBJ$instance;
  var LexerMode$LIST$instance;
  var LexerMode$MAP$instance;
  var LexerMode$POLY_OBJ$instance;
  function LexerMode$values() {
    LexerMode$static_init();
    return [LexerMode$OBJ$getInstance(), LexerMode$LIST$getInstance(), LexerMode$MAP$getInstance(), LexerMode$POLY_OBJ$getInstance()];
  }
  function get_entries() {
    LexerMode$static_init();
    if (LexerMode$ENTRIES == null)
      LexerMode$ENTRIES = enumEntries(LexerMode$values());
    return LexerMode$ENTRIES;
  }
  function LexerMode$OBJ$getInstance() {
    LexerMode$static_init();
    return LexerMode$OBJ$instance;
  }
  function LexerMode$LIST$getInstance() {
    LexerMode$static_init();
    return LexerMode$LIST$instance;
  }
  function LexerMode$MAP$getInstance() {
    LexerMode$static_init();
    return LexerMode$MAP$instance;
  }
  function LexerMode$POLY_OBJ$getInstance() {
    LexerMode$static_init();
    return LexerMode$POLY_OBJ$instance;
  }
  var LexerMode$ENTRIES;
  function LexerMode(name, ordinal, begin, end) {
    Enum.call(this, name, ordinal);
    this.z38_1 = begin;
    this.a39_1 = end;
  }
  function modeFor(_this__u8e3s4, desc) {
    var tmp0_subject = desc.xq();
    var tmp;
    if (tmp0_subject instanceof PolymorphicKind) {
      tmp = LexerMode$POLY_OBJ$getInstance();
    } else {
      if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
        tmp = LexerMode$LIST$getInstance();
      } else {
        if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
          // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
          var keyDescriptor = carrierDescriptor(desc.er(0), _this__u8e3s4.ft());
          var keyKind = keyDescriptor.xq();
          var tmp_0;
          var tmp_1;
          if (keyKind instanceof PrimitiveKind) {
            tmp_1 = true;
          } else {
            tmp_1 = equals(keyKind, SerialKind$ENUM$getInstance());
          }
          if (tmp_1) {
            tmp_0 = LexerMode$MAP$getInstance();
          } else {
            if (_this__u8e3s4.j30_1.f32_1) {
              tmp_0 = LexerMode$LIST$getInstance();
            } else {
              throw InvalidKeyKindException(keyDescriptor);
            }
          }
          tmp = tmp_0;
        } else {
          tmp = LexerMode$OBJ$getInstance();
        }
      }
    }
    return tmp;
  }
  function carrierDescriptor(_this__u8e3s4, module_0) {
    var tmp;
    if (equals(_this__u8e3s4.xq(), SerialKind$CONTEXTUAL$getInstance())) {
      var tmp0_safe_receiver = getContextualDescriptor(module_0, _this__u8e3s4);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : carrierDescriptor(tmp0_safe_receiver, module_0);
      tmp = tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
    } else if (_this__u8e3s4.yq()) {
      tmp = carrierDescriptor(_this__u8e3s4.er(0), module_0);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function classDiscriminator(_this__u8e3s4, json) {
    var _iterator__ex2g4s = _this__u8e3s4.ar().t();
    while (_iterator__ex2g4s.u()) {
      var annotation = _iterator__ex2g4s.v();
      if (annotation instanceof JsonClassDiscriminator)
        return annotation.b39_1;
    }
    return json.j30_1.l32_1;
  }
  function throwJsonElementPolymorphicException(serialName, element) {
    var tmp0_shortMessage = 'Class with serial name ' + serialName + ' cannot be serialized polymorphically because it is represented as ' + getKClassFromExpression(element).o() + '.';
    throw new JsonEncodingException(tmp0_shortMessage, serialName, 'Make sure that its JsonTransformingSerializer returns JsonObject, so class discriminator can be added to it.');
  }
  function access$checkEncodingConflicts$tPolymorphicKt($receiver, serializer, actualSerializer, classDiscriminator) {
    return checkEncodingConflicts($receiver, serializer, actualSerializer, classDiscriminator);
  }
  function checkKind(kind) {
    if (kind instanceof SerialKind$ENUM) {
      // Inline function 'kotlin.error' call
      var message = "Enums cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    if (kind instanceof PrimitiveKind) {
      // Inline function 'kotlin.error' call
      var message_0 = "Primitives cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
    }
    if (kind instanceof PolymorphicKind) {
      // Inline function 'kotlin.error' call
      var message_1 = 'Actual serializer for polymorphic cannot be polymorphic itself';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_1));
    }
  }
  function checkEncodingConflicts(_this__u8e3s4, serializer, actualSerializer, classDiscriminator) {
    if (getJsonEncodedNames(actualSerializer.op(), _this__u8e3s4).j2(classDiscriminator)) {
      var baseName = serializer.op().wq();
      var actualName = actualSerializer.op().wq();
      var text = _this__u8e3s4.j30_1.s32_1.equals(ClassDiscriminatorMode$ALL_JSON_OBJECTS$getInstance()) && baseName === actualName ? 'in ALL_JSON_OBJECTS class discriminator mode' : "as base class '" + baseName + "'";
      var tmp0_shortMessage = "Class '" + actualName + "' cannot be serialized " + text + ' because' + (" it has property name that conflicts with JSON class discriminator '" + classDiscriminator + "'.");
      var tmp1_hint = 'You can either change class discriminator in JsonConfiguration, or rename property with @SerialName annotation.';
      throw new JsonEncodingException(tmp0_shortMessage, actualName, tmp1_hint);
    }
  }
  function PolymorphicJsonDecoder() {
  }
  function DescriptorSchemaCache$Key() {
  }
  function DescriptorSchemaCache() {
    this.i36_1 = createMapForCache(16);
  }
  protoOf(DescriptorSchemaCache).d39 = function (descriptor, key, value) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.i36_1;
    var value_0 = this_0.t2(descriptor);
    var tmp;
    if (value_0 == null) {
      var answer = createMapForCache(2);
      this_0.a3(descriptor, answer);
      tmp = answer;
    } else {
      tmp = value_0;
    }
    var tmp0 = tmp;
    var tmp2 = key instanceof DescriptorSchemaCache$Key ? key : THROW_CCE();
    // Inline function 'kotlin.collections.set' call
    var value_1 = !(value == null) ? value : THROW_CCE();
    tmp0.a3(tmp2, value_1);
  };
  protoOf(DescriptorSchemaCache).j36 = function (descriptor, key, defaultValue) {
    var tmp0_safe_receiver = this.e39(descriptor, key);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var value = defaultValue();
    this.d39(descriptor, key, value);
    return value;
  };
  protoOf(DescriptorSchemaCache).e39 = function (descriptor, key) {
    var tmp0_safe_receiver = this.i36_1.t2(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      tmp = tmp0_safe_receiver.t2(key instanceof DescriptorSchemaCache$Key ? key : THROW_CCE());
    }
    var tmp_0 = tmp;
    return !(tmp_0 == null) && !(tmp_0 == null) ? tmp_0 : null;
  };
  var StreamingJsonDecoder$static_init_state;
  function StreamingJsonDecoder$static_init() {
    var state = StreamingJsonDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(StreamingJsonDecoder);
    }
    StreamingJsonDecoder$static_init_state = 0;
    try {
      AbstractDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      StreamingJsonDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function StreamingJsonDecoder$DiscriminatorHolder(discriminatorToSkip) {
    this.f39_1 = discriminatorToSkip;
  }
  function StreamingJsonDecoder$trySkip($this, $receiver, unknownKey) {
    if ($receiver == null)
      return false;
    if ($receiver.f39_1 === unknownKey) {
      $receiver.f39_1 = null;
      return true;
    }
    return false;
  }
  function StreamingJsonDecoder$skipLeftoverElements($this, descriptor) {
    while (!($this.ht(descriptor) === -1)) {
    }
  }
  function StreamingJsonDecoder$checkLeadingComma($this) {
    if ($this.v30_1.o37() === 4) {
      $this.v30_1.h36('Unexpected leading comma');
    }
  }
  function StreamingJsonDecoder$decodeMapIndex($this) {
    var hasComma = false;
    var decodingKey = !(($this.x30_1 % 2 | 0) === 0);
    if (decodingKey) {
      if (!($this.x30_1 === -1)) {
        hasComma = $this.v30_1.h39();
      }
    } else {
      $this.v30_1.g39(Char$__init__impl__fq95zl(58));
    }
    var tmp;
    if ($this.v30_1.p37()) {
      if (decodingKey) {
        if ($this.x30_1 === -1) {
          var tmp0 = $this.v30_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition = !hasComma;
          var position = tmp0.c31_1;
          if (!condition) {
            var tmp$ret$1 = 'Unexpected leading comma';
            tmp0.h36(tmp$ret$1, position);
          }
        } else {
          var tmp0_0 = $this.v30_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition_0 = hasComma;
          var position_0 = tmp0_0.c31_1;
          if (!condition_0) {
            var tmp$ret$3 = 'Expected comma after the key-value pair';
            tmp0_0.h36(tmp$ret$3, position_0);
          }
        }
      }
      $this.x30_1 = $this.x30_1 + 1 | 0;
      tmp = $this.x30_1;
    } else {
      if (hasComma && !$this.t30_1.j30_1.q32_1) {
        invalidTrailingComma($this.v30_1);
      }
      tmp = -1;
    }
    return tmp;
  }
  function StreamingJsonDecoder$coerceInputValue($this, descriptor, index) {
    var tmp0 = $this.t30_1;
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.fr(index);
      var elementDescriptor = descriptor.er(index);
      var tmp;
      if (isOptional && !elementDescriptor.pq()) {
        tmp = $this.v30_1.i39(true);
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.xq(), SerialKind$ENUM$getInstance())) {
        var tmp_0;
        if (elementDescriptor.pq()) {
          tmp_0 = $this.v30_1.i39(false);
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
        var tmp0_elvis_lhs = $this.v30_1.j39($this.z30_1.e32_1);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.j30_1.h32_1 && elementDescriptor.pq();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          $this.v30_1.q37();
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function StreamingJsonDecoder$decodeObjectIndex($this, descriptor) {
    var hasComma = $this.v30_1.h39();
    while ($this.v30_1.p37()) {
      hasComma = false;
      var key = StreamingJsonDecoder$decodeStringKey($this);
      $this.v30_1.g39(Char$__init__impl__fq95zl(58));
      var index = getJsonNameIndex(descriptor, $this.t30_1, key);
      var tmp;
      if (!(index === -3)) {
        var tmp_0;
        if ($this.z30_1.j32_1 && StreamingJsonDecoder$coerceInputValue($this, descriptor, index)) {
          hasComma = $this.v30_1.h39();
          tmp_0 = false;
        } else {
          var tmp0_safe_receiver = $this.a31_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            tmp0_safe_receiver.e36(index);
          }
          return index;
        }
        tmp = tmp_0;
      } else {
        tmp = true;
      }
      var isUnknown = tmp;
      if (isUnknown) {
        hasComma = StreamingJsonDecoder$handleUnknown($this, descriptor, key);
      }
    }
    if (hasComma && !$this.t30_1.j30_1.q32_1) {
      invalidTrailingComma($this.v30_1);
    }
    var tmp1_safe_receiver = $this.a31_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.f36();
    return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  }
  function StreamingJsonDecoder$handleUnknown($this, descriptor, key) {
    if (ignoreUnknownKeys(descriptor, $this.t30_1) || StreamingJsonDecoder$trySkip($this, $this.y30_1, key)) {
      $this.v30_1.l39($this.z30_1.e32_1);
    } else {
      $this.v30_1.d31_1.v36();
      $this.v30_1.k39(key);
    }
    return $this.v30_1.h39();
  }
  function StreamingJsonDecoder$decodeListIndex($this) {
    var hasComma = $this.v30_1.h39();
    var tmp;
    if ($this.v30_1.p37()) {
      if (!($this.x30_1 === -1) && !hasComma) {
        $this.v30_1.h36('Expected end of the array or comma');
      }
      $this.x30_1 = $this.x30_1 + 1 | 0;
      tmp = $this.x30_1;
    } else {
      if (hasComma && !$this.t30_1.j30_1.q32_1) {
        invalidTrailingComma($this.v30_1, 'array');
      }
      tmp = -1;
    }
    return tmp;
  }
  function StreamingJsonDecoder$decodeStringKey($this) {
    var tmp;
    if ($this.z30_1.e32_1) {
      tmp = $this.v30_1.n39();
    } else {
      tmp = $this.v30_1.m39();
    }
    return tmp;
  }
  function StreamingJsonDecoder(json, mode, lexer, descriptor, discriminatorHolder) {
    StreamingJsonDecoder$static_init();
    AbstractDecoder.call(this);
    this.t30_1 = json;
    this.u30_1 = mode;
    this.v30_1 = lexer;
    this.w30_1 = this.t30_1.ft();
    this.x30_1 = -1;
    this.y30_1 = discriminatorHolder;
    this.z30_1 = this.t30_1.j30_1;
    this.a31_1 = this.z30_1.h32_1 ? null : new JsonElementMarker(descriptor);
  }
  protoOf(StreamingJsonDecoder).z32 = function () {
    return this.t30_1;
  };
  protoOf(StreamingJsonDecoder).ft = function () {
    return this.w30_1;
  };
  protoOf(StreamingJsonDecoder).c39 = function () {
    var tmp0_safe_receiver = this.y30_1;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.f39_1;
  };
  protoOf(StreamingJsonDecoder).x32 = function () {
    return (new JsonTreeReader(this.t30_1.j30_1, this.v30_1)).s37();
  };
  protoOf(StreamingJsonDecoder).ps = function (deserializer) {
    try {
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.t30_1.j30_1.k32_1;
      }
      if (tmp) {
        return deserializer.qp(this);
      }
      var discriminator = classDiscriminator(deserializer.op(), this.t30_1);
      var tmp0_elvis_lhs = this.v30_1.o39(discriminator, this.z30_1.e32_1);
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        var tmp2 = isInterface(deserializer, DeserializationStrategy) ? deserializer : THROW_CCE();
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
          var tmp_1;
          if (!(tmp2 instanceof AbstractPolymorphicSerializer)) {
            tmp_1 = true;
          } else {
            tmp_1 = this.z32().j30_1.k32_1;
          }
          if (tmp_1) {
            tmp$ret$0 = tmp2.qp(this);
            break $l$block;
          }
          var discriminator_0 = classDiscriminator(tmp2.op(), this.z32());
          var tmp2_0 = this.x32();
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName = tmp2.op().wq();
          if (!(tmp2_0 instanceof JsonObject)) {
            var tmp2_1 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2_0).o() + ' as the serialized body of ' + serialName;
            // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
            var path = this.v30_1.d31_1.w36();
            var tmp_2;
            if (this.z32().j30_1.t32_1) {
              var tmp$ret$6 = toString(tmp2_0);
              tmp_2 = toString(minify(tmp$ret$6));
            } else {
              tmp_2 = null;
            }
            var inputValue = tmp_2;
            throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, path, null, inputValue), tmp2_1, -1, path, inputValue, null);
          }
          var jsonTree = tmp2_0;
          var tmp0_safe_receiver = jsonTree.n2e(discriminator_0);
          var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
          var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
          var tmp_3;
          try {
            tmp_3 = findPolymorphicSerializer(tmp2, this, type);
          } catch ($p) {
            if ($p instanceof SerializationException) {
              var it = $p;
              // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
              var shortMessage = ensureNotNull(it.message);
              var tmp_4;
              if (this.z32().j30_1.t32_1) {
                var tmp$ret$10 = jsonTree.toString();
                tmp_4 = toString(minify(tmp$ret$10));
              } else {
                tmp_4 = null;
              }
              var inputValue_0 = tmp_4;
              throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue_0), shortMessage, -1, null, inputValue_0, null);
            } else {
              throw $p;
            }
          }
          var tmp_5 = tmp_3;
          var actualSerializer = isInterface(tmp_5, DeserializationStrategy) ? tmp_5 : THROW_CCE();
          tmp$ret$0 = readPolymorphicJson(this.z32(), discriminator_0, jsonTree, actualSerializer);
        }
        return tmp$ret$0;
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var type_0 = tmp_0;
      var tmp_6;
      try {
        tmp_6 = findPolymorphicSerializer(deserializer, this, type_0);
      } catch ($p_0) {
        var tmp_7;
        if ($p_0 instanceof SerializationException) {
          var it_0 = $p_0;
          var message = removeSuffix(substringBefore(ensureNotNull(it_0.message), Char$__init__impl__fq95zl(10)), '.');
          var hint = substringAfter(ensureNotNull(it_0.message), Char$__init__impl__fq95zl(10), '');
          this.v30_1.h36(message, VOID, hint);
        } else {
          throw $p_0;
        }
        tmp_6 = tmp_7;
      }
      var tmp_8 = tmp_6;
      var actualSerializer_0 = isInterface(tmp_8, DeserializationStrategy) ? tmp_8 : THROW_CCE();
      this.y30_1 = new StreamingJsonDecoder$DiscriminatorHolder(discriminator);
      return actualSerializer_0.qp(this);
    } catch ($p_1) {
      if ($p_1 instanceof MissingFieldException) {
        var e = $p_1;
        if (contains_0(ensureNotNull(e.message), 'at path'))
          throw e;
        throw missingFieldExceptionWithNewMessage(e, plus(e.message, ' at path: ') + this.v30_1.d31_1.w36());
      } else {
        throw $p_1;
      }
    }
  };
  protoOf(StreamingJsonDecoder).qs = function (descriptor) {
    var newMode = modeFor(this.t30_1, descriptor);
    this.v30_1.d31_1.r36(descriptor);
    this.v30_1.g39(newMode.z38_1);
    StreamingJsonDecoder$checkLeadingComma(this);
    switch (newMode.a1_1) {
      case 1:
      case 2:
      case 3:
        var tmp = new StreamingJsonDecoder(this.t30_1, newMode, this.v30_1, descriptor, this.y30_1);
        break;
      default:
        var tmp_0;
        if (this.u30_1.equals(newMode) && this.t30_1.j30_1.h32_1) {
          tmp_0 = this;
        } else {
          tmp_0 = new StreamingJsonDecoder(this.t30_1, newMode, this.v30_1, descriptor, this.y30_1);
        }

        tmp = tmp_0;
        break;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).rs = function (descriptor) {
    if (descriptor.zq() === 0 && ignoreUnknownKeys(descriptor, this.t30_1)) {
      StreamingJsonDecoder$skipLeftoverElements(this, descriptor);
    }
    if (this.v30_1.h39() && !this.t30_1.j30_1.q32_1) {
      invalidTrailingComma(this.v30_1, '');
    }
    this.v30_1.g39(this.u30_1.a39_1);
    this.v30_1.d31_1.v36();
  };
  protoOf(StreamingJsonDecoder).bs = function () {
    var tmp;
    var tmp0_safe_receiver = this.a31_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.d36_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = !this.v30_1.p39();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).cs = function () {
    return null;
  };
  protoOf(StreamingJsonDecoder).ct = function (descriptor, index, deserializer, previousValue) {
    var isMapKey = this.u30_1.equals(LexerMode$MAP$getInstance()) && (index & 1) === 0;
    if (isMapKey) {
      this.v30_1.d31_1.u36();
    }
    var value = protoOf(AbstractDecoder).ct.call(this, descriptor, index, deserializer, previousValue);
    if (isMapKey) {
      this.v30_1.d31_1.t36(value);
    }
    return value;
  };
  protoOf(StreamingJsonDecoder).ht = function (descriptor) {
    var index;
    switch (this.u30_1.a1_1) {
      case 0:
        index = StreamingJsonDecoder$decodeObjectIndex(this, descriptor);
        break;
      case 2:
        index = StreamingJsonDecoder$decodeMapIndex(this);
        break;
      default:
        index = StreamingJsonDecoder$decodeListIndex(this);
        break;
    }
    if (!this.u30_1.equals(LexerMode$MAP$getInstance())) {
      this.v30_1.d31_1.s36(index);
    }
    return index;
  };
  protoOf(StreamingJsonDecoder).ds = function () {
    return this.v30_1.q39();
  };
  protoOf(StreamingJsonDecoder).es = function () {
    var value = this.v30_1.r39();
    if (!equalsLong(value, fromInt(convertToByte(value)))) {
      this.v30_1.h36("Failed to parse byte for input '" + value.toString() + "'");
    }
    return convertToByte(value);
  };
  protoOf(StreamingJsonDecoder).fs = function () {
    var value = this.v30_1.r39();
    if (!equalsLong(value, fromInt(convertToShort(value)))) {
      this.v30_1.h36("Failed to parse short for input '" + value.toString() + "'");
    }
    return convertToShort(value);
  };
  protoOf(StreamingJsonDecoder).gs = function () {
    var value = this.v30_1.r39();
    if (!equalsLong(value, fromInt(convertToInt(value)))) {
      this.v30_1.h36("Failed to parse int for input '" + value.toString() + "'");
    }
    return convertToInt(value);
  };
  protoOf(StreamingJsonDecoder).hs = function () {
    return this.v30_1.r39();
  };
  protoOf(StreamingJsonDecoder).is = function () {
    var tmp0 = this.v30_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.r37();
      try {
        // Inline function 'kotlin.text.toFloat' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp$ret$0 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.h36("Failed to parse type '" + 'float' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.t30_1.j30_1.m32_1;
    if (specialFp || isFinite(result))
      return result;
    throwInvalidFloatingPointDecoded(this.v30_1, result);
  };
  protoOf(StreamingJsonDecoder).js = function () {
    var tmp0 = this.v30_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.r37();
      try {
        tmp$ret$0 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.h36("Failed to parse type '" + 'double' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.t30_1.j30_1.m32_1;
    if (specialFp || isFinite_0(result))
      return result;
    throwInvalidFloatingPointDecoded(this.v30_1, result);
  };
  protoOf(StreamingJsonDecoder).ks = function () {
    var string = this.v30_1.r37();
    if (!(string.length === 1)) {
      this.v30_1.h36("Expected single char, but got '" + string + "'");
    }
    return charCodeAt(string, 0);
  };
  protoOf(StreamingJsonDecoder).ls = function () {
    var tmp;
    if (this.z30_1.e32_1) {
      tmp = this.v30_1.n39();
    } else {
      tmp = this.v30_1.q37();
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).ns = function (descriptor) {
    return get_isUnsignedNumber(descriptor) ? new JsonDecoderForUnsignedTypes(this.v30_1, this.t30_1) : protoOf(AbstractDecoder).ns.call(this, descriptor);
  };
  protoOf(StreamingJsonDecoder).ms = function (enumDescriptor) {
    return getJsonNameIndexOrThrow(enumDescriptor, this.t30_1, this.ls(), ' at path ' + this.v30_1.d31_1.w36());
  };
  var JsonDecoderForUnsignedTypes$static_init_state;
  function JsonDecoderForUnsignedTypes$static_init() {
    var state = JsonDecoderForUnsignedTypes$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonDecoderForUnsignedTypes);
    }
    JsonDecoderForUnsignedTypes$static_init_state = 0;
    try {
      AbstractDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonDecoderForUnsignedTypes$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonDecoderForUnsignedTypes(lexer, json) {
    JsonDecoderForUnsignedTypes$static_init();
    AbstractDecoder.call(this);
    this.s39_1 = lexer;
    this.t39_1 = json.ft();
  }
  protoOf(JsonDecoderForUnsignedTypes).ft = function () {
    return this.t39_1;
  };
  protoOf(JsonDecoderForUnsignedTypes).ht = function (descriptor) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(JsonDecoderForUnsignedTypes).gs = function () {
    var tmp0 = this.s39_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.r37();
      try {
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = toUInt(input);
        tmp$ret$0 = UInt$__get_data__impl__yvdep0(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.h36("Failed to parse type '" + 'UInt' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).hs = function () {
    var tmp0 = this.s39_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.r37();
      try {
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = toULong(input);
        tmp$ret$0 = ULong$__get_data__impl__cmi1vp(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.h36("Failed to parse type '" + 'ULong' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).es = function () {
    var tmp0 = this.s39_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.r37();
      try {
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = toUByte(input);
        tmp$ret$0 = UByte$__get_data__impl__8eji49(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.h36("Failed to parse type '" + 'UByte' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).fs = function () {
    var tmp0 = this.s39_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.r37();
      try {
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = toUShort(input);
        tmp$ret$0 = UShort$__get_data__impl__lsr6bz(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.h36("Failed to parse type '" + 'UShort' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  function get_unsignedNumberDescriptors() {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return unsignedNumberDescriptors;
  }
  var unsignedNumberDescriptors;
  function StreamingJsonEncoder$StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, $this) {
    StreamingJsonEncoder.call($this, Composer_0(output, json), json, mode, modeReuseCache);
    return $this;
  }
  function StreamingJsonEncoder$StreamingJsonEncoder_init_$Create$(output, json, mode, modeReuseCache) {
    return StreamingJsonEncoder$StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, objectCreate(protoOf(StreamingJsonEncoder)));
  }
  function StreamingJsonEncoder$encodeTypeInfo($this, discriminator, serialName) {
    $this.z36_1.b35();
    $this.ut(discriminator);
    $this.z36_1.e35(Char$__init__impl__fq95zl(58));
    $this.z36_1.d35();
    $this.ut(serialName);
  }
  function StreamingJsonEncoder(composer, json, mode, modeReuseCache) {
    AbstractEncoder.call(this);
    this.z36_1 = composer;
    this.a37_1 = json;
    this.b37_1 = mode;
    this.c37_1 = modeReuseCache;
    this.d37_1 = this.a37_1.ft();
    this.e37_1 = this.a37_1.j30_1;
    this.f37_1 = false;
    this.g37_1 = null;
    this.h37_1 = null;
    var i = this.b37_1.a1_1;
    if (!(this.c37_1 == null)) {
      if (!(this.c37_1[i] === null) || !(this.c37_1[i] === this)) {
        this.c37_1[i] = this;
      }
    }
  }
  protoOf(StreamingJsonEncoder).z32 = function () {
    return this.a37_1;
  };
  protoOf(StreamingJsonEncoder).ft = function () {
    return this.d37_1;
  };
  protoOf(StreamingJsonEncoder).m34 = function (element) {
    var tmp;
    if (!(this.g37_1 == null)) {
      tmp = !(element instanceof JsonObject);
    } else {
      tmp = false;
    }
    if (tmp) {
      throwJsonElementPolymorphicException(this.h37_1, element);
    }
    this.iu(JsonElementSerializer$getInstance(), element);
  };
  protoOf(StreamingJsonEncoder).nu = function (descriptor, index) {
    return this.e37_1.c32_1;
  };
  protoOf(StreamingJsonEncoder).iu = function (serializer, value) {
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically' call
      if (this.z32().j30_1.k32_1) {
        serializer.pp(this, value);
        break $l$block;
      }
      var isPolymorphicSerializer = serializer instanceof AbstractPolymorphicSerializer;
      var tmp;
      if (isPolymorphicSerializer) {
        tmp = !this.z32().j30_1.s32_1.equals(ClassDiscriminatorMode$NONE$getInstance());
      } else {
        switch (this.z32().j30_1.s32_1.a1_1) {
          case 0:
          case 2:
            var tmp_0 = false;
            break;
          case 1:
            // Inline function 'kotlin.let' call

            var it = serializer.op().xq();
            tmp_0 = equals(it, StructureKind$CLASS$getInstance()) || equals(it, StructureKind$OBJECT$getInstance());
            break;
          default:
            noWhenBranchMatchedException();
            break;
        }
        tmp = tmp_0;
      }
      var needDiscriminator = tmp;
      var baseClassDiscriminator = needDiscriminator ? classDiscriminator(serializer.op(), this.z32()) : null;
      var tmp_1;
      if (isPolymorphicSerializer) {
        var casted = serializer instanceof AbstractPolymorphicSerializer ? serializer : THROW_CCE();
        $l$block_0: {
          // Inline function 'kotlin.requireNotNull' call
          if (value == null) {
            var message = 'Value for serializer ' + toString(serializer.op()) + ' should always be non-null. Please report issue to the kotlinx.serialization tracker.';
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
          } else {
            break $l$block_0;
          }
        }
        var actual = findPolymorphicSerializer_0(casted, this, value);
        tmp_1 = isInterface(actual, SerializationStrategy) ? actual : THROW_CCE();
      } else {
        tmp_1 = serializer;
      }
      var actualSerializer = tmp_1;
      if (!(baseClassDiscriminator == null)) {
        access$checkEncodingConflicts$tPolymorphicKt(this.z32(), serializer, actualSerializer, baseClassDiscriminator);
        checkKind(actualSerializer.op().xq());
        var serialName = actualSerializer.op().wq();
        this.g37_1 = baseClassDiscriminator;
        this.h37_1 = serialName;
      }
      actualSerializer.pp(this, value);
    }
  };
  protoOf(StreamingJsonEncoder).qs = function (descriptor) {
    var newMode = modeFor(this.a37_1, descriptor);
    if (!(newMode.z38_1 === Char$__init__impl__fq95zl(0))) {
      this.z36_1.e35(newMode.z38_1);
      this.z36_1.z34();
    }
    var discriminator = this.g37_1;
    if (!(discriminator == null)) {
      var tmp0_elvis_lhs = this.h37_1;
      StreamingJsonEncoder$encodeTypeInfo(this, discriminator, tmp0_elvis_lhs == null ? descriptor.wq() : tmp0_elvis_lhs);
      this.g37_1 = null;
      this.h37_1 = null;
    }
    if (this.b37_1.equals(newMode)) {
      return this;
    }
    var tmp1_safe_receiver = this.c37_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver[newMode.a1_1];
    return tmp2_elvis_lhs == null ? new StreamingJsonEncoder(this.z36_1, this.a37_1, newMode, this.c37_1) : tmp2_elvis_lhs;
  };
  protoOf(StreamingJsonEncoder).rs = function (descriptor) {
    if (!(this.b37_1.a39_1 === Char$__init__impl__fq95zl(0))) {
      this.z36_1.a35();
      this.z36_1.c35();
      this.z36_1.e35(this.b37_1.a39_1);
    }
  };
  protoOf(StreamingJsonEncoder).jt = function (descriptor, index) {
    switch (this.b37_1.a1_1) {
      case 1:
        if (!this.z36_1.y34_1) {
          this.z36_1.e35(Char$__init__impl__fq95zl(44));
        }

        this.z36_1.b35();
        break;
      case 2:
        if (!this.z36_1.y34_1) {
          var tmp;
          if ((index % 2 | 0) === 0) {
            this.z36_1.e35(Char$__init__impl__fq95zl(44));
            this.z36_1.b35();
            tmp = true;
          } else {
            this.z36_1.e35(Char$__init__impl__fq95zl(58));
            this.z36_1.d35();
            tmp = false;
          }
          this.f37_1 = tmp;
        } else {
          this.f37_1 = true;
          this.z36_1.b35();
        }

        break;
      case 3:
        if (index === 0)
          this.f37_1 = true;
        if (index === 1) {
          this.z36_1.e35(Char$__init__impl__fq95zl(44));
          this.z36_1.d35();
          this.f37_1 = false;
        }

        break;
      default:
        if (!this.z36_1.y34_1) {
          this.z36_1.e35(Char$__init__impl__fq95zl(44));
        }

        this.z36_1.b35();
        this.ut(getJsonElementName(descriptor, this.a37_1, index));
        this.z36_1.e35(Char$__init__impl__fq95zl(58));
        this.z36_1.d35();
        break;
    }
    return true;
  };
  protoOf(StreamingJsonEncoder).ju = function (descriptor, index, serializer, value) {
    if (!(value == null) || this.e37_1.h32_1) {
      protoOf(AbstractEncoder).ju.call(this, descriptor, index, serializer, value);
    }
  };
  protoOf(StreamingJsonEncoder).wt = function (descriptor) {
    var tmp;
    if (get_isUnsignedNumber(descriptor)) {
      // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
      var tmp_0;
      if (this.z36_1 instanceof ComposerForUnsignedNumbers) {
        tmp_0 = this.z36_1;
      } else {
        var tmp0 = this.z36_1.x34_1;
        var p1 = this.f37_1;
        tmp_0 = new ComposerForUnsignedNumbers(tmp0, p1);
      }
      var tmp$ret$0 = tmp_0;
      tmp = new StreamingJsonEncoder(tmp$ret$0, this.a37_1, this.b37_1, null);
    } else if (get_isUnquotedLiteral(descriptor)) {
      // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
      var tmp_1;
      if (this.z36_1 instanceof ComposerForUnquotedLiterals) {
        tmp_1 = this.z36_1;
      } else {
        var tmp0_0 = this.z36_1.x34_1;
        var p1_0 = this.f37_1;
        tmp_1 = new ComposerForUnquotedLiterals(tmp0_0, p1_0);
      }
      var tmp$ret$2 = tmp_1;
      tmp = new StreamingJsonEncoder(tmp$ret$2, this.a37_1, this.b37_1, null);
    } else if (!(this.g37_1 == null)) {
      // Inline function 'kotlin.apply' call
      this.h37_1 = descriptor.wq();
      tmp = this;
    } else {
      tmp = protoOf(AbstractEncoder).wt.call(this, descriptor);
    }
    return tmp;
  };
  protoOf(StreamingJsonEncoder).lt = function () {
    this.z36_1.g35('null');
  };
  protoOf(StreamingJsonEncoder).mt = function (value) {
    if (this.f37_1) {
      this.ut(value.toString());
    } else {
      this.z36_1.p35(value);
    }
  };
  protoOf(StreamingJsonEncoder).nt = function (value) {
    if (this.f37_1) {
      this.ut(value.toString());
    } else {
      this.z36_1.k35(value);
    }
  };
  protoOf(StreamingJsonEncoder).ot = function (value) {
    if (this.f37_1) {
      this.ut(value.toString());
    } else {
      this.z36_1.m35(value);
    }
  };
  protoOf(StreamingJsonEncoder).pt = function (value) {
    if (this.f37_1) {
      this.ut(value.toString());
    } else {
      this.z36_1.n35(value);
    }
  };
  protoOf(StreamingJsonEncoder).qt = function (value) {
    if (this.f37_1) {
      this.ut(value.toString());
    } else {
      this.z36_1.o35(value);
    }
  };
  protoOf(StreamingJsonEncoder).rt = function (value) {
    if (this.f37_1) {
      this.ut(value.toString());
    } else {
      this.z36_1.i35(value);
    }
    if (!this.e37_1.m32_1 && !isFinite(value)) {
      throw InvalidFloatingPointEncoded(value);
    }
  };
  protoOf(StreamingJsonEncoder).st = function (value) {
    if (this.f37_1) {
      this.ut(value.toString());
    } else {
      this.z36_1.j35(value);
    }
    if (!this.e37_1.m32_1 && !isFinite_0(value)) {
      throw InvalidFloatingPointEncoded(value);
    }
  };
  protoOf(StreamingJsonEncoder).tt = function (value) {
    this.ut(toString_1(value));
  };
  protoOf(StreamingJsonEncoder).ut = function (value) {
    return this.z36_1.q35(value);
  };
  protoOf(StreamingJsonEncoder).vt = function (enumDescriptor, index) {
    this.ut(enumDescriptor.br(index));
  };
  function get_isUnsignedNumber(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.yq() && get_unsignedNumberDescriptors().j2(_this__u8e3s4);
  }
  function get_isUnquotedLiteral(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.yq() && equals(_this__u8e3s4, get_jsonUnquotedLiteralDescriptor());
  }
  var properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
  function _init_properties_StreamingJsonEncoder_kt__pn1bsi() {
    var state = properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 0;
    try {
      unsignedNumberDescriptors = setOf([serializer_1(UInt$Companion$getInstance()).op(), serializer_0(ULong$Companion$getInstance()).op(), serializer_2(UByte$Companion$getInstance()).op(), serializer_3(UShort$Companion$getInstance()).op()]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_ESCAPE_STRINGS() {
    _init_properties_StringOps_kt__fcy1db();
    return ESCAPE_STRINGS;
  }
  var ESCAPE_STRINGS;
  var ESCAPE_MARKERS;
  function printQuoted(_this__u8e3s4, value) {
    _init_properties_StringOps_kt__fcy1db();
    _this__u8e3s4.s(Char$__init__impl__fq95zl(34));
    var lastPos = 0;
    var inductionVariable = 0;
    var last = value.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charCodeAt(value, i);
        var c = Char$toInt_impl_972ymf(this_0);
        if (c < get_ESCAPE_STRINGS().length && !(get_ESCAPE_STRINGS()[c] == null)) {
          _this__u8e3s4.kc(value, lastPos, i);
          _this__u8e3s4.q(get_ESCAPE_STRINGS()[c]);
          lastPos = i + 1 | 0;
        }
      }
       while (inductionVariable < last);
    if (!(lastPos === 0)) {
      _this__u8e3s4.kc(value, lastPos, value.length);
    } else {
      _this__u8e3s4.q(value);
    }
    _this__u8e3s4.s(Char$__init__impl__fq95zl(34));
  }
  function toHexChar(i) {
    _init_properties_StringOps_kt__fcy1db();
    var d = i & 15;
    var tmp;
    if (d < 10) {
      // Inline function 'kotlin.code' call
      var this_0 = Char$__init__impl__fq95zl(48);
      var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
      tmp = numberToChar(d + tmp$ret$0 | 0);
    } else {
      var tmp_0 = d - 10 | 0;
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(97);
      var tmp$ret$1 = Char$toInt_impl_972ymf(this_1);
      tmp = numberToChar(tmp_0 + tmp$ret$1 | 0);
    }
    return tmp;
  }
  function toBooleanStrictOrNull_0(_this__u8e3s4) {
    _init_properties_StringOps_kt__fcy1db();
    return equals_0(_this__u8e3s4, 'true', true) ? true : equals_0(_this__u8e3s4, 'false', true) ? false : null;
  }
  var properties_initialized_StringOps_kt_wzaea7;
  function _init_properties_StringOps_kt__fcy1db() {
    var state = properties_initialized_StringOps_kt_wzaea7;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_StringOps_kt_wzaea7 = 0;
    try {
      // Inline function 'kotlin.arrayOfNulls' call
      // Inline function 'kotlin.apply' call
      var this_0 = Array(93);
      var inductionVariable = 0;
      if (inductionVariable <= 31)
        do {
          var c = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var c1 = toHexChar(c >> 12);
          var c2 = toHexChar(c >> 8);
          var c3 = toHexChar(c >> 4);
          var c4 = toHexChar(c);
          this_0[c] = '\\u' + toString_1(c1) + toString_1(c2) + toString_1(c3) + toString_1(c4);
        }
         while (inductionVariable <= 31);
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(34);
      this_0[Char$toInt_impl_972ymf(this_1)] = '\\"';
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(92);
      this_0[Char$toInt_impl_972ymf(this_2)] = '\\\\';
      // Inline function 'kotlin.code' call
      var this_3 = Char$__init__impl__fq95zl(9);
      this_0[Char$toInt_impl_972ymf(this_3)] = '\\t';
      // Inline function 'kotlin.code' call
      var this_4 = Char$__init__impl__fq95zl(8);
      this_0[Char$toInt_impl_972ymf(this_4)] = '\\b';
      // Inline function 'kotlin.code' call
      var this_5 = Char$__init__impl__fq95zl(10);
      this_0[Char$toInt_impl_972ymf(this_5)] = '\\n';
      // Inline function 'kotlin.code' call
      var this_6 = Char$__init__impl__fq95zl(13);
      this_0[Char$toInt_impl_972ymf(this_6)] = '\\r';
      this_0[12] = '\\f';
      ESCAPE_STRINGS = this_0;
      // Inline function 'kotlin.apply' call
      var this_7 = new Int8Array(128);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 31)
        do {
          var c_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          this_7[c_0] = 1;
        }
         while (inductionVariable_0 <= 31);
      // Inline function 'kotlin.code' call
      var this_8 = Char$__init__impl__fq95zl(34);
      var tmp = Char$toInt_impl_972ymf(this_8);
      // Inline function 'kotlin.code' call
      var this_9 = Char$__init__impl__fq95zl(34);
      var tmp$ret$3 = Char$toInt_impl_972ymf(this_9);
      this_7[tmp] = toByte(tmp$ret$3);
      // Inline function 'kotlin.code' call
      var this_10 = Char$__init__impl__fq95zl(92);
      var tmp_0 = Char$toInt_impl_972ymf(this_10);
      // Inline function 'kotlin.code' call
      var this_11 = Char$__init__impl__fq95zl(92);
      var tmp$ret$5 = Char$toInt_impl_972ymf(this_11);
      this_7[tmp_0] = toByte(tmp$ret$5);
      // Inline function 'kotlin.code' call
      var this_12 = Char$__init__impl__fq95zl(9);
      var tmp_1 = Char$toInt_impl_972ymf(this_12);
      // Inline function 'kotlin.code' call
      var this_13 = Char$__init__impl__fq95zl(116);
      var tmp$ret$7 = Char$toInt_impl_972ymf(this_13);
      this_7[tmp_1] = toByte(tmp$ret$7);
      // Inline function 'kotlin.code' call
      var this_14 = Char$__init__impl__fq95zl(8);
      var tmp_2 = Char$toInt_impl_972ymf(this_14);
      // Inline function 'kotlin.code' call
      var this_15 = Char$__init__impl__fq95zl(98);
      var tmp$ret$9 = Char$toInt_impl_972ymf(this_15);
      this_7[tmp_2] = toByte(tmp$ret$9);
      // Inline function 'kotlin.code' call
      var this_16 = Char$__init__impl__fq95zl(10);
      var tmp_3 = Char$toInt_impl_972ymf(this_16);
      // Inline function 'kotlin.code' call
      var this_17 = Char$__init__impl__fq95zl(110);
      var tmp$ret$11 = Char$toInt_impl_972ymf(this_17);
      this_7[tmp_3] = toByte(tmp$ret$11);
      // Inline function 'kotlin.code' call
      var this_18 = Char$__init__impl__fq95zl(13);
      var tmp_4 = Char$toInt_impl_972ymf(this_18);
      // Inline function 'kotlin.code' call
      var this_19 = Char$__init__impl__fq95zl(114);
      var tmp$ret$13 = Char$toInt_impl_972ymf(this_19);
      this_7[tmp_4] = toByte(tmp$ret$13);
      // Inline function 'kotlin.code' call
      var this_20 = Char$__init__impl__fq95zl(102);
      var tmp$ret$14 = Char$toInt_impl_972ymf(this_20);
      this_7[12] = toByte(tmp$ret$14);
      ESCAPE_MARKERS = this_7;
    } catch ($p) {
      var reason = $p;
      properties_initialized_StringOps_kt_wzaea7 = 2;
      staticInitializationFailure(reason);
    }
  }
  function readJson(json, element, deserializer, previousDecoder) {
    previousDecoder = previousDecoder === VOID ? null : previousDecoder;
    var tmp0_safe_receiver = !(previousDecoder == null) && isInterface(previousDecoder, PolymorphicJsonDecoder) ? previousDecoder : null;
    var discriminator = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.c39();
    var tmp;
    if (element instanceof JsonObject) {
      tmp = new JsonTreeDecoder(json, element, deserializer.op(), discriminator);
    } else {
      if (element instanceof JsonArray) {
        tmp = new JsonTreeListDecoder(json, element);
      } else {
        var tmp_0;
        if (element instanceof JsonLiteral) {
          tmp_0 = true;
        } else {
          tmp_0 = equals(element, JsonNull$getInstance());
        }
        if (tmp_0) {
          tmp = new JsonPrimitiveDecoder(json, element instanceof JsonPrimitive ? element : THROW_CCE());
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
    var input = tmp;
    return input.ps(deserializer);
  }
  function readPolymorphicJson(_this__u8e3s4, discriminator, element, deserializer) {
    var descriptor = deserializer.op();
    return (new JsonTreeDecoder(_this__u8e3s4, element, descriptor, discriminator, descriptor)).ps(deserializer);
  }
  var AbstractJsonTreeDecoder$static_init_state;
  function AbstractJsonTreeDecoder$static_init() {
    var state = AbstractJsonTreeDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractJsonTreeDecoder);
    }
    AbstractJsonTreeDecoder$static_init_state = 0;
    try {
      NamedValueDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      AbstractJsonTreeDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function AbstractJsonTreeDecoder$unparsedPrimitive($this, literal, primitive, tag) {
    var type = startsWith(primitive, 'i') ? 'an ' + primitive : 'a ' + primitive;
    var tmp2 = "Failed to parse literal '" + literal.toString() + "' as " + type + ' value';
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var path = $this.a3a(tag);
    var tmp;
    if ($this.z32().j30_1.t32_1) {
      var tmp$ret$3 = toString($this.b3a());
      tmp = toString(minify(tmp$ret$3));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
  }
  function AbstractJsonTreeDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    AbstractJsonTreeDecoder$static_init();
    NamedValueDecoder.call(this);
    this.w39_1 = json;
    this.x39_1 = value;
    this.y39_1 = polymorphicDiscriminator;
    this.z39_1 = this.z32().j30_1;
  }
  protoOf(AbstractJsonTreeDecoder).z32 = function () {
    return this.w39_1;
  };
  protoOf(AbstractJsonTreeDecoder).n1 = function () {
    return this.x39_1;
  };
  protoOf(AbstractJsonTreeDecoder).ft = function () {
    return this.z32().ft();
  };
  protoOf(AbstractJsonTreeDecoder).c39 = function () {
    return this.y39_1;
  };
  protoOf(AbstractJsonTreeDecoder).b3a = function () {
    var tmp0_safe_receiver = this.n16();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = this.c3a(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? this.n1() : tmp1_elvis_lhs;
  };
  protoOf(AbstractJsonTreeDecoder).a3a = function (currentTag) {
    return this.p16() + ('.' + currentTag);
  };
  protoOf(AbstractJsonTreeDecoder).x32 = function () {
    return this.b3a();
  };
  protoOf(AbstractJsonTreeDecoder).ps = function (deserializer) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.z32().j30_1.k32_1;
      }
      if (tmp) {
        tmp$ret$0 = deserializer.qp(this);
        break $l$block;
      }
      var discriminator = classDiscriminator(deserializer.op(), this.z32());
      var tmp2 = this.x32();
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = deserializer.op().wq();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.p16();
        var tmp_0;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$6 = toString(tmp2);
          tmp_0 = toString(minify(tmp$ret$6));
        } else {
          tmp_0 = null;
        }
        var inputValue = tmp_0;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      var jsonTree = tmp2;
      var tmp0_safe_receiver = jsonTree.n2e(discriminator);
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
      var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
      var tmp_1;
      try {
        tmp_1 = findPolymorphicSerializer(deserializer, this, type);
      } catch ($p) {
        if ($p instanceof SerializationException) {
          var it = $p;
          // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
          var shortMessage = ensureNotNull(it.message);
          var tmp_2;
          if (this.z32().j30_1.t32_1) {
            var tmp$ret$10 = jsonTree.toString();
            tmp_2 = toString(minify(tmp$ret$10));
          } else {
            tmp_2 = null;
          }
          var inputValue_0 = tmp_2;
          throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue_0), shortMessage, -1, null, inputValue_0, null);
        } else {
          throw $p;
        }
      }
      var tmp_3 = tmp_1;
      var actualSerializer = isInterface(tmp_3, DeserializationStrategy) ? tmp_3 : THROW_CCE();
      tmp$ret$0 = readPolymorphicJson(this.z32(), discriminator, jsonTree, actualSerializer);
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).o16 = function (parentName, childName) {
    return childName;
  };
  protoOf(AbstractJsonTreeDecoder).qs = function (descriptor) {
    var currentObject = this.b3a();
    var tmp0_subject = descriptor.xq();
    var tmp;
    var tmp_0;
    if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
      tmp_0 = true;
    } else {
      tmp_0 = tmp0_subject instanceof PolymorphicKind;
    }
    if (tmp_0) {
      var tmp_1 = this.z32();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = descriptor.wq();
      if (!(currentObject instanceof JsonArray)) {
        var tmp2 = 'Expected ' + getKClass(JsonArray).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.p16();
        var tmp_2;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$6 = toString(currentObject);
          tmp_2 = toString(minify(tmp$ret$6));
        } else {
          tmp_2 = null;
        }
        var inputValue = tmp_2;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      tmp = new JsonTreeListDecoder(tmp_1, currentObject);
    } else {
      if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var this_0 = this.z32();
        var keyDescriptor = carrierDescriptor(descriptor.er(0), this_0.ft());
        var keyKind = keyDescriptor.xq();
        var tmp_3;
        var tmp_4;
        if (keyKind instanceof PrimitiveKind) {
          tmp_4 = true;
        } else {
          tmp_4 = equals(keyKind, SerialKind$ENUM$getInstance());
        }
        if (tmp_4) {
          var tmp_5 = this.z32();
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName_0 = descriptor.wq();
          if (!(currentObject instanceof JsonObject)) {
            var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_0;
            // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
            var path_0 = this.p16();
            var tmp_6;
            if (this.z32().j30_1.t32_1) {
              var tmp$ret$15 = toString(currentObject);
              tmp_6 = toString(minify(tmp$ret$15));
            } else {
              tmp_6 = null;
            }
            var inputValue_0 = tmp_6;
            throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path_0, null, inputValue_0), tmp2_0, -1, path_0, inputValue_0, null);
          }
          tmp_3 = new JsonTreeMapDecoder(tmp_5, currentObject, descriptor);
        } else {
          if (this_0.j30_1.f32_1) {
            var tmp_7 = this.z32();
            // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
            // Inline function 'kotlinx.serialization.json.internal.cast' call
            var serialName_1 = descriptor.wq();
            if (!(currentObject instanceof JsonArray)) {
              var tmp2_1 = 'Expected ' + getKClass(JsonArray).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_1;
              // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
              var path_1 = this.p16();
              var tmp_8;
              if (this.z32().j30_1.t32_1) {
                var tmp$ret$23 = toString(currentObject);
                tmp_8 = toString(minify(tmp$ret$23));
              } else {
                tmp_8 = null;
              }
              var inputValue_1 = tmp_8;
              throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, path_1, null, inputValue_1), tmp2_1, -1, path_1, inputValue_1, null);
            }
            tmp_3 = new JsonTreeListDecoder(tmp_7, currentObject);
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp = tmp_3;
      } else {
        var tmp_9 = this.z32();
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
        // Inline function 'kotlinx.serialization.json.internal.cast' call
        var serialName_2 = descriptor.wq();
        if (!(currentObject instanceof JsonObject)) {
          var tmp2_2 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_2;
          // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
          var path_2 = this.p16();
          var tmp_10;
          if (this.z32().j30_1.t32_1) {
            var tmp$ret$30 = toString(currentObject);
            tmp_10 = toString(minify(tmp$ret$30));
          } else {
            tmp_10 = null;
          }
          var inputValue_2 = tmp_10;
          throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_2, path_2, null, inputValue_2), tmp2_2, -1, path_2, inputValue_2, null);
        }
        tmp = new JsonTreeDecoder(tmp_9, currentObject, descriptor, this.y39_1);
      }
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).rs = function (descriptor) {
  };
  protoOf(AbstractJsonTreeDecoder).bs = function () {
    return !(this.b3a() instanceof JsonNull);
  };
  protoOf(AbstractJsonTreeDecoder).d3a = function (tag, enumDescriptor) {
    var tmp = this.z32();
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    var tmp2 = this.c3a(tag);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var serialName = enumDescriptor.wq();
    if (!(tmp2 instanceof JsonPrimitive)) {
      var tmp2_0 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var path = this.a3a(tag);
      var tmp_0;
      if (this.z32().j30_1.t32_1) {
        var tmp$ret$7 = toString(tmp2);
        tmp_0 = toString(minify(tmp$ret$7));
      } else {
        tmp_0 = null;
      }
      var inputValue = tmp_0;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
    }
    return getJsonNameIndexOrThrow(enumDescriptor, tmp, tmp2.j33());
  };
  protoOf(AbstractJsonTreeDecoder).b17 = function (tag, enumDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.d3a(typeof tmp === 'string' ? tmp : THROW_CCE(), enumDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).e3a = function (tag) {
    return !(this.c3a(tag) === JsonNull$getInstance());
  };
  protoOf(AbstractJsonTreeDecoder).r16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.e3a(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).f3a = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.c3a(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'boolean';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.a3a(tag);
        var tmp;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_booleanOrNull(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).s16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.f3a(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).g3a = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.c3a(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'byte';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.a3a(tag);
        var tmp;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-128, 127);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToByte(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).t16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.g3a(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).h3a = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.c3a(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'short';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.a3a(tag);
        var tmp;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-32768, 32767);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToShort(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'short', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'short', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).u16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.h3a(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).i3a = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.c3a(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'int';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.a3a(tag);
        var tmp;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-2147483648, 2147483647);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToInt(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'int', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'int', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).v16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.i3a(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).j3a = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.c3a(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'long';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.a3a(tag);
        var tmp;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = parseLongImpl(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'long', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'long', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).w16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.j3a(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).k3a = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.c3a(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'float';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.a3a(tag);
        var tmp;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_float(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'float', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'float', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.z32().j30_1.m32_1;
    if (specialFp || isFinite(result))
      return result;
    // Inline function 'kotlinx.serialization.json.internal.InvalidFloatingPointDecoded' call
    var tmp2_0 = access$nonFiniteFpMessage$tJsonExceptionsKt(result, tag);
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'";
    var tmp_1;
    if (this.z32().j30_1.t32_1) {
      var tmp$ret$13 = toString(this.b3a());
      tmp_1 = toString(minify(tmp$ret$13));
    } else {
      tmp_1 = null;
    }
    var inputValue_0 = tmp_1;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, null, hint, inputValue_0), tmp2_0, -1, null, inputValue_0, hint);
  };
  protoOf(AbstractJsonTreeDecoder).x16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.k3a(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).l3a = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.c3a(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'double';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.a3a(tag);
        var tmp;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_double(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'double', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'double', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.z32().j30_1.m32_1;
    if (specialFp || isFinite_0(result))
      return result;
    // Inline function 'kotlinx.serialization.json.internal.InvalidFloatingPointDecoded' call
    var tmp2_0 = access$nonFiniteFpMessage$tJsonExceptionsKt(result, tag);
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'";
    var tmp_1;
    if (this.z32().j30_1.t32_1) {
      var tmp$ret$13 = toString(this.b3a());
      tmp_1 = toString(minify(tmp$ret$13));
    } else {
      tmp_1 = null;
    }
    var inputValue_0 = tmp_1;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, null, hint, inputValue_0), tmp2_0, -1, null, inputValue_0, hint);
  };
  protoOf(AbstractJsonTreeDecoder).y16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.l3a(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).m3a = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.c3a(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'char';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.a3a(tag);
        var tmp;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = new Char(single(literal.j33()));
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'char', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0.x1_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'char', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).z16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.m3a(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).n3a = function (tag) {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.c3a(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'string';
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var path = this.a3a(tag);
      var tmp;
      if (this.z32().j30_1.t32_1) {
        var tmp$ret$6 = toString(value);
        tmp = toString(minify(tmp$ret$6));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
    }
    var value_0 = value;
    if (!(value_0 instanceof JsonLiteral)) {
      var tmp2_0 = "Expected string value for a non-null key '" + tag + "', got null literal instead";
      var tmp4 = this.a3a(tag);
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var hint = "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.";
      var tmp_0;
      if (this.z32().j30_1.t32_1) {
        var tmp$ret$10 = toString(this.b3a());
        tmp_0 = toString(minify(tmp$ret$10));
      } else {
        tmp_0 = null;
      }
      var inputValue_0 = tmp_0;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, tmp4, hint, inputValue_0), tmp2_0, -1, tmp4, inputValue_0, hint);
    }
    if (!value_0.m33_1 && !this.z32().j30_1.e32_1) {
      var tmp2_1 = "String literal for value of key '" + tag + "' should be quoted";
      var tmp4_0 = this.a3a(tag);
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var hint_0 = "Use 'isLenient = true' in 'Json {}' builder to accept non-compliant JSON.";
      var tmp_1;
      if (this.z32().j30_1.t32_1) {
        var tmp$ret$14 = toString(this.b3a());
        tmp_1 = toString(minify(tmp$ret$14));
      } else {
        tmp_1 = null;
      }
      var inputValue_1 = tmp_1;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, tmp4_0, hint_0, inputValue_1), tmp2_1, -1, tmp4_0, inputValue_1, hint_0);
    }
    return value_0.o33_1;
  };
  protoOf(AbstractJsonTreeDecoder).a17 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.n3a(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).o3a = function (tag, inlineDescriptor) {
    var tmp;
    if (get_isUnsignedNumber(inlineDescriptor)) {
      var tmp_0 = this.z32();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      var tmp2 = this.c3a(tag);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = inlineDescriptor.wq();
      if (!(tmp2 instanceof JsonPrimitive)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.a3a(tag);
        var tmp_1;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$7 = toString(tmp2);
          tmp_1 = toString(minify(tmp$ret$7));
        } else {
          tmp_1 = null;
        }
        var inputValue = tmp_1;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      var lexer = StringJsonLexer_0(tmp_0, tmp2.j33());
      tmp = new JsonDecoderForUnsignedTypes(lexer, this.z32());
    } else {
      tmp = protoOf(NamedValueDecoder).c17.call(this, tag, inlineDescriptor);
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).c17 = function (tag, inlineDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.o3a(typeof tmp === 'string' ? tmp : THROW_CCE(), inlineDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).ns = function (descriptor) {
    return !(this.n16() == null) ? protoOf(NamedValueDecoder).ns.call(this, descriptor) : (new JsonPrimitiveDecoder(this.z32(), this.n1(), this.y39_1)).ns(descriptor);
  };
  var JsonTreeDecoder$static_init_state;
  function JsonTreeDecoder$static_init() {
    var state = JsonTreeDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeDecoder);
    }
    JsonTreeDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeDecoder$coerceInputValue($this, descriptor, index, element) {
    var tmp0 = $this.z32();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.fr(index);
      var elementDescriptor = descriptor.er(index);
      var tmp;
      if (isOptional && !elementDescriptor.pq()) {
        tmp = element instanceof JsonNull;
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.xq(), SerialKind$ENUM$getInstance())) {
        var tmp_0;
        if (elementDescriptor.pq()) {
          tmp_0 = element instanceof JsonNull;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
        var tmp0_safe_receiver = element instanceof JsonPrimitive ? element : null;
        var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : get_contentOrNull(tmp0_safe_receiver);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.j30_1.h32_1 && elementDescriptor.pq();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function JsonTreeDecoder$throwUnknownKey($this, key) {
    var tmp2 = "Encountered an unknown key '" + key + "'";
    var tmp4 = $this.p16();
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.";
    var tmp;
    if ($this.z32().j30_1.t32_1) {
      var tmp$ret$3 = $this.n1().toString();
      tmp = toString(minify(tmp$ret$3));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, tmp4, hint, inputValue), tmp2, -1, tmp4, inputValue, hint);
  }
  function JsonTreeDecoder(json, value, descriptor, polymorphicDiscriminator, polyDescriptor) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    polyDescriptor = polyDescriptor === VOID ? null : polyDescriptor;
    JsonTreeDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.v3a_1 = value;
    this.w3a_1 = polyDescriptor;
    this.x3a_1 = this.n1().l1().t();
    this.y3a_1 = this.z39_1.h32_1 ? null : new JsonElementMarker(descriptor);
    this.z3a_1 = null;
    this.a3b_1 = null;
  }
  protoOf(JsonTreeDecoder).n1 = function () {
    return this.v3a_1;
  };
  protoOf(JsonTreeDecoder).ht = function (descriptor) {
    var entries = this.x3a_1;
    $l$loop: while (entries.u()) {
      var entry = entries.v();
      var key = entry.m1();
      var index = getJsonNameIndex(descriptor, this.z32(), key);
      if (!(index === -3)) {
        if (this.z39_1.j32_1 && JsonTreeDecoder$coerceInputValue(this, descriptor, index, entry.n1())) {
          continue $l$loop;
        }
        var tmp0_safe_receiver = this.y3a_1;
        if (tmp0_safe_receiver == null)
          null;
        else {
          tmp0_safe_receiver.e36(index);
        }
        this.z3a_1 = key;
        this.a3b_1 = entry.n1();
        return index;
      }
      if (!(key === this.y39_1) && !ignoreUnknownKeys(descriptor, this.z32())) {
        JsonTreeDecoder$throwUnknownKey(this, key);
      }
    }
    var tmp1_safe_receiver = this.y3a_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.f36();
    var markerIndex = tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
    if (!(markerIndex === -1)) {
      this.z3a_1 = descriptor.br(markerIndex);
      this.a3b_1 = null;
    }
    return markerIndex;
  };
  protoOf(JsonTreeDecoder).bs = function () {
    var tmp;
    var tmp0_safe_receiver = this.y3a_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.d36_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = protoOf(AbstractJsonTreeDecoder).bs.call(this);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(JsonTreeDecoder).j16 = function (descriptor, index) {
    var tmp0_elvis_lhs = this.z3a_1;
    return tmp0_elvis_lhs == null ? descriptor.br(index) : tmp0_elvis_lhs;
  };
  protoOf(JsonTreeDecoder).c3a = function (tag) {
    var tmp0_elvis_lhs = this.a3b_1;
    return tmp0_elvis_lhs == null ? getValue(this.n1(), tag) : tmp0_elvis_lhs;
  };
  protoOf(JsonTreeDecoder).qs = function (descriptor) {
    if (descriptor === this.w3a_1) {
      var tmp = this.z32();
      var tmp2 = this.b3a();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = this.w3a_1.wq();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.p16();
        var tmp_0;
        if (this.z32().j30_1.t32_1) {
          var tmp$ret$6 = toString(tmp2);
          tmp_0 = toString(minify(tmp$ret$6));
        } else {
          tmp_0 = null;
        }
        var inputValue = tmp_0;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      return new JsonTreeDecoder(tmp, tmp2, descriptor, this.y39_1, this.w3a_1);
    }
    return protoOf(AbstractJsonTreeDecoder).qs.call(this, descriptor);
  };
  var JsonTreeListDecoder$static_init_state;
  function JsonTreeListDecoder$static_init() {
    var state = JsonTreeListDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeListDecoder);
    }
    JsonTreeListDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeListDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeListDecoder(json, value) {
    JsonTreeListDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value);
    this.h3b_1 = value;
    this.i3b_1 = this.h3b_1.e1();
    this.j3b_1 = -1;
  }
  protoOf(JsonTreeListDecoder).n1 = function () {
    return this.h3b_1;
  };
  protoOf(JsonTreeListDecoder).j16 = function (descriptor, index) {
    return index.toString();
  };
  protoOf(JsonTreeListDecoder).c3a = function (tag) {
    return this.h3b_1.d1(toInt(tag));
  };
  protoOf(JsonTreeListDecoder).ht = function (descriptor) {
    while (this.j3b_1 < (this.i3b_1 - 1 | 0)) {
      this.j3b_1 = this.j3b_1 + 1 | 0;
      return this.j3b_1;
    }
    return -1;
  };
  var JsonPrimitiveDecoder$static_init_state;
  function JsonPrimitiveDecoder$static_init() {
    var state = JsonPrimitiveDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonPrimitiveDecoder);
    }
    JsonPrimitiveDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonPrimitiveDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonPrimitiveDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    JsonPrimitiveDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.q3b_1 = value;
    this.d17('primitive');
  }
  protoOf(JsonPrimitiveDecoder).n1 = function () {
    return this.q3b_1;
  };
  protoOf(JsonPrimitiveDecoder).ht = function (descriptor) {
    return 0;
  };
  protoOf(JsonPrimitiveDecoder).c3a = function (tag) {
    // Inline function 'kotlin.require' call
    if (!(tag === 'primitive')) {
      var message = "This input can only handle primitives with 'primitive' tag";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.q3b_1;
  };
  var JsonTreeMapDecoder$static_init_state;
  function JsonTreeMapDecoder$static_init() {
    var state = JsonTreeMapDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeMapDecoder);
    }
    JsonTreeMapDecoder$static_init_state = 0;
    try {
      JsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeMapDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeMapDecoder(json, value, descriptor) {
    JsonTreeMapDecoder$static_init();
    JsonTreeDecoder.call(this, json, value, descriptor);
    this.d3c_1 = toList(value.u2());
    this.e3c_1 = imul(this.d3c_1.e1(), 2);
    this.f3c_1 = -1;
  }
  protoOf(JsonTreeMapDecoder).j16 = function (descriptor, index) {
    var i = index / 2 | 0;
    return this.d3c_1.d1(i);
  };
  protoOf(JsonTreeMapDecoder).ht = function (descriptor) {
    while (this.f3c_1 < (this.e3c_1 - 1 | 0)) {
      this.f3c_1 = this.f3c_1 + 1 | 0;
      return this.f3c_1;
    }
    return -1;
  };
  protoOf(JsonTreeMapDecoder).c3a = function (tag) {
    return (this.f3c_1 % 2 | 0) === 0 ? JsonPrimitive_0(tag) : getValue(this.n1(), tag);
  };
  protoOf(JsonTreeMapDecoder).rs = function (descriptor) {
  };
  function writeJson(json, value, serializer) {
    var result = {_v: null};
    var encoder = new JsonTreeEncoder(json, writeJson$lambda(result));
    encoder.iu(serializer, value);
    var tmp;
    if (result._v == null) {
      throwUninitializedPropertyAccessException('result');
    } else {
      tmp = result._v;
    }
    return tmp;
  }
  function JsonTreeEncoder(json, nodeConsumer) {
    AbstractJsonTreeEncoder.call(this, json, nodeConsumer);
    // Inline function 'kotlin.collections.linkedMapOf' call
    this.s3c_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
  }
  protoOf(JsonTreeEncoder).t3c = function (key, element) {
    // Inline function 'kotlin.collections.set' call
    this.s3c_1.a3(key, element);
  };
  protoOf(JsonTreeEncoder).ju = function (descriptor, index, serializer, value) {
    if (!(value == null) || this.j3c_1.h32_1) {
      protoOf(AbstractJsonTreeEncoder).ju.call(this, descriptor, index, serializer, value);
    }
  };
  protoOf(JsonTreeEncoder).u3c = function () {
    return new JsonObject(this.s3c_1);
  };
  function AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder($this, tag) {
    return new AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1($this, tag);
  }
  function AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder($this, tag, inlineDescriptor) {
    return new AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder$1($this, tag, inlineDescriptor);
  }
  function AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1(this$0, $tag) {
    this.j3d_1 = this$0;
    this.k3d_1 = $tag;
    AbstractEncoder.call(this);
    this.i3d_1 = this$0.h3c_1.ft();
  }
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).ft = function () {
    return this.i3d_1;
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).l3d = function (s) {
    return this.j3d_1.t3c(this.k3d_1, new JsonLiteral(s, false));
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).pt = function (value) {
    // Inline function 'kotlin.toUInt' call
    var tmp$ret$0 = UInt$__init__impl__unqkj9(value);
    return this.l3d(UInt$toString_impl_7thbfb(tmp$ret$0));
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).qt = function (value) {
    // Inline function 'kotlin.toULong' call
    var tmp$ret$0 = ULong$__init__impl__fjierw(value);
    return this.l3d(ULong$toString_impl_7aquc2(tmp$ret$0));
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).nt = function (value) {
    // Inline function 'kotlin.toUByte' call
    var tmp$ret$0 = UByte$__init__impl__jlrdug(value);
    return this.l3d(UByte$toString_impl_38hv9i(tmp$ret$0));
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder$1).ot = function (value) {
    // Inline function 'kotlin.toUShort' call
    var tmp$ret$0 = UShort$__init__impl__7pn4oy(value);
    return this.l3d(UShort$toString_impl_f4m4f0(tmp$ret$0));
  };
  function AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder$1(this$0, $tag, $inlineDescriptor) {
    this.m3d_1 = this$0;
    this.n3d_1 = $tag;
    this.o3d_1 = $inlineDescriptor;
    AbstractEncoder.call(this);
  }
  protoOf(AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder$1).ft = function () {
    return this.m3d_1.h3c_1.ft();
  };
  protoOf(AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder$1).ut = function (value) {
    return this.m3d_1.t3c(this.n3d_1, new JsonLiteral(value, false, this.o3d_1));
  };
  function AbstractJsonTreeEncoder$AbstractJsonTreeEncoder$beginStructure$lambda(this$0) {
    return function (node) {
      this$0.t3c(this$0.w17(), node);
      return Unit$instance;
    };
  }
  function AbstractJsonTreeEncoder(json, nodeConsumer) {
    NamedValueEncoder.call(this);
    this.h3c_1 = json;
    this.i3c_1 = nodeConsumer;
    this.j3c_1 = this.h3c_1.j30_1;
    this.k3c_1 = null;
    this.l3c_1 = null;
  }
  protoOf(AbstractJsonTreeEncoder).z32 = function () {
    return this.h3c_1;
  };
  protoOf(AbstractJsonTreeEncoder).ft = function () {
    return this.h3c_1.ft();
  };
  protoOf(AbstractJsonTreeEncoder).j16 = function (descriptor, index) {
    return getJsonElementName(descriptor, this.h3c_1, index);
  };
  protoOf(AbstractJsonTreeEncoder).m34 = function (element) {
    var tmp;
    if (!(this.k3c_1 == null)) {
      tmp = !(element instanceof JsonObject);
    } else {
      tmp = false;
    }
    if (tmp) {
      throwJsonElementPolymorphicException(this.l3c_1, element);
    }
    this.iu(JsonElementSerializer$getInstance(), element);
  };
  protoOf(AbstractJsonTreeEncoder).nu = function (descriptor, index) {
    return this.j3c_1.c32_1;
  };
  protoOf(AbstractJsonTreeEncoder).o16 = function (parentName, childName) {
    return childName;
  };
  protoOf(AbstractJsonTreeEncoder).lu = function () {
  };
  protoOf(AbstractJsonTreeEncoder).lt = function () {
    var tmp0_elvis_lhs = this.n16();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return this.i3c_1(JsonNull$getInstance());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var tag = tmp;
    this.v3c(tag);
  };
  protoOf(AbstractJsonTreeEncoder).v3c = function (tag) {
    return this.t3c(tag, JsonNull$getInstance());
  };
  protoOf(AbstractJsonTreeEncoder).j17 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.v3c(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeEncoder).w3c = function (tag, value) {
    return this.t3c(tag, JsonPrimitive_1(value));
  };
  protoOf(AbstractJsonTreeEncoder).k17 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.w3c(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).x3c = function (tag, value) {
    return this.t3c(tag, JsonPrimitive_1(value));
  };
  protoOf(AbstractJsonTreeEncoder).l17 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.x3c(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).y3c = function (tag, value) {
    return this.t3c(tag, JsonPrimitive_1(value));
  };
  protoOf(AbstractJsonTreeEncoder).m17 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.y3c(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).z3c = function (tag, value) {
    return this.t3c(tag, JsonPrimitive_1(value));
  };
  protoOf(AbstractJsonTreeEncoder).n17 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.z3c(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).a3d = function (tag, value) {
    this.t3c(tag, JsonPrimitive_1(value));
    if (!this.j3c_1.m32_1 && !isFinite(value)) {
      throw InvalidFloatingPointEncoded(value, tag);
    }
  };
  protoOf(AbstractJsonTreeEncoder).o17 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.a3d(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).iu = function (serializer, value) {
    if (!(this.n16() == null) || !get_requiresTopLevelTag(carrierDescriptor(serializer.op(), this.ft()))) {
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically' call
        if (this.z32().j30_1.k32_1) {
          serializer.pp(this, value);
          break $l$block;
        }
        var isPolymorphicSerializer = serializer instanceof AbstractPolymorphicSerializer;
        var tmp;
        if (isPolymorphicSerializer) {
          tmp = !this.z32().j30_1.s32_1.equals(ClassDiscriminatorMode$NONE$getInstance());
        } else {
          switch (this.z32().j30_1.s32_1.a1_1) {
            case 0:
            case 2:
              var tmp_0 = false;
              break;
            case 1:
              // Inline function 'kotlin.let' call

              var it = serializer.op().xq();
              tmp_0 = equals(it, StructureKind$CLASS$getInstance()) || equals(it, StructureKind$OBJECT$getInstance());
              break;
            default:
              noWhenBranchMatchedException();
              break;
          }
          tmp = tmp_0;
        }
        var needDiscriminator = tmp;
        var baseClassDiscriminator = needDiscriminator ? classDiscriminator(serializer.op(), this.z32()) : null;
        var tmp_1;
        if (isPolymorphicSerializer) {
          var casted = serializer instanceof AbstractPolymorphicSerializer ? serializer : THROW_CCE();
          $l$block_0: {
            // Inline function 'kotlin.requireNotNull' call
            if (value == null) {
              var message = 'Value for serializer ' + toString(serializer.op()) + ' should always be non-null. Please report issue to the kotlinx.serialization tracker.';
              throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
            } else {
              break $l$block_0;
            }
          }
          var actual = findPolymorphicSerializer_0(casted, this, value);
          tmp_1 = isInterface(actual, SerializationStrategy) ? actual : THROW_CCE();
        } else {
          tmp_1 = serializer;
        }
        var actualSerializer = tmp_1;
        if (!(baseClassDiscriminator == null)) {
          access$checkEncodingConflicts$tPolymorphicKt(this.z32(), serializer, actualSerializer, baseClassDiscriminator);
          checkKind(actualSerializer.op().xq());
          var serialName = actualSerializer.op().wq();
          this.k3c_1 = baseClassDiscriminator;
          this.l3c_1 = serialName;
        }
        actualSerializer.pp(this, value);
      }
    } else {
      // Inline function 'kotlin.run' call
      (new JsonPrimitiveEncoder(this.h3c_1, this.i3c_1)).iu(serializer, value);
    }
  };
  protoOf(AbstractJsonTreeEncoder).b3d = function (tag, value) {
    this.t3c(tag, JsonPrimitive_1(value));
    if (!this.j3c_1.m32_1 && !isFinite_0(value)) {
      throw InvalidFloatingPointEncoded(value, tag);
    }
  };
  protoOf(AbstractJsonTreeEncoder).p17 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.b3d(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).c3d = function (tag, value) {
    return this.t3c(tag, JsonPrimitive_2(value));
  };
  protoOf(AbstractJsonTreeEncoder).q17 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.c3d(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).d3d = function (tag, value) {
    return this.t3c(tag, JsonPrimitive_0(toString_1(value)));
  };
  protoOf(AbstractJsonTreeEncoder).r17 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.d3d(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).e3d = function (tag, value) {
    return this.t3c(tag, JsonPrimitive_0(value));
  };
  protoOf(AbstractJsonTreeEncoder).s17 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.e3d(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).f3d = function (tag, enumDescriptor, ordinal) {
    return this.t3c(tag, JsonPrimitive_0(enumDescriptor.br(ordinal)));
  };
  protoOf(AbstractJsonTreeEncoder).t17 = function (tag, enumDescriptor, ordinal) {
    var tmp = ensureNotNull(tag);
    return this.f3d(typeof tmp === 'string' ? tmp : THROW_CCE(), enumDescriptor, ordinal);
  };
  protoOf(AbstractJsonTreeEncoder).g3d = function (tag, value) {
    this.t3c(tag, JsonPrimitive_0(toString(value)));
  };
  protoOf(AbstractJsonTreeEncoder).h17 = function (tag, value) {
    var tmp = ensureNotNull(tag);
    return this.g3d(typeof tmp === 'string' ? tmp : THROW_CCE(), value);
  };
  protoOf(AbstractJsonTreeEncoder).h3d = function (tag, inlineDescriptor) {
    return get_isUnsignedNumber(inlineDescriptor) ? AbstractJsonTreeEncoder$inlineUnsignedNumberEncoder(this, tag) : get_isUnquotedLiteral(inlineDescriptor) ? AbstractJsonTreeEncoder$inlineUnquotedLiteralEncoder(this, tag, inlineDescriptor) : protoOf(NamedValueEncoder).u17.call(this, tag, inlineDescriptor);
  };
  protoOf(AbstractJsonTreeEncoder).u17 = function (tag, inlineDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.h3d(typeof tmp === 'string' ? tmp : THROW_CCE(), inlineDescriptor);
  };
  protoOf(AbstractJsonTreeEncoder).wt = function (descriptor) {
    var tmp;
    if (!(this.n16() == null)) {
      if (!(this.k3c_1 == null))
        this.l3c_1 = descriptor.wq();
      tmp = protoOf(NamedValueEncoder).wt.call(this, descriptor);
    } else {
      tmp = (new JsonPrimitiveEncoder(this.h3c_1, this.i3c_1)).wt(descriptor);
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeEncoder).qs = function (descriptor) {
    var tmp;
    if (this.n16() == null) {
      tmp = this.i3c_1;
    } else {
      tmp = AbstractJsonTreeEncoder$AbstractJsonTreeEncoder$beginStructure$lambda(this);
    }
    var consumer = tmp;
    var tmp0_subject = descriptor.xq();
    var tmp_0;
    var tmp_1;
    if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
      tmp_1 = true;
    } else {
      tmp_1 = tmp0_subject instanceof PolymorphicKind;
    }
    if (tmp_1) {
      tmp_0 = new JsonTreeListEncoder(this.h3c_1, consumer);
    } else {
      if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var this_0 = this.h3c_1;
        var keyDescriptor = carrierDescriptor(descriptor.er(0), this_0.ft());
        var keyKind = keyDescriptor.xq();
        var tmp_2;
        var tmp_3;
        if (keyKind instanceof PrimitiveKind) {
          tmp_3 = true;
        } else {
          tmp_3 = equals(keyKind, SerialKind$ENUM$getInstance());
        }
        if (tmp_3) {
          tmp_2 = new JsonTreeMapEncoder(this.h3c_1, consumer);
        } else {
          if (this_0.j30_1.f32_1) {
            tmp_2 = new JsonTreeListEncoder(this.h3c_1, consumer);
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp_0 = tmp_2;
      } else {
        tmp_0 = new JsonTreeEncoder(this.h3c_1, consumer);
      }
    }
    var encoder = tmp_0;
    var discriminator = this.k3c_1;
    if (!(discriminator == null)) {
      if (encoder instanceof JsonTreeMapEncoder) {
        encoder.t3c('key', JsonPrimitive_0(discriminator));
        var tmp1_elvis_lhs = this.l3c_1;
        encoder.t3c('value', JsonPrimitive_0(tmp1_elvis_lhs == null ? descriptor.wq() : tmp1_elvis_lhs));
      } else {
        var tmp2_elvis_lhs = this.l3c_1;
        encoder.t3c(discriminator, JsonPrimitive_0(tmp2_elvis_lhs == null ? descriptor.wq() : tmp2_elvis_lhs));
      }
      this.k3c_1 = null;
      this.l3c_1 = null;
    }
    return encoder;
  };
  protoOf(AbstractJsonTreeEncoder).v17 = function (descriptor) {
    this.i3c_1(this.u3c());
  };
  function get_requiresTopLevelTag(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.xq() instanceof PrimitiveKind) {
      tmp = true;
    } else {
      tmp = _this__u8e3s4.xq() === SerialKind$ENUM$getInstance();
    }
    return tmp;
  }
  function JsonPrimitiveEncoder(json, nodeConsumer) {
    AbstractJsonTreeEncoder.call(this, json, nodeConsumer);
    this.e3e_1 = null;
    this.d17('primitive');
  }
  protoOf(JsonPrimitiveEncoder).t3c = function (key, element) {
    // Inline function 'kotlin.require' call
    if (!(key === 'primitive')) {
      var message = "This output can only consume primitives with 'primitive' tag";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(this.e3e_1 == null)) {
      var message_0 = 'Primitive element was already recorded. Does call to .encodeXxx happen more than once?';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    this.e3e_1 = element;
    this.i3c_1(element);
  };
  protoOf(JsonPrimitiveEncoder).u3c = function () {
    var tmp0 = this.e3e_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0 == null) {
        var message = 'Primitive element has not been recorded. Is call to .encodeXxx is missing in serializer?';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    return tmp$ret$0;
  };
  function JsonTreeListEncoder(json, nodeConsumer) {
    AbstractJsonTreeEncoder.call(this, json, nodeConsumer);
    // Inline function 'kotlin.collections.arrayListOf' call
    this.l3e_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(JsonTreeListEncoder).j16 = function (descriptor, index) {
    return index.toString();
  };
  protoOf(JsonTreeListEncoder).t3c = function (key, element) {
    var idx = toInt(key);
    this.l3e_1.y2(idx, element);
  };
  protoOf(JsonTreeListEncoder).u3c = function () {
    return new JsonArray(this.l3e_1);
  };
  function JsonTreeMapEncoder$_get_tag__if4llz($this) {
    var tmp = $this.w3d_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('tag');
    }
  }
  function JsonTreeMapEncoder(json, nodeConsumer) {
    JsonTreeEncoder.call(this, json, nodeConsumer);
    this.x3d_1 = true;
  }
  protoOf(JsonTreeMapEncoder).t3c = function (key, element) {
    if (this.x3d_1) {
      var tmp;
      if (element instanceof JsonPrimitive) {
        tmp = element.j33();
      } else {
        if (element instanceof JsonObject) {
          throw InvalidKeyKindException(JsonObjectSerializer$getInstance().y33_1);
        } else {
          if (element instanceof JsonArray) {
            throw InvalidKeyKindException(JsonArraySerializer$getInstance().z33_1);
          } else {
            noWhenBranchMatchedException();
          }
        }
      }
      this.w3d_1 = tmp;
      this.x3d_1 = false;
    } else {
      var tmp0 = this.s3c_1;
      // Inline function 'kotlin.collections.set' call
      var key_0 = JsonTreeMapEncoder$_get_tag__if4llz(this);
      tmp0.a3(key_0, element);
      this.x3d_1 = true;
    }
  };
  protoOf(JsonTreeMapEncoder).u3c = function () {
    return new JsonObject(this.s3c_1);
  };
  function writeJson$lambda($result) {
    return function (it) {
      $result._v = it;
      return Unit$instance;
    };
  }
  function AbstractJsonLexer$appendEscape($this, lastPosition, current) {
    $this.m3e(lastPosition, current);
    return AbstractJsonLexer$appendEsc($this, current + 1 | 0);
  }
  function AbstractJsonLexer$decodedString($this, lastPosition, currentPosition) {
    $this.m3e(lastPosition, currentPosition);
    var result = $this.f31_1.toString();
    $this.f31_1.qc(0);
    return result;
  }
  function AbstractJsonLexer$takePeeked($this) {
    // Inline function 'kotlin.also' call
    var this_0 = ensureNotNull($this.e31_1);
    $this.e31_1 = null;
    return this_0;
  }
  function AbstractJsonLexer$wasUnquotedString($this) {
    return !(charSequenceGet($this.n3e(), $this.c31_1 - 1 | 0) === Char$__init__impl__fq95zl(34));
  }
  function AbstractJsonLexer$appendEsc($this, startPosition) {
    var currentPosition = startPosition;
    currentPosition = $this.o3e(currentPosition);
    if (currentPosition === -1) {
      $this.h36('Expected escape sequence to continue, got EOF');
    }
    var tmp = $this.n3e();
    var _unary__edvuaz = currentPosition;
    currentPosition = _unary__edvuaz + 1 | 0;
    var currentChar = charSequenceGet(tmp, _unary__edvuaz);
    if (currentChar === Char$__init__impl__fq95zl(117)) {
      return AbstractJsonLexer$appendHex($this, $this.n3e(), currentPosition);
    }
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(currentChar);
    var c = escapeToChar(tmp$ret$0);
    if (c === Char$__init__impl__fq95zl(0)) {
      $this.h36("Invalid escaped char '" + toString_1(currentChar) + "'");
    }
    $this.f31_1.s(c);
    return currentPosition;
  }
  function AbstractJsonLexer$appendHex($this, source, startPos) {
    if ((startPos + 4 | 0) >= charSequenceLength(source)) {
      $this.c31_1 = startPos;
      $this.p3e();
      if (($this.c31_1 + 4 | 0) >= charSequenceLength(source)) {
        $this.h36('Unexpected EOF during unicode escape');
      }
      return AbstractJsonLexer$appendHex($this, source, $this.c31_1);
    }
    $this.f31_1.s(numberToChar((((AbstractJsonLexer$fromHexChar($this, source, startPos) << 12) + (AbstractJsonLexer$fromHexChar($this, source, startPos + 1 | 0) << 8) | 0) + (AbstractJsonLexer$fromHexChar($this, source, startPos + 2 | 0) << 4) | 0) + AbstractJsonLexer$fromHexChar($this, source, startPos + 3 | 0) | 0));
    return startPos + 4 | 0;
  }
  function AbstractJsonLexer$fromHexChar($this, source, currentPosition) {
    var character = charSequenceGet(source, currentPosition);
    var tmp;
    if (Char$__init__impl__fq95zl(48) <= character ? character <= Char$__init__impl__fq95zl(57) : false) {
      // Inline function 'kotlin.code' call
      var tmp_0 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_0 = Char$__init__impl__fq95zl(48);
      tmp = tmp_0 - Char$toInt_impl_972ymf(this_0) | 0;
    } else if (Char$__init__impl__fq95zl(97) <= character ? character <= Char$__init__impl__fq95zl(102) : false) {
      // Inline function 'kotlin.code' call
      var tmp_1 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(97);
      tmp = (tmp_1 - Char$toInt_impl_972ymf(this_1) | 0) + 10 | 0;
    } else if (Char$__init__impl__fq95zl(65) <= character ? character <= Char$__init__impl__fq95zl(70) : false) {
      // Inline function 'kotlin.code' call
      var tmp_2 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(65);
      tmp = (tmp_2 - Char$toInt_impl_972ymf(this_2) | 0) + 10 | 0;
    } else {
      $this.h36("Invalid toHexChar char '" + toString_1(character) + "' in unicode escape");
    }
    return tmp;
  }
  function consumeBoolean2($this, start) {
    var current = $this.o3e(start);
    if (current >= charSequenceLength($this.n3e()) || current === -1) {
      $this.h36('EOF');
    }
    var tmp = $this.n3e();
    var _unary__edvuaz = current;
    current = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlin.code' call
    var this_0 = charSequenceGet(tmp, _unary__edvuaz);
    var tmp0_subject = Char$toInt_impl_972ymf(this_0) | 32;
    var tmp_0;
    // Inline function 'kotlin.code' call
    var this_1 = Char$__init__impl__fq95zl(116);
    if (tmp0_subject === Char$toInt_impl_972ymf(this_1)) {
      AbstractJsonLexer$consumeBooleanLiteral($this, 'rue', current);
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(102);
      if (tmp0_subject === Char$toInt_impl_972ymf(this_2)) {
        AbstractJsonLexer$consumeBooleanLiteral($this, 'alse', current);
        tmp_0 = false;
      } else {
        $this.h36("Expected valid boolean literal prefix, but had '" + $this.r37() + "'");
      }
    }
    return tmp_0;
  }
  function AbstractJsonLexer$consumeBooleanLiteral($this, literalSuffix, current) {
    if ((charSequenceLength($this.n3e()) - current | 0) < literalSuffix.length) {
      $this.h36('Unexpected end of boolean literal');
    }
    var inductionVariable = 0;
    var last = charSequenceLength(literalSuffix) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var expected = charCodeAt(literalSuffix, i);
        var actual = charSequenceGet($this.n3e(), current + i | 0);
        // Inline function 'kotlin.code' call
        // Inline function 'kotlin.code' call
        if (!(Char$toInt_impl_972ymf(expected) === (Char$toInt_impl_972ymf(actual) | 32))) {
          $this.h36("Expected valid boolean literal prefix, but had '" + $this.r37() + "'");
        }
      }
       while (inductionVariable <= last);
    $this.c31_1 = current + literalSuffix.length | 0;
  }
  function AbstractJsonLexer$consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive) {
    switch (isExponentPositive) {
      case false:
        // Inline function 'kotlin.math.pow' call

        var x = -toNumber(exponentAccumulator);
        var tmp = Math.pow(10.0, x);
        break;
      case true:
        // Inline function 'kotlin.math.pow' call

        var x_0 = toNumber(exponentAccumulator);
        tmp = Math.pow(10.0, x_0);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function AbstractJsonLexer(configuration) {
    this.b31_1 = configuration;
    this.c31_1 = 0;
    this.d31_1 = new JsonPath(this.b31_1);
    this.e31_1 = null;
    this.f31_1 = StringBuilder$StringBuilder_init_$Create$_0();
  }
  protoOf(AbstractJsonLexer).p3e = function () {
  };
  protoOf(AbstractJsonLexer).h39 = function () {
    var current = this.q3e();
    var source = this.n3e();
    if (current >= charSequenceLength(source) || current === -1)
      return false;
    if (charSequenceGet(source, current) === Char$__init__impl__fq95zl(44)) {
      this.c31_1 = this.c31_1 + 1 | 0;
      return true;
    }
    return false;
  };
  protoOf(AbstractJsonLexer).r3e = function (c) {
    return c === Char$__init__impl__fq95zl(125) || c === Char$__init__impl__fq95zl(93) || (c === Char$__init__impl__fq95zl(58) || c === Char$__init__impl__fq95zl(44)) ? false : true;
  };
  protoOf(AbstractJsonLexer).g31 = function () {
    var nextToken = this.t37();
    if (!(nextToken === 10)) {
      this.h36('Expected EOF after parsing, but had ' + toString_1(charSequenceGet(this.n3e(), this.c31_1 - 1 | 0)) + ' instead');
    }
  };
  protoOf(AbstractJsonLexer).n37 = function (expected) {
    var token = this.t37();
    if (!(token === expected)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected_0 = tokenDescription(expected);
      var position = true && this.c31_1 > 0 ? this.c31_1 - 1 | 0 : this.c31_1;
      var s = this.c31_1 === charSequenceLength(this.n3e()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.n3e(), position));
      var tmp$ret$1 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
      this.h36(tmp$ret$1, position);
    }
    return token;
  };
  protoOf(AbstractJsonLexer).s3e = function (expected) {
    if (this.c31_1 > 0 && expected === Char$__init__impl__fq95zl(34)) {
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.withPositionRollback' call
        var snapshot = this.c31_1;
        try {
          this.c31_1 = this.c31_1 - 1 | 0;
          tmp$ret$0 = this.r37();
          break $l$block;
        }finally {
          this.c31_1 = snapshot;
        }
      }
      var inputLiteral = tmp$ret$0;
      if (inputLiteral === 'null') {
        this.g36("Expected string literal but 'null' literal was found", this.c31_1 - 1 | 0, "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.");
      }
    }
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
    var expectedToken = charToTokenClass(expected);
    var expected_0 = tokenDescription(expectedToken);
    var position = true && this.c31_1 > 0 ? this.c31_1 - 1 | 0 : this.c31_1;
    var s = this.c31_1 === charSequenceLength(this.n3e()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.n3e(), position));
    var tmp$ret$3 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
    this.h36(tmp$ret$3, position);
  };
  protoOf(AbstractJsonLexer).o37 = function () {
    var source = this.n3e();
    var cpos = this.c31_1;
    $l$loop_0: while (true) {
      cpos = this.o3e(cpos);
      if (cpos === -1)
        break $l$loop_0;
      var ch = charSequenceGet(source, cpos);
      if (ch === Char$__init__impl__fq95zl(32) || ch === Char$__init__impl__fq95zl(10) || ch === Char$__init__impl__fq95zl(13) || ch === Char$__init__impl__fq95zl(9)) {
        cpos = cpos + 1 | 0;
        continue $l$loop_0;
      }
      this.c31_1 = cpos;
      return charToTokenClass(ch);
    }
    this.c31_1 = cpos;
    return 10;
  };
  protoOf(AbstractJsonLexer).i39 = function (doConsume) {
    var current = this.q3e();
    current = this.o3e(current);
    var len = charSequenceLength(this.n3e()) - current | 0;
    if (len < 4 || current === -1)
      return false;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(charCodeAt('null', i) === charSequenceGet(this.n3e(), current + i | 0)))
          return false;
      }
       while (inductionVariable <= 3);
    if (len > 4 && charToTokenClass(charSequenceGet(this.n3e(), current + 4 | 0)) === 0)
      return false;
    if (doConsume) {
      this.c31_1 = current + 4 | 0;
    }
    return true;
  };
  protoOf(AbstractJsonLexer).p39 = function (doConsume, $super) {
    doConsume = doConsume === VOID ? true : doConsume;
    return $super === VOID ? this.i39(doConsume) : $super.i39.call(this, doConsume);
  };
  protoOf(AbstractJsonLexer).j39 = function (isLenient) {
    var token = this.o37();
    var tmp;
    if (isLenient) {
      if (!(token === 1) && !(token === 0))
        return null;
      tmp = this.r37();
    } else {
      if (!(token === 1))
        return null;
      tmp = this.q37();
    }
    var string = tmp;
    this.e31_1 = string;
    return string;
  };
  protoOf(AbstractJsonLexer).t3e = function () {
    this.e31_1 = null;
  };
  protoOf(AbstractJsonLexer).p1a = function (startPos, endPos) {
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.n3e();
    return toString(charSequenceSubSequence(this_0, startPos, endPos));
  };
  protoOf(AbstractJsonLexer).q37 = function () {
    if (!(this.e31_1 == null)) {
      return AbstractJsonLexer$takePeeked(this);
    }
    return this.m39();
  };
  protoOf(AbstractJsonLexer).consumeString2 = function (source, startPosition, current) {
    var currentPosition = current;
    var lastPosition = startPosition;
    var char = charSequenceGet(source, currentPosition);
    var usedAppend = false;
    while (!(char === Char$__init__impl__fq95zl(34))) {
      if (char === Char$__init__impl__fq95zl(92)) {
        usedAppend = true;
        currentPosition = this.o3e(AbstractJsonLexer$appendEscape(this, lastPosition, currentPosition));
        if (currentPosition === -1) {
          this.h36('Unexpected EOF', currentPosition);
        }
        lastPosition = currentPosition;
      } else {
        currentPosition = currentPosition + 1 | 0;
        if (currentPosition >= charSequenceLength(source)) {
          usedAppend = true;
          this.m3e(lastPosition, currentPosition);
          currentPosition = this.o3e(currentPosition);
          if (currentPosition === -1) {
            this.h36('Unexpected EOF', currentPosition);
          }
          lastPosition = currentPosition;
        }
      }
      char = charSequenceGet(source, currentPosition);
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.p1a(lastPosition, currentPosition);
    } else {
      tmp = AbstractJsonLexer$decodedString(this, lastPosition, currentPosition);
    }
    var string = tmp;
    this.c31_1 = currentPosition + 1 | 0;
    return string;
  };
  protoOf(AbstractJsonLexer).n39 = function () {
    var result = this.r37();
    if (result === 'null' && AbstractJsonLexer$wasUnquotedString(this)) {
      this.h36("Unexpected 'null' value instead of string literal");
    }
    return result;
  };
  protoOf(AbstractJsonLexer).r37 = function () {
    if (!(this.e31_1 == null)) {
      return AbstractJsonLexer$takePeeked(this);
    }
    var current = this.q3e();
    if (current >= charSequenceLength(this.n3e()) || current === -1) {
      this.h36('EOF', current);
    }
    var token = charToTokenClass(charSequenceGet(this.n3e(), current));
    if (token === 1) {
      return this.q37();
    }
    if (!(token === 0)) {
      this.h36('Expected beginning of the string, but got ' + toString_1(charSequenceGet(this.n3e(), current)));
    }
    var usedAppend = false;
    while (charToTokenClass(charSequenceGet(this.n3e(), current)) === 0) {
      current = current + 1 | 0;
      if (current >= charSequenceLength(this.n3e())) {
        usedAppend = true;
        this.m3e(this.c31_1, current);
        var eof = this.o3e(current);
        if (eof === -1) {
          this.c31_1 = current;
          return AbstractJsonLexer$decodedString(this, 0, 0);
        } else {
          current = eof;
        }
      }
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.p1a(this.c31_1, current);
    } else {
      tmp = AbstractJsonLexer$decodedString(this, this.c31_1, current);
    }
    var result = tmp;
    this.c31_1 = current;
    return result;
  };
  protoOf(AbstractJsonLexer).m3e = function (fromIndex, toIndex) {
    this.f31_1.kc(this.n3e(), fromIndex, toIndex);
  };
  protoOf(AbstractJsonLexer).l39 = function (allowLenientStrings) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tokenStack = ArrayList$ArrayList_init_$Create$();
    var lastToken = this.o37();
    if (!(lastToken === 8) && !(lastToken === 6)) {
      this.r37();
      return Unit$instance;
    }
    $l$loop: while (true) {
      lastToken = this.o37();
      if (lastToken === 1) {
        if (allowLenientStrings)
          this.r37();
        else
          this.m39();
        continue $l$loop;
      }
      var tmp0_subject = lastToken;
      if (tmp0_subject === 8 || tmp0_subject === 6) {
        tokenStack.c1(lastToken);
      } else if (tmp0_subject === 9) {
        if (!(last(tokenStack) === 8)) {
          this.h36('found ] instead of }');
        }
        removeLast(tokenStack);
      } else if (tmp0_subject === 7) {
        if (!(last(tokenStack) === 6)) {
          this.h36('found } instead of ]');
        }
        removeLast(tokenStack);
      } else if (tmp0_subject === 10) {
        this.h36('Unexpected end of input due to malformed JSON during ignoring unknown keys');
      }
      this.t37();
      if (tokenStack.e1() === 0)
        return Unit$instance;
    }
  };
  protoOf(AbstractJsonLexer).toString = function () {
    return "JsonReader(source='" + toString(this.n3e()) + "', currentPosition=" + this.c31_1 + ')';
  };
  protoOf(AbstractJsonLexer).k39 = function (key) {
    var processed = this.p1a(0, this.c31_1);
    var lastIndexOf_0 = lastIndexOf(processed, key);
    this.g36("Encountered an unknown key '" + key + "'", lastIndexOf_0, "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.");
  };
  protoOf(AbstractJsonLexer).g36 = function (message, position, hint) {
    throw decodingExceptionOf_0(this, message, position, this.d31_1.w36(), hint, this.n3e());
  };
  protoOf(AbstractJsonLexer).h36 = function (message, position, hint, $super) {
    position = position === VOID ? this.c31_1 : position;
    hint = hint === VOID ? null : hint;
    return $super === VOID ? this.g36(message, position, hint) : $super.g36.call(this, message, position, hint);
  };
  protoOf(AbstractJsonLexer).r39 = function () {
    var current = this.q3e();
    current = this.o3e(current);
    if (current >= charSequenceLength(this.n3e()) || current === -1) {
      this.h36('EOF');
    }
    var tmp;
    if (charSequenceGet(this.n3e(), current) === Char$__init__impl__fq95zl(34)) {
      current = current + 1 | 0;
      if (current === charSequenceLength(this.n3e())) {
        this.h36('EOF');
      }
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var accumulator = new Long(0, 0);
    var exponentAccumulator = new Long(0, 0);
    var isNegative = false;
    var isExponentPositive = false;
    var hasExponent = false;
    var start = current;
    $l$loop_4: while (!(current === charSequenceLength(this.n3e()))) {
      var ch = charSequenceGet(this.n3e(), current);
      if ((ch === Char$__init__impl__fq95zl(101) || ch === Char$__init__impl__fq95zl(69)) && !hasExponent) {
        if (current === start) {
          this.h36("Unexpected symbol '" + toString_1(ch) + "' in numeric literal", current);
        }
        isExponentPositive = true;
        hasExponent = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(45) && hasExponent) {
        if (current === start) {
          this.h36("Unexpected symbol '-' in numeric literal", current);
        }
        isExponentPositive = false;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(43) && hasExponent) {
        if (current === start) {
          this.h36("Unexpected symbol '+' in numeric literal", current);
        }
        isExponentPositive = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(45)) {
        if (!(current === start)) {
          this.h36("Unexpected symbol '-' in numeric literal", current);
        }
        isNegative = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      var token = charToTokenClass(ch);
      if (!(token === 0))
        break $l$loop_4;
      current = current + 1 | 0;
      var digit = Char$minus_impl_uffpsb(ch, Char$__init__impl__fq95zl(48));
      if (!(0 <= digit ? digit <= 9 : false)) {
        this.h36("Unexpected symbol '" + toString_1(ch) + "' in numeric literal", current - 1 | 0);
      }
      if (hasExponent) {
        // Inline function 'kotlin.Long.times' call
        var this_0 = exponentAccumulator;
        // Inline function 'kotlin.Long.plus' call
        var this_1 = multiply(this_0, fromInt(10));
        exponentAccumulator = add(this_1, fromInt(digit));
        continue $l$loop_4;
      }
      // Inline function 'kotlin.Long.times' call
      var this_2 = accumulator;
      // Inline function 'kotlin.Long.minus' call
      var this_3 = multiply(this_2, fromInt(10));
      accumulator = subtract(this_3, fromInt(digit));
      if (compare(accumulator, new Long(0, 0)) > 0) {
        this.h36('Numeric value overflow');
      }
    }
    var hasChars = !(current === start);
    if (start === current || (isNegative && start === (current - 1 | 0))) {
      this.h36('Expected numeric literal', current);
    }
    if (hasQuotation) {
      if (!hasChars) {
        this.h36('EOF');
      }
      if (!(charSequenceGet(this.n3e(), current) === Char$__init__impl__fq95zl(34))) {
        this.h36('Expected closing quotation mark', current);
      }
      current = current + 1 | 0;
    }
    this.c31_1 = current;
    if (hasExponent) {
      var doubleAccumulator = toNumber(accumulator) * AbstractJsonLexer$consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive);
      if (doubleAccumulator > toNumber(new Long(-1, 2147483647)) || doubleAccumulator < toNumber(new Long(0, -2147483648))) {
        this.h36('Numeric value overflow');
      }
      // Inline function 'kotlin.math.floor' call
      if (!(Math.floor(doubleAccumulator) === doubleAccumulator)) {
        this.h36("Can't convert " + doubleAccumulator + ' to Long');
      }
      accumulator = numberToLong(doubleAccumulator);
    }
    var tmp_0;
    if (isNegative) {
      tmp_0 = accumulator;
    } else if (!equalsLong(accumulator, new Long(0, -2147483648))) {
      tmp_0 = negate(accumulator);
    } else {
      this.h36('Numeric value overflow');
    }
    return tmp_0;
  };
  protoOf(AbstractJsonLexer).p33 = function () {
    var result = this.r39();
    var next = this.t37();
    if (!(next === 10)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(10);
      var position = true && this.c31_1 > 0 ? this.c31_1 - 1 | 0 : this.c31_1;
      var s = this.c31_1 === charSequenceLength(this.n3e()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.n3e(), position));
      var tmp$ret$1 = "Expected input to contain a single valid number, but got '" + s + "' after it";
      this.h36(tmp$ret$1, position);
    }
    return result;
  };
  protoOf(AbstractJsonLexer).q39 = function () {
    var current = this.q3e();
    if (current === charSequenceLength(this.n3e())) {
      this.h36('EOF');
    }
    var tmp;
    if (charSequenceGet(this.n3e(), current) === Char$__init__impl__fq95zl(34)) {
      current = current + 1 | 0;
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var result = consumeBoolean2(this, current);
    if (hasQuotation) {
      if (this.c31_1 === charSequenceLength(this.n3e())) {
        this.h36('EOF');
      }
      if (!(charSequenceGet(this.n3e(), this.c31_1) === Char$__init__impl__fq95zl(34))) {
        this.h36('Expected closing quotation mark');
      }
      this.c31_1 = this.c31_1 + 1 | 0;
    }
    return result;
  };
  function tokenDescription(token) {
    return token === 1 ? "quotation mark '\"'" : token === 2 ? "string escape sequence '\\'" : token === 4 ? "comma ','" : token === 5 ? "colon ':'" : token === 6 ? "start of the object '{'" : token === 7 ? "end of the object '}'" : token === 8 ? "start of the array '['" : token === 9 ? "end of the array ']'" : token === 10 ? 'end of the input' : token === 127 ? 'invalid token' : 'valid token';
  }
  function charToTokenClass(c) {
    var tmp;
    // Inline function 'kotlin.code' call
    if (Char$toInt_impl_972ymf(c) < 126) {
      // Inline function 'kotlin.code' call
      tmp = CharMappings$getInstance().v3e_1[Char$toInt_impl_972ymf(c)];
    } else {
      tmp = 0;
    }
    return tmp;
  }
  function escapeToChar(c) {
    return c < 117 ? CharMappings$getInstance().u3e_1[c] : Char$__init__impl__fq95zl(0);
  }
  var CharMappings$instance;
  function CharMappings$getInstance() {
    if (CharMappings$instance == null)
      new CharMappings();
    return CharMappings$instance;
  }
  function CharMappings$initEscape($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 31)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        CharMappings$initC2ESC($this, i, Char$__init__impl__fq95zl(117));
      }
       while (inductionVariable <= 31);
    CharMappings$initC2ESC($this, 8, Char$__init__impl__fq95zl(98));
    CharMappings$initC2ESC($this, 9, Char$__init__impl__fq95zl(116));
    CharMappings$initC2ESC($this, 10, Char$__init__impl__fq95zl(110));
    CharMappings$initC2ESC($this, 12, Char$__init__impl__fq95zl(102));
    CharMappings$initC2ESC($this, 13, Char$__init__impl__fq95zl(114));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(47), Char$__init__impl__fq95zl(47));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(34), Char$__init__impl__fq95zl(34));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(92), Char$__init__impl__fq95zl(92));
  }
  function CharMappings$initCharToToken($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        CharMappings$initC2TC($this, i, 127);
      }
       while (inductionVariable <= 32);
    CharMappings$initC2TC($this, 9, 3);
    CharMappings$initC2TC($this, 10, 3);
    CharMappings$initC2TC($this, 13, 3);
    CharMappings$initC2TC($this, 32, 3);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(44), 4);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(58), 5);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(123), 6);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(125), 7);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(91), 8);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(93), 9);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(34), 1);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(92), 2);
  }
  function CharMappings$initC2ESC($this, c, esc) {
    if (!(esc === Char$__init__impl__fq95zl(117))) {
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char$toInt_impl_972ymf(esc);
      $this.u3e_1[tmp$ret$0] = numberToChar(c);
    }
  }
  function CharMappings$initC2ESC_0($this, c, esc) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(c);
    return CharMappings$initC2ESC($this, tmp$ret$0, esc);
  }
  function CharMappings$initC2TC($this, c, cl) {
    $this.v3e_1[c] = cl;
  }
  function CharMappings$initC2TC_0($this, c, cl) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(c);
    return CharMappings$initC2TC($this, tmp$ret$0, cl);
  }
  function CharMappings() {
    CharMappings$instance = this;
    this.u3e_1 = charArray(117);
    this.v3e_1 = new Int8Array(126);
    CharMappings$initEscape(this);
    CharMappings$initCharToToken(this);
  }
  function StringJsonLexerWithComments(source, configuration) {
    StringJsonLexer.call(this, source, configuration);
  }
  protoOf(StringJsonLexerWithComments).t37 = function () {
    var source = this.n3e();
    var cpos = this.q3e();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.c31_1 = cpos + 1 | 0;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).p37 = function () {
    var current = this.q3e();
    if (current >= this.n3e().length || current === -1)
      return false;
    return this.r3e(charCodeAt(this.n3e(), current));
  };
  protoOf(StringJsonLexerWithComments).g39 = function (expected) {
    var source = this.n3e();
    var current = this.q3e();
    if (current >= source.length || current === -1) {
      this.c31_1 = -1;
      this.s3e(expected);
    }
    var c = charCodeAt(source, current);
    this.c31_1 = current + 1 | 0;
    if (c === expected)
      return Unit$instance;
    else {
      this.s3e(expected);
    }
  };
  protoOf(StringJsonLexerWithComments).o37 = function () {
    var source = this.n3e();
    var cpos = this.q3e();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.c31_1 = cpos;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).q3e = function () {
    var current = this.c31_1;
    if (current === -1)
      return current;
    var source = this.n3e();
    $l$loop_1: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
        continue $l$loop_1;
      }
      if (c === Char$__init__impl__fq95zl(47) && (current + 1 | 0) < source.length) {
        var tmp0_subject = charCodeAt(source, current + 1 | 0);
        if (tmp0_subject === Char$__init__impl__fq95zl(47)) {
          current = indexOf_0(source, Char$__init__impl__fq95zl(10), current + 2 | 0);
          if (current === -1) {
            current = source.length;
          } else {
            current = current + 1 | 0;
          }
          continue $l$loop_1;
        } else if (tmp0_subject === Char$__init__impl__fq95zl(42)) {
          current = indexOf(source, '*/', current + 2 | 0);
          if (current === -1) {
            this.c31_1 = source.length;
            this.h36('Expected end of the block comment: "*/", but had EOF instead');
          } else {
            current = current + 2 | 0;
          }
          continue $l$loop_1;
        }
      }
      break $l$loop_1;
    }
    this.c31_1 = current;
    return current;
  };
  function StringJsonLexer(source, configuration) {
    AbstractJsonLexer.call(this, configuration);
    this.h3f_1 = source;
  }
  protoOf(StringJsonLexer).n3e = function () {
    return this.h3f_1;
  };
  protoOf(StringJsonLexer).o3e = function (position) {
    return position < this.n3e().length ? position : -1;
  };
  protoOf(StringJsonLexer).t37 = function () {
    var source = this.n3e();
    var cpos = this.c31_1;
    $l$loop: while (!(cpos === -1) && cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9))
        continue $l$loop;
      this.c31_1 = cpos;
      return charToTokenClass(c);
    }
    this.c31_1 = source.length;
    return 10;
  };
  protoOf(StringJsonLexer).p37 = function () {
    var current = this.c31_1;
    if (current === -1)
      return false;
    var source = this.n3e();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
        continue $l$loop;
      }
      this.c31_1 = current;
      return this.r3e(c);
    }
    this.c31_1 = current;
    return false;
  };
  protoOf(StringJsonLexer).q3e = function () {
    var current = this.c31_1;
    if (current === -1)
      return current;
    var source = this.n3e();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
      } else {
        break $l$loop;
      }
    }
    this.c31_1 = current;
    return current;
  };
  protoOf(StringJsonLexer).g39 = function (expected) {
    if (this.c31_1 === -1) {
      this.s3e(expected);
    }
    var source = this.n3e();
    var cpos = this.c31_1;
    $l$loop: while (cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9))
        continue $l$loop;
      this.c31_1 = cpos;
      if (c === expected)
        return Unit$instance;
      this.s3e(expected);
    }
    this.c31_1 = -1;
    this.s3e(expected);
  };
  protoOf(StringJsonLexer).m39 = function () {
    this.g39(Char$__init__impl__fq95zl(34));
    var current = this.c31_1;
    var closingQuote = indexOf_0(this.n3e(), Char$__init__impl__fq95zl(34), current);
    if (closingQuote === -1) {
      this.r37();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(1);
      var position = false && this.c31_1 > 0 ? this.c31_1 - 1 | 0 : this.c31_1;
      var s = this.c31_1 === charSequenceLength(this.n3e()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.n3e(), position));
      var tmp$ret$1 = 'Expected ' + expected + ", but had '" + s + "' instead";
      this.h36(tmp$ret$1, position);
    }
    var inductionVariable = current;
    if (inductionVariable < closingQuote)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (charCodeAt(this.n3e(), i) === Char$__init__impl__fq95zl(92)) {
          return this.consumeString2(this.n3e(), this.c31_1, i);
        }
      }
       while (inductionVariable < closingQuote);
    this.c31_1 = closingQuote + 1 | 0;
    return substring(this.n3e(), current, closingQuote);
  };
  protoOf(StringJsonLexer).o39 = function (keyToMatch, isLenient) {
    var positionSnapshot = this.c31_1;
    try {
      if (!(this.t37() === 6))
        return null;
      var firstKey = this.j39(isLenient);
      if (!(firstKey === keyToMatch))
        return null;
      this.t3e();
      if (!(this.t37() === 5))
        return null;
      return this.j39(isLenient);
    }finally {
      this.c31_1 = positionSnapshot;
      this.t3e();
    }
  };
  function StringJsonLexer_0(json, source) {
    return !json.j30_1.r32_1 ? new StringJsonLexer(source, json.j30_1) : new StringJsonLexerWithComments(source, json.j30_1);
  }
  function get_schemaCache(_this__u8e3s4) {
    return _this__u8e3s4.l30_1;
  }
  function StringJsonWriter() {
    this.r30_1 = StringBuilder$StringBuilder_init_$Create$(128);
  }
  protoOf(StringJsonWriter).l35 = function (value) {
    this.r30_1.oc(value);
  };
  protoOf(StringJsonWriter).f35 = function (char) {
    this.r30_1.s(char);
  };
  protoOf(StringJsonWriter).h35 = function (text) {
    this.r30_1.q(text);
  };
  protoOf(StringJsonWriter).r35 = function (text) {
    printQuoted(this.r30_1, text);
  };
  protoOf(StringJsonWriter).s30 = function () {
    this.r30_1.rc();
  };
  protoOf(StringJsonWriter).toString = function () {
    return this.r30_1.toString();
  };
  function createMapForCache(initialCapacity) {
    return HashMap$HashMap_init_$Create$(initialCapacity);
  }
  //region block: post-declaration
  protoOf(defer$1).pq = get_isNullable;
  protoOf(defer$1).yq = get_isInline;
  protoOf(defer$1).ar = get_annotations;
  defineProp(protoOf(JsonException), 'message', function () {
    return this.e();
  });
  protoOf(JsonSerializersModuleValidator).r19 = contextual;
  //endregion
  //region block: init
  Json$static_init_state = 1;
  JsonImpl$static_init_state = 1;
  ClassDiscriminatorMode$static_init_state = 1;
  JsonElement$Companion$instance = new JsonElement$Companion();
  JsonArray$Companion$instance = new JsonArray$Companion();
  JsonObject$Companion$instance = new JsonObject$Companion();
  JsonPrimitive$Companion$instance = new JsonPrimitive$Companion();
  properties_initialized_JsonElement_kt_abxy8s = 1;
  properties_initialized_JsonNamesMap_kt_ljpf42 = 1;
  JsonPath$Tombstone$instance = new JsonPath$Tombstone();
  JsonPath$RedactedKey$instance = new JsonPath$RedactedKey();
  LexerMode$static_init_state = 1;
  StreamingJsonDecoder$static_init_state = 1;
  JsonDecoderForUnsignedTypes$static_init_state = 1;
  properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 1;
  properties_initialized_StringOps_kt_wzaea7 = 1;
  AbstractJsonTreeDecoder$static_init_state = 1;
  JsonTreeDecoder$static_init_state = 1;
  JsonTreeListDecoder$static_init_state = 1;
  JsonPrimitiveDecoder$static_init_state = 1;
  JsonTreeMapDecoder$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = JsonArrayBuilder;
  _.$_$.b = JsonArray;
  _.$_$.c = JsonContentPolymorphicSerializer;
  _.$_$.d = JsonDecoder;
  _.$_$.e = JsonEncoder;
  _.$_$.f = JsonObjectBuilder;
  _.$_$.g = JsonObject;
  _.$_$.h = JsonPrimitive_0;
  _.$_$.i = JsonPrimitive;
  _.$_$.j = Json_0;
  _.$_$.k = get_boolean;
  _.$_$.l = get_booleanOrNull;
  _.$_$.m = get_contentOrNull;
  _.$_$.n = get_double;
  _.$_$.o = get_doubleOrNull;
  _.$_$.p = get_float;
  _.$_$.q = get_floatOrNull;
  _.$_$.r = get_int;
  _.$_$.s = get_intOrNull;
  _.$_$.t = get_jsonArray;
  _.$_$.u = get_jsonObject;
  _.$_$.v = get_jsonPrimitive;
  _.$_$.w = get_long;
  _.$_$.x = get_longOrNull;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-json.js.map
