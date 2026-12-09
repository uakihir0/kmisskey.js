(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'bitops-library-endian'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'bitops-library-endian'.");
    }
    globalThis['bitops-library-endian'] = factory(typeof globalThis['bitops-library-endian'] === 'undefined' ? {} : globalThis['bitops-library-endian'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var toByte = kotlin_kotlin.$_$.mc;
  var protoOf = kotlin_kotlin.$_$.kc;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var getKClass = kotlin_kotlin.$_$.fd;
  var initMetadataForObject = kotlin_kotlin.$_$.qb;
  var VOID = kotlin_kotlin.$_$.c;
  var initMetadataForCompanion = kotlin_kotlin.$_$.lb;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.mh;
  var initMetadataForClass = kotlin_kotlin.$_$.kb;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(Endian, 'Endian');
  initMetadataForObject(Endian$Big, 'Big', VOID, Endian);
  initMetadataForObject(Endian$Little, 'Little', VOID, Endian);
  initMetadataForCompanion(Endian$Companion);
  //endregion
  var Endian$Big$instance;
  function Endian$Big$getInstance() {
    if (Endian$Big$instance == null)
      new Endian$Big();
    return Endian$Big$instance;
  }
  var Endian$Companion$instance;
  function Endian$Big() {
    Endian$Big$instance = this;
    Endian.call(this);
  }
  protoOf(Endian$Big).o3g = function (source, dest, destOffset) {
    // Inline function 'org.kotlincrypto.bitops.endian.internal.packBEInt' call
    dest[destOffset] = toByte(source >>> 24 | 0);
    dest[destOffset + 1 | 0] = toByte(source >>> 16 | 0);
    dest[destOffset + 2 | 0] = toByte(source >>> 8 | 0);
    dest[destOffset + 3 | 0] = toByte(source);
    return dest;
  };
  protoOf(Endian$Big).p3g = function (source, dest, destOffset, sourceIndexStart, sourceIndexEnd) {
    // Inline function 'org.kotlincrypto.bitops.endian.internal.packArray' call
    var destPos = destOffset;
    var sourcePos = sourceIndexStart;
    while (sourcePos < sourceIndexEnd) {
      var tmp0 = sourcePos;
      sourcePos = tmp0 + 1 | 0;
      var destPos_0 = destPos;
      // Inline function 'org.kotlincrypto.bitops.endian.internal.packBEInt' call
      var source_0 = source[tmp0];
      dest[destPos_0] = toByte(source_0 >>> 24 | 0);
      dest[destPos_0 + 1 | 0] = toByte(source_0 >>> 16 | 0);
      dest[destPos_0 + 2 | 0] = toByte(source_0 >>> 8 | 0);
      dest[destPos_0 + 3 | 0] = toByte(source_0);
      destPos = destPos + 4 | 0;
    }
    return dest;
  };
  protoOf(Endian$Big).q3g = function (source, dest, destOffset, sourceIndexStart, sourceIndexEnd) {
    // Inline function 'org.kotlincrypto.bitops.endian.internal.packArray' call
    var destPos = destOffset;
    var sourcePos = sourceIndexStart;
    while (sourcePos < sourceIndexEnd) {
      var tmp2 = sourcePos;
      var tmp0 = destPos;
      destPos = tmp0 + 1 | 0;
      // Inline function 'org.kotlincrypto.bitops.endian.internal.unpackBEInt' call
      var tmp0_0 = B0$__init__impl__xrxqrb(source[tmp2]);
      var tmp2_0 = source[tmp2 + 1 | 0];
      var tmp4 = source[tmp2 + 2 | 0];
      // Inline function 'org.kotlincrypto.bitops.endian.internal.toBEInt' call
      var b3 = source[tmp2 + 3 | 0];
      dest[tmp0] = B0$__get_b0__impl__l9toic(tmp0_0) << 24 | (tmp2_0 & 255) << 16 | (tmp4 & 255) << 8 | b3 & 255;
      sourcePos = sourcePos + 4 | 0;
    }
    return dest;
  };
  protoOf(Endian$Big).equals = function (other) {
    return other instanceof Endian$Big;
  };
  protoOf(Endian$Big).hashCode = function () {
    return 527 + getKClass(Endian$Big).hashCode() | 0;
  };
  function Endian$Little() {
  }
  function Endian$Companion() {
  }
  function Endian() {
  }
  protoOf(Endian).toString = function () {
    var tmp;
    if (this instanceof Endian$Big) {
      tmp = 'Endian.Big';
    } else {
      if (this instanceof Endian$Little) {
        tmp = 'Endian.Little';
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp;
  };
  function B0$__init__impl__xrxqrb(b0) {
    return b0;
  }
  function B0$__get_b0__impl__l9toic($this) {
    return $this;
  }
  //region block: init
  Endian$Companion$instance = new Endian$Companion();
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = Endian$Big$getInstance;
  //endregion
  return _;
}));

//# sourceMappingURL=bitops-library-endian.js.map
