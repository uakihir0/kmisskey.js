(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-core'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-core'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var protoOf = kotlin_kotlin.$_$.kc;
  var initMetadataForInterface = kotlin_kotlin.$_$.ob;
  var VOID = kotlin_kotlin.$_$.c;
  var getKClassFromExpression = kotlin_kotlin.$_$.ed;
  var StringCompanionObject$instance = kotlin_kotlin.$_$.q2;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var constructCallableReference = kotlin_kotlin.$_$.cb;
  var emptyList = kotlin_kotlin.$_$.x6;
  var LazyThreadSafetyMode$PUBLICATION$getInstance = kotlin_kotlin.$_$.g2;
  var lazy = kotlin_kotlin.$_$.kh;
  var KProperty1 = kotlin_kotlin.$_$.kd;
  var getPropertyCallableRef = kotlin_kotlin.$_$.hb;
  var toString = kotlin_kotlin.$_$.oc;
  var initMetadataForClass = kotlin_kotlin.$_$.kb;
  var objectCreate = kotlin_kotlin.$_$.jc;
  var captureStack = kotlin_kotlin.$_$.ua;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.l4;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$_0 = kotlin_kotlin.$_$.n4;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$_1 = kotlin_kotlin.$_$.p4;
  var IllegalArgumentException = kotlin_kotlin.$_$.hg;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.d6;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.h3;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.s;
  var Result$__get_isFailure__impl__57ml9p = kotlin_kotlin.$_$.r;
  var THROW_CCE = kotlin_kotlin.$_$.og;
  var isInterface = kotlin_kotlin.$_$.zb;
  var ensureNotNull = kotlin_kotlin.$_$.fh;
  var KClass = kotlin_kotlin.$_$.hd;
  var Triple = kotlin_kotlin.$_$.pg;
  var getKClass = kotlin_kotlin.$_$.fd;
  var Pair = kotlin_kotlin.$_$.lg;
  var Map$Entry = kotlin_kotlin.$_$.p5;
  var KtMap = kotlin_kotlin.$_$.r5;
  var KtMutableMap = kotlin_kotlin.$_$.u5;
  var LinkedHashMap = kotlin_kotlin.$_$.m5;
  var HashMap = kotlin_kotlin.$_$.k5;
  var KtSet = kotlin_kotlin.$_$.w5;
  var KtMutableSet = kotlin_kotlin.$_$.v5;
  var LinkedHashSet = kotlin_kotlin.$_$.n5;
  var HashSet = kotlin_kotlin.$_$.l5;
  var Collection = kotlin_kotlin.$_$.j5;
  var KtList = kotlin_kotlin.$_$.o5;
  var KtMutableList = kotlin_kotlin.$_$.s5;
  var ArrayList = kotlin_kotlin.$_$.i5;
  var copyToArray = kotlin_kotlin.$_$.u6;
  var Result = kotlin_kotlin.$_$.mg;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.lc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var equals = kotlin_kotlin.$_$.eb;
  var getStringHashCode = kotlin_kotlin.$_$.ib;
  var isBlank = kotlin_kotlin.$_$.ce;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var toList = kotlin_kotlin.$_$.m8;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.i3;
  var HashSet$HashSet_init_$Create$ = kotlin_kotlin.$_$.o3;
  var toHashSet = kotlin_kotlin.$_$.j8;
  var toBooleanArray = kotlin_kotlin.$_$.h8;
  var withIndex = kotlin_kotlin.$_$.t8;
  var to = kotlin_kotlin.$_$.qh;
  var toMap = kotlin_kotlin.$_$.o8;
  var lazy_0 = kotlin_kotlin.$_$.lh;
  var contentEquals = kotlin_kotlin.$_$.f6;
  var initMetadataForObject = kotlin_kotlin.$_$.qb;
  var Long = kotlin_kotlin.$_$.jg;
  var Char = kotlin_kotlin.$_$.zf;
  var Duration$toIsoString_impl_5nxjoi = kotlin_kotlin.$_$.g;
  var Duration = kotlin_kotlin.$_$.tf;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.t2;
  var Instant = kotlin_kotlin.$_$.uf;
  var Instant$Companion$getInstance = kotlin_kotlin.$_$.u2;
  var Uuid = kotlin_kotlin.$_$.wf;
  var Uuid$Companion$getInstance = kotlin_kotlin.$_$.v2;
  var toIntOrNull = kotlin_kotlin.$_$.ff;
  var hashCode = kotlin_kotlin.$_$.jb;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.s4;
  var IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.v4;
  var isArray = kotlin_kotlin.$_$.rb;
  var arrayIterator = kotlin_kotlin.$_$.sa;
  var coerceAtLeast = kotlin_kotlin.$_$.uc;
  var addAll = kotlin_kotlin.$_$.x5;
  var ArrayList$ArrayList_init_$Create$_1 = kotlin_kotlin.$_$.j3;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var LinkedHashMap$LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.s3;
  var HashSet$HashSet_init_$Create$_0 = kotlin_kotlin.$_$.p3;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.u3;
  var LinkedHashSet$LinkedHashSet_init_$Create$_0 = kotlin_kotlin.$_$.v3;
  var HashMap$HashMap_init_$Create$ = kotlin_kotlin.$_$.l3;
  var HashMap$HashMap_init_$Create$_0 = kotlin_kotlin.$_$.m3;
  var until = kotlin_kotlin.$_$.zc;
  var step = kotlin_kotlin.$_$.yc;
  var getValue = kotlin_kotlin.$_$.g7;
  var LinkedHashMap$LinkedHashMap_init_$Create$_1 = kotlin_kotlin.$_$.q3;
  var HashSet$HashSet_init_$Create$_1 = kotlin_kotlin.$_$.n3;
  var LinkedHashSet$LinkedHashSet_init_$Create$_1 = kotlin_kotlin.$_$.t3;
  var HashMap$HashMap_init_$Create$_1 = kotlin_kotlin.$_$.k3;
  var longArray = kotlin_kotlin.$_$.ec;
  var initMetadataForCompanion = kotlin_kotlin.$_$.lb;
  var get_lastIndex = kotlin_kotlin.$_$.n7;
  var shiftLeft = kotlin_kotlin.$_$.la;
  var bitwiseOr = kotlin_kotlin.$_$.x9;
  var equalsLong = kotlin_kotlin.$_$.da;
  var invert = kotlin_kotlin.$_$.fa;
  var countTrailingZeroBits = kotlin_kotlin.$_$.dh;
  var indexOf = kotlin_kotlin.$_$.h7;
  var contentToString = kotlin_kotlin.$_$.j6;
  var Enum = kotlin_kotlin.$_$.eg;
  var joinToString = kotlin_kotlin.$_$.k7;
  var toString_0 = kotlin_kotlin.$_$.ph;
  var KTypeParameter = kotlin_kotlin.$_$.ld;
  var booleanArray = kotlin_kotlin.$_$.ta;
  var emptyMap = kotlin_kotlin.$_$.y6;
  var contentHashCode = kotlin_kotlin.$_$.i6;
  var ByteCompanionObject$instance = kotlin_kotlin.$_$.l2;
  var isByteArray = kotlin_kotlin.$_$.tb;
  var copyOf = kotlin_kotlin.$_$.p6;
  var Char$Companion$getInstance = kotlin_kotlin.$_$.w2;
  var isCharArray = kotlin_kotlin.$_$.ub;
  var copyOf_0 = kotlin_kotlin.$_$.o6;
  var DoubleCompanionObject$instance = kotlin_kotlin.$_$.m2;
  var isDoubleArray = kotlin_kotlin.$_$.wb;
  var copyOf_1 = kotlin_kotlin.$_$.q6;
  var FloatCompanionObject$instance = kotlin_kotlin.$_$.n2;
  var isFloatArray = kotlin_kotlin.$_$.xb;
  var copyOf_2 = kotlin_kotlin.$_$.r6;
  var Long$Companion$getInstance = kotlin_kotlin.$_$.x2;
  var isLongArray = kotlin_kotlin.$_$.ga;
  var copyOf_3 = kotlin_kotlin.$_$.m6;
  var ULong$Companion$getInstance = kotlin_kotlin.$_$.b3;
  var ULongArray$__get_size__impl__iuihob = kotlin_kotlin.$_$.s1;
  var ULongArray = kotlin_kotlin.$_$.ug;
  var ULongArray$__get_storage__impl__wn23jt = kotlin_kotlin.$_$.t1;
  var ULongArray$__init__impl__fz0jjx = kotlin_kotlin.$_$.p1;
  var ULong$__init__impl__fjierw = kotlin_kotlin.$_$.l1;
  var ULongArray$get_impl_9mm87h = kotlin_kotlin.$_$.q1;
  var ULong$__get_data__impl__cmi1vp = kotlin_kotlin.$_$.m1;
  var IntCompanionObject$instance = kotlin_kotlin.$_$.o2;
  var isIntArray = kotlin_kotlin.$_$.yb;
  var copyOf_4 = kotlin_kotlin.$_$.t6;
  var UInt$Companion$getInstance = kotlin_kotlin.$_$.a3;
  var UIntArray$__get_size__impl__b1m232 = kotlin_kotlin.$_$.j1;
  var UIntArray = kotlin_kotlin.$_$.sg;
  var UIntArray$__get_storage__impl__setvsg = kotlin_kotlin.$_$.k1;
  var UIntArray$__init__impl__z8af7q = kotlin_kotlin.$_$.g1;
  var UInt$__init__impl__unqkj9 = kotlin_kotlin.$_$.c1;
  var UIntArray$get_impl_5hlxjw = kotlin_kotlin.$_$.h1;
  var UInt$__get_data__impl__yvdep0 = kotlin_kotlin.$_$.d1;
  var ShortCompanionObject$instance = kotlin_kotlin.$_$.p2;
  var isShortArray = kotlin_kotlin.$_$.bc;
  var copyOf_5 = kotlin_kotlin.$_$.l6;
  var UShort$Companion$getInstance = kotlin_kotlin.$_$.c3;
  var UShortArray$__get_size__impl__gijssl = kotlin_kotlin.$_$.b2;
  var UShortArray = kotlin_kotlin.$_$.wg;
  var UShortArray$__get_storage__impl__odbr99 = kotlin_kotlin.$_$.c2;
  var UShortArray$__init__impl__g8f5o3 = kotlin_kotlin.$_$.y1;
  var UShort$__init__impl__7pn4oy = kotlin_kotlin.$_$.u1;
  var UShortArray$get_impl_hghiaf = kotlin_kotlin.$_$.z1;
  var UShort$__get_data__impl__lsr6bz = kotlin_kotlin.$_$.v1;
  var UByte$Companion$getInstance = kotlin_kotlin.$_$.z2;
  var UByteArray$__get_size__impl__g71o8f = kotlin_kotlin.$_$.a1;
  var UByteArray = kotlin_kotlin.$_$.qg;
  var UByteArray$__get_storage__impl__n13fgz = kotlin_kotlin.$_$.b1;
  var UByteArray$__init__impl__r6hmvd = kotlin_kotlin.$_$.w;
  var UByte$__init__impl__jlrdug = kotlin_kotlin.$_$.t;
  var UByteArray$get_impl_5kd94x = kotlin_kotlin.$_$.y;
  var UByte$__get_data__impl__8eji49 = kotlin_kotlin.$_$.u;
  var BooleanCompanionObject$instance = kotlin_kotlin.$_$.k2;
  var isBooleanArray = kotlin_kotlin.$_$.sb;
  var copyOf_6 = kotlin_kotlin.$_$.n6;
  var charArray = kotlin_kotlin.$_$.wa;
  var ULongArray$__init__impl__fz0jjx_0 = kotlin_kotlin.$_$.o1;
  var ULongArray$set_impl_iwotcp = kotlin_kotlin.$_$.r1;
  var UIntArray$__init__impl__z8af7q_0 = kotlin_kotlin.$_$.f1;
  var UIntArray$set_impl_3sgnlc = kotlin_kotlin.$_$.i1;
  var UShortArray$__init__impl__g8f5o3_0 = kotlin_kotlin.$_$.x1;
  var UShortArray$set_impl_qqk3fn = kotlin_kotlin.$_$.a2;
  var UByteArray$__init__impl__r6hmvd_0 = kotlin_kotlin.$_$.x;
  var UByteArray$set_impl_eufua5 = kotlin_kotlin.$_$.z;
  var trimIndent = kotlin_kotlin.$_$.qf;
  var Unit = kotlin_kotlin.$_$.yg;
  var charSequenceLength = kotlin_kotlin.$_$.za;
  var lastOrNull = kotlin_kotlin.$_$.p7;
  var get_lastIndex_0 = kotlin_kotlin.$_$.o7;
  var last = kotlin_kotlin.$_$.q7;
  var ULong = kotlin_kotlin.$_$.vg;
  var UInt = kotlin_kotlin.$_$.tg;
  var UByte = kotlin_kotlin.$_$.rg;
  var UShort = kotlin_kotlin.$_$.xg;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.mh;
  var asSequence = kotlin_kotlin.$_$.b6;
  var get_js = kotlin_kotlin.$_$.dc;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.s2;
  var findAssociatedObject = kotlin_kotlin.$_$.b;
  var get_indices = kotlin_kotlin.$_$.j7;
  var get_indices_0 = kotlin_kotlin.$_$.i7;
  var mapOf = kotlin_kotlin.$_$.u7;
  var Result$Companion$instance = kotlin_kotlin.$_$.y2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var createFailure = kotlin_kotlin.$_$.eh;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(SerializationStrategy, 'SerializationStrategy');
  initMetadataForInterface(DeserializationStrategy, 'DeserializationStrategy');
  initMetadataForInterface(KSerializer, 'KSerializer', VOID, VOID, [SerializationStrategy, DeserializationStrategy]);
  initMetadataForClass(AbstractPolymorphicSerializer, 'AbstractPolymorphicSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PolymorphicSerializer, 'PolymorphicSerializer', VOID, AbstractPolymorphicSerializer);
  initMetadataForClass(SerializationException, 'SerializationException', SerializationException$SerializationException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(UnknownFieldException, 'UnknownFieldException', VOID, SerializationException);
  initMetadataForClass(MissingFieldException, 'MissingFieldException', VOID, SerializationException);
  function get_isNullable() {
    return false;
  }
  function get_isInline() {
    return false;
  }
  function get_annotations() {
    return emptyList();
  }
  initMetadataForInterface(SerialDescriptor, 'SerialDescriptor');
  initMetadataForClass(ContextDescriptor, 'ContextDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(elementNames$1);
  initMetadataForClass(elementNames$$inlined$Iterable$1);
  initMetadataForClass(elementDescriptors$1);
  initMetadataForClass(elementDescriptors$$inlined$Iterable$1);
  initMetadataForClass(ClassSerialDescriptorBuilder, 'ClassSerialDescriptorBuilder');
  initMetadataForInterface(CachedNames, 'CachedNames');
  initMetadataForClass(SerialDescriptorImpl, 'SerialDescriptorImpl', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(SerialKind, 'SerialKind');
  initMetadataForClass(PolymorphicKind, 'PolymorphicKind', VOID, SerialKind);
  initMetadataForObject(PolymorphicKind$SEALED, 'SEALED', VOID, PolymorphicKind);
  initMetadataForObject(PolymorphicKind$OPEN, 'OPEN', VOID, PolymorphicKind);
  initMetadataForObject(SerialKind$ENUM, 'ENUM', VOID, SerialKind);
  initMetadataForObject(SerialKind$CONTEXTUAL, 'CONTEXTUAL', VOID, SerialKind);
  initMetadataForClass(PrimitiveKind, 'PrimitiveKind', VOID, SerialKind);
  initMetadataForObject(PrimitiveKind$BOOLEAN, 'BOOLEAN', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$BYTE, 'BYTE', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$CHAR, 'CHAR', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$SHORT, 'SHORT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$INT, 'INT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$LONG, 'LONG', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$FLOAT, 'FLOAT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$DOUBLE, 'DOUBLE', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$STRING, 'STRING', VOID, PrimitiveKind);
  initMetadataForClass(StructureKind, 'StructureKind', VOID, SerialKind);
  initMetadataForObject(StructureKind$CLASS, 'CLASS', VOID, StructureKind);
  initMetadataForObject(StructureKind$LIST, 'LIST', VOID, StructureKind);
  initMetadataForObject(StructureKind$MAP, 'MAP', VOID, StructureKind);
  initMetadataForObject(StructureKind$OBJECT, 'OBJECT', VOID, StructureKind);
  function decodeSerializableValue(deserializer) {
    return deserializer.qp(this);
  }
  initMetadataForInterface(Decoder, 'Decoder');
  function decodeSequentially() {
    return false;
  }
  function decodeCollectionSize(descriptor) {
    return -1;
  }
  function decodeSerializableElement$default(descriptor, index, deserializer, previousValue, $super) {
    previousValue = previousValue === VOID ? null : previousValue;
    return $super === VOID ? this.ct(descriptor, index, deserializer, previousValue) : $super.ct.call(this, descriptor, index, deserializer, previousValue);
  }
  initMetadataForInterface(CompositeDecoder, 'CompositeDecoder');
  initMetadataForClass(AbstractDecoder, 'AbstractDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  function encodeNotNullMark() {
  }
  function beginCollection(descriptor, collectionSize) {
    return this.qs(descriptor);
  }
  function encodeSerializableValue(serializer, value) {
    serializer.pp(this, value);
  }
  function encodeNullableSerializableValue(serializer, value) {
    var isNullabilitySupported = serializer.op().pq();
    if (isNullabilitySupported) {
      return this.iu(isInterface(serializer, SerializationStrategy) ? serializer : THROW_CCE(), value);
    }
    if (value == null) {
      this.lt();
    } else {
      this.lu();
      this.iu(serializer, value);
    }
  }
  initMetadataForInterface(Encoder, 'Encoder');
  function shouldEncodeElementDefault(descriptor, index) {
    return true;
  }
  initMetadataForInterface(CompositeEncoder, 'CompositeEncoder');
  initMetadataForClass(AbstractEncoder, 'AbstractEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForObject(NothingSerializer_0, 'NothingSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DurationSerializer, 'DurationSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(InstantSerializer, 'InstantSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UuidSerializer, 'UuidSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(ListLikeDescriptor, 'ListLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(ArrayClassDesc, 'ArrayClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(ArrayListClassDesc, 'ArrayListClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(MapLikeDescriptor, 'MapLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(LinkedHashMapClassDesc, 'LinkedHashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(HashSetClassDesc, 'HashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(LinkedHashSetClassDesc, 'LinkedHashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(HashMapClassDesc, 'HashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(PrimitiveArrayDescriptor, 'PrimitiveArrayDescriptor', VOID, ListLikeDescriptor);
  initMetadataForClass(AbstractCollectionSerializer, 'AbstractCollectionSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(CollectionLikeSerializer, 'CollectionLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(ReferenceArraySerializer, 'ReferenceArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(CollectionSerializer, 'CollectionSerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(ArrayListSerializer, 'ArrayListSerializer', VOID, CollectionSerializer);
  initMetadataForClass(MapLikeSerializer, 'MapLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(LinkedHashMapSerializer, 'LinkedHashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(HashSetSerializer, 'HashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(LinkedHashSetSerializer, 'LinkedHashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(HashMapSerializer, 'HashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(PrimitiveArraySerializer, 'PrimitiveArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(PrimitiveArrayBuilder, 'PrimitiveArrayBuilder');
  initMetadataForCompanion(ElementMarker$Companion);
  initMetadataForClass(ElementMarker, 'ElementMarker');
  initMetadataForClass(EnumSerializer, 'EnumSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PluginGeneratedSerialDescriptor, 'PluginGeneratedSerialDescriptor', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(EnumDescriptor, 'EnumDescriptor', VOID, PluginGeneratedSerialDescriptor);
  initMetadataForClass(InlineClassDescriptor, 'InlineClassDescriptor', VOID, PluginGeneratedSerialDescriptor);
  function typeParametersSerializers() {
    return get_EMPTY_SERIALIZER_ARRAY();
  }
  initMetadataForInterface(GeneratedSerializer, 'GeneratedSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(InlinePrimitiveDescriptor$1, VOID, VOID, VOID, [GeneratedSerializer]);
  initMetadataForObject(NoOpEncoder, 'NoOpEncoder', VOID, AbstractEncoder);
  initMetadataForObject(NothingSerialDescriptor, 'NothingSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(NullableSerializer, 'NullableSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerialDescriptorForNullable, 'SerialDescriptorForNullable', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(ObjectSerializer, 'ObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForInterface(SerializerFactory, 'SerializerFactory');
  initMetadataForObject(ByteArraySerializer_0, 'ByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForClass(ByteArrayBuilder, 'ByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForObject(CharArraySerializer_0, 'CharArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(DoubleArraySerializer_0, 'DoubleArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(FloatArraySerializer_0, 'FloatArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(LongArraySerializer_0, 'LongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ULongArraySerializer_0, 'ULongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(IntArraySerializer_0, 'IntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UIntArraySerializer_0, 'UIntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ShortArraySerializer_0, 'ShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UShortArraySerializer_0, 'UShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UByteArraySerializer_0, 'UByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(BooleanArraySerializer_0, 'BooleanArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForClass(CharArrayBuilder, 'CharArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(DoubleArrayBuilder, 'DoubleArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(FloatArrayBuilder, 'FloatArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(LongArrayBuilder, 'LongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ULongArrayBuilder, 'ULongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(IntArrayBuilder, 'IntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UIntArrayBuilder, 'UIntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ShortArrayBuilder, 'ShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UShortArrayBuilder, 'UShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UByteArrayBuilder, 'UByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(BooleanArrayBuilder, 'BooleanArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForObject(StringSerializer, 'StringSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(BooleanSerializer, 'BooleanSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(IntSerializer, 'IntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(FloatSerializer, 'FloatSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DoubleSerializer, 'DoubleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(LongSerializer, 'LongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PrimitiveSerialDescriptor_0, 'PrimitiveSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(ByteSerializer, 'ByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ShortSerializer, 'ShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(CharSerializer, 'CharSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UnitSerializer, 'UnitSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(TaggedDecoder, 'TaggedDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForClass(NamedValueDecoder, 'NamedValueDecoder', VOID, TaggedDecoder);
  initMetadataForClass(TaggedEncoder, 'TaggedEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForClass(NamedValueEncoder, 'NamedValueEncoder', VOID, TaggedEncoder);
  initMetadataForClass(MapEntrySerializer$MapEntry, 'MapEntry', VOID, VOID, [Map$Entry]);
  initMetadataForClass(KeyValueSerializer, 'KeyValueSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(MapEntrySerializer_0, 'MapEntrySerializer', VOID, KeyValueSerializer);
  initMetadataForClass(PairSerializer_0, 'PairSerializer', VOID, KeyValueSerializer);
  initMetadataForClass(TripleSerializer_0, 'TripleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ULongSerializer, 'ULongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UIntSerializer, 'UIntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UByteSerializer, 'UByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UShortSerializer, 'UShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerializersModule, 'SerializersModule');
  initMetadataForClass(SerialModuleImpl, 'SerialModuleImpl', VOID, SerializersModule);
  initMetadataForClass(ContextualProvider, 'ContextualProvider');
  initMetadataForClass(ContextualProvider$Argless, 'Argless', VOID, ContextualProvider);
  initMetadataForClass(ContextualProvider$WithTypeArguments, 'WithTypeArguments', VOID, ContextualProvider);
  function contextual(kClass, serializer) {
    return this.p19(kClass, SerializersModuleCollector$SerializersModuleCollector$contextual$lambda(serializer));
  }
  initMetadataForInterface(SerializersModuleCollector, 'SerializersModuleCollector');
  initMetadataForClass(SerializersModuleBuilder, 'SerializersModuleBuilder', VOID, VOID, [SerializersModuleCollector]);
  initMetadataForClass(SerializerAlreadyRegisteredException, 'SerializerAlreadyRegisteredException', VOID, IllegalArgumentException);
  initMetadataForClass(SerializableWith, 'SerializableWith', VOID, VOID, VOID, VOID, 0);
  initMetadataForClass(createCache$1);
  initMetadataForClass(createParametrizedCache$1);
  //endregion
  function KSerializer() {
  }
  function DeserializationStrategy() {
  }
  function SerializationStrategy() {
  }
  function findPolymorphicSerializer(_this__u8e3s4, decoder, klassName) {
    var tmp0_elvis_lhs = _this__u8e3s4.rp(decoder, klassName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered(klassName, _this__u8e3s4.sp());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function findPolymorphicSerializer_0(_this__u8e3s4, encoder, value) {
    var tmp0_elvis_lhs = _this__u8e3s4.tp(encoder, value);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered_0(getKClassFromExpression(value), _this__u8e3s4.sp());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.cq('type', serializer_0(StringCompanionObject$instance).op());
      $this$buildSerialDescriptor.cq('value', buildSerialDescriptor('kotlinx.serialization.Polymorphic<' + this$0.dq_1.o() + '>', SerialKind$CONTEXTUAL$getInstance(), []));
      $this$buildSerialDescriptor.wp_1 = this$0.eq_1;
      return Unit$instance;
    };
  }
  function PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda(this$0) {
    return function () {
      var tmp = PolymorphicKind$OPEN$getInstance();
      return withContext(buildSerialDescriptor('kotlinx.serialization.Polymorphic', tmp, [], PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0)), this$0.dq_1);
    };
  }
  function PolymorphicSerializer$PolymorphicSerializer$_get_descriptor_$ref_nv3tcz() {
    return constructCallableReference(function (p0) {
      return p0.op();
    }, 1, 0, 1);
  }
  function PolymorphicSerializer(baseClass) {
    AbstractPolymorphicSerializer.call(this);
    this.dq_1 = baseClass;
    this.eq_1 = emptyList();
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.fq_1 = lazy(tmp, PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda(this));
  }
  protoOf(PolymorphicSerializer).sp = function () {
    return this.dq_1;
  };
  protoOf(PolymorphicSerializer).op = function () {
    var tmp0 = this.fq_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, PolymorphicSerializer$PolymorphicSerializer$_get_descriptor_$ref_nv3tcz(), null);
    return tmp0.n1();
  };
  protoOf(PolymorphicSerializer).toString = function () {
    return 'kotlinx.serialization.PolymorphicSerializer(baseClass: ' + toString(this.dq_1) + ')';
  };
  function UnknownFieldException$UnknownFieldException_init_$Init$(index, $this) {
    UnknownFieldException.call($this, 'An unknown field for index ' + index);
    return $this;
  }
  function UnknownFieldException$UnknownFieldException_init_$Create$(index) {
    var tmp = UnknownFieldException$UnknownFieldException_init_$Init$(index, objectCreate(protoOf(UnknownFieldException)));
    captureStack(tmp, UnknownFieldException$UnknownFieldException_init_$Create$);
    return tmp;
  }
  function UnknownFieldException(message) {
    SerializationException$SerializationException_init_$Init$_0(message, this);
    captureStack(this, UnknownFieldException);
  }
  function SerializationException$SerializationException_init_$Init$($this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$($this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException$SerializationException_init_$Create$() {
    var tmp = SerializationException$SerializationException_init_$Init$(objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException$SerializationException_init_$Create$);
    return tmp;
  }
  function SerializationException$SerializationException_init_$Init$_0(message, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException$SerializationException_init_$Create$_0(message) {
    var tmp = SerializationException$SerializationException_init_$Init$_0(message, objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException$SerializationException_init_$Create$_0);
    return tmp;
  }
  function SerializationException$SerializationException_init_$Init$_1(message, cause, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_1(message, cause, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException() {
    captureStack(this, SerializationException);
  }
  function MissingFieldException$MissingFieldException_init_$Init$(missingFields, serialName, $this) {
    var tmp0_message = missingFields.e1() === 1 ? "Field '" + missingFields.d1(0) + "' is required for type with serial name '" + serialName + "', but it was missing" : 'Fields ' + toString(missingFields) + " are required for type with serial name '" + serialName + "', but they were missing";
    MissingFieldException.call($this, tmp0_message, null, missingFields, serialName);
    return $this;
  }
  function MissingFieldException$MissingFieldException_init_$Create$(missingFields, serialName) {
    var tmp = MissingFieldException$MissingFieldException_init_$Init$(missingFields, serialName, objectCreate(protoOf(MissingFieldException)));
    captureStack(tmp, MissingFieldException$MissingFieldException_init_$Create$);
    return tmp;
  }
  function MissingFieldException(message, cause, missingFields, serialName) {
    SerializationException$SerializationException_init_$Init$_1(message, cause, this);
    captureStack(this, MissingFieldException);
    this.hq_1 = missingFields;
    this.iq_1 = serialName;
  }
  protoOf(MissingFieldException).jq = function (newMessage) {
    return new MissingFieldException(newMessage, this, this.hq_1, this.iq_1);
  };
  function serializerOrNull(_this__u8e3s4) {
    var tmp0_elvis_lhs = compiledSerializerImpl(_this__u8e3s4);
    return tmp0_elvis_lhs == null ? builtinSerializerOrNull(_this__u8e3s4) : tmp0_elvis_lhs;
  }
  function serializer(_this__u8e3s4, type) {
    var tmp0_elvis_lhs = serializerByKTypeImpl(_this__u8e3s4, type, true);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      platformSpecificSerializerNotRegistered(kclass(type));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function serializerByKTypeImpl(_this__u8e3s4, type, failOnMissingTypeArgSerializer) {
    var rootClass = kclass(type);
    var isNullable = type.l();
    // Inline function 'kotlin.collections.map' call
    var this_0 = type.k();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = typeOrThrow(item);
      destination.c1(tmp$ret$2);
    }
    var typeArguments = destination;
    var tmp;
    if (typeArguments.r()) {
      var tmp_0;
      if (isInterface_0(rootClass) && !(_this__u8e3s4.lq(rootClass) == null)) {
        tmp_0 = null;
      } else {
        tmp_0 = findCachedSerializer(rootClass, isNullable);
      }
      tmp = tmp_0;
    } else {
      var tmp_1;
      if (_this__u8e3s4.kq()) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.Result.getOrNull' call
        var this_1 = findParametrizedCachedSerializer(rootClass, typeArguments, isNullable);
        tmp_1 = Result$__get_isFailure__impl__57ml9p(this_1) ? null : Result$__get_value__impl__988e58(this_1);
      }
      tmp = tmp_1;
    }
    var cachedSerializer = tmp;
    if (!(cachedSerializer == null))
      return cachedSerializer;
    var tmp_2;
    if (typeArguments.r()) {
      var tmp0_elvis_lhs = serializerOrNull(rootClass);
      var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? _this__u8e3s4.lq(rootClass) : tmp0_elvis_lhs;
      var tmp_3;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_3 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_3 = tmp1_elvis_lhs;
      }
      tmp_2 = tmp_3;
    } else {
      var tmp2_elvis_lhs = serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer);
      var tmp_4;
      if (tmp2_elvis_lhs == null) {
        return null;
      } else {
        tmp_4 = tmp2_elvis_lhs;
      }
      var serializers = tmp_4;
      var tmp3_elvis_lhs = parametrizedSerializerOrNull(rootClass, serializers, serializerByKTypeImpl$lambda(typeArguments));
      var tmp4_elvis_lhs = tmp3_elvis_lhs == null ? _this__u8e3s4.mq(rootClass, serializers) : tmp3_elvis_lhs;
      var tmp_5;
      if (tmp4_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_5 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_5 = tmp4_elvis_lhs;
      }
      tmp_2 = tmp_5;
    }
    var contextualSerializer = tmp_2;
    var tmp_6;
    if (contextualSerializer == null) {
      tmp_6 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_6 = isInterface(contextualSerializer, KSerializer) ? contextualSerializer : THROW_CCE();
    }
    var tmp6_safe_receiver = tmp_6;
    return tmp6_safe_receiver == null ? null : nullable(tmp6_safe_receiver, isNullable);
  }
  function serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer) {
    var tmp;
    if (failOnMissingTypeArgSerializer) {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s = typeArguments.t();
      while (_iterator__ex2g4s.u()) {
        var item = _iterator__ex2g4s.v();
        var tmp$ret$2 = serializer(_this__u8e3s4, item);
        destination.c1(tmp$ret$2);
      }
      tmp = destination;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s_0 = typeArguments.t();
      while (_iterator__ex2g4s_0.u()) {
        var item_0 = _iterator__ex2g4s_0.v();
        var tmp0_elvis_lhs = serializerOrNull_0(_this__u8e3s4, item_0);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          return null;
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        var tmp$ret$5 = tmp_0;
        destination_0.c1(tmp$ret$5);
      }
      tmp = destination_0;
    }
    var serializers = tmp;
    return serializers;
  }
  function parametrizedSerializerOrNull(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp0_elvis_lhs = builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray);
    return tmp0_elvis_lhs == null ? compiledParametrizedSerializer(_this__u8e3s4, serializers) : tmp0_elvis_lhs;
  }
  function nullable(_this__u8e3s4, shouldBeNullable) {
    if (shouldBeNullable)
      return get_nullable(_this__u8e3s4);
    return isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
  }
  function serializerOrNull_0(_this__u8e3s4, type) {
    return serializerByKTypeImpl(_this__u8e3s4, type, false);
  }
  function builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp;
    if (_this__u8e3s4.equals(getKClass(Collection)) || _this__u8e3s4.equals(getKClass(KtList)) || (_this__u8e3s4.equals(getKClass(KtMutableList)) || _this__u8e3s4.equals(getKClass(ArrayList)))) {
      tmp = new ArrayListSerializer(serializers.d1(0));
    } else if (_this__u8e3s4.equals(getKClass(HashSet))) {
      tmp = new HashSetSerializer(serializers.d1(0));
    } else if (_this__u8e3s4.equals(getKClass(KtSet)) || (_this__u8e3s4.equals(getKClass(KtMutableSet)) || _this__u8e3s4.equals(getKClass(LinkedHashSet)))) {
      tmp = new LinkedHashSetSerializer(serializers.d1(0));
    } else if (_this__u8e3s4.equals(getKClass(HashMap))) {
      tmp = new HashMapSerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(KtMap)) || (_this__u8e3s4.equals(getKClass(KtMutableMap)) || _this__u8e3s4.equals(getKClass(LinkedHashMap)))) {
      tmp = new LinkedHashMapSerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(Map$Entry))) {
      tmp = MapEntrySerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(Pair))) {
      tmp = PairSerializer(serializers.d1(0), serializers.d1(1));
    } else if (_this__u8e3s4.equals(getKClass(Triple))) {
      tmp = TripleSerializer(serializers.d1(0), serializers.d1(1), serializers.d1(2));
    } else {
      var tmp_0;
      if (isReferenceArray(_this__u8e3s4)) {
        var tmp_1 = ensureNotNull(elementClassifierIfArray());
        tmp_0 = ArraySerializer(isInterface(tmp_1, KClass) ? tmp_1 : THROW_CCE(), serializers.d1(0));
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function compiledParametrizedSerializer(_this__u8e3s4, serializers) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(serializers);
    return constructSerializerForGivenTypeArgs(_this__u8e3s4, tmp$ret$0.slice());
  }
  function serializerByKTypeImpl$lambda($typeArguments) {
    return function () {
      return $typeArguments.d1(0).j();
    };
  }
  function get_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE;
  }
  var SERIALIZERS_CACHE;
  function get_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE_NULLABLE;
  }
  var SERIALIZERS_CACHE_NULLABLE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  function findCachedSerializer(clazz, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp0_safe_receiver = get_SERIALIZERS_CACHE().nq(clazz);
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlinx.serialization.internal.cast' call
        tmp_0 = isInterface(tmp0_safe_receiver, KSerializer) ? tmp0_safe_receiver : THROW_CCE();
      }
      tmp = tmp_0;
    } else {
      tmp = get_SERIALIZERS_CACHE_NULLABLE().nq(clazz);
    }
    return tmp;
  }
  function findParametrizedCachedSerializer(clazz, types, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp_0 = get_PARAMETRIZED_SERIALIZERS_CACHE().oq(clazz, types);
      tmp = new Result(tmp_0) instanceof Result ? tmp_0 : THROW_CCE();
    } else {
      tmp = get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE().oq(clazz, types);
    }
    return tmp;
  }
  function SERIALIZERS_CACHE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function SERIALIZERS_CACHE_NULLABLE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var tmp1_safe_receiver = tmp;
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : get_nullable(tmp1_safe_receiver);
    var tmp_0;
    if (tmp2_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_0 = isInterface(tmp2_safe_receiver, KSerializer) ? tmp2_safe_receiver : THROW_CCE();
    }
    return tmp_0;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    return parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda(types));
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda($types) {
    return function () {
      return $types.d1(0).j();
    };
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    var tmp0_safe_receiver = parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda(types));
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_nullable(tmp0_safe_receiver);
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp = isInterface(tmp1_safe_receiver, KSerializer) ? tmp1_safe_receiver : THROW_CCE();
    }
    return tmp;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda($types) {
    return function () {
      return $types.d1(0).j();
    };
  }
  var properties_initialized_SerializersCache_kt_q8kf25;
  function _init_properties_SerializersCache_kt__hgwi2p() {
    var state = properties_initialized_SerializersCache_kt_q8kf25;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SerializersCache_kt_q8kf25 = 0;
    try {
      SERIALIZERS_CACHE = createCache(SERIALIZERS_CACHE$lambda);
      SERIALIZERS_CACHE_NULLABLE = createCache(SERIALIZERS_CACHE_NULLABLE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_SerializersCache_kt_q8kf25 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_nullable(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.op().pq()) {
      tmp = isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
    } else {
      tmp = new NullableSerializer(_this__u8e3s4);
    }
    return tmp;
  }
  function ArraySerializer(kClass, elementSerializer) {
    return new ReferenceArraySerializer(kClass, elementSerializer);
  }
  function serializer_0(_this__u8e3s4) {
    return StringSerializer$getInstance();
  }
  function ListSerializer(elementSerializer) {
    return new ArrayListSerializer(elementSerializer);
  }
  function MapSerializer(keySerializer, valueSerializer) {
    return new LinkedHashMapSerializer(keySerializer, valueSerializer);
  }
  function serializer_1(_this__u8e3s4) {
    return ULongSerializer$getInstance();
  }
  function serializer_2(_this__u8e3s4) {
    return UIntSerializer$getInstance();
  }
  function serializer_3(_this__u8e3s4) {
    return UByteSerializer$getInstance();
  }
  function serializer_4(_this__u8e3s4) {
    return UShortSerializer$getInstance();
  }
  function MapEntrySerializer(keySerializer, valueSerializer) {
    return new MapEntrySerializer_0(keySerializer, valueSerializer);
  }
  function PairSerializer(keySerializer, valueSerializer) {
    return new PairSerializer_0(keySerializer, valueSerializer);
  }
  function TripleSerializer(aSerializer, bSerializer, cSerializer) {
    return new TripleSerializer_0(aSerializer, bSerializer, cSerializer);
  }
  function serializer_5(_this__u8e3s4) {
    return ByteSerializer$getInstance();
  }
  function serializer_6(_this__u8e3s4) {
    return LongSerializer$getInstance();
  }
  function serializer_7(_this__u8e3s4) {
    return IntSerializer$getInstance();
  }
  function serializer_8(_this__u8e3s4) {
    return ShortSerializer$getInstance();
  }
  function serializer_9(_this__u8e3s4) {
    return CharSerializer$getInstance();
  }
  function CharArraySerializer() {
    return CharArraySerializer$getInstance();
  }
  function serializer_10(_this__u8e3s4) {
    return DoubleSerializer$getInstance();
  }
  function DoubleArraySerializer() {
    return DoubleArraySerializer$getInstance();
  }
  function serializer_11(_this__u8e3s4) {
    return FloatSerializer$getInstance();
  }
  function FloatArraySerializer() {
    return FloatArraySerializer$getInstance();
  }
  function LongArraySerializer() {
    return LongArraySerializer$getInstance();
  }
  function ULongArraySerializer() {
    return ULongArraySerializer$getInstance();
  }
  function IntArraySerializer() {
    return IntArraySerializer$getInstance();
  }
  function UIntArraySerializer() {
    return UIntArraySerializer$getInstance();
  }
  function ShortArraySerializer() {
    return ShortArraySerializer$getInstance();
  }
  function UShortArraySerializer() {
    return UShortArraySerializer$getInstance();
  }
  function ByteArraySerializer() {
    return ByteArraySerializer$getInstance();
  }
  function UByteArraySerializer() {
    return UByteArraySerializer$getInstance();
  }
  function serializer_12(_this__u8e3s4) {
    return BooleanSerializer$getInstance();
  }
  function BooleanArraySerializer() {
    return BooleanArraySerializer$getInstance();
  }
  function serializer_13(_this__u8e3s4) {
    return UnitSerializer$getInstance();
  }
  function NothingSerializer() {
    return NothingSerializer$getInstance();
  }
  function serializer_14(_this__u8e3s4) {
    return DurationSerializer$getInstance();
  }
  function serializer_15(_this__u8e3s4) {
    return InstantSerializer$getInstance();
  }
  function serializer_16(_this__u8e3s4) {
    return UuidSerializer$getInstance();
  }
  function getContextualDescriptor(_this__u8e3s4, descriptor) {
    var tmp0_safe_receiver = get_capturedKClass(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0_safe_receiver_0 = _this__u8e3s4.lq(tmp0_safe_receiver);
      tmp = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.op();
    }
    return tmp;
  }
  function get_capturedKClass(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof ContextDescriptor) {
      tmp = _this__u8e3s4.uq_1;
    } else {
      if (_this__u8e3s4 instanceof SerialDescriptorForNullable) {
        tmp = get_capturedKClass(_this__u8e3s4.qq_1);
      } else {
        tmp = null;
      }
    }
    return tmp;
  }
  function ContextDescriptor(original, kClass) {
    this.tq_1 = original;
    this.uq_1 = kClass;
    this.vq_1 = this.tq_1.wq() + '<' + this.uq_1.o() + '>';
  }
  protoOf(ContextDescriptor).wq = function () {
    return this.vq_1;
  };
  protoOf(ContextDescriptor).equals = function (other) {
    var tmp0_elvis_lhs = other instanceof ContextDescriptor ? other : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var another = tmp;
    return equals(this.tq_1, another.tq_1) && another.uq_1.equals(this.uq_1);
  };
  protoOf(ContextDescriptor).hashCode = function () {
    var result = this.uq_1.hashCode();
    result = imul(31, result) + getStringHashCode(this.vq_1) | 0;
    return result;
  };
  protoOf(ContextDescriptor).toString = function () {
    return 'ContextDescriptor(kClass: ' + toString(this.uq_1) + ', original: ' + toString(this.tq_1) + ')';
  };
  protoOf(ContextDescriptor).xq = function () {
    return this.tq_1.xq();
  };
  protoOf(ContextDescriptor).pq = function () {
    return this.tq_1.pq();
  };
  protoOf(ContextDescriptor).yq = function () {
    return this.tq_1.yq();
  };
  protoOf(ContextDescriptor).zq = function () {
    return this.tq_1.zq();
  };
  protoOf(ContextDescriptor).ar = function () {
    return this.tq_1.ar();
  };
  protoOf(ContextDescriptor).br = function (index) {
    return this.tq_1.br(index);
  };
  protoOf(ContextDescriptor).cr = function (name) {
    return this.tq_1.cr(name);
  };
  protoOf(ContextDescriptor).dr = function (index) {
    return this.tq_1.dr(index);
  };
  protoOf(ContextDescriptor).er = function (index) {
    return this.tq_1.er(index);
  };
  protoOf(ContextDescriptor).fr = function (index) {
    return this.tq_1.fr(index);
  };
  function withContext(_this__u8e3s4, context) {
    return new ContextDescriptor(_this__u8e3s4, context);
  }
  function SerialDescriptor() {
  }
  function get_elementNames(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementNames$$inlined$Iterable$1(_this__u8e3s4);
  }
  function get_elementDescriptors(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementDescriptors$$inlined$Iterable$1(_this__u8e3s4);
  }
  function elementNames$1($this_elementNames) {
    this.hr_1 = $this_elementNames;
    this.gr_1 = $this_elementNames.zq();
  }
  protoOf(elementNames$1).u = function () {
    return this.gr_1 > 0;
  };
  protoOf(elementNames$1).v = function () {
    var tmp = this.hr_1.zq();
    var _unary__edvuaz = this.gr_1;
    this.gr_1 = _unary__edvuaz - 1 | 0;
    return this.hr_1.br(tmp - _unary__edvuaz | 0);
  };
  function elementNames$$inlined$Iterable$1($this_elementNames) {
    this.ir_1 = $this_elementNames;
  }
  protoOf(elementNames$$inlined$Iterable$1).t = function () {
    return new elementNames$1(this.ir_1);
  };
  function elementDescriptors$1($this_elementDescriptors) {
    this.kr_1 = $this_elementDescriptors;
    this.jr_1 = $this_elementDescriptors.zq();
  }
  protoOf(elementDescriptors$1).u = function () {
    return this.jr_1 > 0;
  };
  protoOf(elementDescriptors$1).v = function () {
    var tmp = this.kr_1.zq();
    var _unary__edvuaz = this.jr_1;
    this.jr_1 = _unary__edvuaz - 1 | 0;
    return this.kr_1.er(tmp - _unary__edvuaz | 0);
  };
  function elementDescriptors$$inlined$Iterable$1($this_elementDescriptors) {
    this.lr_1 = $this_elementDescriptors;
  }
  protoOf(elementDescriptors$$inlined$Iterable$1).t = function () {
    return new elementDescriptors$1(this.lr_1);
  };
  function buildClassSerialDescriptor(serialName, typeParameters, builderAction) {
    var tmp;
    if (builderAction === VOID) {
      tmp = buildClassSerialDescriptor$lambda;
    } else {
      tmp = builderAction;
    }
    builderAction = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builderAction(sdBuilder);
    return new SerialDescriptorImpl(serialName, StructureKind$CLASS$getInstance(), sdBuilder.xp_1.e1(), toList(typeParameters), sdBuilder);
  }
  function buildSerialDescriptor(serialName, kind, typeParameters, builder) {
    var tmp;
    if (builder === VOID) {
      tmp = buildSerialDescriptor$lambda;
    } else {
      tmp = builder;
    }
    builder = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!!equals(kind, StructureKind$CLASS$getInstance())) {
      var message_0 = "For StructureKind.CLASS please use 'buildClassSerialDescriptor' instead";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builder(sdBuilder);
    return new SerialDescriptorImpl(serialName, kind, sdBuilder.xp_1.e1(), toList(typeParameters), sdBuilder);
  }
  function ClassSerialDescriptorBuilder(serialName) {
    this.up_1 = serialName;
    this.vp_1 = false;
    this.wp_1 = emptyList();
    this.xp_1 = ArrayList$ArrayList_init_$Create$_0();
    this.yp_1 = HashSet$HashSet_init_$Create$();
    this.zp_1 = ArrayList$ArrayList_init_$Create$_0();
    this.aq_1 = ArrayList$ArrayList_init_$Create$_0();
    this.bq_1 = ArrayList$ArrayList_init_$Create$_0();
  }
  protoOf(ClassSerialDescriptorBuilder).mr = function (elementName, descriptor, annotations, isOptional) {
    // Inline function 'kotlin.require' call
    if (!this.yp_1.c1(elementName)) {
      var message = "Element with name '" + elementName + "' is already registered in " + this.up_1;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.collections.plusAssign' call
    this.xp_1.c1(elementName);
    // Inline function 'kotlin.collections.plusAssign' call
    this.zp_1.c1(descriptor);
    // Inline function 'kotlin.collections.plusAssign' call
    this.aq_1.c1(annotations);
    // Inline function 'kotlin.collections.plusAssign' call
    this.bq_1.c1(isOptional);
  };
  protoOf(ClassSerialDescriptorBuilder).cq = function (elementName, descriptor, annotations, isOptional, $super) {
    annotations = annotations === VOID ? emptyList() : annotations;
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.mr(elementName, descriptor, annotations, isOptional);
      tmp = Unit$instance;
    } else {
      tmp = $super.mr.call(this, elementName, descriptor, annotations, isOptional);
    }
    return tmp;
  };
  function PrimitiveSerialDescriptor(serialName, kind) {
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return PrimitiveDescriptorSafe(serialName, kind);
  }
  function SerialDescriptorImpl$_get__hashCode__18ueju($this) {
    var tmp0 = $this.yr_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, SerialDescriptorImpl$SerialDescriptorImpl$_get__hashCode_$ref_ljpskm(), null);
    return tmp0.n1();
  }
  function SerialDescriptorImpl$SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.xr_1);
    };
  }
  function SerialDescriptorImpl$SerialDescriptorImpl$_get__hashCode_$ref_ljpskm() {
    return constructCallableReference(function (p0) {
      return SerialDescriptorImpl$_get__hashCode__18ueju(p0);
    }, 1, 0, 2);
  }
  function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
    this.nr_1 = serialName;
    this.or_1 = kind;
    this.pr_1 = elementsCount;
    this.qr_1 = builder.wp_1;
    this.rr_1 = toHashSet(builder.xp_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = builder.xp_1;
    this.sr_1 = copyToArray(this_0);
    this.tr_1 = compactArray(builder.zp_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = builder.aq_1;
    this.ur_1 = copyToArray(this_1);
    this.vr_1 = toBooleanArray(builder.bq_1);
    // Inline function 'kotlin.collections.map' call
    var this_2 = withIndex(this.sr_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s = this_2.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$4 = to(item.xf_1, item.wf_1);
      destination.c1(tmp$ret$4);
    }
    this.wr_1 = toMap(destination);
    this.xr_1 = compactArray(typeParameters);
    this.yr_1 = lazy_0(SerialDescriptorImpl$SerialDescriptorImpl$_hashCode$delegate$lambda(this));
  }
  protoOf(SerialDescriptorImpl).wq = function () {
    return this.nr_1;
  };
  protoOf(SerialDescriptorImpl).xq = function () {
    return this.or_1;
  };
  protoOf(SerialDescriptorImpl).zq = function () {
    return this.pr_1;
  };
  protoOf(SerialDescriptorImpl).ar = function () {
    return this.qr_1;
  };
  protoOf(SerialDescriptorImpl).zr = function () {
    return this.rr_1;
  };
  protoOf(SerialDescriptorImpl).br = function (index) {
    return getChecked(this.sr_1, index);
  };
  protoOf(SerialDescriptorImpl).cr = function (name) {
    var tmp0_elvis_lhs = this.wr_1.t2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(SerialDescriptorImpl).dr = function (index) {
    return getChecked(this.ur_1, index);
  };
  protoOf(SerialDescriptorImpl).er = function (index) {
    return getChecked(this.tr_1, index);
  };
  protoOf(SerialDescriptorImpl).fr = function (index) {
    return getChecked_0(this.vr_1, index);
  };
  protoOf(SerialDescriptorImpl).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof SerialDescriptorImpl)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.wq() === other.wq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.xr_1, other.xr_1)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.zq() === other.zq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.zq();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.er(index).wq() === other.er(index).wq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.er(index).xq(), other.er(index).xq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(SerialDescriptorImpl).hashCode = function () {
    return SerialDescriptorImpl$_get__hashCode__18ueju(this);
  };
  protoOf(SerialDescriptorImpl).toString = function () {
    return toStringImpl(this);
  };
  function buildClassSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function buildSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  var PolymorphicKind$SEALED$instance;
  function PolymorphicKind$SEALED$getInstance() {
    if (PolymorphicKind$SEALED$instance == null)
      new PolymorphicKind$SEALED();
    return PolymorphicKind$SEALED$instance;
  }
  var PolymorphicKind$OPEN$instance;
  function PolymorphicKind$OPEN$getInstance() {
    if (PolymorphicKind$OPEN$instance == null)
      new PolymorphicKind$OPEN();
    return PolymorphicKind$OPEN$instance;
  }
  function PolymorphicKind$SEALED() {
    PolymorphicKind$SEALED$instance = this;
    PolymorphicKind.call(this);
  }
  function PolymorphicKind$OPEN() {
    PolymorphicKind$OPEN$instance = this;
    PolymorphicKind.call(this);
  }
  function PolymorphicKind() {
    SerialKind.call(this);
  }
  var SerialKind$ENUM$instance;
  function SerialKind$ENUM$getInstance() {
    if (SerialKind$ENUM$instance == null)
      new SerialKind$ENUM();
    return SerialKind$ENUM$instance;
  }
  var SerialKind$CONTEXTUAL$instance;
  function SerialKind$CONTEXTUAL$getInstance() {
    if (SerialKind$CONTEXTUAL$instance == null)
      new SerialKind$CONTEXTUAL();
    return SerialKind$CONTEXTUAL$instance;
  }
  function SerialKind$ENUM() {
    SerialKind$ENUM$instance = this;
    SerialKind.call(this);
  }
  function SerialKind$CONTEXTUAL() {
    SerialKind$CONTEXTUAL$instance = this;
    SerialKind.call(this);
  }
  function SerialKind() {
  }
  protoOf(SerialKind).toString = function () {
    return ensureNotNull(getKClassFromExpression(this).o());
  };
  protoOf(SerialKind).hashCode = function () {
    return getStringHashCode(this.toString());
  };
  var PrimitiveKind$BOOLEAN$instance;
  function PrimitiveKind$BOOLEAN$getInstance() {
    if (PrimitiveKind$BOOLEAN$instance == null)
      new PrimitiveKind$BOOLEAN();
    return PrimitiveKind$BOOLEAN$instance;
  }
  var PrimitiveKind$BYTE$instance;
  function PrimitiveKind$BYTE$getInstance() {
    if (PrimitiveKind$BYTE$instance == null)
      new PrimitiveKind$BYTE();
    return PrimitiveKind$BYTE$instance;
  }
  var PrimitiveKind$CHAR$instance;
  function PrimitiveKind$CHAR$getInstance() {
    if (PrimitiveKind$CHAR$instance == null)
      new PrimitiveKind$CHAR();
    return PrimitiveKind$CHAR$instance;
  }
  var PrimitiveKind$SHORT$instance;
  function PrimitiveKind$SHORT$getInstance() {
    if (PrimitiveKind$SHORT$instance == null)
      new PrimitiveKind$SHORT();
    return PrimitiveKind$SHORT$instance;
  }
  var PrimitiveKind$INT$instance;
  function PrimitiveKind$INT$getInstance() {
    if (PrimitiveKind$INT$instance == null)
      new PrimitiveKind$INT();
    return PrimitiveKind$INT$instance;
  }
  var PrimitiveKind$LONG$instance;
  function PrimitiveKind$LONG$getInstance() {
    if (PrimitiveKind$LONG$instance == null)
      new PrimitiveKind$LONG();
    return PrimitiveKind$LONG$instance;
  }
  var PrimitiveKind$FLOAT$instance;
  function PrimitiveKind$FLOAT$getInstance() {
    if (PrimitiveKind$FLOAT$instance == null)
      new PrimitiveKind$FLOAT();
    return PrimitiveKind$FLOAT$instance;
  }
  var PrimitiveKind$DOUBLE$instance;
  function PrimitiveKind$DOUBLE$getInstance() {
    if (PrimitiveKind$DOUBLE$instance == null)
      new PrimitiveKind$DOUBLE();
    return PrimitiveKind$DOUBLE$instance;
  }
  var PrimitiveKind$STRING$instance;
  function PrimitiveKind$STRING$getInstance() {
    if (PrimitiveKind$STRING$instance == null)
      new PrimitiveKind$STRING();
    return PrimitiveKind$STRING$instance;
  }
  function PrimitiveKind$BOOLEAN() {
    PrimitiveKind$BOOLEAN$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$BYTE() {
    PrimitiveKind$BYTE$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$CHAR() {
    PrimitiveKind$CHAR$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$SHORT() {
    PrimitiveKind$SHORT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$INT() {
    PrimitiveKind$INT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$LONG() {
    PrimitiveKind$LONG$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$FLOAT() {
    PrimitiveKind$FLOAT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$DOUBLE() {
    PrimitiveKind$DOUBLE$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$STRING() {
    PrimitiveKind$STRING$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind() {
    SerialKind.call(this);
  }
  var StructureKind$CLASS$instance;
  function StructureKind$CLASS$getInstance() {
    if (StructureKind$CLASS$instance == null)
      new StructureKind$CLASS();
    return StructureKind$CLASS$instance;
  }
  var StructureKind$LIST$instance;
  function StructureKind$LIST$getInstance() {
    if (StructureKind$LIST$instance == null)
      new StructureKind$LIST();
    return StructureKind$LIST$instance;
  }
  var StructureKind$MAP$instance;
  function StructureKind$MAP$getInstance() {
    if (StructureKind$MAP$instance == null)
      new StructureKind$MAP();
    return StructureKind$MAP$instance;
  }
  var StructureKind$OBJECT$instance;
  function StructureKind$OBJECT$getInstance() {
    if (StructureKind$OBJECT$instance == null)
      new StructureKind$OBJECT();
    return StructureKind$OBJECT$instance;
  }
  function StructureKind$CLASS() {
    StructureKind$CLASS$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$LIST() {
    StructureKind$LIST$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$MAP() {
    StructureKind$MAP$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$OBJECT() {
    StructureKind$OBJECT$instance = this;
    StructureKind.call(this);
  }
  function StructureKind() {
    SerialKind.call(this);
  }
  var AbstractDecoder$static_init_state;
  function AbstractDecoder$static_init() {
    var state = AbstractDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractDecoder);
    }
    AbstractDecoder$static_init_state = 0;
  }
  function AbstractDecoder() {
    AbstractDecoder$static_init();
  }
  protoOf(AbstractDecoder).as = function () {
    throw SerializationException$SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(AbstractDecoder).bs = function () {
    return true;
  };
  protoOf(AbstractDecoder).cs = function () {
    return null;
  };
  protoOf(AbstractDecoder).ds = function () {
    var tmp = this.as();
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).es = function () {
    var tmp = this.as();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).fs = function () {
    var tmp = this.as();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).gs = function () {
    var tmp = this.as();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).hs = function () {
    var tmp = this.as();
    return tmp instanceof Long ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).is = function () {
    var tmp = this.as();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).js = function () {
    var tmp = this.as();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ks = function () {
    var tmp = this.as();
    return tmp instanceof Char ? tmp.x1_1 : THROW_CCE();
  };
  protoOf(AbstractDecoder).ls = function () {
    var tmp = this.as();
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ms = function (enumDescriptor) {
    var tmp = this.as();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).ns = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).os = function (deserializer, previousValue) {
    return this.ps(deserializer);
  };
  protoOf(AbstractDecoder).qs = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).rs = function (descriptor) {
  };
  protoOf(AbstractDecoder).ss = function (descriptor, index) {
    return this.ds();
  };
  protoOf(AbstractDecoder).ts = function (descriptor, index) {
    return this.es();
  };
  protoOf(AbstractDecoder).us = function (descriptor, index) {
    return this.fs();
  };
  protoOf(AbstractDecoder).vs = function (descriptor, index) {
    return this.gs();
  };
  protoOf(AbstractDecoder).ws = function (descriptor, index) {
    return this.hs();
  };
  protoOf(AbstractDecoder).xs = function (descriptor, index) {
    return this.is();
  };
  protoOf(AbstractDecoder).ys = function (descriptor, index) {
    return this.js();
  };
  protoOf(AbstractDecoder).zs = function (descriptor, index) {
    return this.ks();
  };
  protoOf(AbstractDecoder).at = function (descriptor, index) {
    return this.ls();
  };
  protoOf(AbstractDecoder).bt = function (descriptor, index) {
    return this.ns(descriptor.er(index));
  };
  protoOf(AbstractDecoder).ct = function (descriptor, index, deserializer, previousValue) {
    return this.os(deserializer, previousValue);
  };
  protoOf(AbstractDecoder).et = function (descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
    var isNullabilitySupported = deserializer.op().pq();
    var tmp;
    if (isNullabilitySupported || this.bs()) {
      tmp = this.os(deserializer, previousValue);
    } else {
      tmp = this.cs();
    }
    return tmp;
  };
  function AbstractEncoder() {
  }
  protoOf(AbstractEncoder).qs = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).rs = function (descriptor) {
  };
  protoOf(AbstractEncoder).jt = function (descriptor, index) {
    return true;
  };
  protoOf(AbstractEncoder).kt = function (value) {
    throw SerializationException$SerializationException_init_$Create$_0('Non-serializable ' + toString(getKClassFromExpression(value)) + ' is not supported by ' + toString(getKClassFromExpression(this)) + ' encoder');
  };
  protoOf(AbstractEncoder).lt = function () {
    throw SerializationException$SerializationException_init_$Create$_0("'null' is not supported by default");
  };
  protoOf(AbstractEncoder).mt = function (value) {
    return this.kt(value);
  };
  protoOf(AbstractEncoder).nt = function (value) {
    return this.kt(value);
  };
  protoOf(AbstractEncoder).ot = function (value) {
    return this.kt(value);
  };
  protoOf(AbstractEncoder).pt = function (value) {
    return this.kt(value);
  };
  protoOf(AbstractEncoder).qt = function (value) {
    return this.kt(value);
  };
  protoOf(AbstractEncoder).rt = function (value) {
    return this.kt(value);
  };
  protoOf(AbstractEncoder).st = function (value) {
    return this.kt(value);
  };
  protoOf(AbstractEncoder).tt = function (value) {
    return this.kt(new Char(value));
  };
  protoOf(AbstractEncoder).ut = function (value) {
    return this.kt(value);
  };
  protoOf(AbstractEncoder).vt = function (enumDescriptor, index) {
    return this.kt(index);
  };
  protoOf(AbstractEncoder).wt = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).xt = function (descriptor, index, value) {
    if (this.jt(descriptor, index)) {
      this.mt(value);
    }
  };
  protoOf(AbstractEncoder).yt = function (descriptor, index, value) {
    if (this.jt(descriptor, index)) {
      this.nt(value);
    }
  };
  protoOf(AbstractEncoder).zt = function (descriptor, index, value) {
    if (this.jt(descriptor, index)) {
      this.ot(value);
    }
  };
  protoOf(AbstractEncoder).au = function (descriptor, index, value) {
    if (this.jt(descriptor, index)) {
      this.pt(value);
    }
  };
  protoOf(AbstractEncoder).bu = function (descriptor, index, value) {
    if (this.jt(descriptor, index)) {
      this.qt(value);
    }
  };
  protoOf(AbstractEncoder).cu = function (descriptor, index, value) {
    if (this.jt(descriptor, index)) {
      this.rt(value);
    }
  };
  protoOf(AbstractEncoder).du = function (descriptor, index, value) {
    if (this.jt(descriptor, index)) {
      this.st(value);
    }
  };
  protoOf(AbstractEncoder).eu = function (descriptor, index, value) {
    if (this.jt(descriptor, index)) {
      this.tt(value);
    }
  };
  protoOf(AbstractEncoder).fu = function (descriptor, index, value) {
    if (this.jt(descriptor, index)) {
      this.ut(value);
    }
  };
  protoOf(AbstractEncoder).gu = function (descriptor, index) {
    return this.jt(descriptor, index) ? this.wt(descriptor.er(index)) : NoOpEncoder$getInstance();
  };
  protoOf(AbstractEncoder).hu = function (descriptor, index, serializer, value) {
    if (this.jt(descriptor, index)) {
      this.iu(serializer, value);
    }
  };
  protoOf(AbstractEncoder).ju = function (descriptor, index, serializer, value) {
    if (this.jt(descriptor, index)) {
      this.ku(serializer, value);
    }
  };
  function Decoder() {
  }
  function CompositeDecoder() {
  }
  function Encoder() {
  }
  function CompositeEncoder() {
  }
  function AbstractPolymorphicSerializer$decodeSequentially($this, compositeDecoder) {
    var klassName = compositeDecoder.at($this.op(), 0);
    var serializer = findPolymorphicSerializer($this, compositeDecoder, klassName);
    return compositeDecoder.dt($this.op(), 1, serializer);
  }
  function AbstractPolymorphicSerializer() {
  }
  protoOf(AbstractPolymorphicSerializer).gq = function (encoder, value) {
    var actualSerializer = findPolymorphicSerializer_0(this, encoder, value);
    // Inline function 'kotlinx.serialization.encoding.encodeStructure' call
    var descriptor = this.op();
    var composite = encoder.qs(descriptor);
    composite.fu(this.op(), 0, actualSerializer.op().wq());
    var tmp = this.op();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var tmp$ret$2 = isInterface(actualSerializer, SerializationStrategy) ? actualSerializer : THROW_CCE();
    composite.hu(tmp, 1, tmp$ret$2, value);
    composite.rs(descriptor);
  };
  protoOf(AbstractPolymorphicSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.gq(encoder, tmp);
  };
  protoOf(AbstractPolymorphicSerializer).qp = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.op();
    var composite = decoder.qs(descriptor);
    var tmp$ret$1;
    $l$block: {
      var klassName = null;
      var value = null;
      if (composite.gt()) {
        tmp$ret$1 = AbstractPolymorphicSerializer$decodeSequentially(this, composite);
        break $l$block;
      }
      mainLoop: while (true) {
        var index = composite.ht(this.op());
        switch (index) {
          case -1:
            break mainLoop;
          case 0:
            klassName = composite.at(this.op(), index);
            break;
          case 1:
            var tmp0 = klassName;
            var tmp$ret$2;
            $l$block_0: {
              // Inline function 'kotlin.requireNotNull' call
              if (tmp0 == null) {
                var message = 'Cannot read polymorphic value before its type token';
                throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
              } else {
                tmp$ret$2 = tmp0;
                break $l$block_0;
              }
            }

            klassName = tmp$ret$2;
            var serializer = findPolymorphicSerializer(this, composite, klassName);
            value = composite.dt(this.op(), index, serializer);
            break;
          default:
            var tmp0_elvis_lhs = klassName;
            throw SerializationException$SerializationException_init_$Create$_0('Invalid index in polymorphic deserialization of ' + (tmp0_elvis_lhs == null ? 'unknown class' : tmp0_elvis_lhs) + ('\n Expected 0, 1 or DECODE_DONE(-1), but found ' + index));
        }
      }
      var tmp0_0 = value;
      var tmp$ret$4;
      $l$block_1: {
        // Inline function 'kotlin.requireNotNull' call
        if (tmp0_0 == null) {
          var message_0 = 'Polymorphic value has not been read for class ' + klassName;
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
        } else {
          tmp$ret$4 = tmp0_0;
          break $l$block_1;
        }
      }
      var tmp = tmp$ret$4;
      tmp$ret$1 = !(tmp == null) ? tmp : THROW_CCE();
    }
    var result = tmp$ret$1;
    composite.rs(descriptor);
    return result;
  };
  protoOf(AbstractPolymorphicSerializer).rp = function (decoder, klassName) {
    return decoder.ft().ou(this.sp(), klassName);
  };
  protoOf(AbstractPolymorphicSerializer).tp = function (encoder, value) {
    return encoder.ft().pu(this.sp(), value);
  };
  function throwSubtypeNotRegistered(subClassName, baseClass) {
    var scope = "in the polymorphic scope of '" + baseClass.o() + "'";
    throw SerializationException$SerializationException_init_$Create$_0(subClassName == null ? 'Class discriminator was missing and no default serializers were registered ' + scope + '.' : "Serializer for subclass '" + subClassName + "' is not found " + scope + '.\n' + ("Check if class with serial name '" + subClassName + "' exists and serializer is registered in a corresponding SerializersModule.\n") + ("To be registered automatically, class '" + subClassName + "' has to be '@Serializable', and the base class '" + baseClass.o() + "' has to be sealed and '@Serializable'."));
  }
  function throwSubtypeNotRegistered_0(subClass, baseClass) {
    var tmp0_elvis_lhs = subClass.o();
    throwSubtypeNotRegistered(tmp0_elvis_lhs == null ? toString(subClass) : tmp0_elvis_lhs, baseClass);
  }
  var NothingSerializer$instance;
  function NothingSerializer$getInstance() {
    if (NothingSerializer$instance == null)
      new NothingSerializer_0();
    return NothingSerializer$instance;
  }
  function NothingSerializer_0() {
    NothingSerializer$instance = this;
    this.qu_1 = NothingSerialDescriptor$getInstance();
  }
  protoOf(NothingSerializer_0).op = function () {
    return this.qu_1;
  };
  protoOf(NothingSerializer_0).ru = function (encoder, value) {
    throw SerializationException$SerializationException_init_$Create$_0("'kotlin.Nothing' cannot be serialized");
  };
  protoOf(NothingSerializer_0).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    var tmp_0;
    if (false) {
      tmp_0 = tmp;
    } else {
      tmp_0 = THROW_CCE();
    }
    return this.ru(encoder, tmp_0);
  };
  protoOf(NothingSerializer_0).qp = function (decoder) {
    throw SerializationException$SerializationException_init_$Create$_0("'kotlin.Nothing' does not have instances");
  };
  var DurationSerializer$instance;
  function DurationSerializer$getInstance() {
    if (DurationSerializer$instance == null)
      new DurationSerializer();
    return DurationSerializer$instance;
  }
  function DurationSerializer() {
    DurationSerializer$instance = this;
    this.su_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Duration', PrimitiveKind$STRING$getInstance());
  }
  protoOf(DurationSerializer).op = function () {
    return this.su_1;
  };
  protoOf(DurationSerializer).tu = function (encoder, value) {
    encoder.ut(Duration$toIsoString_impl_5nxjoi(value));
  };
  protoOf(DurationSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.tu(encoder, tmp instanceof Duration ? tmp.gm_1 : THROW_CCE());
  };
  protoOf(DurationSerializer).uu = function (decoder) {
    return Duration$Companion$getInstance().hm(decoder.ls());
  };
  protoOf(DurationSerializer).qp = function (decoder) {
    return new Duration(this.uu(decoder));
  };
  var InstantSerializer$instance;
  function InstantSerializer$getInstance() {
    if (InstantSerializer$instance == null)
      new InstantSerializer();
    return InstantSerializer$instance;
  }
  function InstantSerializer() {
    InstantSerializer$instance = this;
    this.vu_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Instant', PrimitiveKind$STRING$getInstance());
  }
  protoOf(InstantSerializer).op = function () {
    return this.vu_1;
  };
  protoOf(InstantSerializer).wu = function (encoder, value) {
    encoder.ut(value.toString());
  };
  protoOf(InstantSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.wu(encoder, tmp instanceof Instant ? tmp : THROW_CCE());
  };
  protoOf(InstantSerializer).qp = function (decoder) {
    return Instant$Companion$getInstance().tm(decoder.ls());
  };
  var UuidSerializer$instance;
  function UuidSerializer$getInstance() {
    if (UuidSerializer$instance == null)
      new UuidSerializer();
    return UuidSerializer$instance;
  }
  function UuidSerializer() {
    UuidSerializer$instance = this;
    this.xu_1 = new PrimitiveSerialDescriptor_0('kotlin.uuid.Uuid', PrimitiveKind$STRING$getInstance());
  }
  protoOf(UuidSerializer).op = function () {
    return this.xu_1;
  };
  protoOf(UuidSerializer).yu = function (encoder, value) {
    encoder.ut(value.toString());
  };
  protoOf(UuidSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.yu(encoder, tmp instanceof Uuid ? tmp : THROW_CCE());
  };
  protoOf(UuidSerializer).qp = function (decoder) {
    return Uuid$Companion$getInstance().zn(decoder.ls());
  };
  function CachedNames() {
  }
  function ArrayClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayClassDesc).wq = function () {
    return 'kotlin.Array';
  };
  function ArrayListClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayListClassDesc).wq = function () {
    return 'kotlin.collections.ArrayList';
  };
  function LinkedHashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.LinkedHashMap', keyDesc, valueDesc);
  }
  function HashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(HashSetClassDesc).wq = function () {
    return 'kotlin.collections.HashSet';
  };
  function LinkedHashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(LinkedHashSetClassDesc).wq = function () {
    return 'kotlin.collections.LinkedHashSet';
  };
  function HashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.HashMap', keyDesc, valueDesc);
  }
  function ListLikeDescriptor(elementDescriptor) {
    this.bv_1 = elementDescriptor;
    this.cv_1 = 1;
  }
  protoOf(ListLikeDescriptor).xq = function () {
    return StructureKind$LIST$getInstance();
  };
  protoOf(ListLikeDescriptor).zq = function () {
    return this.cv_1;
  };
  protoOf(ListLikeDescriptor).br = function (index) {
    requireNonNegativeIndex(index, this.wq());
    return index.toString();
  };
  protoOf(ListLikeDescriptor).cr = function (name) {
    var tmp0_safe_receiver = toIntOrNull(name);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver >= 0) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
  };
  protoOf(ListLikeDescriptor).fr = function (index) {
    requireNonNegativeIndex(index, this.wq());
    return false;
  };
  protoOf(ListLikeDescriptor).dr = function (index) {
    requireNonNegativeIndex(index, this.wq());
    return emptyList();
  };
  protoOf(ListLikeDescriptor).er = function (index) {
    requireNonNegativeIndex(index, this.wq());
    return this.bv_1;
  };
  protoOf(ListLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ListLikeDescriptor))
      return false;
    if (equals(this.bv_1, other.bv_1) && this.wq() === other.wq())
      return true;
    return false;
  };
  protoOf(ListLikeDescriptor).hashCode = function () {
    return imul(hashCode(this.bv_1), 31) + getStringHashCode(this.wq()) | 0;
  };
  protoOf(ListLikeDescriptor).toString = function () {
    return this.wq() + '(' + toString(this.bv_1) + ')';
  };
  function MapLikeDescriptor(serialName, keyDescriptor, valueDescriptor) {
    this.fv_1 = serialName;
    this.gv_1 = keyDescriptor;
    this.hv_1 = valueDescriptor;
    this.iv_1 = 2;
  }
  protoOf(MapLikeDescriptor).wq = function () {
    return this.fv_1;
  };
  protoOf(MapLikeDescriptor).xq = function () {
    return StructureKind$MAP$getInstance();
  };
  protoOf(MapLikeDescriptor).zq = function () {
    return this.iv_1;
  };
  protoOf(MapLikeDescriptor).br = function (index) {
    requireNonNegativeIndex(index, this.wq());
    return index.toString();
  };
  protoOf(MapLikeDescriptor).cr = function (name) {
    var tmp0_safe_receiver = toIntOrNull(name);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver >= 0) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
  };
  protoOf(MapLikeDescriptor).fr = function (index) {
    requireNonNegativeIndex(index, this.wq());
    return false;
  };
  protoOf(MapLikeDescriptor).dr = function (index) {
    requireNonNegativeIndex(index, this.wq());
    return emptyList();
  };
  protoOf(MapLikeDescriptor).er = function (index) {
    requireNonNegativeIndex(index, this.wq());
    switch (index % 2 | 0) {
      case 0:
        var tmp = this.gv_1;
        break;
      case 1:
        tmp = this.hv_1;
        break;
      default:
        // Inline function 'kotlin.error' call

        var message = 'Unreached';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapLikeDescriptor))
      return false;
    if (!(this.wq() === other.wq()))
      return false;
    if (!equals(this.gv_1, other.gv_1))
      return false;
    if (!equals(this.hv_1, other.hv_1))
      return false;
    return true;
  };
  protoOf(MapLikeDescriptor).hashCode = function () {
    var result = getStringHashCode(this.wq());
    result = imul(31, result) + hashCode(this.gv_1) | 0;
    result = imul(31, result) + hashCode(this.hv_1) | 0;
    return result;
  };
  protoOf(MapLikeDescriptor).toString = function () {
    return this.wq() + '(' + toString(this.gv_1) + ', ' + toString(this.hv_1) + ')';
  };
  function requireNonNegativeIndex(index, name) {
    if (index < 0)
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Illegal index ' + index + ', ' + name + ' expects only non-negative indices');
  }
  function PrimitiveArrayDescriptor(primitive) {
    ListLikeDescriptor.call(this, primitive);
    this.pv_1 = primitive.wq() + 'Array';
  }
  protoOf(PrimitiveArrayDescriptor).wq = function () {
    return this.pv_1;
  };
  function ReferenceArraySerializer(kClass, eSerializer) {
    CollectionLikeSerializer.call(this, eSerializer);
    this.rv_1 = kClass;
    this.sv_1 = new ArrayClassDesc(eSerializer.op());
  }
  protoOf(ReferenceArraySerializer).op = function () {
    return this.sv_1;
  };
  protoOf(ReferenceArraySerializer).tv = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ReferenceArraySerializer).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.tv(isArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).vv = function (_this__u8e3s4) {
    return arrayIterator(_this__u8e3s4);
  };
  protoOf(ReferenceArraySerializer).wv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.vv(isArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).xv = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.arrayListOf' call
      return ArrayList$ArrayList_init_$Create$_0();
    }
    return ArrayList$ArrayList_init_$Create$(initialCapacityHint);
  };
  protoOf(ReferenceArraySerializer).yv = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(ReferenceArraySerializer).zv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.yv(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).aw = function (_this__u8e3s4) {
    return toNativeArrayImpl(_this__u8e3s4, this.rv_1);
  };
  protoOf(ReferenceArraySerializer).bw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.aw(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).cw = function (_this__u8e3s4, expectedSize) {
    var expectedCapacity = coerceAtLeast(expectedSize, 0);
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$(expectedCapacity);
    addAll(this_0, _this__u8e3s4);
    return this_0;
  };
  protoOf(ReferenceArraySerializer).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.cw(isArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ReferenceArraySerializer).ew = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.y2(index, element);
  };
  protoOf(ReferenceArraySerializer).fw = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ew(tmp instanceof ArrayList ? tmp : THROW_CCE(), index, element);
  };
  function ArrayListSerializer(element) {
    CollectionSerializer.call(this, element);
    this.nw_1 = new ArrayListClassDesc(element.op());
  }
  protoOf(ArrayListSerializer).op = function () {
    return this.nw_1;
  };
  protoOf(ArrayListSerializer).xv = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.arrayListOf' call
      return ArrayList$ArrayList_init_$Create$_0();
    }
    return ArrayList$ArrayList_init_$Create$(initialCapacityHint);
  };
  protoOf(ArrayListSerializer).ow = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(ArrayListSerializer).zv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ow(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ArrayListSerializer).pw = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(ArrayListSerializer).bw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.pw(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ArrayListSerializer).qw = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof ArrayList) {
      // Inline function 'kotlin.also' call
      _this__u8e3s4.w5(expectedSize);
      return _this__u8e3s4;
    }
    if (expectedSize === _this__u8e3s4.e1())
      return ArrayList$ArrayList_init_$Create$_1(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$(expectedSize);
    this_0.i1(_this__u8e3s4);
    return this_0;
  };
  protoOf(ArrayListSerializer).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.qw(isInterface(tmp, KtList) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ArrayListSerializer).rw = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.y2(index, element);
  };
  protoOf(ArrayListSerializer).fw = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.rw(tmp instanceof ArrayList ? tmp : THROW_CCE(), index, element);
  };
  function LinkedHashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.xw_1 = new LinkedHashMapClassDesc(kSerializer.op(), vSerializer.op());
  }
  protoOf(LinkedHashMapSerializer).op = function () {
    return this.xw_1;
  };
  protoOf(LinkedHashMapSerializer).yw = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(LinkedHashMapSerializer).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.yw(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).zw = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.l1().t();
  };
  protoOf(LinkedHashMapSerializer).wv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.zw(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).xv = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return LinkedHashMap$LinkedHashMap_init_$Create$();
    return newLinkedHashMap(initialCapacityHint);
  };
  protoOf(LinkedHashMapSerializer).ax = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.e1(), 2);
  };
  protoOf(LinkedHashMapSerializer).zv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ax(tmp instanceof LinkedHashMap ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).bx = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashMapSerializer).bw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.bx(tmp instanceof LinkedHashMap ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).cx = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof LinkedHashMap)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return LinkedHashMap$LinkedHashMap_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newLinkedHashMap(expectedSize);
    this_0.c3(_this__u8e3s4);
    return this_0;
  };
  protoOf(LinkedHashMapSerializer).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.cx(isInterface(tmp, KtMap) ? tmp : THROW_CCE(), expectedSize);
  };
  function HashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.ix_1 = new HashSetClassDesc(eSerializer.op());
  }
  protoOf(HashSetSerializer).op = function () {
    return this.ix_1;
  };
  protoOf(HashSetSerializer).xv = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return HashSet$HashSet_init_$Create$();
    return newHashSet(initialCapacityHint);
  };
  protoOf(HashSetSerializer).jx = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(HashSetSerializer).zv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.jx(tmp instanceof HashSet ? tmp : THROW_CCE());
  };
  protoOf(HashSetSerializer).kx = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashSetSerializer).bw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.kx(tmp instanceof HashSet ? tmp : THROW_CCE());
  };
  protoOf(HashSetSerializer).lx = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof HashSet)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return HashSet$HashSet_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newHashSet(expectedSize);
    this_0.i1(_this__u8e3s4);
    return this_0;
  };
  protoOf(HashSetSerializer).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.lx(isInterface(tmp, KtSet) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(HashSetSerializer).mx = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.c1(element);
  };
  protoOf(HashSetSerializer).fw = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.mx(tmp instanceof HashSet ? tmp : THROW_CCE(), index, element);
  };
  function LinkedHashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.ox_1 = new LinkedHashSetClassDesc(eSerializer.op());
  }
  protoOf(LinkedHashSetSerializer).op = function () {
    return this.ox_1;
  };
  protoOf(LinkedHashSetSerializer).xv = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.linkedSetOf' call
      return LinkedHashSet$LinkedHashSet_init_$Create$();
    }
    return newLinkedHashSet(initialCapacityHint);
  };
  protoOf(LinkedHashSetSerializer).px = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(LinkedHashSetSerializer).zv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.px(tmp instanceof LinkedHashSet ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).qx = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashSetSerializer).bw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.qx(tmp instanceof LinkedHashSet ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).lx = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof LinkedHashSet)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return LinkedHashSet$LinkedHashSet_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newLinkedHashSet(expectedSize);
    this_0.i1(_this__u8e3s4);
    return this_0;
  };
  protoOf(LinkedHashSetSerializer).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.lx(isInterface(tmp, KtSet) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(LinkedHashSetSerializer).rx = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.c1(element);
  };
  protoOf(LinkedHashSetSerializer).fw = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.rx(tmp instanceof LinkedHashSet ? tmp : THROW_CCE(), index, element);
  };
  function HashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.ux_1 = new HashMapClassDesc(kSerializer.op(), vSerializer.op());
  }
  protoOf(HashMapSerializer).op = function () {
    return this.ux_1;
  };
  protoOf(HashMapSerializer).yw = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(HashMapSerializer).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.yw(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).zw = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.l1().t();
  };
  protoOf(HashMapSerializer).wv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.zw(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).xv = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return HashMap$HashMap_init_$Create$();
    return newHashMap(initialCapacityHint);
  };
  protoOf(HashMapSerializer).vx = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.e1(), 2);
  };
  protoOf(HashMapSerializer).zv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.vx(tmp instanceof HashMap ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).wx = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashMapSerializer).bw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.wx(tmp instanceof HashMap ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).cx = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof HashMap)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.e1())
      return HashMap$HashMap_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newHashMap(expectedSize);
    this_0.c3(_this__u8e3s4);
    return this_0;
  };
  protoOf(HashMapSerializer).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.cx(isInterface(tmp, KtMap) ? tmp : THROW_CCE(), expectedSize);
  };
  function CollectionLikeSerializer(elementSerializer) {
    AbstractCollectionSerializer.call(this);
    this.gw_1 = elementSerializer;
  }
  protoOf(CollectionLikeSerializer).hw = function (encoder, value) {
    var size = this.uv(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.op();
    var composite = encoder.mu(descriptor, size);
    var iterator = this.wv(value);
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        composite.hu(this.op(), index, this.gw_1, iterator.v());
      }
       while (inductionVariable < size);
    composite.rs(descriptor);
  };
  protoOf(CollectionLikeSerializer).pp = function (encoder, value) {
    return this.hw(encoder, value);
  };
  protoOf(CollectionLikeSerializer).iw = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.jw(decoder, startIndex + index | 0, builder, false);
      }
       while (inductionVariable < size);
  };
  protoOf(CollectionLikeSerializer).jw = function (decoder, index, builder, checkIndex) {
    this.fw(builder, index, decoder.dt(this.op(), index, this.gw_1));
  };
  function CollectionSerializer(element) {
    CollectionLikeSerializer.call(this, element);
  }
  protoOf(CollectionSerializer).tw = function (_this__u8e3s4) {
    return _this__u8e3s4.e1();
  };
  protoOf(CollectionSerializer).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.tw(isInterface(tmp, Collection) ? tmp : THROW_CCE());
  };
  protoOf(CollectionSerializer).uw = function (_this__u8e3s4) {
    return _this__u8e3s4.t();
  };
  protoOf(CollectionSerializer).wv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.uw(isInterface(tmp, Collection) ? tmp : THROW_CCE());
  };
  function MapLikeSerializer(keySerializer, valueSerializer) {
    AbstractCollectionSerializer.call(this);
    this.dx_1 = keySerializer;
    this.ex_1 = valueSerializer;
  }
  protoOf(MapLikeSerializer).fx = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var progression = step(until(0, imul(size, 2)), 2);
    var inductionVariable = progression.q1_1;
    var last = progression.r1_1;
    var step_0 = progression.s1_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        this.gx(decoder, startIndex + index | 0, builder, false);
      }
       while (!(index === last));
  };
  protoOf(MapLikeSerializer).iw = function (decoder, builder, startIndex, size) {
    var tmp = ensureNotNull(builder);
    return this.fx(decoder, isInterface(tmp, KtMutableMap) ? tmp : THROW_CCE(), startIndex, size);
  };
  protoOf(MapLikeSerializer).gx = function (decoder, index, builder, checkIndex) {
    var key = decoder.dt(this.op(), index, this.dx_1);
    var tmp;
    if (checkIndex) {
      // Inline function 'kotlin.also' call
      var this_0 = decoder.ht(this.op());
      // Inline function 'kotlin.require' call
      if (!(this_0 === (index + 1 | 0))) {
        var message = 'Value must follow key in a map, index for key: ' + index + ', returned index for value: ' + this_0;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
      tmp = this_0;
    } else {
      tmp = index + 1 | 0;
    }
    var vIndex = tmp;
    var tmp_0;
    var tmp_1;
    if (builder.r2(key)) {
      tmp_1 = !(this.ex_1.op().xq() instanceof PrimitiveKind);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = decoder.ct(this.op(), vIndex, this.ex_1, getValue(builder, key));
    } else {
      tmp_0 = decoder.dt(this.op(), vIndex, this.ex_1);
    }
    var value = tmp_0;
    // Inline function 'kotlin.collections.set' call
    builder.a3(key, value);
  };
  protoOf(MapLikeSerializer).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.gx(decoder, index, isInterface(tmp, KtMutableMap) ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(MapLikeSerializer).hw = function (encoder, value) {
    var size = this.uv(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.op();
    var composite = encoder.mu(descriptor, size);
    var iterator = this.wv(value);
    var index = 0;
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = iterator;
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var k = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var v = element.n1();
      var tmp = this.op();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      composite.hu(tmp, _unary__edvuaz, this.dx_1, k);
      var tmp_0 = this.op();
      var _unary__edvuaz_0 = index;
      index = _unary__edvuaz_0 + 1 | 0;
      composite.hu(tmp_0, _unary__edvuaz_0, this.ex_1, v);
    }
    composite.rs(descriptor);
  };
  protoOf(MapLikeSerializer).pp = function (encoder, value) {
    return this.hw(encoder, value);
  };
  function newLinkedHashMap(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return LinkedHashMap$LinkedHashMap_init_$Create$_1(capacity);
  }
  function newHashSet(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return HashSet$HashSet_init_$Create$_1(capacity);
  }
  function newLinkedHashSet(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return LinkedHashSet$LinkedHashSet_init_$Create$_1(capacity);
  }
  function newHashMap(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return HashMap$HashMap_init_$Create$_1(capacity);
  }
  function AbstractCollectionSerializer() {
  }
  protoOf(AbstractCollectionSerializer).lw = function (decoder, previous) {
    var compositeDecoder = decoder.qs(this.op());
    var expectedSize = compositeDecoder.it(this.op());
    // Inline function 'kotlin.require' call
    if (!(expectedSize >= -1)) {
      var message = 'Decoded collection size should be either non-negative, or -1 (meaning, unknown). Was: ' + expectedSize;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    if (!(previous == null)) {
      tmp = this.dw(previous, this.uv(previous) + coerceAtLeast(expectedSize, 0) | 0);
    } else {
      tmp = this.xv(expectedSize);
    }
    var builder = tmp;
    var startIndex = this.zv(builder);
    if (compositeDecoder.gt()) {
      this.iw(compositeDecoder, builder, startIndex, expectedSize);
    } else {
      $l$loop: while (true) {
        var index = compositeDecoder.ht(this.op());
        if (index === -1)
          break $l$loop;
        this.kw(compositeDecoder, startIndex + index | 0, builder);
      }
    }
    compositeDecoder.rs(this.op());
    return this.bw(builder);
  };
  protoOf(AbstractCollectionSerializer).qp = function (decoder) {
    return this.lw(decoder, null);
  };
  protoOf(AbstractCollectionSerializer).kw = function (decoder, index, builder, checkIndex, $super) {
    checkIndex = checkIndex === VOID ? true : checkIndex;
    var tmp;
    if ($super === VOID) {
      this.jw(decoder, index, builder, checkIndex);
      tmp = Unit$instance;
    } else {
      tmp = $super.jw.call(this, decoder, index, builder, checkIndex);
    }
    return tmp;
  };
  function PrimitiveArraySerializer(primitiveSerializer) {
    CollectionLikeSerializer.call(this, primitiveSerializer);
    this.yx_1 = new PrimitiveArrayDescriptor(primitiveSerializer.op());
  }
  protoOf(PrimitiveArraySerializer).op = function () {
    return this.yx_1;
  };
  protoOf(PrimitiveArraySerializer).zx = function (_this__u8e3s4) {
    return _this__u8e3s4.ay();
  };
  protoOf(PrimitiveArraySerializer).zv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.zx(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).by = function (_this__u8e3s4) {
    return _this__u8e3s4.cy();
  };
  protoOf(PrimitiveArraySerializer).bw = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.by(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).dy = function (_this__u8e3s4) {
    // Inline function 'kotlin.error' call
    var message = 'This method lead to boxing and must not be used, use writeContents instead';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).wv = function (_this__u8e3s4) {
    return this.dy(_this__u8e3s4);
  };
  protoOf(PrimitiveArraySerializer).ey = function (_this__u8e3s4, index, element) {
    // Inline function 'kotlin.error' call
    var message = 'This method lead to boxing and must not be used, use Builder.append instead';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).fw = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ey(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE(), index, element);
  };
  protoOf(PrimitiveArraySerializer).xv = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return this.fy();
    return this.gy(initialCapacityHint);
  };
  protoOf(PrimitiveArraySerializer).jy = function (encoder, value) {
    var size = this.uv(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.yx_1;
    var composite = encoder.mu(descriptor, size);
    this.iy(composite, value, size);
    composite.rs(descriptor);
  };
  protoOf(PrimitiveArraySerializer).pp = function (encoder, value) {
    return this.jy(encoder, value);
  };
  protoOf(PrimitiveArraySerializer).hw = function (encoder, value) {
    return this.jy(encoder, value);
  };
  protoOf(PrimitiveArraySerializer).qp = function (decoder) {
    return this.lw(decoder, null);
  };
  function PrimitiveArrayBuilder() {
  }
  protoOf(PrimitiveArrayBuilder).ly = function (requiredCapacity, $super) {
    requiredCapacity = requiredCapacity === VOID ? this.ay() + 1 | 0 : requiredCapacity;
    var tmp;
    if ($super === VOID) {
      this.ky(requiredCapacity);
      tmp = Unit$instance;
    } else {
      tmp = $super.ky.call(this, requiredCapacity);
    }
    return tmp;
  };
  var ElementMarker$Companion$instance;
  function ElementMarker$Companion$getInstance() {
    ElementMarker$static_init();
    return ElementMarker$Companion$instance;
  }
  var ElementMarker$static_init_state;
  function ElementMarker$static_init() {
    var state = ElementMarker$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ElementMarker);
    }
    ElementMarker$static_init_state = 0;
    try {
      if (ElementMarker$Companion$instance == null)
        new ElementMarker$Companion();
    } catch ($p) {
      var reason = $p;
      ElementMarker$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ElementMarker$Companion() {
    ElementMarker$Companion$instance = this;
    this.my_1 = longArray(0);
  }
  function ElementMarker$prepareHighMarksArray($this, elementsCount) {
    var slotsCount = (elementsCount - 1 | 0) >>> 6 | 0;
    var elementsInLastSlot = elementsCount & 63;
    var highMarks = longArray(slotsCount);
    if (!(elementsInLastSlot === 0)) {
      highMarks[get_lastIndex(highMarks)] = shiftLeft(new Long(-1, -1), elementsCount);
    }
    return highMarks;
  }
  function ElementMarker$markHigh($this, index) {
    var slot = (index >>> 6 | 0) - 1 | 0;
    var offsetInSlot = index & 63;
    $this.qy_1[slot] = bitwiseOr($this.qy_1[slot], shiftLeft(new Long(1, 0), offsetInSlot));
  }
  function ElementMarker$nextUnmarkedHighIndex($this) {
    var inductionVariable = 0;
    var last = $this.qy_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var slot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slotOffset = imul(slot + 1 | 0, 64);
        var slotMarks = $this.qy_1[slot];
        while (!equalsLong(slotMarks, new Long(-1, -1))) {
          var indexInSlot = countTrailingZeroBits(invert(slotMarks));
          slotMarks = bitwiseOr(slotMarks, shiftLeft(new Long(1, 0), indexInSlot));
          var index = slotOffset + indexInSlot | 0;
          if ($this.oy_1($this.ny_1, index)) {
            $this.qy_1[slot] = slotMarks;
            return index;
          }
        }
        $this.qy_1[slot] = slotMarks;
      }
       while (inductionVariable <= last);
    return -1;
  }
  function ElementMarker(descriptor, readIfAbsent) {
    ElementMarker$Companion$getInstance();
    ElementMarker$static_init();
    this.ny_1 = descriptor;
    this.oy_1 = readIfAbsent;
    var elementsCount = this.ny_1.zq();
    if (elementsCount <= 64) {
      var tmp;
      if (elementsCount === 64) {
        tmp = new Long(0, 0);
      } else {
        tmp = shiftLeft(new Long(-1, -1), elementsCount);
      }
      this.py_1 = tmp;
      this.qy_1 = ElementMarker$Companion$getInstance().my_1;
    } else {
      this.py_1 = new Long(0, 0);
      this.qy_1 = ElementMarker$prepareHighMarksArray(this, elementsCount);
    }
  }
  protoOf(ElementMarker).ry = function (index) {
    if (index < 64) {
      this.py_1 = bitwiseOr(this.py_1, shiftLeft(new Long(1, 0), index));
    } else {
      ElementMarker$markHigh(this, index);
    }
  };
  protoOf(ElementMarker).sy = function () {
    var elementsCount = this.ny_1.zq();
    while (!equalsLong(this.py_1, new Long(-1, -1))) {
      var index = countTrailingZeroBits(invert(this.py_1));
      this.py_1 = bitwiseOr(this.py_1, shiftLeft(new Long(1, 0), index));
      if (this.oy_1(this.ny_1, index)) {
        return index;
      }
    }
    if (elementsCount > 64) {
      return ElementMarker$nextUnmarkedHighIndex(this);
    }
    return -1;
  };
  function createSimpleEnumSerializer(serialName, values) {
    return new EnumSerializer(serialName, values);
  }
  function EnumSerializer$createUnmarkedDescriptor($this, serialName) {
    var d = new EnumDescriptor(serialName, $this.ty_1.length);
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = $this.ty_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      d.iz(element.z_1);
    }
    return d;
  }
  function EnumSerializer$EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
    return function () {
      var tmp0_elvis_lhs = this$0.uy_1;
      return tmp0_elvis_lhs == null ? EnumSerializer$createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
    };
  }
  function EnumSerializer$EnumSerializer$_get_descriptor_$ref_fevh6z() {
    return constructCallableReference(function (p0) {
      return p0.op();
    }, 1, 0, 3);
  }
  function EnumSerializer(serialName, values) {
    this.ty_1 = values;
    this.uy_1 = null;
    this.vy_1 = lazy_0(EnumSerializer$EnumSerializer$descriptor$delegate$lambda(this, serialName));
  }
  protoOf(EnumSerializer).op = function () {
    var tmp0 = this.vy_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, EnumSerializer$EnumSerializer$_get_descriptor_$ref_fevh6z(), null);
    return tmp0.n1();
  };
  protoOf(EnumSerializer).jz = function (encoder, value) {
    var index = indexOf(this.ty_1, value);
    if (index === -1) {
      throw SerializationException$SerializationException_init_$Create$_0(toString(value) + ' is not a valid enum ' + this.op().wq() + ', ' + ('must be one of ' + contentToString(this.ty_1)));
    }
    encoder.vt(this.op(), index);
  };
  protoOf(EnumSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.jz(encoder, tmp instanceof Enum ? tmp : THROW_CCE());
  };
  protoOf(EnumSerializer).qp = function (decoder) {
    var index = decoder.ms(this.op());
    if (!(0 <= index ? index <= (this.ty_1.length - 1 | 0) : false)) {
      throw SerializationException$SerializationException_init_$Create$_0('' + index + ' is not among valid ' + this.op().wq() + ' enum values, ' + ('values size is ' + this.ty_1.length));
    }
    return this.ty_1[index];
  };
  protoOf(EnumSerializer).toString = function () {
    return 'kotlinx.serialization.internal.EnumSerializer<' + this.op().wq() + '>';
  };
  function EnumDescriptor$_get_elementDescriptors__n9a689($this) {
    var tmp0 = $this.xz_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('elementDescriptors', 1, tmp, EnumDescriptor$EnumDescriptor$_get_elementDescriptors_$ref_e7ynua(), null);
    return tmp0.n1();
  }
  function EnumDescriptor$EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
    return function () {
      var tmp = 0;
      var tmp_0 = $elementsCount;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.br(tmp_2), StructureKind$OBJECT$getInstance(), []);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function EnumDescriptor$EnumDescriptor$_get_elementDescriptors_$ref_e7ynua() {
    return constructCallableReference(function (p0) {
      return EnumDescriptor$_get_elementDescriptors__n9a689(p0);
    }, 1, 0, 4);
  }
  function EnumDescriptor(name, elementsCount) {
    PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
    this.wz_1 = SerialKind$ENUM$getInstance();
    this.xz_1 = lazy_0(EnumDescriptor$EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
  }
  protoOf(EnumDescriptor).xq = function () {
    return this.wz_1;
  };
  protoOf(EnumDescriptor).er = function (index) {
    return getChecked(EnumDescriptor$_get_elementDescriptors__n9a689(this), index);
  };
  protoOf(EnumDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (other == null)
      return false;
    if (!isInterface(other, SerialDescriptor))
      return false;
    if (!(other.xq() === SerialKind$ENUM$getInstance()))
      return false;
    if (!(this.wq() === other.wq()))
      return false;
    if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
      return false;
    return true;
  };
  protoOf(EnumDescriptor).toString = function () {
    return joinToString(get_elementNames(this), ', ', this.wq() + '(', ')');
  };
  protoOf(EnumDescriptor).hashCode = function () {
    var result = getStringHashCode(this.wq());
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = get_elementNames(this).t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var hash = accumulator;
      // Inline function 'kotlin.hashCode' call
      var tmp1_elvis_lhs = element == null ? null : hashCode(element);
      accumulator = imul(31, hash) + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var elementsHashCode = accumulator;
    result = imul(31, result) + elementsHashCode | 0;
    return result;
  };
  function InlinePrimitiveDescriptor(name, primitiveSerializer) {
    return new InlineClassDescriptor(name, new InlinePrimitiveDescriptor$1(primitiveSerializer));
  }
  function InlineClassDescriptor(name, generatedSerializer) {
    PluginGeneratedSerialDescriptor.call(this, name, generatedSerializer, 1);
    this.m10_1 = true;
  }
  protoOf(InlineClassDescriptor).yq = function () {
    return this.m10_1;
  };
  protoOf(InlineClassDescriptor).hashCode = function () {
    return imul(protoOf(PluginGeneratedSerialDescriptor).hashCode.call(this), 31);
  };
  protoOf(InlineClassDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof InlineClassDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.wq() === other.wq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(other.m10_1 && contentEquals(this.yz(), other.yz()))) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.zq() === other.zq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.zq();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.er(index).wq() === other.er(index).wq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.er(index).xq(), other.er(index).xq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  function InlinePrimitiveDescriptor$1($primitiveSerializer) {
    this.n10_1 = $primitiveSerializer;
  }
  protoOf(InlinePrimitiveDescriptor$1).o10 = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.n10_1];
  };
  protoOf(InlinePrimitiveDescriptor$1).op = function () {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).pp = function (encoder, value) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).qp = function (decoder) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  function missingFieldExceptionWithNewMessage(exception, message) {
    return exception.jq(message);
  }
  function jsonCachedSerialNames(_this__u8e3s4) {
    return cachedSerialNames(_this__u8e3s4);
  }
  var NoOpEncoder$instance;
  function NoOpEncoder$getInstance() {
    if (NoOpEncoder$instance == null)
      new NoOpEncoder();
    return NoOpEncoder$instance;
  }
  function NoOpEncoder() {
    NoOpEncoder$instance = this;
    AbstractEncoder.call(this);
    this.q10_1 = EmptySerializersModule_0();
  }
  protoOf(NoOpEncoder).ft = function () {
    return this.q10_1;
  };
  protoOf(NoOpEncoder).kt = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).lt = function () {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).mt = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).nt = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).ot = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).pt = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).qt = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).rt = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).st = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).tt = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).ut = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).vt = function (enumDescriptor, index) {
    return Unit$instance;
  };
  var NothingSerialDescriptor$instance;
  function NothingSerialDescriptor$getInstance() {
    if (NothingSerialDescriptor$instance == null)
      new NothingSerialDescriptor();
    return NothingSerialDescriptor$instance;
  }
  function NothingSerialDescriptor$error($this) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Descriptor for type `kotlin.Nothing` does not have elements');
  }
  function NothingSerialDescriptor() {
    NothingSerialDescriptor$instance = this;
    this.r10_1 = StructureKind$OBJECT$getInstance();
    this.s10_1 = 'kotlin.Nothing';
  }
  protoOf(NothingSerialDescriptor).xq = function () {
    return this.r10_1;
  };
  protoOf(NothingSerialDescriptor).wq = function () {
    return this.s10_1;
  };
  protoOf(NothingSerialDescriptor).zq = function () {
    return 0;
  };
  protoOf(NothingSerialDescriptor).br = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).cr = function (name) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).fr = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).er = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).dr = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).toString = function () {
    return 'NothingSerialDescriptor';
  };
  protoOf(NothingSerialDescriptor).equals = function (other) {
    return this === other;
  };
  protoOf(NothingSerialDescriptor).hashCode = function () {
    return getStringHashCode(this.s10_1) + imul(31, this.r10_1.hashCode()) | 0;
  };
  function NullableSerializer(serializer) {
    this.t10_1 = serializer;
    this.u10_1 = new SerialDescriptorForNullable(this.t10_1.op());
  }
  protoOf(NullableSerializer).op = function () {
    return this.u10_1;
  };
  protoOf(NullableSerializer).v10 = function (encoder, value) {
    if (!(value == null)) {
      encoder.lu();
      encoder.iu(this.t10_1, value);
    } else {
      encoder.lt();
    }
  };
  protoOf(NullableSerializer).pp = function (encoder, value) {
    return this.v10(encoder, value);
  };
  protoOf(NullableSerializer).qp = function (decoder) {
    return decoder.bs() ? decoder.ps(this.t10_1) : decoder.cs();
  };
  protoOf(NullableSerializer).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof NullableSerializer))
      THROW_CCE();
    if (!equals(this.t10_1, other.t10_1))
      return false;
    return true;
  };
  protoOf(NullableSerializer).hashCode = function () {
    return hashCode(this.t10_1);
  };
  function SerialDescriptorForNullable(original) {
    this.qq_1 = original;
    this.rq_1 = this.qq_1.wq() + '?';
    this.sq_1 = cachedSerialNames(this.qq_1);
  }
  protoOf(SerialDescriptorForNullable).wq = function () {
    return this.rq_1;
  };
  protoOf(SerialDescriptorForNullable).zr = function () {
    return this.sq_1;
  };
  protoOf(SerialDescriptorForNullable).pq = function () {
    return true;
  };
  protoOf(SerialDescriptorForNullable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialDescriptorForNullable))
      return false;
    if (!equals(this.qq_1, other.qq_1))
      return false;
    return true;
  };
  protoOf(SerialDescriptorForNullable).toString = function () {
    return toString(this.qq_1) + '?';
  };
  protoOf(SerialDescriptorForNullable).hashCode = function () {
    return imul(hashCode(this.qq_1), 31);
  };
  protoOf(SerialDescriptorForNullable).xq = function () {
    return this.qq_1.xq();
  };
  protoOf(SerialDescriptorForNullable).yq = function () {
    return this.qq_1.yq();
  };
  protoOf(SerialDescriptorForNullable).zq = function () {
    return this.qq_1.zq();
  };
  protoOf(SerialDescriptorForNullable).ar = function () {
    return this.qq_1.ar();
  };
  protoOf(SerialDescriptorForNullable).br = function (index) {
    return this.qq_1.br(index);
  };
  protoOf(SerialDescriptorForNullable).cr = function (name) {
    return this.qq_1.cr(name);
  };
  protoOf(SerialDescriptorForNullable).dr = function (index) {
    return this.qq_1.dr(index);
  };
  protoOf(SerialDescriptorForNullable).er = function (index) {
    return this.qq_1.er(index);
  };
  protoOf(SerialDescriptorForNullable).fr = function (index) {
    return this.qq_1.fr(index);
  };
  function ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.wp_1 = this$0.x10_1;
      return Unit$instance;
    };
  }
  function ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda($serialName, this$0) {
    return function () {
      var tmp = StructureKind$OBJECT$getInstance();
      return buildSerialDescriptor($serialName, tmp, [], ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda$lambda(this$0));
    };
  }
  function ObjectSerializer$ObjectSerializer$_get_descriptor_$ref_cec957() {
    return constructCallableReference(function (p0) {
      return p0.op();
    }, 1, 0, 5);
  }
  function ObjectSerializer(serialName, objectInstance) {
    this.w10_1 = objectInstance;
    this.x10_1 = emptyList();
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.y10_1 = lazy(tmp, ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda(serialName, this));
  }
  protoOf(ObjectSerializer).op = function () {
    var tmp0 = this.y10_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, ObjectSerializer$ObjectSerializer$_get_descriptor_$ref_cec957(), null);
    return tmp0.n1();
  };
  protoOf(ObjectSerializer).gq = function (encoder, value) {
    encoder.qs(this.op()).rs(this.op());
  };
  protoOf(ObjectSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.gq(encoder, tmp);
  };
  protoOf(ObjectSerializer).qp = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.op();
    var composite = decoder.qs(descriptor);
    var tmp$ret$1;
    $l$block_0: {
      if (composite.gt()) {
        tmp$ret$1 = Unit$instance;
        break $l$block_0;
      }
      var index = composite.ht(this.op());
      if (index === -1) {
        tmp$ret$1 = Unit$instance;
        break $l$block_0;
      } else
        throw SerializationException$SerializationException_init_$Create$_0('Unexpected index ' + index);
    }
    var result = tmp$ret$1;
    composite.rs(descriptor);
    return this.w10_1;
  };
  function get_EMPTY_DESCRIPTOR_ARRAY() {
    _init_properties_Platform_common_kt__3qzecs();
    return EMPTY_DESCRIPTOR_ARRAY;
  }
  var EMPTY_DESCRIPTOR_ARRAY;
  function kclass(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var t = _this__u8e3s4.j();
    var tmp;
    if (!(t == null) && isInterface(t, KClass)) {
      tmp = t;
    } else {
      if (!(t == null) && isInterface(t, KTypeParameter)) {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Captured type parameter ' + toString(t) + ' from generic non-reified function. ' + ('Such functionality cannot be supported because ' + toString(t) + ' is erased, either specify serializer explicitly or make ') + ('calling function inline with reified ' + toString(t) + '.'));
      } else {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Only KClass supported as classifier, got ' + toString_0(t));
      }
    }
    var tmp_0 = tmp;
    return isInterface(tmp_0, KClass) ? tmp_0 : THROW_CCE();
  }
  function typeOrThrow(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0 = _this__u8e3s4.gk_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0 == null) {
        var message = 'Star projections in type arguments are not allowed, but had ' + toString_0(_this__u8e3s4.gk_1);
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    return tmp$ret$0;
  }
  function compactArray(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    // Inline function 'kotlin.takeUnless' call
    var tmp;
    // Inline function 'kotlin.collections.isNullOrEmpty' call
    if (!(_this__u8e3s4 == null || _this__u8e3s4.r())) {
      tmp = _this__u8e3s4;
    } else {
      tmp = null;
    }
    var tmp0_safe_receiver = tmp;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.collections.toTypedArray' call
      tmp_0 = copyToArray(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp1_elvis_lhs == null ? get_EMPTY_DESCRIPTOR_ARRAY() : tmp1_elvis_lhs;
  }
  function cachedSerialNames(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    if (isInterface(_this__u8e3s4, CachedNames))
      return _this__u8e3s4.zr();
    var result = HashSet$HashSet_init_$Create$_1(_this__u8e3s4.zq());
    var inductionVariable = 0;
    var last = _this__u8e3s4.zq();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = _this__u8e3s4.br(i);
        result.c1(element);
      }
       while (inductionVariable < last);
    return result;
  }
  function notRegisteredMessage(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0_elvis_lhs = _this__u8e3s4.o();
    return notRegisteredMessage_0(tmp0_elvis_lhs == null ? '<local class name not available>' : tmp0_elvis_lhs);
  }
  function notRegisteredMessage_0(className) {
    _init_properties_Platform_common_kt__3qzecs();
    return "Serializer for class '" + className + "' is not found.\n" + "Please ensure that class is marked as '@Serializable' and that the serialization compiler plugin is applied.\n";
  }
  var properties_initialized_Platform_common_kt_i7q4ty;
  function _init_properties_Platform_common_kt__3qzecs() {
    var state = properties_initialized_Platform_common_kt_i7q4ty;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Platform_common_kt_i7q4ty = 0;
    try {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_DESCRIPTOR_ARRAY = [];
    } catch ($p) {
      var reason = $p;
      properties_initialized_Platform_common_kt_i7q4ty = 2;
      staticInitializationFailure(reason);
    }
  }
  function throwMissingFieldException(seen, goldenMask, descriptor) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var missingFields = ArrayList$ArrayList_init_$Create$_0();
    var missingFieldsBits = goldenMask & ~seen;
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!((missingFieldsBits & 1) === 0)) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element = descriptor.br(i);
          missingFields.c1(element);
        }
        missingFieldsBits = missingFieldsBits >>> 1 | 0;
      }
       while (inductionVariable < 32);
    throw MissingFieldException$MissingFieldException_init_$Create$(missingFields, descriptor.wq());
  }
  function throwArrayMissingFieldException(seenArray, goldenMaskArray, descriptor) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var missingFields = ArrayList$ArrayList_init_$Create$_0();
    var inductionVariable = 0;
    var last = goldenMaskArray.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var maskSlot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var missingFieldsBits = goldenMaskArray[maskSlot] & ~seenArray[maskSlot];
        if (!(missingFieldsBits === 0)) {
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < 32)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if (!((missingFieldsBits & 1) === 0)) {
                // Inline function 'kotlin.collections.plusAssign' call
                var element = descriptor.br(imul(maskSlot, 32) + i | 0);
                missingFields.c1(element);
              }
              missingFieldsBits = missingFieldsBits >>> 1 | 0;
            }
             while (inductionVariable_0 < 32);
        }
      }
       while (inductionVariable <= last);
    throw MissingFieldException$MissingFieldException_init_$Create$(missingFields, descriptor.wq());
  }
  function PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej($this) {
    var tmp0 = $this.fz_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('childSerializers', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_m4ubb5(), null);
    return tmp0.n1();
  }
  function PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe($this) {
    var tmp0 = $this.hz_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get__hashCode_$ref_v4hu2k(), null);
    return tmp0.n1();
  }
  function PluginGeneratedSerialDescriptor$buildIndices($this) {
    var indices = HashMap$HashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.az_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var key = $this.az_1[i];
        indices.a3(key, i);
      }
       while (inductionVariable <= last);
    return indices;
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.xy_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o10();
      return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_m4ubb5() {
    return constructCallableReference(function (p0) {
      return PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej(p0);
    }, 1, 0, 6);
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.xy_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p10();
      var tmp;
      if (tmp1_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList$ArrayList_init_$Create$(tmp1_safe_receiver.length);
        var inductionVariable = 0;
        var last = tmp1_safe_receiver.length;
        while (inductionVariable < last) {
          var item = tmp1_safe_receiver[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$2 = item.op();
          destination.c1(tmp$ret$2);
        }
        tmp = destination;
      }
      return compactArray(tmp);
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_ocgqmn() {
    return constructCallableReference(function (p0) {
      return p0.yz();
    }, 1, 0, 7);
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.yz());
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get__hashCode_$ref_v4hu2k() {
    return constructCallableReference(function (p0) {
      return PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe(p0);
    }, 1, 0, 8);
  }
  function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
    generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
    this.wy_1 = serialName;
    this.xy_1 = generatedSerializer;
    this.yy_1 = elementsCount;
    this.zy_1 = -1;
    var tmp = 0;
    var tmp_0 = this.yy_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      tmp_1[tmp] = '[UNINITIALIZED]';
      tmp = tmp + 1 | 0;
    }
    this.az_1 = tmp_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.yy_1;
    this.bz_1 = Array(size);
    this.cz_1 = null;
    this.dz_1 = booleanArray(this.yy_1);
    this.ez_1 = emptyMap();
    var tmp_2 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.fz_1 = lazy(tmp_2, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
    var tmp_3 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.gz_1 = lazy(tmp_3, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
    var tmp_4 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.hz_1 = lazy(tmp_4, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
  }
  protoOf(PluginGeneratedSerialDescriptor).wq = function () {
    return this.wy_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).zq = function () {
    return this.yy_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).xq = function () {
    return StructureKind$CLASS$getInstance();
  };
  protoOf(PluginGeneratedSerialDescriptor).ar = function () {
    var tmp0_elvis_lhs = this.cz_1;
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).zr = function () {
    return this.ez_1.u2();
  };
  protoOf(PluginGeneratedSerialDescriptor).yz = function () {
    var tmp0 = this.gz_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('typeParameterDescriptors', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_ocgqmn(), null);
    return tmp0.n1();
  };
  protoOf(PluginGeneratedSerialDescriptor).zz = function (name, isOptional) {
    this.zy_1 = this.zy_1 + 1 | 0;
    this.az_1[this.zy_1] = name;
    this.dz_1[this.zy_1] = isOptional;
    this.bz_1[this.zy_1] = null;
    if (this.zy_1 === (this.yy_1 - 1 | 0)) {
      this.ez_1 = PluginGeneratedSerialDescriptor$buildIndices(this);
    }
  };
  protoOf(PluginGeneratedSerialDescriptor).iz = function (name, isOptional, $super) {
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.zz(name, isOptional);
      tmp = Unit$instance;
    } else {
      tmp = $super.zz.call(this, name, isOptional);
    }
    return tmp;
  };
  protoOf(PluginGeneratedSerialDescriptor).er = function (index) {
    return getChecked(PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej(this), index).op();
  };
  protoOf(PluginGeneratedSerialDescriptor).fr = function (index) {
    return getChecked_0(this.dz_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).dr = function (index) {
    var tmp0_elvis_lhs = getChecked(this.bz_1, index);
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).br = function (index) {
    return getChecked(this.az_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).cr = function (name) {
    var tmp0_elvis_lhs = this.ez_1.t2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof PluginGeneratedSerialDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.wq() === other.wq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.yz(), other.yz())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.zq() === other.zq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.zq();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.er(index).wq() === other.er(index).wq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.er(index).xq(), other.er(index).xq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(PluginGeneratedSerialDescriptor).hashCode = function () {
    return PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe(this);
  };
  protoOf(PluginGeneratedSerialDescriptor).toString = function () {
    return toStringImpl(this);
  };
  function hashCodeImpl(_this__u8e3s4, typeParams) {
    var result = getStringHashCode(_this__u8e3s4.wq());
    result = imul(31, result) + contentHashCode(typeParams) | 0;
    var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = elementDescriptors.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver = element.wq();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var namesHash = accumulator;
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator_0 = 1;
    var _iterator__ex2g4s_0 = elementDescriptors.t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      var hash_0 = accumulator_0;
      var tmp_0 = imul(31, hash_0);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver_0 = element_0.xq();
      var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
      accumulator_0 = tmp_0 + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
    }
    var kindHash = accumulator_0;
    result = imul(31, result) + namesHash | 0;
    result = imul(31, result) + kindHash | 0;
    return result;
  }
  function toStringImpl(_this__u8e3s4) {
    var tmp = until(0, _this__u8e3s4.zq());
    var tmp_0 = _this__u8e3s4.wq() + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, toStringImpl$lambda(_this__u8e3s4));
  }
  function toStringImpl$lambda($this_toStringImpl) {
    return function (i) {
      return $this_toStringImpl.br(i) + ': ' + $this_toStringImpl.er(i).wq();
    };
  }
  function get_EMPTY_SERIALIZER_ARRAY() {
    _init_properties_PluginHelperInterfaces_kt__xgvzfp();
    return EMPTY_SERIALIZER_ARRAY;
  }
  var EMPTY_SERIALIZER_ARRAY;
  function GeneratedSerializer() {
  }
  function SerializerFactory() {
  }
  var properties_initialized_PluginHelperInterfaces_kt_ap8in1;
  function _init_properties_PluginHelperInterfaces_kt__xgvzfp() {
    var state = properties_initialized_PluginHelperInterfaces_kt_ap8in1;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 0;
    try {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_SERIALIZER_ARRAY = [];
    } catch ($p) {
      var reason = $p;
      properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 2;
      staticInitializationFailure(reason);
    }
  }
  var ByteArraySerializer$instance;
  function ByteArraySerializer$getInstance() {
    if (ByteArraySerializer$instance == null)
      new ByteArraySerializer_0();
    return ByteArraySerializer$instance;
  }
  function ByteArraySerializer_0() {
    ByteArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_5(ByteCompanionObject$instance));
  }
  protoOf(ByteArraySerializer_0).c11 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ByteArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.c11(isByteArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).d11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return ByteArrayBuilder$ByteArrayBuilder_init_$Create$(_this__u8e3s4);
    return new ByteArrayBuilder(copyOf(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(ByteArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.d11(isByteArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ByteArraySerializer_0).gy = function (size) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ByteArraySerializer_0).fy = function () {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Create$_1();
  };
  protoOf(ByteArraySerializer_0).e11 = function (decoder, index, builder, checkIndex) {
    builder.h11(decoder.ts(this.yx_1, index));
  };
  protoOf(ByteArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.e11(decoder, index, tmp instanceof ByteArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.e11(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).i11 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.yt(this.yx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ByteArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.i11(encoder, isByteArray(tmp) ? tmp : THROW_CCE(), size);
  };
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$(bufferWithData, $this) {
    ByteArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$(bufferWithData) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ByteArrayBuilder.call($this, new Int8Array(initialCapacity), 0);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$_0(initialCapacity) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$_1($this) {
    ByteArrayBuilder.call($this, new Int8Array(10), 0);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$_1() {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$_1(objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.f11_1 = bufferWithData;
    this.g11_1 = initialPosition;
  }
  protoOf(ByteArrayBuilder).ay = function () {
    return this.g11_1;
  };
  protoOf(ByteArrayBuilder).ky = function (requiredCapacity) {
    if (this.f11_1.length < requiredCapacity)
      this.f11_1 = copyOf(this.f11_1, coerceAtLeast(requiredCapacity, imul(this.f11_1.length, 2)));
  };
  protoOf(ByteArrayBuilder).h11 = function (c) {
    this.ly();
    var tmp = this.f11_1;
    var _unary__edvuaz = this.g11_1;
    this.g11_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ByteArrayBuilder).cy = function () {
    return copyOf(this.f11_1, this.g11_1);
  };
  var CharArraySerializer$instance;
  function CharArraySerializer$getInstance() {
    if (CharArraySerializer$instance == null)
      new CharArraySerializer_0();
    return CharArraySerializer$instance;
  }
  function CharArraySerializer_0() {
    CharArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_9(Char$Companion$getInstance()));
  }
  protoOf(CharArraySerializer_0).l11 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(CharArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.l11(isCharArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).m11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return CharArrayBuilder$CharArrayBuilder_init_$Create$(_this__u8e3s4);
    return new CharArrayBuilder(copyOf_0(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(CharArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.m11(isCharArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(CharArraySerializer_0).gy = function (size) {
    return CharArrayBuilder$CharArrayBuilder_init_$Create$_0(size);
  };
  protoOf(CharArraySerializer_0).fy = function () {
    return CharArrayBuilder$CharArrayBuilder_init_$Create$_1();
  };
  protoOf(CharArraySerializer_0).n11 = function (decoder, index, builder, checkIndex) {
    builder.q11(decoder.zs(this.yx_1, index));
  };
  protoOf(CharArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.n11(decoder, index, tmp instanceof CharArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.n11(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).r11 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.eu(this.yx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(CharArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.r11(encoder, isCharArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var DoubleArraySerializer$instance;
  function DoubleArraySerializer$getInstance() {
    if (DoubleArraySerializer$instance == null)
      new DoubleArraySerializer_0();
    return DoubleArraySerializer$instance;
  }
  function DoubleArraySerializer_0() {
    DoubleArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_10(DoubleCompanionObject$instance));
  }
  protoOf(DoubleArraySerializer_0).u11 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(DoubleArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.u11(isDoubleArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).v11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$(_this__u8e3s4);
    return new DoubleArrayBuilder(copyOf_1(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(DoubleArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.v11(isDoubleArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(DoubleArraySerializer_0).gy = function (size) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_0(size);
  };
  protoOf(DoubleArraySerializer_0).fy = function () {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_1();
  };
  protoOf(DoubleArraySerializer_0).w11 = function (decoder, index, builder, checkIndex) {
    builder.z11(decoder.ys(this.yx_1, index));
  };
  protoOf(DoubleArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.w11(decoder, index, tmp instanceof DoubleArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.w11(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).a12 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.du(this.yx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(DoubleArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.a12(encoder, isDoubleArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var FloatArraySerializer$instance;
  function FloatArraySerializer$getInstance() {
    if (FloatArraySerializer$instance == null)
      new FloatArraySerializer_0();
    return FloatArraySerializer$instance;
  }
  function FloatArraySerializer_0() {
    FloatArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_11(FloatCompanionObject$instance));
  }
  protoOf(FloatArraySerializer_0).d12 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(FloatArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.d12(isFloatArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).e12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return FloatArrayBuilder$FloatArrayBuilder_init_$Create$(_this__u8e3s4);
    return new FloatArrayBuilder(copyOf_2(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(FloatArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.e12(isFloatArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(FloatArraySerializer_0).gy = function (size) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Create$_0(size);
  };
  protoOf(FloatArraySerializer_0).fy = function () {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Create$_1();
  };
  protoOf(FloatArraySerializer_0).f12 = function (decoder, index, builder, checkIndex) {
    builder.i12(decoder.xs(this.yx_1, index));
  };
  protoOf(FloatArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.f12(decoder, index, tmp instanceof FloatArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.f12(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).j12 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.cu(this.yx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(FloatArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.j12(encoder, isFloatArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var LongArraySerializer$instance;
  function LongArraySerializer$getInstance() {
    if (LongArraySerializer$instance == null)
      new LongArraySerializer_0();
    return LongArraySerializer$instance;
  }
  function LongArraySerializer_0() {
    LongArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_6(Long$Companion$getInstance()));
  }
  protoOf(LongArraySerializer_0).m12 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(LongArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.m12(isLongArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).n12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return LongArrayBuilder$LongArrayBuilder_init_$Create$(_this__u8e3s4);
    return new LongArrayBuilder(copyOf_3(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(LongArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.n12(isLongArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(LongArraySerializer_0).gy = function (size) {
    return LongArrayBuilder$LongArrayBuilder_init_$Create$_0(size);
  };
  protoOf(LongArraySerializer_0).fy = function () {
    return LongArrayBuilder$LongArrayBuilder_init_$Create$_1();
  };
  protoOf(LongArraySerializer_0).o12 = function (decoder, index, builder, checkIndex) {
    builder.r12(decoder.ws(this.yx_1, index));
  };
  protoOf(LongArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.o12(decoder, index, tmp instanceof LongArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.o12(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).s12 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.bu(this.yx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(LongArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.s12(encoder, isLongArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var ULongArraySerializer$instance;
  function ULongArraySerializer$getInstance() {
    if (ULongArraySerializer$instance == null)
      new ULongArraySerializer_0();
    return ULongArraySerializer$instance;
  }
  function ULongArraySerializer_0() {
    ULongArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_1(ULong$Companion$getInstance()));
  }
  protoOf(ULongArraySerializer_0).v12 = function (_this__u8e3s4) {
    return ULongArray$__get_size__impl__iuihob(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.v12(tmp instanceof ULongArray ? tmp.nf_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).w12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === ULongArray$__get_size__impl__iuihob(_this__u8e3s4))
      return ULongArrayBuilder$ULongArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = ULongArray$__init__impl__fz0jjx(copyOf_3(ULongArray$__get_storage__impl__wn23jt(_this__u8e3s4), expectedSize));
    return new ULongArrayBuilder(tmp$ret$0, ULongArray$__get_size__impl__iuihob(_this__u8e3s4));
  };
  protoOf(ULongArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.w12(tmp instanceof ULongArray ? tmp.nf_1 : THROW_CCE(), expectedSize);
  };
  protoOf(ULongArraySerializer_0).gy = function (size) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ULongArraySerializer_0).fy = function () {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Create$_1();
  };
  protoOf(ULongArraySerializer_0).x12 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.bt(this.yx_1, index).hs();
    var tmp$ret$0 = ULong$__init__impl__fjierw(this_0);
    builder.a13(tmp$ret$0);
  };
  protoOf(ULongArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.x12(decoder, index, tmp instanceof ULongArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.x12(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).b13 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.gu(this.yx_1, i);
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = ULongArray$get_impl_9mm87h(content, i);
        var tmp$ret$0 = ULong$__get_data__impl__cmi1vp(this_0);
        tmp.qt(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(ULongArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.b13(encoder, tmp instanceof ULongArray ? tmp.nf_1 : THROW_CCE(), size);
  };
  var IntArraySerializer$instance;
  function IntArraySerializer$getInstance() {
    if (IntArraySerializer$instance == null)
      new IntArraySerializer_0();
    return IntArraySerializer$instance;
  }
  function IntArraySerializer_0() {
    IntArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_7(IntCompanionObject$instance));
  }
  protoOf(IntArraySerializer_0).e13 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(IntArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.e13(isIntArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).f13 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return IntArrayBuilder$IntArrayBuilder_init_$Create$(_this__u8e3s4);
    return new IntArrayBuilder(copyOf_4(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(IntArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.f13(isIntArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(IntArraySerializer_0).gy = function (size) {
    return IntArrayBuilder$IntArrayBuilder_init_$Create$_0(size);
  };
  protoOf(IntArraySerializer_0).fy = function () {
    return IntArrayBuilder$IntArrayBuilder_init_$Create$_1();
  };
  protoOf(IntArraySerializer_0).g13 = function (decoder, index, builder, checkIndex) {
    builder.j13(decoder.vs(this.yx_1, index));
  };
  protoOf(IntArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.g13(decoder, index, tmp instanceof IntArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.g13(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).k13 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.au(this.yx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(IntArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.k13(encoder, isIntArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var UIntArraySerializer$instance;
  function UIntArraySerializer$getInstance() {
    if (UIntArraySerializer$instance == null)
      new UIntArraySerializer_0();
    return UIntArraySerializer$instance;
  }
  function UIntArraySerializer_0() {
    UIntArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_2(UInt$Companion$getInstance()));
  }
  protoOf(UIntArraySerializer_0).n13 = function (_this__u8e3s4) {
    return UIntArray$__get_size__impl__b1m232(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.n13(tmp instanceof UIntArray ? tmp.of_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).o13 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UIntArray$__get_size__impl__b1m232(_this__u8e3s4))
      return UIntArrayBuilder$UIntArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UIntArray$__init__impl__z8af7q(copyOf_4(UIntArray$__get_storage__impl__setvsg(_this__u8e3s4), expectedSize));
    return new UIntArrayBuilder(tmp$ret$0, UIntArray$__get_size__impl__b1m232(_this__u8e3s4));
  };
  protoOf(UIntArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.o13(tmp instanceof UIntArray ? tmp.of_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UIntArraySerializer_0).gy = function (size) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UIntArraySerializer_0).fy = function () {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Create$_1();
  };
  protoOf(UIntArraySerializer_0).p13 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.bt(this.yx_1, index).gs();
    var tmp$ret$0 = UInt$__init__impl__unqkj9(this_0);
    builder.s13(tmp$ret$0);
  };
  protoOf(UIntArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.p13(decoder, index, tmp instanceof UIntArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.p13(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).t13 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.gu(this.yx_1, i);
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = UIntArray$get_impl_5hlxjw(content, i);
        var tmp$ret$0 = UInt$__get_data__impl__yvdep0(this_0);
        tmp.pt(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UIntArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.t13(encoder, tmp instanceof UIntArray ? tmp.of_1 : THROW_CCE(), size);
  };
  var ShortArraySerializer$instance;
  function ShortArraySerializer$getInstance() {
    if (ShortArraySerializer$instance == null)
      new ShortArraySerializer_0();
    return ShortArraySerializer$instance;
  }
  function ShortArraySerializer_0() {
    ShortArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_8(ShortCompanionObject$instance));
  }
  protoOf(ShortArraySerializer_0).w13 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ShortArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.w13(isShortArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).x13 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return ShortArrayBuilder$ShortArrayBuilder_init_$Create$(_this__u8e3s4);
    return new ShortArrayBuilder(copyOf_5(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(ShortArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.x13(isShortArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ShortArraySerializer_0).gy = function (size) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ShortArraySerializer_0).fy = function () {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Create$_1();
  };
  protoOf(ShortArraySerializer_0).y13 = function (decoder, index, builder, checkIndex) {
    builder.b14(decoder.us(this.yx_1, index));
  };
  protoOf(ShortArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.y13(decoder, index, tmp instanceof ShortArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.y13(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).c14 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.zt(this.yx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ShortArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.c14(encoder, isShortArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var UShortArraySerializer$instance;
  function UShortArraySerializer$getInstance() {
    if (UShortArraySerializer$instance == null)
      new UShortArraySerializer_0();
    return UShortArraySerializer$instance;
  }
  function UShortArraySerializer_0() {
    UShortArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_4(UShort$Companion$getInstance()));
  }
  protoOf(UShortArraySerializer_0).f14 = function (_this__u8e3s4) {
    return UShortArray$__get_size__impl__gijssl(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.f14(tmp instanceof UShortArray ? tmp.pf_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).g14 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UShortArray$__get_size__impl__gijssl(_this__u8e3s4))
      return UShortArrayBuilder$UShortArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UShortArray$__init__impl__g8f5o3(copyOf_5(UShortArray$__get_storage__impl__odbr99(_this__u8e3s4), expectedSize));
    return new UShortArrayBuilder(tmp$ret$0, UShortArray$__get_size__impl__gijssl(_this__u8e3s4));
  };
  protoOf(UShortArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.g14(tmp instanceof UShortArray ? tmp.pf_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UShortArraySerializer_0).gy = function (size) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UShortArraySerializer_0).fy = function () {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Create$_1();
  };
  protoOf(UShortArraySerializer_0).h14 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.bt(this.yx_1, index).fs();
    var tmp$ret$0 = UShort$__init__impl__7pn4oy(this_0);
    builder.k14(tmp$ret$0);
  };
  protoOf(UShortArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.h14(decoder, index, tmp instanceof UShortArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.h14(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).l14 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.gu(this.yx_1, i);
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = UShortArray$get_impl_hghiaf(content, i);
        var tmp$ret$0 = UShort$__get_data__impl__lsr6bz(this_0);
        tmp.ot(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UShortArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.l14(encoder, tmp instanceof UShortArray ? tmp.pf_1 : THROW_CCE(), size);
  };
  var UByteArraySerializer$instance;
  function UByteArraySerializer$getInstance() {
    if (UByteArraySerializer$instance == null)
      new UByteArraySerializer_0();
    return UByteArraySerializer$instance;
  }
  function UByteArraySerializer_0() {
    UByteArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_3(UByte$Companion$getInstance()));
  }
  protoOf(UByteArraySerializer_0).o14 = function (_this__u8e3s4) {
    return UByteArray$__get_size__impl__g71o8f(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.o14(tmp instanceof UByteArray ? tmp.qf_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).p14 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UByteArray$__get_size__impl__g71o8f(_this__u8e3s4))
      return UByteArrayBuilder$UByteArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UByteArray$__init__impl__r6hmvd(copyOf(UByteArray$__get_storage__impl__n13fgz(_this__u8e3s4), expectedSize));
    return new UByteArrayBuilder(tmp$ret$0, UByteArray$__get_size__impl__g71o8f(_this__u8e3s4));
  };
  protoOf(UByteArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.p14(tmp instanceof UByteArray ? tmp.qf_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UByteArraySerializer_0).gy = function (size) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UByteArraySerializer_0).fy = function () {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Create$_1();
  };
  protoOf(UByteArraySerializer_0).q14 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.bt(this.yx_1, index).es();
    var tmp$ret$0 = UByte$__init__impl__jlrdug(this_0);
    builder.t14(tmp$ret$0);
  };
  protoOf(UByteArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.q14(decoder, index, tmp instanceof UByteArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.q14(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).u14 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.gu(this.yx_1, i);
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = UByteArray$get_impl_5kd94x(content, i);
        var tmp$ret$0 = UByte$__get_data__impl__8eji49(this_0);
        tmp.nt(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UByteArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.u14(encoder, tmp instanceof UByteArray ? tmp.qf_1 : THROW_CCE(), size);
  };
  var BooleanArraySerializer$instance;
  function BooleanArraySerializer$getInstance() {
    if (BooleanArraySerializer$instance == null)
      new BooleanArraySerializer_0();
    return BooleanArraySerializer$instance;
  }
  function BooleanArraySerializer_0() {
    BooleanArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_12(BooleanCompanionObject$instance));
  }
  protoOf(BooleanArraySerializer_0).x14 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(BooleanArraySerializer_0).uv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.x14(isBooleanArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).y14 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$(_this__u8e3s4);
    return new BooleanArrayBuilder(copyOf_6(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(BooleanArraySerializer_0).dw = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.y14(isBooleanArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(BooleanArraySerializer_0).gy = function (size) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_0(size);
  };
  protoOf(BooleanArraySerializer_0).fy = function () {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_1();
  };
  protoOf(BooleanArraySerializer_0).z14 = function (decoder, index, builder, checkIndex) {
    builder.c15(decoder.ss(this.yx_1, index));
  };
  protoOf(BooleanArraySerializer_0).jw = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.z14(decoder, index, tmp instanceof BooleanArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).hy = function (decoder, index, builder, checkIndex) {
    return this.z14(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).d15 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.xt(this.yx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(BooleanArraySerializer_0).iy = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.d15(encoder, isBooleanArray(tmp) ? tmp : THROW_CCE(), size);
  };
  function CharArrayBuilder$CharArrayBuilder_init_$Init$(bufferWithData, $this) {
    CharArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$(bufferWithData) {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    CharArrayBuilder.call($this, charArray(initialCapacity), 0);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$_0(initialCapacity) {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Init$_1($this) {
    CharArrayBuilder.call($this, charArray(10), 0);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$_1() {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$_1(objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.o11_1 = bufferWithData;
    this.p11_1 = initialPosition;
  }
  protoOf(CharArrayBuilder).ay = function () {
    return this.p11_1;
  };
  protoOf(CharArrayBuilder).ky = function (requiredCapacity) {
    if (this.o11_1.length < requiredCapacity)
      this.o11_1 = copyOf_0(this.o11_1, coerceAtLeast(requiredCapacity, imul(this.o11_1.length, 2)));
  };
  protoOf(CharArrayBuilder).q11 = function (c) {
    this.ly();
    var tmp = this.o11_1;
    var _unary__edvuaz = this.p11_1;
    this.p11_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(CharArrayBuilder).cy = function () {
    return copyOf_0(this.o11_1, this.p11_1);
  };
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$(bufferWithData, $this) {
    DoubleArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$(bufferWithData) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    DoubleArrayBuilder.call($this, new Float64Array(initialCapacity), 0);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_0(initialCapacity) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_1($this) {
    DoubleArrayBuilder.call($this, new Float64Array(10), 0);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_1() {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_1(objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.x11_1 = bufferWithData;
    this.y11_1 = initialPosition;
  }
  protoOf(DoubleArrayBuilder).ay = function () {
    return this.y11_1;
  };
  protoOf(DoubleArrayBuilder).ky = function (requiredCapacity) {
    if (this.x11_1.length < requiredCapacity)
      this.x11_1 = copyOf_1(this.x11_1, coerceAtLeast(requiredCapacity, imul(this.x11_1.length, 2)));
  };
  protoOf(DoubleArrayBuilder).z11 = function (c) {
    this.ly();
    var tmp = this.x11_1;
    var _unary__edvuaz = this.y11_1;
    this.y11_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(DoubleArrayBuilder).cy = function () {
    return copyOf_1(this.x11_1, this.y11_1);
  };
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$(bufferWithData, $this) {
    FloatArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$(bufferWithData) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    FloatArrayBuilder.call($this, new Float32Array(initialCapacity), 0);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$_0(initialCapacity) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$_1($this) {
    FloatArrayBuilder.call($this, new Float32Array(10), 0);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$_1() {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$_1(objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.g12_1 = bufferWithData;
    this.h12_1 = initialPosition;
  }
  protoOf(FloatArrayBuilder).ay = function () {
    return this.h12_1;
  };
  protoOf(FloatArrayBuilder).ky = function (requiredCapacity) {
    if (this.g12_1.length < requiredCapacity)
      this.g12_1 = copyOf_2(this.g12_1, coerceAtLeast(requiredCapacity, imul(this.g12_1.length, 2)));
  };
  protoOf(FloatArrayBuilder).i12 = function (c) {
    this.ly();
    var tmp = this.g12_1;
    var _unary__edvuaz = this.h12_1;
    this.h12_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(FloatArrayBuilder).cy = function () {
    return copyOf_2(this.g12_1, this.h12_1);
  };
  function LongArrayBuilder$LongArrayBuilder_init_$Init$(bufferWithData, $this) {
    LongArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$(bufferWithData) {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    LongArrayBuilder.call($this, longArray(initialCapacity), 0);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$_0(initialCapacity) {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Init$_1($this) {
    LongArrayBuilder.call($this, longArray(10), 0);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$_1() {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$_1(objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.p12_1 = bufferWithData;
    this.q12_1 = initialPosition;
  }
  protoOf(LongArrayBuilder).ay = function () {
    return this.q12_1;
  };
  protoOf(LongArrayBuilder).ky = function (requiredCapacity) {
    if (this.p12_1.length < requiredCapacity)
      this.p12_1 = copyOf_3(this.p12_1, coerceAtLeast(requiredCapacity, imul(this.p12_1.length, 2)));
  };
  protoOf(LongArrayBuilder).r12 = function (c) {
    this.ly();
    var tmp = this.p12_1;
    var _unary__edvuaz = this.q12_1;
    this.q12_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(LongArrayBuilder).cy = function () {
    return copyOf_3(this.p12_1, this.q12_1);
  };
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$(bufferWithData, $this) {
    ULongArrayBuilder.call($this, bufferWithData, ULongArray$__get_size__impl__iuihob(bufferWithData));
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$(bufferWithData) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ULongArrayBuilder.call($this, ULongArray$__init__impl__fz0jjx_0(initialCapacity), 0);
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$_0(initialCapacity) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$_1($this) {
    ULongArrayBuilder.call($this, ULongArray$__init__impl__fz0jjx_0(10), 0);
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$_1() {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$_1(objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.y12_1 = bufferWithData;
    this.z12_1 = initialPosition;
  }
  protoOf(ULongArrayBuilder).ay = function () {
    return this.z12_1;
  };
  protoOf(ULongArrayBuilder).ky = function (requiredCapacity) {
    if (ULongArray$__get_size__impl__iuihob(this.y12_1) < requiredCapacity) {
      var tmp0 = this.y12_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(ULongArray$__get_size__impl__iuihob(this.y12_1), 2));
      this.y12_1 = ULongArray$__init__impl__fz0jjx(copyOf_3(ULongArray$__get_storage__impl__wn23jt(tmp0), newSize));
    }
  };
  protoOf(ULongArrayBuilder).a13 = function (c) {
    this.ly();
    var tmp = this.y12_1;
    var _unary__edvuaz = this.z12_1;
    this.z12_1 = _unary__edvuaz + 1 | 0;
    ULongArray$set_impl_iwotcp(tmp, _unary__edvuaz, c);
  };
  protoOf(ULongArrayBuilder).e15 = function () {
    var tmp0 = this.y12_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.z12_1;
    return ULongArray$__init__impl__fz0jjx(copyOf_3(ULongArray$__get_storage__impl__wn23jt(tmp0), newSize));
  };
  protoOf(ULongArrayBuilder).cy = function () {
    return new ULongArray(this.e15());
  };
  function IntArrayBuilder$IntArrayBuilder_init_$Init$(bufferWithData, $this) {
    IntArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$(bufferWithData) {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    IntArrayBuilder.call($this, new Int32Array(initialCapacity), 0);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$_0(initialCapacity) {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Init$_1($this) {
    IntArrayBuilder.call($this, new Int32Array(10), 0);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$_1() {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$_1(objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.h13_1 = bufferWithData;
    this.i13_1 = initialPosition;
  }
  protoOf(IntArrayBuilder).ay = function () {
    return this.i13_1;
  };
  protoOf(IntArrayBuilder).ky = function (requiredCapacity) {
    if (this.h13_1.length < requiredCapacity)
      this.h13_1 = copyOf_4(this.h13_1, coerceAtLeast(requiredCapacity, imul(this.h13_1.length, 2)));
  };
  protoOf(IntArrayBuilder).j13 = function (c) {
    this.ly();
    var tmp = this.h13_1;
    var _unary__edvuaz = this.i13_1;
    this.i13_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(IntArrayBuilder).cy = function () {
    return copyOf_4(this.h13_1, this.i13_1);
  };
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$(bufferWithData, $this) {
    UIntArrayBuilder.call($this, bufferWithData, UIntArray$__get_size__impl__b1m232(bufferWithData));
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$(bufferWithData) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UIntArrayBuilder.call($this, UIntArray$__init__impl__z8af7q_0(initialCapacity), 0);
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$_0(initialCapacity) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$_1($this) {
    UIntArrayBuilder.call($this, UIntArray$__init__impl__z8af7q_0(10), 0);
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$_1() {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$_1(objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.q13_1 = bufferWithData;
    this.r13_1 = initialPosition;
  }
  protoOf(UIntArrayBuilder).ay = function () {
    return this.r13_1;
  };
  protoOf(UIntArrayBuilder).ky = function (requiredCapacity) {
    if (UIntArray$__get_size__impl__b1m232(this.q13_1) < requiredCapacity) {
      var tmp0 = this.q13_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UIntArray$__get_size__impl__b1m232(this.q13_1), 2));
      this.q13_1 = UIntArray$__init__impl__z8af7q(copyOf_4(UIntArray$__get_storage__impl__setvsg(tmp0), newSize));
    }
  };
  protoOf(UIntArrayBuilder).s13 = function (c) {
    this.ly();
    var tmp = this.q13_1;
    var _unary__edvuaz = this.r13_1;
    this.r13_1 = _unary__edvuaz + 1 | 0;
    UIntArray$set_impl_3sgnlc(tmp, _unary__edvuaz, c);
  };
  protoOf(UIntArrayBuilder).f15 = function () {
    var tmp0 = this.q13_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.r13_1;
    return UIntArray$__init__impl__z8af7q(copyOf_4(UIntArray$__get_storage__impl__setvsg(tmp0), newSize));
  };
  protoOf(UIntArrayBuilder).cy = function () {
    return new UIntArray(this.f15());
  };
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$(bufferWithData, $this) {
    ShortArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$(bufferWithData) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ShortArrayBuilder.call($this, new Int16Array(initialCapacity), 0);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$_0(initialCapacity) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$_1($this) {
    ShortArrayBuilder.call($this, new Int16Array(10), 0);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$_1() {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$_1(objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.z13_1 = bufferWithData;
    this.a14_1 = initialPosition;
  }
  protoOf(ShortArrayBuilder).ay = function () {
    return this.a14_1;
  };
  protoOf(ShortArrayBuilder).ky = function (requiredCapacity) {
    if (this.z13_1.length < requiredCapacity)
      this.z13_1 = copyOf_5(this.z13_1, coerceAtLeast(requiredCapacity, imul(this.z13_1.length, 2)));
  };
  protoOf(ShortArrayBuilder).b14 = function (c) {
    this.ly();
    var tmp = this.z13_1;
    var _unary__edvuaz = this.a14_1;
    this.a14_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ShortArrayBuilder).cy = function () {
    return copyOf_5(this.z13_1, this.a14_1);
  };
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$(bufferWithData, $this) {
    UShortArrayBuilder.call($this, bufferWithData, UShortArray$__get_size__impl__gijssl(bufferWithData));
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$(bufferWithData) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UShortArrayBuilder.call($this, UShortArray$__init__impl__g8f5o3_0(initialCapacity), 0);
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$_0(initialCapacity) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$_1($this) {
    UShortArrayBuilder.call($this, UShortArray$__init__impl__g8f5o3_0(10), 0);
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$_1() {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$_1(objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.i14_1 = bufferWithData;
    this.j14_1 = initialPosition;
  }
  protoOf(UShortArrayBuilder).ay = function () {
    return this.j14_1;
  };
  protoOf(UShortArrayBuilder).ky = function (requiredCapacity) {
    if (UShortArray$__get_size__impl__gijssl(this.i14_1) < requiredCapacity) {
      var tmp0 = this.i14_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UShortArray$__get_size__impl__gijssl(this.i14_1), 2));
      this.i14_1 = UShortArray$__init__impl__g8f5o3(copyOf_5(UShortArray$__get_storage__impl__odbr99(tmp0), newSize));
    }
  };
  protoOf(UShortArrayBuilder).k14 = function (c) {
    this.ly();
    var tmp = this.i14_1;
    var _unary__edvuaz = this.j14_1;
    this.j14_1 = _unary__edvuaz + 1 | 0;
    UShortArray$set_impl_qqk3fn(tmp, _unary__edvuaz, c);
  };
  protoOf(UShortArrayBuilder).g15 = function () {
    var tmp0 = this.i14_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.j14_1;
    return UShortArray$__init__impl__g8f5o3(copyOf_5(UShortArray$__get_storage__impl__odbr99(tmp0), newSize));
  };
  protoOf(UShortArrayBuilder).cy = function () {
    return new UShortArray(this.g15());
  };
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$(bufferWithData, $this) {
    UByteArrayBuilder.call($this, bufferWithData, UByteArray$__get_size__impl__g71o8f(bufferWithData));
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$(bufferWithData) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UByteArrayBuilder.call($this, UByteArray$__init__impl__r6hmvd_0(initialCapacity), 0);
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$_0(initialCapacity) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$_1($this) {
    UByteArrayBuilder.call($this, UByteArray$__init__impl__r6hmvd_0(10), 0);
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$_1() {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$_1(objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.r14_1 = bufferWithData;
    this.s14_1 = initialPosition;
  }
  protoOf(UByteArrayBuilder).ay = function () {
    return this.s14_1;
  };
  protoOf(UByteArrayBuilder).ky = function (requiredCapacity) {
    if (UByteArray$__get_size__impl__g71o8f(this.r14_1) < requiredCapacity) {
      var tmp0 = this.r14_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UByteArray$__get_size__impl__g71o8f(this.r14_1), 2));
      this.r14_1 = UByteArray$__init__impl__r6hmvd(copyOf(UByteArray$__get_storage__impl__n13fgz(tmp0), newSize));
    }
  };
  protoOf(UByteArrayBuilder).t14 = function (c) {
    this.ly();
    var tmp = this.r14_1;
    var _unary__edvuaz = this.s14_1;
    this.s14_1 = _unary__edvuaz + 1 | 0;
    UByteArray$set_impl_eufua5(tmp, _unary__edvuaz, c);
  };
  protoOf(UByteArrayBuilder).h15 = function () {
    var tmp0 = this.r14_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.s14_1;
    return UByteArray$__init__impl__r6hmvd(copyOf(UByteArray$__get_storage__impl__n13fgz(tmp0), newSize));
  };
  protoOf(UByteArrayBuilder).cy = function () {
    return new UByteArray(this.h15());
  };
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$(bufferWithData, $this) {
    BooleanArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$(bufferWithData) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    BooleanArrayBuilder.call($this, booleanArray(initialCapacity), 0);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_0(initialCapacity) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_1($this) {
    BooleanArrayBuilder.call($this, booleanArray(10), 0);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_1() {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_1(objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.a15_1 = bufferWithData;
    this.b15_1 = initialPosition;
  }
  protoOf(BooleanArrayBuilder).ay = function () {
    return this.b15_1;
  };
  protoOf(BooleanArrayBuilder).ky = function (requiredCapacity) {
    if (this.a15_1.length < requiredCapacity)
      this.a15_1 = copyOf_6(this.a15_1, coerceAtLeast(requiredCapacity, imul(this.a15_1.length, 2)));
  };
  protoOf(BooleanArrayBuilder).c15 = function (c) {
    this.ly();
    var tmp = this.a15_1;
    var _unary__edvuaz = this.b15_1;
    this.b15_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(BooleanArrayBuilder).cy = function () {
    return copyOf_6(this.a15_1, this.b15_1);
  };
  function get_BUILTIN_SERIALIZERS() {
    _init_properties_Primitives_kt__k0eto4();
    return BUILTIN_SERIALIZERS;
  }
  var BUILTIN_SERIALIZERS;
  var StringSerializer$instance;
  function StringSerializer$getInstance() {
    if (StringSerializer$instance == null)
      new StringSerializer();
    return StringSerializer$instance;
  }
  function StringSerializer() {
    StringSerializer$instance = this;
    this.i15_1 = new PrimitiveSerialDescriptor_0('kotlin.String', PrimitiveKind$STRING$getInstance());
  }
  protoOf(StringSerializer).op = function () {
    return this.i15_1;
  };
  protoOf(StringSerializer).j15 = function (encoder, value) {
    return encoder.ut(value);
  };
  protoOf(StringSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.j15(encoder, typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(StringSerializer).qp = function (decoder) {
    return decoder.ls();
  };
  var BooleanSerializer$instance;
  function BooleanSerializer$getInstance() {
    if (BooleanSerializer$instance == null)
      new BooleanSerializer();
    return BooleanSerializer$instance;
  }
  function BooleanSerializer() {
    BooleanSerializer$instance = this;
    this.k15_1 = new PrimitiveSerialDescriptor_0('kotlin.Boolean', PrimitiveKind$BOOLEAN$getInstance());
  }
  protoOf(BooleanSerializer).op = function () {
    return this.k15_1;
  };
  protoOf(BooleanSerializer).l15 = function (encoder, value) {
    return encoder.mt(value);
  };
  protoOf(BooleanSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.l15(encoder, typeof tmp === 'boolean' ? tmp : THROW_CCE());
  };
  protoOf(BooleanSerializer).qp = function (decoder) {
    return decoder.ds();
  };
  var IntSerializer$instance;
  function IntSerializer$getInstance() {
    if (IntSerializer$instance == null)
      new IntSerializer();
    return IntSerializer$instance;
  }
  function IntSerializer() {
    IntSerializer$instance = this;
    this.m15_1 = new PrimitiveSerialDescriptor_0('kotlin.Int', PrimitiveKind$INT$getInstance());
  }
  protoOf(IntSerializer).op = function () {
    return this.m15_1;
  };
  protoOf(IntSerializer).n15 = function (encoder, value) {
    return encoder.pt(value);
  };
  protoOf(IntSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.n15(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(IntSerializer).qp = function (decoder) {
    return decoder.gs();
  };
  var FloatSerializer$instance;
  function FloatSerializer$getInstance() {
    if (FloatSerializer$instance == null)
      new FloatSerializer();
    return FloatSerializer$instance;
  }
  function FloatSerializer() {
    FloatSerializer$instance = this;
    this.o15_1 = new PrimitiveSerialDescriptor_0('kotlin.Float', PrimitiveKind$FLOAT$getInstance());
  }
  protoOf(FloatSerializer).op = function () {
    return this.o15_1;
  };
  protoOf(FloatSerializer).p15 = function (encoder, value) {
    return encoder.rt(value);
  };
  protoOf(FloatSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.p15(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(FloatSerializer).qp = function (decoder) {
    return decoder.is();
  };
  var DoubleSerializer$instance;
  function DoubleSerializer$getInstance() {
    if (DoubleSerializer$instance == null)
      new DoubleSerializer();
    return DoubleSerializer$instance;
  }
  function DoubleSerializer() {
    DoubleSerializer$instance = this;
    this.q15_1 = new PrimitiveSerialDescriptor_0('kotlin.Double', PrimitiveKind$DOUBLE$getInstance());
  }
  protoOf(DoubleSerializer).op = function () {
    return this.q15_1;
  };
  protoOf(DoubleSerializer).r15 = function (encoder, value) {
    return encoder.st(value);
  };
  protoOf(DoubleSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.r15(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(DoubleSerializer).qp = function (decoder) {
    return decoder.js();
  };
  var LongSerializer$instance;
  function LongSerializer$getInstance() {
    if (LongSerializer$instance == null)
      new LongSerializer();
    return LongSerializer$instance;
  }
  function LongSerializer() {
    LongSerializer$instance = this;
    this.s15_1 = new PrimitiveSerialDescriptor_0('kotlin.Long', PrimitiveKind$LONG$getInstance());
  }
  protoOf(LongSerializer).op = function () {
    return this.s15_1;
  };
  protoOf(LongSerializer).t15 = function (encoder, value) {
    return encoder.qt(value);
  };
  protoOf(LongSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t15(encoder, tmp instanceof Long ? tmp : THROW_CCE());
  };
  protoOf(LongSerializer).qp = function (decoder) {
    return decoder.hs();
  };
  function builtinSerializerOrNull(_this__u8e3s4) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = get_BUILTIN_SERIALIZERS().t2(_this__u8e3s4);
    return tmp == null || isInterface(tmp, KSerializer) ? tmp : THROW_CCE();
  }
  function PrimitiveDescriptorSafe(serialName, kind) {
    _init_properties_Primitives_kt__k0eto4();
    checkNameIsNotAPrimitive(serialName);
    return new PrimitiveSerialDescriptor_0(serialName, kind);
  }
  function PrimitiveSerialDescriptor$error($this) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Primitive descriptor ' + $this.u15_1 + ' does not have elements');
  }
  function PrimitiveSerialDescriptor_0(serialName, kind) {
    this.u15_1 = serialName;
    this.v15_1 = kind;
  }
  protoOf(PrimitiveSerialDescriptor_0).wq = function () {
    return this.u15_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).xq = function () {
    return this.v15_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).zq = function () {
    return 0;
  };
  protoOf(PrimitiveSerialDescriptor_0).br = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).cr = function (name) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).fr = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).er = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).dr = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).toString = function () {
    return 'PrimitiveDescriptor(' + this.u15_1 + ')';
  };
  protoOf(PrimitiveSerialDescriptor_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrimitiveSerialDescriptor_0))
      return false;
    if (this.u15_1 === other.u15_1 && equals(this.v15_1, other.v15_1))
      return true;
    return false;
  };
  protoOf(PrimitiveSerialDescriptor_0).hashCode = function () {
    return getStringHashCode(this.u15_1) + imul(31, this.v15_1.hashCode()) | 0;
  };
  function checkNameIsNotAPrimitive(serialName) {
    _init_properties_Primitives_kt__k0eto4();
    var values = get_BUILTIN_SERIALIZERS().v2();
    var _iterator__ex2g4s = values.t();
    while (_iterator__ex2g4s.u()) {
      var primitive = _iterator__ex2g4s.v();
      var primitiveName = primitive.op().wq();
      if (serialName === primitiveName) {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(trimIndent('\n                The name of serial descriptor should uniquely identify associated serializer.\n                For serial name ' + serialName + ' there already exists ' + getKClassFromExpression(primitive).o() + '.\n                Please refer to SerialDescriptor documentation for additional information.\n            '));
      }
    }
  }
  var ByteSerializer$instance;
  function ByteSerializer$getInstance() {
    if (ByteSerializer$instance == null)
      new ByteSerializer();
    return ByteSerializer$instance;
  }
  function ByteSerializer() {
    ByteSerializer$instance = this;
    this.w15_1 = new PrimitiveSerialDescriptor_0('kotlin.Byte', PrimitiveKind$BYTE$getInstance());
  }
  protoOf(ByteSerializer).op = function () {
    return this.w15_1;
  };
  protoOf(ByteSerializer).x15 = function (encoder, value) {
    return encoder.nt(value);
  };
  protoOf(ByteSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.x15(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(ByteSerializer).qp = function (decoder) {
    return decoder.es();
  };
  var ShortSerializer$instance;
  function ShortSerializer$getInstance() {
    if (ShortSerializer$instance == null)
      new ShortSerializer();
    return ShortSerializer$instance;
  }
  function ShortSerializer() {
    ShortSerializer$instance = this;
    this.y15_1 = new PrimitiveSerialDescriptor_0('kotlin.Short', PrimitiveKind$SHORT$getInstance());
  }
  protoOf(ShortSerializer).op = function () {
    return this.y15_1;
  };
  protoOf(ShortSerializer).z15 = function (encoder, value) {
    return encoder.ot(value);
  };
  protoOf(ShortSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.z15(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(ShortSerializer).qp = function (decoder) {
    return decoder.fs();
  };
  var CharSerializer$instance;
  function CharSerializer$getInstance() {
    if (CharSerializer$instance == null)
      new CharSerializer();
    return CharSerializer$instance;
  }
  function CharSerializer() {
    CharSerializer$instance = this;
    this.a16_1 = new PrimitiveSerialDescriptor_0('kotlin.Char', PrimitiveKind$CHAR$getInstance());
  }
  protoOf(CharSerializer).op = function () {
    return this.a16_1;
  };
  protoOf(CharSerializer).b16 = function (encoder, value) {
    return encoder.tt(value);
  };
  protoOf(CharSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.b16(encoder, tmp instanceof Char ? tmp.x1_1 : THROW_CCE());
  };
  protoOf(CharSerializer).c16 = function (decoder) {
    return decoder.ks();
  };
  protoOf(CharSerializer).qp = function (decoder) {
    return new Char(this.c16(decoder));
  };
  var UnitSerializer$instance;
  function UnitSerializer$getInstance() {
    if (UnitSerializer$instance == null)
      new UnitSerializer();
    return UnitSerializer$instance;
  }
  function UnitSerializer() {
    UnitSerializer$instance = this;
    this.d16_1 = new ObjectSerializer('kotlin.Unit', Unit$instance);
  }
  protoOf(UnitSerializer).op = function () {
    return this.d16_1.op();
  };
  protoOf(UnitSerializer).e16 = function (encoder, value) {
    this.d16_1.gq(encoder, Unit$instance);
  };
  protoOf(UnitSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.e16(encoder, tmp instanceof Unit ? tmp : THROW_CCE());
  };
  protoOf(UnitSerializer).f16 = function (decoder) {
    this.d16_1.qp(decoder);
  };
  protoOf(UnitSerializer).qp = function (decoder) {
    this.f16(decoder);
    return Unit$instance;
  };
  var properties_initialized_Primitives_kt_6dpii6;
  function _init_properties_Primitives_kt__k0eto4() {
    var state = properties_initialized_Primitives_kt_6dpii6;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Primitives_kt_6dpii6 = 0;
    try {
      BUILTIN_SERIALIZERS = initBuiltins();
    } catch ($p) {
      var reason = $p;
      properties_initialized_Primitives_kt_6dpii6 = 2;
      staticInitializationFailure(reason);
    }
  }
  var NamedValueDecoder$static_init_state;
  function NamedValueDecoder$static_init() {
    var state = NamedValueDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(NamedValueDecoder);
    }
    NamedValueDecoder$static_init_state = 0;
    try {
      TaggedDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      NamedValueDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function NamedValueDecoder() {
    NamedValueDecoder$static_init();
    TaggedDecoder.call(this);
  }
  protoOf(NamedValueDecoder).i16 = function (_this__u8e3s4, index) {
    return this.k16(this.j16(_this__u8e3s4, index));
  };
  protoOf(NamedValueDecoder).k16 = function (nestedName) {
    var tmp0_elvis_lhs = this.n16();
    return this.o16(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueDecoder).j16 = function (descriptor, index) {
    return descriptor.br(index);
  };
  protoOf(NamedValueDecoder).o16 = function (parentName, childName) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(parentName) === 0) {
      tmp = childName;
    } else {
      tmp = parentName + '.' + childName;
    }
    return tmp;
  };
  protoOf(NamedValueDecoder).p16 = function () {
    return this.l16_1.r() ? '$' : joinToString(this.l16_1, '.', '$.');
  };
  function NamedValueEncoder() {
    TaggedEncoder.call(this);
  }
  protoOf(NamedValueEncoder).i16 = function (_this__u8e3s4, index) {
    return this.k16(this.j16(_this__u8e3s4, index));
  };
  protoOf(NamedValueEncoder).k16 = function (nestedName) {
    var tmp0_elvis_lhs = this.n16();
    return this.o16(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueEncoder).j16 = function (descriptor, index) {
    return descriptor.br(index);
  };
  protoOf(NamedValueEncoder).o16 = function (parentName, childName) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(parentName) === 0) {
      tmp = childName;
    } else {
      tmp = parentName + '.' + childName;
    }
    return tmp;
  };
  var TaggedDecoder$static_init_state;
  function TaggedDecoder$static_init() {
    var state = TaggedDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TaggedDecoder);
    }
    TaggedDecoder$static_init_state = 0;
  }
  function TaggedDecoder$tagBlock($this, tag, block) {
    $this.d17(tag);
    var r = block();
    if (!$this.m16_1) {
      $this.e17();
    }
    $this.m16_1 = false;
    return r;
  }
  function TaggedDecoder$TaggedDecoder$decodeSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      return this$0.os($deserializer, $previousValue);
    };
  }
  function TaggedDecoder$TaggedDecoder$decodeNullableSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      var tmp0 = this$0;
      // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
      var isNullabilitySupported = $deserializer.op().pq();
      var tmp;
      if (isNullabilitySupported || tmp0.bs()) {
        tmp = this$0.os($deserializer, $previousValue);
      } else {
        tmp = tmp0.cs();
      }
      return tmp;
    };
  }
  function TaggedDecoder() {
    TaggedDecoder$static_init();
    // Inline function 'kotlin.collections.arrayListOf' call
    this.l16_1 = ArrayList$ArrayList_init_$Create$_0();
    this.m16_1 = false;
  }
  protoOf(TaggedDecoder).ft = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedDecoder).q16 = function (tag) {
    throw SerializationException$SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(TaggedDecoder).r16 = function (tag) {
    return true;
  };
  protoOf(TaggedDecoder).s16 = function (tag) {
    var tmp = this.q16(tag);
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).t16 = function (tag) {
    var tmp = this.q16(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).u16 = function (tag) {
    var tmp = this.q16(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).v16 = function (tag) {
    var tmp = this.q16(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).w16 = function (tag) {
    var tmp = this.q16(tag);
    return tmp instanceof Long ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).x16 = function (tag) {
    var tmp = this.q16(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).y16 = function (tag) {
    var tmp = this.q16(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).z16 = function (tag) {
    var tmp = this.q16(tag);
    return tmp instanceof Char ? tmp.x1_1 : THROW_CCE();
  };
  protoOf(TaggedDecoder).a17 = function (tag) {
    var tmp = this.q16(tag);
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).b17 = function (tag, enumDescriptor) {
    var tmp = this.q16(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).c17 = function (tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    this.d17(tag);
    return this;
  };
  protoOf(TaggedDecoder).os = function (deserializer, previousValue) {
    return this.ps(deserializer);
  };
  protoOf(TaggedDecoder).ns = function (descriptor) {
    return this.c17(this.e17(), descriptor);
  };
  protoOf(TaggedDecoder).bs = function () {
    var tmp0_elvis_lhs = this.n16();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var currentTag = tmp;
    return this.r16(currentTag);
  };
  protoOf(TaggedDecoder).cs = function () {
    return null;
  };
  protoOf(TaggedDecoder).ds = function () {
    return this.s16(this.e17());
  };
  protoOf(TaggedDecoder).es = function () {
    return this.t16(this.e17());
  };
  protoOf(TaggedDecoder).fs = function () {
    return this.u16(this.e17());
  };
  protoOf(TaggedDecoder).gs = function () {
    return this.v16(this.e17());
  };
  protoOf(TaggedDecoder).hs = function () {
    return this.w16(this.e17());
  };
  protoOf(TaggedDecoder).is = function () {
    return this.x16(this.e17());
  };
  protoOf(TaggedDecoder).js = function () {
    return this.y16(this.e17());
  };
  protoOf(TaggedDecoder).ks = function () {
    return this.z16(this.e17());
  };
  protoOf(TaggedDecoder).ls = function () {
    return this.a17(this.e17());
  };
  protoOf(TaggedDecoder).ms = function (enumDescriptor) {
    return this.b17(this.e17(), enumDescriptor);
  };
  protoOf(TaggedDecoder).qs = function (descriptor) {
    return this;
  };
  protoOf(TaggedDecoder).rs = function (descriptor) {
  };
  protoOf(TaggedDecoder).ss = function (descriptor, index) {
    return this.s16(this.i16(descriptor, index));
  };
  protoOf(TaggedDecoder).ts = function (descriptor, index) {
    return this.t16(this.i16(descriptor, index));
  };
  protoOf(TaggedDecoder).us = function (descriptor, index) {
    return this.u16(this.i16(descriptor, index));
  };
  protoOf(TaggedDecoder).vs = function (descriptor, index) {
    return this.v16(this.i16(descriptor, index));
  };
  protoOf(TaggedDecoder).ws = function (descriptor, index) {
    return this.w16(this.i16(descriptor, index));
  };
  protoOf(TaggedDecoder).xs = function (descriptor, index) {
    return this.x16(this.i16(descriptor, index));
  };
  protoOf(TaggedDecoder).ys = function (descriptor, index) {
    return this.y16(this.i16(descriptor, index));
  };
  protoOf(TaggedDecoder).zs = function (descriptor, index) {
    return this.z16(this.i16(descriptor, index));
  };
  protoOf(TaggedDecoder).at = function (descriptor, index) {
    return this.a17(this.i16(descriptor, index));
  };
  protoOf(TaggedDecoder).bt = function (descriptor, index) {
    return this.c17(this.i16(descriptor, index), descriptor.er(index));
  };
  protoOf(TaggedDecoder).ct = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.i16(descriptor, index);
    return TaggedDecoder$tagBlock(this, tmp, TaggedDecoder$TaggedDecoder$decodeSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).et = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.i16(descriptor, index);
    return TaggedDecoder$tagBlock(this, tmp, TaggedDecoder$TaggedDecoder$decodeNullableSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).n16 = function () {
    return lastOrNull(this.l16_1);
  };
  protoOf(TaggedDecoder).d17 = function (name) {
    this.l16_1.c1(name);
  };
  protoOf(TaggedDecoder).e17 = function () {
    var r = this.l16_1.z2(get_lastIndex_0(this.l16_1));
    this.m16_1 = true;
    return r;
  };
  function TaggedEncoder$encodeElement($this, desc, index) {
    var tag = $this.i16(desc, index);
    $this.d17(tag);
    return true;
  }
  function TaggedEncoder() {
    // Inline function 'kotlin.collections.arrayListOf' call
    this.g17_1 = ArrayList$ArrayList_init_$Create$_0();
  }
  protoOf(TaggedEncoder).ft = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedEncoder).h17 = function (tag, value) {
    throw SerializationException$SerializationException_init_$Create$_0('Non-serializable ' + toString(getKClassFromExpression(value)) + ' is not supported by ' + toString(getKClassFromExpression(this)) + ' encoder');
  };
  protoOf(TaggedEncoder).i17 = function (tag) {
  };
  protoOf(TaggedEncoder).j17 = function (tag) {
    throw SerializationException$SerializationException_init_$Create$_0('null is not supported');
  };
  protoOf(TaggedEncoder).k17 = function (tag, value) {
    return this.h17(tag, value);
  };
  protoOf(TaggedEncoder).l17 = function (tag, value) {
    return this.h17(tag, value);
  };
  protoOf(TaggedEncoder).m17 = function (tag, value) {
    return this.h17(tag, value);
  };
  protoOf(TaggedEncoder).n17 = function (tag, value) {
    return this.h17(tag, value);
  };
  protoOf(TaggedEncoder).o17 = function (tag, value) {
    return this.h17(tag, value);
  };
  protoOf(TaggedEncoder).p17 = function (tag, value) {
    return this.h17(tag, value);
  };
  protoOf(TaggedEncoder).q17 = function (tag, value) {
    return this.h17(tag, value);
  };
  protoOf(TaggedEncoder).r17 = function (tag, value) {
    return this.h17(tag, new Char(value));
  };
  protoOf(TaggedEncoder).s17 = function (tag, value) {
    return this.h17(tag, value);
  };
  protoOf(TaggedEncoder).t17 = function (tag, enumDescriptor, ordinal) {
    return this.h17(tag, ordinal);
  };
  protoOf(TaggedEncoder).u17 = function (tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    this.d17(tag);
    return this;
  };
  protoOf(TaggedEncoder).wt = function (descriptor) {
    return this.u17(this.e17(), descriptor);
  };
  protoOf(TaggedEncoder).lu = function () {
    return this.i17(this.w17());
  };
  protoOf(TaggedEncoder).lt = function () {
    return this.j17(this.e17());
  };
  protoOf(TaggedEncoder).mt = function (value) {
    return this.q17(this.e17(), value);
  };
  protoOf(TaggedEncoder).nt = function (value) {
    return this.l17(this.e17(), value);
  };
  protoOf(TaggedEncoder).ot = function (value) {
    return this.m17(this.e17(), value);
  };
  protoOf(TaggedEncoder).pt = function (value) {
    return this.k17(this.e17(), value);
  };
  protoOf(TaggedEncoder).qt = function (value) {
    return this.n17(this.e17(), value);
  };
  protoOf(TaggedEncoder).rt = function (value) {
    return this.o17(this.e17(), value);
  };
  protoOf(TaggedEncoder).st = function (value) {
    return this.p17(this.e17(), value);
  };
  protoOf(TaggedEncoder).tt = function (value) {
    return this.r17(this.e17(), value);
  };
  protoOf(TaggedEncoder).ut = function (value) {
    return this.s17(this.e17(), value);
  };
  protoOf(TaggedEncoder).vt = function (enumDescriptor, index) {
    return this.t17(this.e17(), enumDescriptor, index);
  };
  protoOf(TaggedEncoder).qs = function (descriptor) {
    return this;
  };
  protoOf(TaggedEncoder).rs = function (descriptor) {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.g17_1.r()) {
      this.e17();
    }
    this.v17(descriptor);
  };
  protoOf(TaggedEncoder).v17 = function (descriptor) {
  };
  protoOf(TaggedEncoder).xt = function (descriptor, index, value) {
    return this.q17(this.i16(descriptor, index), value);
  };
  protoOf(TaggedEncoder).yt = function (descriptor, index, value) {
    return this.l17(this.i16(descriptor, index), value);
  };
  protoOf(TaggedEncoder).zt = function (descriptor, index, value) {
    return this.m17(this.i16(descriptor, index), value);
  };
  protoOf(TaggedEncoder).au = function (descriptor, index, value) {
    return this.k17(this.i16(descriptor, index), value);
  };
  protoOf(TaggedEncoder).bu = function (descriptor, index, value) {
    return this.n17(this.i16(descriptor, index), value);
  };
  protoOf(TaggedEncoder).cu = function (descriptor, index, value) {
    return this.o17(this.i16(descriptor, index), value);
  };
  protoOf(TaggedEncoder).du = function (descriptor, index, value) {
    return this.p17(this.i16(descriptor, index), value);
  };
  protoOf(TaggedEncoder).eu = function (descriptor, index, value) {
    return this.r17(this.i16(descriptor, index), value);
  };
  protoOf(TaggedEncoder).fu = function (descriptor, index, value) {
    return this.s17(this.i16(descriptor, index), value);
  };
  protoOf(TaggedEncoder).gu = function (descriptor, index) {
    return this.u17(this.i16(descriptor, index), descriptor.er(index));
  };
  protoOf(TaggedEncoder).hu = function (descriptor, index, serializer, value) {
    if (TaggedEncoder$encodeElement(this, descriptor, index)) {
      this.iu(serializer, value);
    }
  };
  protoOf(TaggedEncoder).ju = function (descriptor, index, serializer, value) {
    if (TaggedEncoder$encodeElement(this, descriptor, index)) {
      this.ku(serializer, value);
    }
  };
  protoOf(TaggedEncoder).w17 = function () {
    return last(this.g17_1);
  };
  protoOf(TaggedEncoder).n16 = function () {
    return lastOrNull(this.g17_1);
  };
  protoOf(TaggedEncoder).d17 = function (name) {
    this.g17_1.c1(name);
  };
  protoOf(TaggedEncoder).e17 = function () {
    var tmp;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.g17_1.r()) {
      tmp = this.g17_1.z2(get_lastIndex_0(this.g17_1));
    } else {
      throw SerializationException$SerializationException_init_$Create$_0('No tag in stack for requested element');
    }
    return tmp;
  };
  function get_NULL() {
    _init_properties_Tuples_kt__dz0qyd();
    return NULL;
  }
  var NULL;
  function MapEntrySerializer$MapEntry(key, value) {
    this.x17_1 = key;
    this.y17_1 = value;
  }
  protoOf(MapEntrySerializer$MapEntry).m1 = function () {
    return this.x17_1;
  };
  protoOf(MapEntrySerializer$MapEntry).n1 = function () {
    return this.y17_1;
  };
  protoOf(MapEntrySerializer$MapEntry).toString = function () {
    return 'MapEntry(' + 'key=' + toString_0(this.x17_1) + ', ' + 'value=' + toString_0(this.y17_1) + ')';
  };
  protoOf(MapEntrySerializer$MapEntry).hashCode = function () {
    var result = this.x17_1 == null ? 0 : hashCode(this.x17_1);
    result = imul(result, 31) + (this.y17_1 == null ? 0 : hashCode(this.y17_1)) | 0;
    return result;
  };
  protoOf(MapEntrySerializer$MapEntry).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapEntrySerializer$MapEntry))
      return false;
    if (!equals(this.x17_1, other.x17_1))
      return false;
    if (!equals(this.y17_1, other.y17_1))
      return false;
    return true;
  };
  function MapEntrySerializer$MapEntrySerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.cq('key', $keySerializer.op());
      $this$buildSerialDescriptor.cq('value', $valueSerializer.op());
      return Unit$instance;
    };
  }
  function MapEntrySerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    var tmp = StructureKind$MAP$getInstance();
    this.b18_1 = buildSerialDescriptor('kotlin.collections.Map.Entry', tmp, [], MapEntrySerializer$MapEntrySerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(MapEntrySerializer_0).op = function () {
    return this.b18_1;
  };
  protoOf(MapEntrySerializer_0).c18 = function (_this__u8e3s4) {
    return _this__u8e3s4.m1();
  };
  protoOf(MapEntrySerializer_0).d18 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.c18(isInterface(tmp, Map$Entry) ? tmp : THROW_CCE());
  };
  protoOf(MapEntrySerializer_0).e18 = function (_this__u8e3s4) {
    return _this__u8e3s4.n1();
  };
  protoOf(MapEntrySerializer_0).f18 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.e18(isInterface(tmp, Map$Entry) ? tmp : THROW_CCE());
  };
  protoOf(MapEntrySerializer_0).g18 = function (key, value) {
    return new MapEntrySerializer$MapEntry(key, value);
  };
  function PairSerializer$PairSerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.cq('first', $keySerializer.op());
      $this$buildClassSerialDescriptor.cq('second', $valueSerializer.op());
      return Unit$instance;
    };
  }
  function PairSerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    this.m18_1 = buildClassSerialDescriptor('kotlin.Pair', [], PairSerializer$PairSerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(PairSerializer_0).op = function () {
    return this.m18_1;
  };
  protoOf(PairSerializer_0).n18 = function (_this__u8e3s4) {
    return _this__u8e3s4.gg_1;
  };
  protoOf(PairSerializer_0).d18 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.n18(tmp instanceof Pair ? tmp : THROW_CCE());
  };
  protoOf(PairSerializer_0).o18 = function (_this__u8e3s4) {
    return _this__u8e3s4.hg_1;
  };
  protoOf(PairSerializer_0).f18 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.o18(tmp instanceof Pair ? tmp : THROW_CCE());
  };
  protoOf(PairSerializer_0).g18 = function (key, value) {
    return to(key, value);
  };
  function TripleSerializer$decodeSequentially($this, composite) {
    var a = composite.dt($this.s18_1, 0, $this.p18_1);
    var b = composite.dt($this.s18_1, 1, $this.q18_1);
    var c = composite.dt($this.s18_1, 2, $this.r18_1);
    composite.rs($this.s18_1);
    return new Triple(a, b, c);
  }
  function TripleSerializer$decodeStructure($this, composite) {
    var a = get_NULL();
    var b = get_NULL();
    var c = get_NULL();
    mainLoop: while (true) {
      var index = composite.ht($this.s18_1);
      switch (index) {
        case -1:
          break mainLoop;
        case 0:
          a = composite.dt($this.s18_1, 0, $this.p18_1);
          break;
        case 1:
          b = composite.dt($this.s18_1, 1, $this.q18_1);
          break;
        case 2:
          c = composite.dt($this.s18_1, 2, $this.r18_1);
          break;
        default:
          throw SerializationException$SerializationException_init_$Create$_0('Unexpected index ' + index);
      }
    }
    composite.rs($this.s18_1);
    if (a === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'first' is missing");
    if (b === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'second' is missing");
    if (c === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'third' is missing");
    return new Triple(a, b, c);
  }
  function TripleSerializer$TripleSerializer$descriptor$lambda(this$0) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.cq('first', this$0.p18_1.op());
      $this$buildClassSerialDescriptor.cq('second', this$0.q18_1.op());
      $this$buildClassSerialDescriptor.cq('third', this$0.r18_1.op());
      return Unit$instance;
    };
  }
  function TripleSerializer_0(aSerializer, bSerializer, cSerializer) {
    this.p18_1 = aSerializer;
    this.q18_1 = bSerializer;
    this.r18_1 = cSerializer;
    this.s18_1 = buildClassSerialDescriptor('kotlin.Triple', [], TripleSerializer$TripleSerializer$descriptor$lambda(this));
  }
  protoOf(TripleSerializer_0).op = function () {
    return this.s18_1;
  };
  protoOf(TripleSerializer_0).t18 = function (encoder, value) {
    var structuredEncoder = encoder.qs(this.s18_1);
    structuredEncoder.hu(this.s18_1, 0, this.p18_1, value.wn_1);
    structuredEncoder.hu(this.s18_1, 1, this.q18_1, value.xn_1);
    structuredEncoder.hu(this.s18_1, 2, this.r18_1, value.yn_1);
    structuredEncoder.rs(this.s18_1);
  };
  protoOf(TripleSerializer_0).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t18(encoder, tmp instanceof Triple ? tmp : THROW_CCE());
  };
  protoOf(TripleSerializer_0).qp = function (decoder) {
    var composite = decoder.qs(this.s18_1);
    if (composite.gt()) {
      return TripleSerializer$decodeSequentially(this, composite);
    }
    return TripleSerializer$decodeStructure(this, composite);
  };
  function KeyValueSerializer(keySerializer, valueSerializer) {
    this.h18_1 = keySerializer;
    this.i18_1 = valueSerializer;
  }
  protoOf(KeyValueSerializer).j18 = function (encoder, value) {
    var structuredEncoder = encoder.qs(this.op());
    structuredEncoder.hu(this.op(), 0, this.h18_1, this.d18(value));
    structuredEncoder.hu(this.op(), 1, this.i18_1, this.f18(value));
    structuredEncoder.rs(this.op());
  };
  protoOf(KeyValueSerializer).pp = function (encoder, value) {
    return this.j18(encoder, value);
  };
  protoOf(KeyValueSerializer).qp = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.op();
    var composite = decoder.qs(descriptor);
    var tmp$ret$1;
    $l$block: {
      if (composite.gt()) {
        var key = composite.dt(this.op(), 0, this.h18_1);
        var value = composite.dt(this.op(), 1, this.i18_1);
        tmp$ret$1 = this.g18(key, value);
        break $l$block;
      }
      var key_0 = get_NULL();
      var value_0 = get_NULL();
      mainLoop: while (true) {
        var idx = composite.ht(this.op());
        switch (idx) {
          case -1:
            break mainLoop;
          case 0:
            key_0 = composite.dt(this.op(), 0, this.h18_1);
            break;
          case 1:
            value_0 = composite.dt(this.op(), 1, this.i18_1);
            break;
          default:
            throw SerializationException$SerializationException_init_$Create$_0('Invalid index: ' + idx);
        }
      }
      if (key_0 === get_NULL())
        throw SerializationException$SerializationException_init_$Create$_0("Element 'key' is missing");
      if (value_0 === get_NULL())
        throw SerializationException$SerializationException_init_$Create$_0("Element 'value' is missing");
      tmp$ret$1 = this.g18(key_0, value_0);
    }
    var result = tmp$ret$1;
    composite.rs(descriptor);
    return result;
  };
  var properties_initialized_Tuples_kt_3vs7ar;
  function _init_properties_Tuples_kt__dz0qyd() {
    var state = properties_initialized_Tuples_kt_3vs7ar;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Tuples_kt_3vs7ar = 0;
    try {
      NULL = new Object();
    } catch ($p) {
      var reason = $p;
      properties_initialized_Tuples_kt_3vs7ar = 2;
      staticInitializationFailure(reason);
    }
  }
  var ULongSerializer$instance;
  function ULongSerializer$getInstance() {
    if (ULongSerializer$instance == null)
      new ULongSerializer();
    return ULongSerializer$instance;
  }
  function ULongSerializer() {
    ULongSerializer$instance = this;
    this.u18_1 = InlinePrimitiveDescriptor('kotlin.ULong', serializer_6(Long$Companion$getInstance()));
  }
  protoOf(ULongSerializer).op = function () {
    return this.u18_1;
  };
  protoOf(ULongSerializer).v18 = function (encoder, value) {
    var tmp = encoder.wt(this.u18_1);
    // Inline function 'kotlin.ULong.toLong' call
    var tmp$ret$0 = ULong$__get_data__impl__cmi1vp(value);
    tmp.qt(tmp$ret$0);
  };
  protoOf(ULongSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.v18(encoder, tmp instanceof ULong ? tmp.ap_1 : THROW_CCE());
  };
  protoOf(ULongSerializer).w18 = function (decoder) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.ns(this.u18_1).hs();
    return ULong$__init__impl__fjierw(this_0);
  };
  protoOf(ULongSerializer).qp = function (decoder) {
    return new ULong(this.w18(decoder));
  };
  var UIntSerializer$instance;
  function UIntSerializer$getInstance() {
    if (UIntSerializer$instance == null)
      new UIntSerializer();
    return UIntSerializer$instance;
  }
  function UIntSerializer() {
    UIntSerializer$instance = this;
    this.x18_1 = InlinePrimitiveDescriptor('kotlin.UInt', serializer_7(IntCompanionObject$instance));
  }
  protoOf(UIntSerializer).op = function () {
    return this.x18_1;
  };
  protoOf(UIntSerializer).y18 = function (encoder, value) {
    var tmp = encoder.wt(this.x18_1);
    // Inline function 'kotlin.UInt.toInt' call
    var tmp$ret$0 = UInt$__get_data__impl__yvdep0(value);
    tmp.pt(tmp$ret$0);
  };
  protoOf(UIntSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.y18(encoder, tmp instanceof UInt ? tmp.ro_1 : THROW_CCE());
  };
  protoOf(UIntSerializer).z18 = function (decoder) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.ns(this.x18_1).gs();
    return UInt$__init__impl__unqkj9(this_0);
  };
  protoOf(UIntSerializer).qp = function (decoder) {
    return new UInt(this.z18(decoder));
  };
  var UByteSerializer$instance;
  function UByteSerializer$getInstance() {
    if (UByteSerializer$instance == null)
      new UByteSerializer();
    return UByteSerializer$instance;
  }
  function UByteSerializer() {
    UByteSerializer$instance = this;
    this.a19_1 = InlinePrimitiveDescriptor('kotlin.UByte', serializer_5(ByteCompanionObject$instance));
  }
  protoOf(UByteSerializer).op = function () {
    return this.a19_1;
  };
  protoOf(UByteSerializer).b19 = function (encoder, value) {
    var tmp = encoder.wt(this.a19_1);
    // Inline function 'kotlin.UByte.toByte' call
    var tmp$ret$0 = UByte$__get_data__impl__8eji49(value);
    tmp.nt(tmp$ret$0);
  };
  protoOf(UByteSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.b19(encoder, tmp instanceof UByte ? tmp.io_1 : THROW_CCE());
  };
  protoOf(UByteSerializer).c19 = function (decoder) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.ns(this.a19_1).es();
    return UByte$__init__impl__jlrdug(this_0);
  };
  protoOf(UByteSerializer).qp = function (decoder) {
    return new UByte(this.c19(decoder));
  };
  var UShortSerializer$instance;
  function UShortSerializer$getInstance() {
    if (UShortSerializer$instance == null)
      new UShortSerializer();
    return UShortSerializer$instance;
  }
  function UShortSerializer() {
    UShortSerializer$instance = this;
    this.d19_1 = InlinePrimitiveDescriptor('kotlin.UShort', serializer_8(ShortCompanionObject$instance));
  }
  protoOf(UShortSerializer).op = function () {
    return this.d19_1;
  };
  protoOf(UShortSerializer).e19 = function (encoder, value) {
    var tmp = encoder.wt(this.d19_1);
    // Inline function 'kotlin.UShort.toShort' call
    var tmp$ret$0 = UShort$__get_data__impl__lsr6bz(value);
    tmp.ot(tmp$ret$0);
  };
  protoOf(UShortSerializer).pp = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.e19(encoder, tmp instanceof UShort ? tmp.jp_1 : THROW_CCE());
  };
  protoOf(UShortSerializer).f19 = function (decoder) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.ns(this.d19_1).fs();
    return UShort$__init__impl__7pn4oy(this_0);
  };
  protoOf(UShortSerializer).qp = function (decoder) {
    return new UShort(this.f19(decoder));
  };
  function get_EmptySerializersModuleLegacyJs() {
    _init_properties_SerializersModule_kt__u78ha3();
    return EmptySerializersModule;
  }
  var EmptySerializersModule;
  function SerializersModule() {
  }
  protoOf(SerializersModule).lq = function (kClass, typeArgumentsSerializers, $super) {
    typeArgumentsSerializers = typeArgumentsSerializers === VOID ? emptyList() : typeArgumentsSerializers;
    return $super === VOID ? this.mq(kClass, typeArgumentsSerializers) : $super.mq.call(this, kClass, typeArgumentsSerializers);
  };
  function SerialModuleImpl(class2ContextualFactory, polyBase2Serializers, polyBase2DefaultSerializerProvider, polyBase2NamedSerializers, polyBase2DefaultDeserializerProvider, hasInterfaceContextualSerializers) {
    SerializersModule.call(this);
    this.h19_1 = class2ContextualFactory;
    this.i19_1 = polyBase2Serializers;
    this.j19_1 = polyBase2DefaultSerializerProvider;
    this.k19_1 = polyBase2NamedSerializers;
    this.l19_1 = polyBase2DefaultDeserializerProvider;
    this.m19_1 = hasInterfaceContextualSerializers;
  }
  protoOf(SerialModuleImpl).kq = function () {
    return this.m19_1;
  };
  protoOf(SerialModuleImpl).pu = function (baseClass, value) {
    if (!baseClass.wa(value))
      return null;
    var tmp0_safe_receiver = this.i19_1.t2(baseClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.t2(getKClassFromExpression(value));
    var registered = !(tmp == null) && isInterface(tmp, SerializationStrategy) ? tmp : null;
    if (!(registered == null))
      return registered;
    var tmp_0 = this.j19_1.t2(baseClass);
    var tmp1_safe_receiver = !(tmp_0 == null) && typeof tmp_0 === 'function' ? tmp_0 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(value);
  };
  protoOf(SerialModuleImpl).ou = function (baseClass, serializedClassName) {
    var tmp0_safe_receiver = this.k19_1.t2(baseClass);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.get' call
      tmp = (isInterface(tmp0_safe_receiver, KtMap) ? tmp0_safe_receiver : THROW_CCE()).t2(serializedClassName);
    }
    var tmp_0 = tmp;
    var registered = !(tmp_0 == null) && isInterface(tmp_0, KSerializer) ? tmp_0 : null;
    if (!(registered == null))
      return registered;
    var tmp_1 = this.l19_1.t2(baseClass);
    var tmp1_safe_receiver = !(tmp_1 == null) && typeof tmp_1 === 'function' ? tmp_1 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(serializedClassName);
  };
  protoOf(SerialModuleImpl).mq = function (kClass, typeArgumentsSerializers) {
    var tmp0_safe_receiver = this.h19_1.t2(kClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.n19(typeArgumentsSerializers);
    return tmp == null || isInterface(tmp, KSerializer) ? tmp : null;
  };
  protoOf(SerialModuleImpl).g19 = function (collector) {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this.h19_1.l1().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var kclass = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var serial = element.n1();
      if (serial instanceof ContextualProvider$Argless) {
        var tmp = isInterface(kclass, KClass) ? kclass : THROW_CCE();
        var tmp_0 = serial.q19_1;
        collector.r19(tmp, isInterface(tmp_0, KSerializer) ? tmp_0 : THROW_CCE());
      } else {
        if (serial instanceof ContextualProvider$WithTypeArguments) {
          collector.p19(kclass, serial.o19_1);
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_0 = this.i19_1.l1().t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass = element_0.m1();
      // Inline function 'kotlin.collections.component2' call
      var classMap = element_0.n1();
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s_1 = classMap.l1().t();
      while (_iterator__ex2g4s_1.u()) {
        var element_1 = _iterator__ex2g4s_1.v();
        // Inline function 'kotlin.collections.component1' call
        var actualClass = element_1.m1();
        // Inline function 'kotlin.collections.component2' call
        var serializer = element_1.n1();
        var tmp_1 = isInterface(baseClass, KClass) ? baseClass : THROW_CCE();
        var tmp_2 = isInterface(actualClass, KClass) ? actualClass : THROW_CCE();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var tmp$ret$15 = isInterface(serializer, KSerializer) ? serializer : THROW_CCE();
        collector.s19(tmp_1, tmp_2, tmp$ret$15);
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_2 = this.j19_1.l1().t();
    while (_iterator__ex2g4s_2.u()) {
      var element_2 = _iterator__ex2g4s_2.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass_0 = element_2.m1();
      // Inline function 'kotlin.collections.component2' call
      var provider = element_2.n1();
      var tmp_3 = isInterface(baseClass_0, KClass) ? baseClass_0 : THROW_CCE();
      collector.t19(tmp_3, typeof provider === 'function' ? provider : THROW_CCE());
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_3 = this.l19_1.l1().t();
    while (_iterator__ex2g4s_3.u()) {
      var element_3 = _iterator__ex2g4s_3.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass_1 = element_3.m1();
      // Inline function 'kotlin.collections.component2' call
      var provider_0 = element_3.n1();
      var tmp_4 = isInterface(baseClass_1, KClass) ? baseClass_1 : THROW_CCE();
      collector.u19(tmp_4, typeof provider_0 === 'function' ? provider_0 : THROW_CCE());
    }
  };
  function ContextualProvider$Argless(serializer) {
    ContextualProvider.call(this);
    this.q19_1 = serializer;
  }
  protoOf(ContextualProvider$Argless).n19 = function (typeArgumentsSerializers) {
    return this.q19_1;
  };
  protoOf(ContextualProvider$Argless).equals = function (other) {
    var tmp;
    if (other instanceof ContextualProvider$Argless) {
      tmp = equals(other.q19_1, this.q19_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ContextualProvider$Argless).hashCode = function () {
    return hashCode(this.q19_1);
  };
  function ContextualProvider$WithTypeArguments(provider) {
    ContextualProvider.call(this);
    this.o19_1 = provider;
  }
  protoOf(ContextualProvider$WithTypeArguments).n19 = function (typeArgumentsSerializers) {
    return this.o19_1(typeArgumentsSerializers);
  };
  function ContextualProvider() {
  }
  var properties_initialized_SerializersModule_kt_fjigjn;
  function _init_properties_SerializersModule_kt__u78ha3() {
    var state = properties_initialized_SerializersModule_kt_fjigjn;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SerializersModule_kt_fjigjn = 0;
    try {
      EmptySerializersModule = new SerialModuleImpl(emptyMap(), emptyMap(), emptyMap(), emptyMap(), emptyMap(), false);
    } catch ($p) {
      var reason = $p;
      properties_initialized_SerializersModule_kt_fjigjn = 2;
      staticInitializationFailure(reason);
    }
  }
  function EmptySerializersModule_0() {
    return get_EmptySerializersModuleLegacyJs();
  }
  function SerializersModuleBuilder() {
    // Inline function 'kotlin.collections.hashMapOf' call
    this.v19_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.w19_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.x19_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.y19_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.z19_1 = HashMap$HashMap_init_$Create$();
    this.a1a_1 = false;
  }
  protoOf(SerializersModuleBuilder).r19 = function (kClass, serializer) {
    return this.b1a(kClass, new ContextualProvider$Argless(serializer));
  };
  protoOf(SerializersModuleBuilder).p19 = function (kClass, provider) {
    return this.b1a(kClass, new ContextualProvider$WithTypeArguments(provider));
  };
  protoOf(SerializersModuleBuilder).s19 = function (baseClass, actualClass, actualSerializer) {
    this.c1a(baseClass, actualClass, actualSerializer);
  };
  protoOf(SerializersModuleBuilder).t19 = function (baseClass, defaultSerializerProvider) {
    this.d1a(baseClass, defaultSerializerProvider, false);
  };
  protoOf(SerializersModuleBuilder).u19 = function (baseClass, defaultDeserializerProvider) {
    this.e1a(baseClass, defaultDeserializerProvider, false);
  };
  protoOf(SerializersModuleBuilder).f1a = function (forClass, provider, allowOverwrite) {
    if (!allowOverwrite) {
      var previous = this.v19_1.t2(forClass);
      if (!(previous == null) && !equals(previous, provider)) {
        throw new SerializerAlreadyRegisteredException('Contextual serializer or serializer provider for ' + toString(forClass) + ' already registered in this module');
      }
    }
    // Inline function 'kotlin.collections.set' call
    this.v19_1.a3(forClass, provider);
    if (isInterface_0(forClass))
      this.a1a_1 = true;
  };
  protoOf(SerializersModuleBuilder).b1a = function (forClass, provider, allowOverwrite, $super) {
    allowOverwrite = allowOverwrite === VOID ? false : allowOverwrite;
    var tmp;
    if ($super === VOID) {
      this.f1a(forClass, provider, allowOverwrite);
      tmp = Unit$instance;
    } else {
      tmp = $super.f1a.call(this, forClass, provider, allowOverwrite);
    }
    return tmp;
  };
  protoOf(SerializersModuleBuilder).d1a = function (baseClass, defaultSerializerProvider, allowOverwrite) {
    var previous = this.x19_1.t2(baseClass);
    if (!(previous == null) && !equals(previous, defaultSerializerProvider) && !allowOverwrite) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Default serializers provider for ' + toString(baseClass) + ' is already registered: ' + toString(previous));
    }
    // Inline function 'kotlin.collections.set' call
    this.x19_1.a3(baseClass, defaultSerializerProvider);
  };
  protoOf(SerializersModuleBuilder).e1a = function (baseClass, defaultDeserializerProvider, allowOverwrite) {
    var previous = this.z19_1.t2(baseClass);
    if (!(previous == null) && !equals(previous, defaultDeserializerProvider) && !allowOverwrite) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Default deserializers provider for ' + toString(baseClass) + ' is already registered: ' + toString(previous));
    }
    // Inline function 'kotlin.collections.set' call
    this.z19_1.a3(baseClass, defaultDeserializerProvider);
  };
  protoOf(SerializersModuleBuilder).g1a = function (baseClass, concreteClass, concreteSerializer, allowOverwrite) {
    var name = concreteSerializer.op().wq();
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.w19_1;
    var value = this_0.t2(baseClass);
    var tmp;
    if (value == null) {
      // Inline function 'kotlin.collections.hashMapOf' call
      var answer = HashMap$HashMap_init_$Create$();
      this_0.a3(baseClass, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    var baseClassSerializers = tmp;
    // Inline function 'kotlin.collections.getOrPut' call
    var this_1 = this.y19_1;
    var value_0 = this_1.t2(baseClass);
    var tmp_0;
    if (value_0 == null) {
      // Inline function 'kotlin.collections.hashMapOf' call
      var answer_0 = HashMap$HashMap_init_$Create$();
      this_1.a3(baseClass, answer_0);
      tmp_0 = answer_0;
    } else {
      tmp_0 = value_0;
    }
    var names = tmp_0;
    var previousSerializer = baseClassSerializers.t2(concreteClass);
    if (!(previousSerializer == null) && !equals(previousSerializer, concreteSerializer)) {
      if (allowOverwrite)
        names.b3(previousSerializer.op().wq());
      else
        throw SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$(baseClass, concreteClass);
    }
    var previousByName = names.t2(name);
    if (!(previousByName == null) && !equals(previousByName, concreteSerializer)) {
      // Inline function 'kotlin.sequences.find' call
      var tmp0 = asSequence(baseClassSerializers);
      var tmp$ret$7;
      $l$block: {
        // Inline function 'kotlin.sequences.firstOrNull' call
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element.n1() === previousByName) {
            tmp$ret$7 = element;
            break $l$block;
          }
        }
        tmp$ret$7 = null;
      }
      var tmp0_safe_receiver = tmp$ret$7;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1();
      var tmp_1;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlin.error' call
        var message = 'Name ' + name + ' is registered in the module but no Kotlin class is associated with it.';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp_1 = tmp1_elvis_lhs;
      }
      var previousClass = tmp_1;
      if (allowOverwrite)
        baseClassSerializers.b3(previousClass);
      else
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$("Multiple polymorphic serializers in a scope of '" + toString(baseClass) + "' " + ("have the same serial name '" + name + "': " + toString(concreteSerializer) + " for '" + toString(concreteClass) + "' and " + toString(previousByName) + " for '" + toString(previousClass) + "'"));
    }
    // Inline function 'kotlin.collections.set' call
    baseClassSerializers.a3(concreteClass, concreteSerializer);
    // Inline function 'kotlin.collections.set' call
    names.a3(name, concreteSerializer);
  };
  protoOf(SerializersModuleBuilder).c1a = function (baseClass, concreteClass, concreteSerializer, allowOverwrite, $super) {
    allowOverwrite = allowOverwrite === VOID ? false : allowOverwrite;
    var tmp;
    if ($super === VOID) {
      this.g1a(baseClass, concreteClass, concreteSerializer, allowOverwrite);
      tmp = Unit$instance;
    } else {
      tmp = $super.g1a.call(this, baseClass, concreteClass, concreteSerializer, allowOverwrite);
    }
    return tmp;
  };
  protoOf(SerializersModuleBuilder).cy = function () {
    return new SerialModuleImpl(this.v19_1, this.w19_1, this.x19_1, this.y19_1, this.z19_1, this.a1a_1);
  };
  function SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Init$(baseClass, concreteClass, $this) {
    SerializerAlreadyRegisteredException.call($this, 'Serializer for ' + toString(concreteClass) + ' already registered in the scope of ' + toString(baseClass));
    return $this;
  }
  function SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$(baseClass, concreteClass) {
    var tmp = SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Init$(baseClass, concreteClass, objectCreate(protoOf(SerializerAlreadyRegisteredException)));
    captureStack(tmp, SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$);
    return tmp;
  }
  function SerializerAlreadyRegisteredException(msg) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(msg, this);
    captureStack(this, SerializerAlreadyRegisteredException);
  }
  function SerializersModuleCollector$SerializersModuleCollector$contextual$lambda($serializer) {
    return function (it) {
      return $serializer;
    };
  }
  function SerializersModuleCollector() {
  }
  function SerializableWith(serializer) {
    this.h1a_1 = serializer;
  }
  protoOf(SerializableWith).equals = function (other) {
    if (!(other instanceof SerializableWith))
      return false;
    var tmp = ensureNotNull(other);
    var tmp0_other_with_cast = tmp instanceof SerializableWith ? tmp : THROW_CCE();
    if (!this.h1a_1.equals(tmp0_other_with_cast.h1a_1))
      return false;
    return true;
  };
  protoOf(SerializableWith).hashCode = function () {
    return imul(getStringHashCode('serializer'), 127) ^ this.h1a_1.hashCode();
  };
  protoOf(SerializableWith).toString = function () {
    return '@kotlinx.serialization.SerializableWith(' + 'serializer=' + toString(this.h1a_1) + ')';
  };
  function compiledSerializerImpl(_this__u8e3s4) {
    var tmp0_elvis_lhs = constructSerializerForGivenTypeArgs(_this__u8e3s4, []);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      if (_this__u8e3s4 === PrimitiveClasses$getInstance().qb()) {
        tmp_0 = NothingSerializer$getInstance();
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp1_safe_receiver = get_js(_this__u8e3s4).Companion;
        tmp_0 = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.serializer();
      }
      var tmp_1 = tmp_0;
      tmp = !(tmp_1 == null) && isInterface(tmp_1, KSerializer) ? tmp_1 : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function platformSpecificSerializerNotRegistered(_this__u8e3s4) {
    throw SerializationException$SerializationException_init_$Create$_0(notRegisteredMessage(_this__u8e3s4) + 'To get enum serializer on Kotlin/JS, it should be annotated with @Serializable annotation.');
  }
  function isInterface_0(_this__u8e3s4) {
    return get_isInterfaceHack(_this__u8e3s4);
  }
  function isReferenceArray(rootClass) {
    return rootClass.equals(PrimitiveClasses$getInstance().yb());
  }
  function constructSerializerForGivenTypeArgs(_this__u8e3s4, args) {
    var tmp;
    try {
      // Inline function 'kotlin.reflect.findAssociatedObject' call
      var assocObject = findAssociatedObject(_this__u8e3s4, getKClass(SerializableWith));
      var tmp_0;
      if (!(assocObject == null) && isInterface(assocObject, KSerializer)) {
        tmp_0 = isInterface(assocObject, KSerializer) ? assocObject : THROW_CCE();
      } else {
        if (!(assocObject == null) && isInterface(assocObject, SerializerFactory)) {
          var tmp_1 = assocObject.z10(args.slice());
          tmp_0 = isInterface(tmp_1, KSerializer) ? tmp_1 : THROW_CCE();
        } else {
          tmp_0 = null;
        }
      }
      tmp = tmp_0;
    } catch ($p) {
      var e = $p;
      tmp = null;
    }
    return tmp;
  }
  function createCache(factory) {
    return new createCache$1(factory);
  }
  function createParametrizedCache(factory) {
    return new createParametrizedCache$1(factory);
  }
  function getChecked(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function getChecked_0(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices_0(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function toNativeArrayImpl(_this__u8e3s4, eClass) {
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(_this__u8e3s4);
  }
  function estimateCapacityForHashMap(requiredCapacity) {
    return requiredCapacity;
  }
  function initBuiltins() {
    return mapOf([to(PrimitiveClasses$getInstance().zb(), serializer_0(StringCompanionObject$instance)), to(getKClass(Char), serializer_9(Char$Companion$getInstance())), to(PrimitiveClasses$getInstance().cc(), CharArraySerializer()), to(PrimitiveClasses$getInstance().xb(), serializer_10(DoubleCompanionObject$instance)), to(PrimitiveClasses$getInstance().jc(), DoubleArraySerializer()), to(PrimitiveClasses$getInstance().wb(), serializer_11(FloatCompanionObject$instance)), to(PrimitiveClasses$getInstance().ic(), FloatArraySerializer()), to(PrimitiveClasses$getInstance().vb(), serializer_6(Long$Companion$getInstance())), to(PrimitiveClasses$getInstance().hc(), LongArraySerializer()), to(getKClass(ULong), serializer_1(ULong$Companion$getInstance())), to(getKClass(ULongArray), ULongArraySerializer()), to(PrimitiveClasses$getInstance().ub(), serializer_7(IntCompanionObject$instance)), to(PrimitiveClasses$getInstance().fc(), IntArraySerializer()), to(getKClass(UInt), serializer_2(UInt$Companion$getInstance())), to(getKClass(UIntArray), UIntArraySerializer()), to(PrimitiveClasses$getInstance().tb(), serializer_8(ShortCompanionObject$instance)), to(PrimitiveClasses$getInstance().ec(), ShortArraySerializer()), to(getKClass(UShort), serializer_4(UShort$Companion$getInstance())), to(getKClass(UShortArray), UShortArraySerializer()), to(PrimitiveClasses$getInstance().sb(), serializer_5(ByteCompanionObject$instance)), to(PrimitiveClasses$getInstance().dc(), ByteArraySerializer()), to(getKClass(UByte), serializer_3(UByte$Companion$getInstance())), to(getKClass(UByteArray), UByteArraySerializer()), to(PrimitiveClasses$getInstance().rb(), serializer_12(BooleanCompanionObject$instance)), to(PrimitiveClasses$getInstance().bc(), BooleanArraySerializer()), to(getKClass(Unit), serializer_13(Unit$instance)), to(PrimitiveClasses$getInstance().qb(), NothingSerializer()), to(getKClass(Duration), serializer_14(Duration$Companion$getInstance())), to(getKClass(Instant), serializer_15(Instant$Companion$getInstance())), to(getKClass(Uuid), serializer_16(Uuid$Companion$getInstance()))]);
  }
  function get_isInterfaceHack(_this__u8e3s4) {
    if (_this__u8e3s4 === PrimitiveClasses$getInstance().qb())
      return false;
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = get_js(_this__u8e3s4).$metadata$;
    return (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kind) == 'interface';
  }
  function createCache$1($factory) {
    this.i1a_1 = $factory;
  }
  protoOf(createCache$1).nq = function (key) {
    return this.i1a_1(key);
  };
  function createParametrizedCache$1($factory) {
    this.j1a_1 = $factory;
  }
  protoOf(createParametrizedCache$1).oq = function (key, types) {
    // Inline function 'kotlin.runCatching' call
    var tmp;
    try {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = this.j1a_1(key, types);
      tmp = Result$__init__impl__6qmjmw(value);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Result$Companion.failure' call
        tmp_0 = Result$__init__impl__6qmjmw(createFailure(e));
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  //region block: post-declaration
  protoOf(SerialDescriptorImpl).pq = get_isNullable;
  protoOf(SerialDescriptorImpl).yq = get_isInline;
  protoOf(AbstractDecoder).dt = decodeSerializableElement$default;
  protoOf(AbstractDecoder).ps = decodeSerializableValue;
  protoOf(AbstractDecoder).gt = decodeSequentially;
  protoOf(AbstractDecoder).it = decodeCollectionSize;
  protoOf(AbstractEncoder).lu = encodeNotNullMark;
  protoOf(AbstractEncoder).mu = beginCollection;
  protoOf(AbstractEncoder).iu = encodeSerializableValue;
  protoOf(AbstractEncoder).ku = encodeNullableSerializableValue;
  protoOf(AbstractEncoder).nu = shouldEncodeElementDefault;
  protoOf(ListLikeDescriptor).pq = get_isNullable;
  protoOf(ListLikeDescriptor).yq = get_isInline;
  protoOf(ListLikeDescriptor).ar = get_annotations;
  protoOf(MapLikeDescriptor).pq = get_isNullable;
  protoOf(MapLikeDescriptor).yq = get_isInline;
  protoOf(MapLikeDescriptor).ar = get_annotations;
  protoOf(PluginGeneratedSerialDescriptor).pq = get_isNullable;
  protoOf(PluginGeneratedSerialDescriptor).yq = get_isInline;
  protoOf(InlinePrimitiveDescriptor$1).p10 = typeParametersSerializers;
  protoOf(NothingSerialDescriptor).pq = get_isNullable;
  protoOf(NothingSerialDescriptor).yq = get_isInline;
  protoOf(NothingSerialDescriptor).ar = get_annotations;
  protoOf(PrimitiveSerialDescriptor_0).pq = get_isNullable;
  protoOf(PrimitiveSerialDescriptor_0).yq = get_isInline;
  protoOf(PrimitiveSerialDescriptor_0).ar = get_annotations;
  protoOf(TaggedDecoder).dt = decodeSerializableElement$default;
  protoOf(TaggedDecoder).ps = decodeSerializableValue;
  protoOf(TaggedDecoder).gt = decodeSequentially;
  protoOf(TaggedDecoder).it = decodeCollectionSize;
  protoOf(TaggedEncoder).mu = beginCollection;
  protoOf(TaggedEncoder).iu = encodeSerializableValue;
  protoOf(TaggedEncoder).ku = encodeNullableSerializableValue;
  protoOf(TaggedEncoder).nu = shouldEncodeElementDefault;
  //endregion
  //region block: init
  properties_initialized_SerializersCache_kt_q8kf25 = 1;
  AbstractDecoder$static_init_state = 1;
  ElementMarker$static_init_state = 1;
  properties_initialized_Platform_common_kt_i7q4ty = 1;
  properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 1;
  properties_initialized_Primitives_kt_6dpii6 = 1;
  NamedValueDecoder$static_init_state = 1;
  TaggedDecoder$static_init_state = 1;
  properties_initialized_Tuples_kt_3vs7ar = 1;
  properties_initialized_SerializersModule_kt_fjigjn = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = PolymorphicKind$SEALED$getInstance;
  _.$_$.b = PrimitiveKind$STRING$getInstance;
  _.$_$.c = SerialKind$CONTEXTUAL$getInstance;
  _.$_$.d = SerialKind$ENUM$getInstance;
  _.$_$.e = StructureKind$CLASS$getInstance;
  _.$_$.f = StructureKind$LIST$getInstance;
  _.$_$.g = StructureKind$MAP$getInstance;
  _.$_$.h = StructureKind$OBJECT$getInstance;
  _.$_$.i = BooleanSerializer$getInstance;
  _.$_$.j = ByteArraySerializer$getInstance;
  _.$_$.k = DoubleSerializer$getInstance;
  _.$_$.l = FloatSerializer$getInstance;
  _.$_$.m = IntSerializer$getInstance;
  _.$_$.n = LongSerializer$getInstance;
  _.$_$.o = StringSerializer$getInstance;
  _.$_$.p = AbstractDecoder$static_init;
  _.$_$.q = NamedValueDecoder$static_init;
  _.$_$.r = SerializationException$SerializationException_init_$Init$_0;
  _.$_$.s = SerializationException$SerializationException_init_$Create$_0;
  _.$_$.t = UnknownFieldException$UnknownFieldException_init_$Create$;
  _.$_$.u = ArraySerializer;
  _.$_$.v = ListSerializer;
  _.$_$.w = MapSerializer;
  _.$_$.x = get_nullable;
  _.$_$.y = serializer_0;
  _.$_$.z = serializer_4;
  _.$_$.a1 = serializer_2;
  _.$_$.b1 = serializer_3;
  _.$_$.c1 = serializer_1;
  _.$_$.d1 = PolymorphicKind;
  _.$_$.e1 = PrimitiveKind;
  _.$_$.f1 = PrimitiveSerialDescriptor;
  _.$_$.g1 = get_annotations;
  _.$_$.h1 = get_isInline;
  _.$_$.i1 = get_isNullable;
  _.$_$.j1 = SerialDescriptor;
  _.$_$.k1 = SerialKind$ENUM;
  _.$_$.l1 = buildClassSerialDescriptor;
  _.$_$.m1 = buildSerialDescriptor;
  _.$_$.n1 = getContextualDescriptor;
  _.$_$.o1 = AbstractDecoder;
  _.$_$.p1 = AbstractEncoder;
  _.$_$.q1 = CompositeDecoder;
  _.$_$.r1 = CompositeEncoder;
  _.$_$.s1 = Decoder;
  _.$_$.t1 = Encoder;
  _.$_$.u1 = AbstractPolymorphicSerializer;
  _.$_$.v1 = ArrayListSerializer;
  _.$_$.w1 = ElementMarker;
  _.$_$.x1 = typeParametersSerializers;
  _.$_$.y1 = GeneratedSerializer;
  _.$_$.z1 = InlinePrimitiveDescriptor;
  _.$_$.a2 = LinkedHashMapSerializer;
  _.$_$.b2 = NamedValueDecoder;
  _.$_$.c2 = NamedValueEncoder;
  _.$_$.d2 = PluginGeneratedSerialDescriptor;
  _.$_$.e2 = ReferenceArraySerializer;
  _.$_$.f2 = SerializerFactory;
  _.$_$.g2 = createSimpleEnumSerializer;
  _.$_$.h2 = jsonCachedSerialNames;
  _.$_$.i2 = missingFieldExceptionWithNewMessage;
  _.$_$.j2 = throwArrayMissingFieldException;
  _.$_$.k2 = throwMissingFieldException;
  _.$_$.l2 = EmptySerializersModule_0;
  _.$_$.m2 = SerializersModuleBuilder;
  _.$_$.n2 = contextual;
  _.$_$.o2 = SerializersModuleCollector;
  _.$_$.p2 = DeserializationStrategy;
  _.$_$.q2 = KSerializer;
  _.$_$.r2 = MissingFieldException;
  _.$_$.s2 = SerializableWith;
  _.$_$.t2 = SerializationException;
  _.$_$.u2 = SerializationStrategy;
  _.$_$.v2 = findPolymorphicSerializer;
  _.$_$.w2 = findPolymorphicSerializer_0;
  _.$_$.x2 = serializerOrNull;
  _.$_$.y2 = serializer;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-core.js.map
