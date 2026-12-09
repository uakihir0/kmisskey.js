(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'bitops-library-bits'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'bitops-library-bits'.");
    }
    globalThis['bitops-library-bits'] = factory(typeof globalThis['bitops-library-bits'] === 'undefined' ? {} : globalThis['bitops-library-bits'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var protoOf = kotlin_kotlin.$_$.kc;
  var objectCreate = kotlin_kotlin.$_$.jc;
  var initMetadataForCompanion = kotlin_kotlin.$_$.lb;
  var toString = kotlin_kotlin.$_$.oc;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var initMetadataForClass = kotlin_kotlin.$_$.kb;
  var VOID = kotlin_kotlin.$_$.c;
  var hashCode = kotlin_kotlin.$_$.jb;
  var getBooleanHashCode = kotlin_kotlin.$_$.gb;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.mh;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(Counter$Bit32$Companion);
  initMetadataForClass(Counter$Final, 'Final');
  initMetadataForClass(Counter$Bit32$Final, 'Final', VOID, Counter$Final);
  initMetadataForClass(Counter$Bit64$Final, 'Final', VOID, Counter$Final);
  initMetadataForClass(Counter, 'Counter');
  initMetadataForClass(Counter$Bit32, 'Bit32', VOID, Counter);
  initMetadataForClass(Counter$Bit64, 'Bit64', VOID, Counter);
  //endregion
  var Counter$Bit32$Companion$instance;
  function Counter$Bit32$Final$Final_init_$Init$(lo, hi, $this) {
    Counter$Bit32$Final.call($this, lo, hi, false);
    return $this;
  }
  function Counter$Bit32$Final$Final_init_$Create$(lo, hi) {
    return Counter$Bit32$Final$Final_init_$Init$(lo, hi, objectCreate(protoOf(Counter$Bit32$Final)));
  }
  var Counter$Bit32$static_init_state;
  function Counter$Bit32$Companion() {
    this.t3f_1 = 1048576;
  }
  function Counter$Bit32$Bit32_init_$Init$(lo, hi, incrementBy, $this) {
    Counter.call($this);
    Counter$Bit32.call($this);
    // Inline function 'kotlin.require' call
    if (!(incrementBy > 0)) {
      var message = 'incrementBy[' + incrementBy + '] must be greater than 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(incrementBy <= 1048576)) {
      var message_0 = 'incrementBy[' + incrementBy + '] must be less than or equal to ' + 1048576;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.require' call
    if (!((incrementBy % 8 | 0) === 0)) {
      var message_1 = 'incrementBy[' + incrementBy + '] must be a factor of 8';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_1));
    }
    // Inline function 'kotlin.require' call
    if (!((-2147483648 % incrementBy | 0) === 0)) {
      var message_2 = 'Int.MIN_VALUE % incrementBy[' + incrementBy + '] != 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_2));
    }
    // Inline function 'kotlin.require' call
    if (!((lo % incrementBy | 0) === 0)) {
      var message_3 = 'lo must be a factor of incrementBy[' + incrementBy + ']';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_3));
    }
    $this.v3f_1 = incrementBy;
    $this.w3f_1 = lo;
    $this.x3f_1 = hi;
    return $this;
  }
  function Counter$Bit32$Bit32_init_$Init$_0(incrementBy, $this) {
    Counter$Bit32$Bit32_init_$Init$(0, 0, incrementBy, $this);
    return $this;
  }
  function Counter$Bit32$Bit32_init_$Create$(incrementBy) {
    return Counter$Bit32$Bit32_init_$Init$_0(incrementBy, objectCreate(protoOf(Counter$Bit32)));
  }
  function Counter$Bit32$Final(lo, hi, isBits) {
    Counter$Final.call(this, isBits);
    this.z3f_1 = lo;
    this.a3g_1 = hi;
  }
  protoOf(Counter$Bit32$Final).ig = function () {
    return this.z3f_1;
  };
  protoOf(Counter$Bit32$Final).jg = function () {
    return this.a3g_1;
  };
  protoOf(Counter$Bit32$Final).b3g = function () {
    if (this.c3g_1)
      return this;
    return new Counter$Bit32$Final(this.z3f_1 << 3, this.a3g_1 << 3 | (this.z3f_1 >>> 29 | 0), true);
  };
  var Counter$Bit64$static_init_state;
  function Counter$Bit64$Final() {
  }
  protoOf(Counter$Bit32).d3g = function () {
    this.w3f_1 = this.w3f_1 + this.v3f_1 | 0;
    if (this.w3f_1 === 0) {
      this.x3f_1 = this.x3f_1 + 1 | 0;
    }
  };
  protoOf(Counter$Bit32).e3g = function (additional) {
    var lo = this.w3f_1;
    var hi = this.x3f_1;
    var lt0 = lo < 0;
    lo = lo + additional | 0;
    if (lt0 && lo >= 0) {
      hi = hi + 1 | 0;
    }
    return Counter$Bit32$Final$Final_init_$Create$(lo, hi);
  };
  protoOf(Counter$Bit32).f3g = function () {
    this.w3f_1 = 0;
    this.x3f_1 = 0;
  };
  function Counter$Bit32() {
  }
  function Counter$Bit64() {
  }
  function Counter$Final(isBits) {
    this.c3g_1 = isBits;
  }
  protoOf(Counter$Final).equals = function (other) {
    var tmp;
    if (other instanceof Counter$Final) {
      tmp = hashCode(other) === this.hashCode();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Counter$Final).hashCode = function () {
    var result = 17;
    if (this instanceof Counter$Bit32$Final) {
      result = imul(result, 31) + this.z3f_1 | 0;
      result = imul(result, 31) + this.a3g_1 | 0;
    } else {
      if (this instanceof Counter$Bit64$Final) {
        result = imul(result, 31) + this.h3g_1.hashCode() | 0;
        result = imul(result, 31) + this.i3g_1.hashCode() | 0;
      }
    }
    result = imul(result, 31) + getBooleanHashCode(this.c3g_1) | 0;
    return result;
  };
  protoOf(Counter$Final).toString = function () {
    var tmp;
    if (this instanceof Counter$Bit32$Final) {
      tmp = 'Counter.Bit32.Final[lo=' + this.z3f_1 + ', hi=' + this.a3g_1 + ']';
    } else {
      if (this instanceof Counter$Bit64$Final) {
        tmp = 'Counter.Bit64.Final[lo=' + this.h3g_1.toString() + ', hi=' + this.i3g_1.toString() + ']';
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp;
  };
  function Counter() {
    this.j3g_1 = new Object();
  }
  protoOf(Counter).equals = function (other) {
    var tmp;
    if (other instanceof Counter) {
      tmp = hashCode(other) === this.hashCode();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Counter).hashCode = function () {
    return 527 + hashCode(this.j3g_1) | 0;
  };
  protoOf(Counter).toString = function () {
    var tmp;
    if (this instanceof Counter$Bit32) {
      tmp = 'Bit32[lo=' + this.w3f_1 + ', hi=' + this.x3f_1 + ', incrementBy=' + this.v3f_1 + ']';
    } else {
      if (this instanceof Counter$Bit64) {
        tmp = 'Bit64[lo=' + this.m3g_1.toString() + ', hi=' + this.n3g_1.toString() + ', incrementBy=' + this.l3g_1.toString() + ']';
      } else {
        noWhenBranchMatchedException();
      }
    }
    // Inline function 'kotlin.let' call
    return 'Counter.' + tmp + '@' + this.hashCode();
  };
  //region block: init
  Counter$Bit32$Companion$instance = new Counter$Bit32$Companion();
  Counter$Bit32$static_init_state = 1;
  Counter$Bit64$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = Counter$Bit32$Bit32_init_$Create$;
  //endregion
  return _;
}));

//# sourceMappingURL=bitops-library-bits.js.map
