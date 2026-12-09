(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-io-kotlinx-io-bytestring.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-io-kotlinx-io-bytestring.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-io-kotlinx-io-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-io-kotlinx-io-core'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-bytestring'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-io-kotlinx-io-core'. Its dependency 'kotlinx-io-kotlinx-io-bytestring' was not found. Please, check whether 'kotlinx-io-kotlinx-io-bytestring' is loaded prior to 'kotlinx-io-kotlinx-io-core'.");
    }
    globalThis['kotlinx-io-kotlinx-io-core'] = factory(typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined' ? {} : globalThis['kotlinx-io-kotlinx-io-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-io-kotlinx-io-bytestring']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.v4;
  var Long = kotlin_kotlin.$_$.jg;
  var compare = kotlin_kotlin.$_$.y9;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.o4;
  var subtract = kotlin_kotlin.$_$.oa;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.lc;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var charArrayOf = kotlin_kotlin.$_$.va;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var protoOf = kotlin_kotlin.$_$.kc;
  var equalsLong = kotlin_kotlin.$_$.da;
  var toString = kotlin_kotlin.$_$.oc;
  var toShort = kotlin_kotlin.$_$.nc;
  var add = kotlin_kotlin.$_$.v9;
  var ensureNotNull = kotlin_kotlin.$_$.fh;
  var fromInt = kotlin_kotlin.$_$.ea;
  var convertToInt = kotlin_kotlin.$_$.aa;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.c4;
  var initMetadataForClass = kotlin_kotlin.$_$.kb;
  var VOID = kotlin_kotlin.$_$.c;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.s4;
  var UnsafeByteStringOperations$instance = kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring.$_$.a;
  var AutoCloseable = kotlin_kotlin.$_$.xf;
  var objectCreate = kotlin_kotlin.$_$.jc;
  var initMetadataForCompanion = kotlin_kotlin.$_$.lb;
  var arrayCopy = kotlin_kotlin.$_$.z5;
  var toByte = kotlin_kotlin.$_$.mc;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$_0 = kotlin_kotlin.$_$.m4;
  var initMetadataForObject = kotlin_kotlin.$_$.qb;
  var initMetadataForInterface = kotlin_kotlin.$_$.ob;
  var multiply = kotlin_kotlin.$_$.ia;
  var charCodeAt = kotlin_kotlin.$_$.xa;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  var charArray = kotlin_kotlin.$_$.wa;
  var numberToChar = kotlin_kotlin.$_$.hc;
  var concatToString = kotlin_kotlin.$_$.pd;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.h4;
  var captureStack = kotlin_kotlin.$_$.ua;
  var Exception$Exception_init_$Init$_0 = kotlin_kotlin.$_$.i4;
  var Exception$Exception_init_$Init$_1 = kotlin_kotlin.$_$.k4;
  var Exception = kotlin_kotlin.$_$.gg;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(Source, 'Source', VOID, VOID, [AutoCloseable]);
  function write$default(source, startIndex, endIndex, $super) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? source.length : endIndex;
    var tmp;
    if ($super === VOID) {
      this.h1c(source, startIndex, endIndex);
      tmp = Unit$instance;
    } else {
      tmp = $super.h1c.call(this, source, startIndex, endIndex);
    }
    return tmp;
  }
  initMetadataForInterface(Sink, 'Sink', VOID, VOID, [AutoCloseable]);
  initMetadataForClass(Buffer, 'Buffer', Buffer, VOID, [Source, Sink]);
  initMetadataForClass(PeekSource, 'PeekSource', VOID, VOID, [AutoCloseable]);
  initMetadataForClass(RealSource, 'RealSource', VOID, VOID, [Source]);
  initMetadataForCompanion(Segment$Companion);
  initMetadataForClass(Segment, 'Segment');
  initMetadataForClass(SegmentCopyTracker, 'SegmentCopyTracker');
  initMetadataForObject(AlwaysSharedCopyTracker, 'AlwaysSharedCopyTracker', VOID, SegmentCopyTracker);
  initMetadataForObject(UnsafeBufferOperations, 'UnsafeBufferOperations');
  initMetadataForClass(SegmentReadContextImpl$1);
  initMetadataForClass(SegmentWriteContextImpl$1);
  initMetadataForClass(BufferIterationContextImpl$1);
  initMetadataForClass(IOException, 'IOException', IOException$IOException_init_$Create$, Exception);
  initMetadataForClass(EOFException, 'EOFException', EOFException$EOFException_init_$Create$, IOException);
  initMetadataForObject(SegmentPool, 'SegmentPool');
  //endregion
  function get_HEX_DIGIT_CHARS() {
    _init_properties__Util_kt__g8tcl9();
    return HEX_DIGIT_CHARS;
  }
  var HEX_DIGIT_CHARS;
  function checkBounds(size, startIndex, endIndex) {
    _init_properties__Util_kt__g8tcl9();
    if (compare(startIndex, new Long(0, 0)) < 0 || compare(endIndex, size) > 0) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('startIndex (' + startIndex.toString() + ') and endIndex (' + endIndex.toString() + ') must be within the range [0..size(' + size.toString() + '))');
    }
    if (compare(startIndex, endIndex) > 0) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('startIndex (' + startIndex.toString() + ') > endIndex (' + endIndex.toString() + ')');
    }
  }
  function checkOffsetAndCount(size, offset, byteCount) {
    _init_properties__Util_kt__g8tcl9();
    if (compare(offset, new Long(0, 0)) < 0 || compare(offset, size) > 0 || compare(subtract(size, offset), byteCount) < 0 || compare(byteCount, new Long(0, 0)) < 0) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('offset (' + offset.toString() + ') and byteCount (' + byteCount.toString() + ') are not within the range [0..size(' + size.toString() + '))');
    }
  }
  var properties_initialized__Util_kt_67kc5b;
  function _init_properties__Util_kt__g8tcl9() {
    var state = properties_initialized__Util_kt_67kc5b;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized__Util_kt_67kc5b = 0;
    try {
      // Inline function 'kotlin.charArrayOf' call
      HEX_DIGIT_CHARS = charArrayOf([Char$__init__impl__fq95zl(48), Char$__init__impl__fq95zl(49), Char$__init__impl__fq95zl(50), Char$__init__impl__fq95zl(51), Char$__init__impl__fq95zl(52), Char$__init__impl__fq95zl(53), Char$__init__impl__fq95zl(54), Char$__init__impl__fq95zl(55), Char$__init__impl__fq95zl(56), Char$__init__impl__fq95zl(57), Char$__init__impl__fq95zl(97), Char$__init__impl__fq95zl(98), Char$__init__impl__fq95zl(99), Char$__init__impl__fq95zl(100), Char$__init__impl__fq95zl(101), Char$__init__impl__fq95zl(102)]);
    } catch ($p) {
      var reason = $p;
      properties_initialized__Util_kt_67kc5b = 2;
      staticInitializationFailure(reason);
    }
  }
  function Buffer$throwEof($this, byteCount) {
    throw EOFException$EOFException_init_$Create$_0("Buffer doesn't contain required number of bytes (size: " + $this.e1().toString() + ', required: ' + byteCount.toString() + ')');
  }
  function Buffer() {
    this.u1a_1 = null;
    this.v1a_1 = null;
    this.w1a_1 = new Long(0, 0);
  }
  protoOf(Buffer).e1 = function () {
    return this.w1a_1;
  };
  protoOf(Buffer).x1a = function () {
    return this;
  };
  protoOf(Buffer).y1a = function () {
    return equalsLong(this.e1(), new Long(0, 0));
  };
  protoOf(Buffer).z1a = function (byteCount) {
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (compare(this.e1(), byteCount) < 0) {
      throw EOFException$EOFException_init_$Create$_0("Buffer doesn't contain required number of bytes (size: " + this.e1().toString() + ', required: ' + byteCount.toString() + ')');
    }
  };
  protoOf(Buffer).a1b = function (byteCount) {
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount: ' + byteCount.toString() + ' < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return compare(this.e1(), byteCount) >= 0;
  };
  protoOf(Buffer).b1b = function () {
    var tmp0_elvis_lhs = this.u1a_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      Buffer$throwEof(this, new Long(1, 0));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var segment = tmp;
    var segmentSize = segment.e1();
    if (segmentSize === 0) {
      this.j1b();
      return this.b1b();
    }
    var v = segment.k1b();
    this.w1a_1 = subtract(this.w1a_1, new Long(1, 0));
    if (segmentSize === 1) {
      this.j1b();
    }
    return v;
  };
  protoOf(Buffer).l1b = function () {
    var tmp0_elvis_lhs = this.u1a_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      Buffer$throwEof(this, new Long(2, 0));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var segment = tmp;
    var segmentSize = segment.e1();
    if (segmentSize < 2) {
      this.z1a(new Long(2, 0));
      if (segmentSize === 0) {
        this.j1b();
        return this.l1b();
      }
      // Inline function 'kotlinx.io.and' call
      var tmp_0 = (this.b1b() & 255) << 8;
      // Inline function 'kotlinx.io.and' call
      var tmp$ret$1 = this.b1b() & 255;
      return toShort(tmp_0 | tmp$ret$1);
    }
    var v = segment.m1b();
    this.w1a_1 = subtract(this.w1a_1, new Long(2, 0));
    if (segmentSize === 2) {
      this.j1b();
    }
    return v;
  };
  protoOf(Buffer).n1b = function () {
    return Unit$instance;
  };
  protoOf(Buffer).o1b = function (out, startIndex, endIndex) {
    checkBounds(this.e1(), startIndex, endIndex);
    if (equalsLong(startIndex, endIndex))
      return Unit$instance;
    var currentOffset = startIndex;
    var remainingByteCount = subtract(endIndex, startIndex);
    out.w1a_1 = add(out.w1a_1, remainingByteCount);
    var s = this.u1a_1;
    while (compare(currentOffset, fromInt(ensureNotNull(s).e1b_1 - s.d1b_1 | 0)) >= 0) {
      currentOffset = subtract(currentOffset, fromInt(s.e1b_1 - s.d1b_1 | 0));
      s = s.h1b_1;
    }
    while (compare(remainingByteCount, new Long(0, 0)) > 0) {
      var copy = ensureNotNull(s).p1b();
      copy.d1b_1 = copy.d1b_1 + convertToInt(currentOffset) | 0;
      var tmp0 = copy.d1b_1 + convertToInt(remainingByteCount) | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = copy.e1b_1;
      copy.e1b_1 = Math.min(tmp0, b);
      // Inline function 'kotlinx.io.Buffer.pushSegment' call
      if (out.u1a_1 == null) {
        out.u1a_1 = copy;
        out.v1a_1 = copy;
      } else if (false) {
        out.v1a_1 = ensureNotNull(out.v1a_1).q1b(copy).r1b();
        if (ensureNotNull(out.v1a_1).i1b_1 == null) {
          out.u1a_1 = out.v1a_1;
        }
      } else {
        out.v1a_1 = ensureNotNull(out.v1a_1).q1b(copy);
      }
      remainingByteCount = subtract(remainingByteCount, fromInt(copy.e1b_1 - copy.d1b_1 | 0));
      currentOffset = new Long(0, 0);
      s = s.h1b_1;
    }
  };
  protoOf(Buffer).s1b = function () {
    var result = this.e1();
    if (equalsLong(result, new Long(0, 0)))
      return new Long(0, 0);
    var tail = ensureNotNull(this.v1a_1);
    if (tail.e1b_1 < 8192 && tail.g1b_1) {
      result = subtract(result, fromInt(tail.e1b_1 - tail.d1b_1 | 0));
    }
    return result;
  };
  protoOf(Buffer).t1b = function (position) {
    if (compare(position, new Long(0, 0)) < 0 || compare(position, this.e1()) >= 0) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('position (' + position.toString() + ') is not within the range [0..size(' + this.e1().toString() + '))');
    }
    if (equalsLong(position, new Long(0, 0))) {
      return ensureNotNull(this.u1a_1).u1b(0);
    }
    $l$block_1: {
      // Inline function 'kotlinx.io.seek' call
      if (this.u1a_1 == null) {
        var offset = new Long(-1, -1);
        return ensureNotNull(null).u1b(convertToInt(subtract(position, offset)));
      }
      if (compare(subtract(this.e1(), position), position) < 0) {
        var s = this.v1a_1;
        var offset_0 = this.e1();
        $l$loop: while (!(s == null) && compare(offset_0, position) > 0) {
          offset_0 = subtract(offset_0, fromInt(s.e1b_1 - s.d1b_1 | 0));
          if (compare(offset_0, position) <= 0)
            break $l$loop;
          s = s.i1b_1;
        }
        var tmp0 = s;
        var offset_1 = offset_0;
        return ensureNotNull(tmp0).u1b(convertToInt(subtract(position, offset_1)));
      } else {
        var s_0 = this.u1a_1;
        var offset_2 = new Long(0, 0);
        $l$loop_0: while (!(s_0 == null)) {
          var tmp0_0 = offset_2;
          // Inline function 'kotlin.Long.plus' call
          var other = s_0.e1b_1 - s_0.d1b_1 | 0;
          var nextOffset = add(tmp0_0, fromInt(other));
          if (compare(nextOffset, position) > 0)
            break $l$loop_0;
          s_0 = s_0.h1b_1;
          offset_2 = nextOffset;
        }
        var tmp0_1 = s_0;
        var offset_3 = offset_2;
        return ensureNotNull(tmp0_1).u1b(convertToInt(subtract(position, offset_3)));
      }
    }
  };
  protoOf(Buffer).w2 = function () {
    return this.v1b(this.e1());
  };
  protoOf(Buffer).v1b = function (byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var remainingByteCount = byteCount;
    while (compare(remainingByteCount, new Long(0, 0)) > 0) {
      var tmp0_elvis_lhs = this.u1a_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        throw EOFException$EOFException_init_$Create$_0('Buffer exhausted before skipping ' + byteCount.toString() + ' bytes.');
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var head = tmp;
      var tmp0 = remainingByteCount;
      // Inline function 'kotlinx.io.minOf' call
      var b = head.e1b_1 - head.d1b_1 | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_0 = fromInt(b);
      var tmp$ret$3 = compare(tmp0, b_0) <= 0 ? tmp0 : b_0;
      var toSkip = convertToInt(tmp$ret$3);
      this.w1a_1 = subtract(this.w1a_1, fromInt(toSkip));
      remainingByteCount = subtract(remainingByteCount, fromInt(toSkip));
      head.d1b_1 = head.d1b_1 + toSkip | 0;
      if (head.d1b_1 === head.e1b_1) {
        this.j1b();
      }
    }
  };
  protoOf(Buffer).w1b = function (sink, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var tmp0_elvis_lhs = this.u1a_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return -1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var tmp0 = endIndex - startIndex | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = s.e1();
    var toCopy = Math.min(tmp0, b);
    s.x1b(sink, startIndex, startIndex + toCopy | 0);
    this.w1a_1 = subtract(this.w1a_1, fromInt(toCopy));
    if (isEmpty(s)) {
      this.j1b();
    }
    return toCopy;
  };
  protoOf(Buffer).y1b = function (sink, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (equalsLong(this.e1(), new Long(0, 0)))
      return new Long(-1, -1);
    var bytesWritten = compare(byteCount, this.e1()) > 0 ? this.e1() : byteCount;
    sink.z1b(this, bytesWritten);
    return bytesWritten;
  };
  protoOf(Buffer).a1c = function (sink, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (compare(this.e1(), byteCount) < 0) {
      sink.z1b(this, this.e1());
      throw EOFException$EOFException_init_$Create$_0('Buffer exhausted before writing ' + byteCount.toString() + ' bytes. Only ' + this.e1().toString() + ' bytes were written.');
    }
    sink.z1b(this, byteCount);
  };
  protoOf(Buffer).b1c = function (sink) {
    var byteCount = this.e1();
    if (compare(byteCount, new Long(0, 0)) > 0) {
      sink.z1b(this, byteCount);
    }
    return byteCount;
  };
  protoOf(Buffer).c1c = function () {
    return buffered(new PeekSource(this));
  };
  protoOf(Buffer).d1c = function (minimumCapacity) {
    // Inline function 'kotlin.require' call
    if (!(minimumCapacity >= 1 && minimumCapacity <= 8192)) {
      var message = 'unexpected capacity (' + minimumCapacity + '), should be in range [1, ' + 8192 + ']';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (this.v1a_1 == null) {
      var result = SegmentPool$instance.g1c();
      this.u1a_1 = result;
      this.v1a_1 = result;
      return result;
    }
    var t = ensureNotNull(this.v1a_1);
    if ((t.e1b_1 + minimumCapacity | 0) > 8192 || !t.g1b_1) {
      var newTail = t.q1b(SegmentPool$instance.g1c());
      this.v1a_1 = newTail;
      return newTail;
    }
    return t;
  };
  protoOf(Buffer).h1c = function (source, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = source.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var currentOffset = startIndex;
    while (currentOffset < endIndex) {
      var tail = this.d1c(1);
      var tmp0 = endIndex - currentOffset | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = tail.i1c();
      var toCopy = Math.min(tmp0, b);
      tail.j1c(source, currentOffset, currentOffset + toCopy | 0);
      currentOffset = currentOffset + toCopy | 0;
    }
    var tmp0_0 = this.w1a_1;
    // Inline function 'kotlin.Long.plus' call
    var other = endIndex - startIndex | 0;
    this.w1a_1 = add(tmp0_0, fromInt(other));
  };
  protoOf(Buffer).l1c = function (source, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var remainingByteCount = byteCount;
    while (compare(remainingByteCount, new Long(0, 0)) > 0) {
      var read = source.y1b(this, remainingByteCount);
      if (equalsLong(read, new Long(-1, -1))) {
        throw EOFException$EOFException_init_$Create$_0('Source exhausted before reading ' + byteCount.toString() + ' bytes. ' + ('Only ' + subtract(byteCount, remainingByteCount).toString() + ' were read.'));
      }
      remainingByteCount = subtract(remainingByteCount, read);
    }
  };
  protoOf(Buffer).z1b = function (source, byteCount) {
    // Inline function 'kotlin.require' call
    if (!!(source === this)) {
      var message = 'source == this';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    checkOffsetAndCount(source.w1a_1, new Long(0, 0), byteCount);
    var remainingByteCount = byteCount;
    while (compare(remainingByteCount, new Long(0, 0)) > 0) {
      if (compare(remainingByteCount, fromInt(ensureNotNull(source.u1a_1).e1())) < 0) {
        var tail = this.v1a_1;
        var tmp;
        if (!(tail == null) && tail.g1b_1) {
          var tmp0 = remainingByteCount;
          // Inline function 'kotlin.Long.plus' call
          var other = tail.e1b_1;
          var tmp0_0 = add(tmp0, fromInt(other));
          // Inline function 'kotlin.Long.minus' call
          var other_0 = tail.m1c() ? 0 : tail.d1b_1;
          var tmp$ret$3 = subtract(tmp0_0, fromInt(other_0));
          tmp = compare(tmp$ret$3, new Long(8192, 0)) <= 0;
        } else {
          tmp = false;
        }
        if (tmp) {
          ensureNotNull(source.u1a_1).o1c(tail, convertToInt(remainingByteCount));
          source.w1a_1 = subtract(source.w1a_1, remainingByteCount);
          this.w1a_1 = add(this.w1a_1, remainingByteCount);
          return Unit$instance;
        } else {
          source.u1a_1 = ensureNotNull(source.u1a_1).n1c(convertToInt(remainingByteCount));
        }
      }
      var segmentToMove = ensureNotNull(source.u1a_1);
      var movedByteCount = fromInt(segmentToMove.e1());
      source.u1a_1 = segmentToMove.p1c();
      if (source.u1a_1 == null) {
        source.v1a_1 = null;
      }
      // Inline function 'kotlinx.io.Buffer.pushSegment' call
      if (this.u1a_1 == null) {
        this.u1a_1 = segmentToMove;
        this.v1a_1 = segmentToMove;
      } else if (true) {
        this.v1a_1 = ensureNotNull(this.v1a_1).q1b(segmentToMove).r1b();
        if (ensureNotNull(this.v1a_1).i1b_1 == null) {
          this.u1a_1 = this.v1a_1;
        }
      } else {
        this.v1a_1 = ensureNotNull(this.v1a_1).q1b(segmentToMove);
      }
      source.w1a_1 = subtract(source.w1a_1, movedByteCount);
      this.w1a_1 = add(this.w1a_1, movedByteCount);
      remainingByteCount = subtract(remainingByteCount, movedByteCount);
    }
  };
  protoOf(Buffer).q1c = function (source) {
    var totalBytesRead = new Long(0, 0);
    $l$loop: while (true) {
      var readCount = source.y1b(this, new Long(8192, 0));
      if (equalsLong(readCount, new Long(-1, -1)))
        break $l$loop;
      totalBytesRead = add(totalBytesRead, readCount);
    }
    return totalBytesRead;
  };
  protoOf(Buffer).r1c = function (byte) {
    this.d1c(1).s1c(byte);
    this.w1a_1 = add(this.w1a_1, new Long(1, 0));
  };
  protoOf(Buffer).t1c = function (short) {
    this.d1c(2).u1c(short);
    this.w1a_1 = add(this.w1a_1, new Long(2, 0));
  };
  protoOf(Buffer).m4 = function () {
    return Unit$instance;
  };
  protoOf(Buffer).toString = function () {
    if (equalsLong(this.e1(), new Long(0, 0)))
      return 'Buffer(size=0)';
    var maxPrintableBytes = 64;
    // Inline function 'kotlinx.io.minOf' call
    var b = this.e1();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = fromInt(maxPrintableBytes);
    var tmp$ret$0 = compare(a, b) <= 0 ? a : b;
    var len = convertToInt(tmp$ret$0);
    var builder = StringBuilder$StringBuilder_init_$Create$(imul(len, 2) + (compare(this.e1(), fromInt(maxPrintableBytes)) > 0 ? 1 : 0) | 0);
    var bytesWritten = 0;
    // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.forEachSegment' call
    var curr = this.u1a_1;
    while (!(curr == null)) {
      var tmp0 = get_SegmentReadContextImpl();
      var segment = curr;
      var idx = 0;
      while (bytesWritten < len && idx < segment.e1()) {
        var _unary__edvuaz = idx;
        idx = _unary__edvuaz + 1 | 0;
        var b_0 = tmp0.v1c(segment, _unary__edvuaz);
        bytesWritten = bytesWritten + 1 | 0;
        var tmp = get_HEX_DIGIT_CHARS();
        // Inline function 'kotlinx.io.shr' call
        var tmp$ret$4 = b_0 >> 4;
        var tmp_0 = builder.s(tmp[tmp$ret$4 & 15]);
        var tmp_1 = get_HEX_DIGIT_CHARS();
        // Inline function 'kotlinx.io.and' call
        var tmp$ret$5 = b_0 & 15;
        tmp_0.s(tmp_1[tmp$ret$5]);
      }
      curr = curr.h1b_1;
    }
    if (compare(this.e1(), fromInt(maxPrintableBytes)) > 0) {
      builder.s(Char$__init__impl__fq95zl(8230));
    }
    return 'Buffer(size=' + this.e1().toString() + ' hex=' + builder.toString() + ')';
  };
  protoOf(Buffer).j1b = function () {
    var oldHead = ensureNotNull(this.u1a_1);
    var nextHead = oldHead.h1b_1;
    this.u1a_1 = nextHead;
    if (nextHead == null) {
      this.v1a_1 = null;
    } else {
      nextHead.i1b_1 = null;
    }
    oldHead.h1b_1 = null;
    SegmentPool$instance.w1c(oldHead);
  };
  protoOf(Buffer).x1c = function () {
    var oldTail = ensureNotNull(this.v1a_1);
    var newTail = oldTail.i1b_1;
    this.v1a_1 = newTail;
    if (newTail == null) {
      this.u1a_1 = null;
    } else {
      newTail.h1b_1 = null;
    }
    oldTail.i1b_1 = null;
    SegmentPool$instance.w1c(oldTail);
  };
  function indexOf(_this__u8e3s4, byte, startIndex, endIndex) {
    startIndex = startIndex === VOID ? new Long(0, 0) : startIndex;
    endIndex = endIndex === VOID ? _this__u8e3s4.e1() : endIndex;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = _this__u8e3s4.e1();
    var endOffset = compare(endIndex, b) <= 0 ? endIndex : b;
    checkBounds(_this__u8e3s4.e1(), startIndex, endOffset);
    if (equalsLong(startIndex, endOffset))
      return new Long(-1, -1);
    $l$block_1: {
      // Inline function 'kotlinx.io.seek' call
      if (_this__u8e3s4.u1a_1 == null) {
        var o = new Long(-1, -1);
        if (equalsLong(o, new Long(-1, -1))) {
          return new Long(-1, -1);
        }
        var segment = null;
        var offset = o;
        do {
          // Inline function 'kotlin.check' call
          if (!(compare(endOffset, offset) > 0)) {
            throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
          }
          ensureNotNull(segment);
          var tmp = segment;
          var tmp0 = subtract(startIndex, offset);
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_0 = new Long(0, 0);
          var tmp$ret$4 = compare(tmp0, b_0) >= 0 ? tmp0 : b_0;
          var tmp_0 = convertToInt(tmp$ret$4);
          var tmp0_0 = fromInt(segment.e1());
          // Inline function 'kotlin.comparisons.minOf' call
          var b_1 = subtract(endOffset, offset);
          var tmp$ret$5 = compare(tmp0_0, b_1) <= 0 ? tmp0_0 : b_1;
          var idx = indexOf_0(tmp, byte, tmp_0, convertToInt(tmp$ret$5));
          if (!(idx === -1)) {
            return add(offset, fromInt(idx));
          }
          var tmp0_1 = offset;
          // Inline function 'kotlin.Long.plus' call
          var other = segment.e1();
          offset = add(tmp0_1, fromInt(other));
          segment = segment.h1b_1;
        }
         while (!(segment == null) && compare(offset, endOffset) < 0);
        return new Long(-1, -1);
      }
      if (compare(subtract(_this__u8e3s4.e1(), startIndex), startIndex) < 0) {
        var s = _this__u8e3s4.v1a_1;
        var offset_0 = _this__u8e3s4.e1();
        $l$loop: while (!(s == null) && compare(offset_0, startIndex) > 0) {
          offset_0 = subtract(offset_0, fromInt(s.e1b_1 - s.d1b_1 | 0));
          if (compare(offset_0, startIndex) <= 0)
            break $l$loop;
          s = s.i1b_1;
        }
        var tmp0_2 = s;
        var o_0 = offset_0;
        if (equalsLong(o_0, new Long(-1, -1))) {
          return new Long(-1, -1);
        }
        var segment_0 = tmp0_2;
        var offset_1 = o_0;
        do {
          // Inline function 'kotlin.check' call
          if (!(compare(endOffset, offset_1) > 0)) {
            throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
          }
          ensureNotNull(segment_0);
          var tmp_1 = segment_0;
          var tmp0_3 = subtract(startIndex, offset_1);
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_2 = new Long(0, 0);
          var tmp$ret$9 = compare(tmp0_3, b_2) >= 0 ? tmp0_3 : b_2;
          var tmp_2 = convertToInt(tmp$ret$9);
          var tmp0_4 = fromInt(segment_0.e1());
          // Inline function 'kotlin.comparisons.minOf' call
          var b_3 = subtract(endOffset, offset_1);
          var tmp$ret$10 = compare(tmp0_4, b_3) <= 0 ? tmp0_4 : b_3;
          var idx_0 = indexOf_0(tmp_1, byte, tmp_2, convertToInt(tmp$ret$10));
          if (!(idx_0 === -1)) {
            return add(offset_1, fromInt(idx_0));
          }
          var tmp0_5 = offset_1;
          // Inline function 'kotlin.Long.plus' call
          var other_0 = segment_0.e1();
          offset_1 = add(tmp0_5, fromInt(other_0));
          segment_0 = segment_0.h1b_1;
        }
         while (!(segment_0 == null) && compare(offset_1, endOffset) < 0);
        return new Long(-1, -1);
      } else {
        var s_0 = _this__u8e3s4.u1a_1;
        var offset_2 = new Long(0, 0);
        $l$loop_0: while (!(s_0 == null)) {
          var tmp0_6 = offset_2;
          // Inline function 'kotlin.Long.plus' call
          var other_1 = s_0.e1b_1 - s_0.d1b_1 | 0;
          var nextOffset = add(tmp0_6, fromInt(other_1));
          if (compare(nextOffset, startIndex) > 0)
            break $l$loop_0;
          s_0 = s_0.h1b_1;
          offset_2 = nextOffset;
        }
        var tmp0_7 = s_0;
        var o_1 = offset_2;
        if (equalsLong(o_1, new Long(-1, -1))) {
          return new Long(-1, -1);
        }
        var segment_1 = tmp0_7;
        var offset_3 = o_1;
        do {
          // Inline function 'kotlin.check' call
          if (!(compare(endOffset, offset_3) > 0)) {
            throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
          }
          ensureNotNull(segment_1);
          var tmp_3 = segment_1;
          var tmp0_8 = subtract(startIndex, offset_3);
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_4 = new Long(0, 0);
          var tmp$ret$15 = compare(tmp0_8, b_4) >= 0 ? tmp0_8 : b_4;
          var tmp_4 = convertToInt(tmp$ret$15);
          var tmp0_9 = fromInt(segment_1.e1());
          // Inline function 'kotlin.comparisons.minOf' call
          var b_5 = subtract(endOffset, offset_3);
          var tmp$ret$16 = compare(tmp0_9, b_5) <= 0 ? tmp0_9 : b_5;
          var idx_1 = indexOf_0(tmp_3, byte, tmp_4, convertToInt(tmp$ret$16));
          if (!(idx_1 === -1)) {
            return add(offset_3, fromInt(idx_1));
          }
          var tmp0_10 = offset_3;
          // Inline function 'kotlin.Long.plus' call
          var other_2 = segment_1.e1();
          offset_3 = add(tmp0_10, fromInt(other_2));
          segment_1 = segment_1.h1b_1;
        }
         while (!(segment_1 == null) && compare(offset_3, endOffset) < 0);
        return new Long(-1, -1);
      }
    }
  }
  function readByteString(_this__u8e3s4, byteCount) {
    return UnsafeByteStringOperations$instance.t1a(readByteArray_0(_this__u8e3s4, byteCount));
  }
  function buffered(_this__u8e3s4) {
    return new RealSource(_this__u8e3s4);
  }
  function PeekSource(upstream) {
    this.y1c_1 = upstream;
    this.z1c_1 = this.y1c_1.x1a();
    this.a1d_1 = this.z1c_1.u1a_1;
    var tmp0_safe_receiver = this.z1c_1.u1a_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.d1b_1;
    this.b1d_1 = tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs;
    this.c1d_1 = false;
    this.d1d_1 = new Long(0, 0);
  }
  protoOf(PeekSource).y1b = function (sink, byteCount) {
    // Inline function 'kotlin.check' call
    if (!!this.c1d_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message_0 = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.check' call
    if (!(this.a1d_1 == null || (this.a1d_1 === this.z1c_1.u1a_1 && this.b1d_1 === ensureNotNull(this.z1c_1.u1a_1).d1b_1))) {
      var message_1 = 'Peek source is invalid because upstream source was used';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_1));
    }
    if (equalsLong(byteCount, new Long(0, 0)))
      return new Long(0, 0);
    // Inline function 'kotlin.Long.plus' call
    var this_0 = this.d1d_1;
    var tmp$ret$7 = add(this_0, fromInt(1));
    if (!this.y1c_1.a1b(tmp$ret$7))
      return new Long(-1, -1);
    if (this.a1d_1 == null && !(this.z1c_1.u1a_1 == null)) {
      this.a1d_1 = this.z1c_1.u1a_1;
      this.b1d_1 = ensureNotNull(this.z1c_1.u1a_1).d1b_1;
    }
    // Inline function 'kotlin.comparisons.minOf' call
    var b = subtract(this.z1c_1.e1(), this.d1d_1);
    var toCopy = compare(byteCount, b) <= 0 ? byteCount : b;
    this.z1c_1.o1b(sink, this.d1d_1, add(this.d1d_1, toCopy));
    this.d1d_1 = add(this.d1d_1, toCopy);
    return toCopy;
  };
  protoOf(PeekSource).m4 = function () {
    this.c1d_1 = true;
  };
  function RealSource(source) {
    this.e1d_1 = source;
    this.f1d_1 = false;
    this.g1d_1 = new Buffer();
  }
  protoOf(RealSource).x1a = function () {
    return this.g1d_1;
  };
  protoOf(RealSource).y1b = function (sink, byteCount) {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.f1d_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message_0 = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    if (equalsLong(this.g1d_1.e1(), new Long(0, 0))) {
      var read = this.e1d_1.y1b(this.g1d_1, new Long(8192, 0));
      if (equalsLong(read, new Long(-1, -1)))
        return new Long(-1, -1);
    }
    // Inline function 'kotlin.comparisons.minOf' call
    var b = this.g1d_1.e1();
    var toRead = compare(byteCount, b) <= 0 ? byteCount : b;
    return this.g1d_1.y1b(sink, toRead);
  };
  protoOf(RealSource).y1a = function () {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.f1d_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return this.g1d_1.y1a() && equalsLong(this.e1d_1.y1b(this.g1d_1, new Long(8192, 0)), new Long(-1, -1));
  };
  protoOf(RealSource).z1a = function (byteCount) {
    if (!this.a1b(byteCount))
      throw EOFException$EOFException_init_$Create$_0("Source doesn't contain required number of bytes (" + byteCount.toString() + ').');
  };
  protoOf(RealSource).a1b = function (byteCount) {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.f1d_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount, new Long(0, 0)) >= 0)) {
      var message_0 = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    while (compare(this.g1d_1.e1(), byteCount) < 0) {
      if (equalsLong(this.e1d_1.y1b(this.g1d_1, new Long(8192, 0)), new Long(-1, -1)))
        return false;
    }
    return true;
  };
  protoOf(RealSource).b1b = function () {
    this.z1a(new Long(1, 0));
    return this.g1d_1.b1b();
  };
  protoOf(RealSource).w1b = function (sink, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    if (equalsLong(this.g1d_1.e1(), new Long(0, 0))) {
      var read = this.e1d_1.y1b(this.g1d_1, new Long(8192, 0));
      if (equalsLong(read, new Long(-1, -1)))
        return -1;
    }
    var tmp0 = endIndex - startIndex | 0;
    // Inline function 'kotlinx.io.minOf' call
    var b = this.g1d_1.e1();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = fromInt(tmp0);
    var tmp$ret$1 = compare(a, b) <= 0 ? a : b;
    var toRead = convertToInt(tmp$ret$1);
    return this.g1d_1.w1b(sink, startIndex, startIndex + toRead | 0);
  };
  protoOf(RealSource).a1c = function (sink, byteCount) {
    try {
      this.z1a(byteCount);
    } catch ($p) {
      if ($p instanceof EOFException) {
        var e = $p;
        sink.z1b(this.g1d_1, this.g1d_1.e1());
        throw e;
      } else {
        throw $p;
      }
    }
    this.g1d_1.a1c(sink, byteCount);
  };
  protoOf(RealSource).b1c = function (sink) {
    var totalBytesWritten = new Long(0, 0);
    while (!equalsLong(this.e1d_1.y1b(this.g1d_1, new Long(8192, 0)), new Long(-1, -1))) {
      var emitByteCount = this.g1d_1.s1b();
      if (compare(emitByteCount, new Long(0, 0)) > 0) {
        totalBytesWritten = add(totalBytesWritten, emitByteCount);
        sink.z1b(this.g1d_1, emitByteCount);
      }
    }
    if (compare(this.g1d_1.e1(), new Long(0, 0)) > 0) {
      totalBytesWritten = add(totalBytesWritten, this.g1d_1.e1());
      sink.z1b(this.g1d_1, this.g1d_1.e1());
    }
    return totalBytesWritten;
  };
  protoOf(RealSource).l1b = function () {
    this.z1a(new Long(2, 0));
    return this.g1d_1.l1b();
  };
  protoOf(RealSource).c1c = function () {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.f1d_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return buffered(new PeekSource(this));
  };
  protoOf(RealSource).m4 = function () {
    if (this.f1d_1)
      return Unit$instance;
    this.f1d_1 = true;
    this.e1d_1.m4();
    this.g1d_1.w2();
  };
  protoOf(RealSource).toString = function () {
    return 'buffered(' + toString(this.e1d_1) + ')';
  };
  var Segment$Companion$instance;
  function Segment$Segment_init_$Init$($this) {
    Segment.call($this);
    $this.c1b_1 = new Int8Array(8192);
    $this.g1b_1 = true;
    $this.f1b_1 = null;
    return $this;
  }
  function Segment$Segment_init_$Create$() {
    return Segment$Segment_init_$Init$(objectCreate(protoOf(Segment)));
  }
  function Segment$Segment_init_$Init$_0(data, pos, limit, shareToken, owner, $this) {
    Segment.call($this);
    $this.c1b_1 = data;
    $this.d1b_1 = pos;
    $this.e1b_1 = limit;
    $this.f1b_1 = shareToken;
    $this.g1b_1 = owner;
    return $this;
  }
  function Segment$Segment_init_$Create$_0(data, pos, limit, shareToken, owner) {
    return Segment$Segment_init_$Init$_0(data, pos, limit, shareToken, owner, objectCreate(protoOf(Segment)));
  }
  function Segment$Companion() {
    this.h1d_1 = 8192;
    this.i1d_1 = 1024;
  }
  protoOf(Segment$Companion).j1d = function () {
    return Segment$Segment_init_$Create$();
  };
  protoOf(Segment).m1c = function () {
    var tmp0_safe_receiver = this.f1b_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.k1d();
    return tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
  };
  protoOf(Segment).p1b = function () {
    var tmp0_elvis_lhs = this.f1b_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = SegmentPool$instance.l1d();
      this.f1b_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var t = tmp;
    var tmp_0 = this.d1b_1;
    var tmp_1 = this.e1b_1;
    // Inline function 'kotlin.also' call
    t.m1d();
    return Segment$Segment_init_$Create$_0(this.c1b_1, tmp_0, tmp_1, t, false);
  };
  protoOf(Segment).p1c = function () {
    var result = this.h1b_1;
    if (!(this.i1b_1 == null)) {
      ensureNotNull(this.i1b_1).h1b_1 = this.h1b_1;
    }
    if (!(this.h1b_1 == null)) {
      ensureNotNull(this.h1b_1).i1b_1 = this.i1b_1;
    }
    this.h1b_1 = null;
    this.i1b_1 = null;
    return result;
  };
  protoOf(Segment).q1b = function (segment) {
    segment.i1b_1 = this;
    segment.h1b_1 = this.h1b_1;
    if (!(this.h1b_1 == null)) {
      ensureNotNull(this.h1b_1).i1b_1 = segment;
    }
    this.h1b_1 = segment;
    return segment;
  };
  protoOf(Segment).n1c = function (byteCount) {
    // Inline function 'kotlin.require' call
    if (!(byteCount > 0 && byteCount <= (this.e1b_1 - this.d1b_1 | 0))) {
      var message = 'byteCount out of range';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var prefix;
    if (byteCount >= 1024) {
      prefix = this.p1b();
    } else {
      prefix = SegmentPool$instance.g1c();
      var tmp0 = this.c1b_1;
      var tmp2 = prefix.c1b_1;
      var tmp5 = this.d1b_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.d1b_1 + byteCount | 0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp0, tmp2, 0, tmp5, endIndex);
    }
    prefix.e1b_1 = prefix.d1b_1 + byteCount | 0;
    this.d1b_1 = this.d1b_1 + byteCount | 0;
    if (!(this.i1b_1 == null)) {
      ensureNotNull(this.i1b_1).q1b(prefix);
    } else {
      prefix.h1b_1 = this;
      this.i1b_1 = prefix;
    }
    return prefix;
  };
  protoOf(Segment).r1b = function () {
    // Inline function 'kotlin.check' call
    if (!!(this.i1b_1 == null)) {
      var message = 'cannot compact';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    if (!ensureNotNull(this.i1b_1).g1b_1)
      return this;
    var byteCount = this.e1b_1 - this.d1b_1 | 0;
    var availableByteCount = (8192 - ensureNotNull(this.i1b_1).e1b_1 | 0) + (ensureNotNull(this.i1b_1).m1c() ? 0 : ensureNotNull(this.i1b_1).d1b_1) | 0;
    if (byteCount > availableByteCount)
      return this;
    var predecessor = this.i1b_1;
    this.o1c(ensureNotNull(predecessor), byteCount);
    var successor = this.p1c();
    // Inline function 'kotlin.check' call
    if (!(successor == null)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    SegmentPool$instance.w1c(this);
    return predecessor;
  };
  protoOf(Segment).s1c = function (byte) {
    var _unary__edvuaz = this.e1b_1;
    this.e1b_1 = _unary__edvuaz + 1 | 0;
    this.c1b_1[_unary__edvuaz] = byte;
  };
  protoOf(Segment).u1c = function (short) {
    var data = this.c1b_1;
    var limit = this.e1b_1;
    var _unary__edvuaz = limit;
    limit = _unary__edvuaz + 1 | 0;
    data[_unary__edvuaz] = toByte((short >>> 8 | 0) & 255);
    var _unary__edvuaz_0 = limit;
    limit = _unary__edvuaz_0 + 1 | 0;
    data[_unary__edvuaz_0] = toByte(short & 255);
    this.e1b_1 = limit;
  };
  protoOf(Segment).k1b = function () {
    var _unary__edvuaz = this.d1b_1;
    this.d1b_1 = _unary__edvuaz + 1 | 0;
    return this.c1b_1[_unary__edvuaz];
  };
  protoOf(Segment).m1b = function () {
    var data = this.c1b_1;
    var pos = this.d1b_1;
    var _unary__edvuaz = pos;
    pos = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlinx.io.and' call
    var tmp = (data[_unary__edvuaz] & 255) << 8;
    var _unary__edvuaz_0 = pos;
    pos = _unary__edvuaz_0 + 1 | 0;
    // Inline function 'kotlinx.io.and' call
    var tmp$ret$1 = data[_unary__edvuaz_0] & 255;
    var s = toShort(tmp | tmp$ret$1);
    this.d1b_1 = pos;
    return s;
  };
  protoOf(Segment).o1c = function (sink, byteCount) {
    // Inline function 'kotlin.check' call
    if (!sink.g1b_1) {
      var message = 'only owner can write';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    if ((sink.e1b_1 + byteCount | 0) > 8192) {
      if (sink.m1c())
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0();
      if (((sink.e1b_1 + byteCount | 0) - sink.d1b_1 | 0) > 8192)
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0();
      var tmp0 = sink.c1b_1;
      var tmp2 = sink.c1b_1;
      var tmp5 = sink.d1b_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = sink.e1b_1;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp0, tmp2, 0, tmp5, endIndex);
      sink.e1b_1 = sink.e1b_1 - sink.d1b_1 | 0;
      sink.d1b_1 = 0;
    }
    var tmp0_0 = this.c1b_1;
    var tmp2_0 = sink.c1b_1;
    var tmp4 = sink.e1b_1;
    var tmp6 = this.d1b_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex_0 = this.d1b_1 + byteCount | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp0_0, tmp2_0, tmp4, tmp6, endIndex_0);
    sink.e1b_1 = sink.e1b_1 + byteCount | 0;
    this.d1b_1 = this.d1b_1 + byteCount | 0;
  };
  protoOf(Segment).x1b = function (dst, dstStartOffset, dstEndOffset) {
    var len = dstEndOffset - dstStartOffset | 0;
    var tmp0 = this.c1b_1;
    var tmp6 = this.d1b_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.d1b_1 + len | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp0, dst, dstStartOffset, tmp6, endIndex);
    this.d1b_1 = this.d1b_1 + len | 0;
  };
  protoOf(Segment).j1c = function (src, srcStartOffset, srcEndOffset) {
    var tmp2 = this.c1b_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destinationOffset = this.e1b_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(src, tmp2, destinationOffset, srcStartOffset, srcEndOffset);
    this.e1b_1 = this.e1b_1 + (srcEndOffset - srcStartOffset | 0) | 0;
  };
  protoOf(Segment).e1 = function () {
    return this.e1b_1 - this.d1b_1 | 0;
  };
  protoOf(Segment).i1c = function () {
    return this.c1b_1.length - this.e1b_1 | 0;
  };
  protoOf(Segment).n1d = function (readOnly) {
    return this.c1b_1;
  };
  protoOf(Segment).u1b = function (index) {
    return this.c1b_1[this.d1b_1 + index | 0];
  };
  protoOf(Segment).o1d = function (index, value) {
    this.c1b_1[this.e1b_1 + index | 0] = value;
  };
  protoOf(Segment).p1d = function (index, b0, b1) {
    var d = this.c1b_1;
    var l = this.e1b_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
  };
  protoOf(Segment).q1d = function (index, b0, b1, b2) {
    var d = this.c1b_1;
    var l = this.e1b_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
    d[(l + index | 0) + 2 | 0] = b2;
  };
  protoOf(Segment).r1d = function (index, b0, b1, b2, b3) {
    var d = this.c1b_1;
    var l = this.e1b_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
    d[(l + index | 0) + 2 | 0] = b2;
    d[(l + index | 0) + 3 | 0] = b3;
  };
  function Segment() {
    this.d1b_1 = 0;
    this.e1b_1 = 0;
    this.f1b_1 = null;
    this.g1b_1 = false;
    this.h1b_1 = null;
    this.i1b_1 = null;
  }
  function isEmpty(_this__u8e3s4) {
    return _this__u8e3s4.e1() === 0;
  }
  function SegmentCopyTracker() {
  }
  var AlwaysSharedCopyTracker$instance;
  function AlwaysSharedCopyTracker$getInstance() {
    if (AlwaysSharedCopyTracker$instance == null)
      new AlwaysSharedCopyTracker();
    return AlwaysSharedCopyTracker$instance;
  }
  function AlwaysSharedCopyTracker() {
    AlwaysSharedCopyTracker$instance = this;
    SegmentCopyTracker.call(this);
  }
  protoOf(AlwaysSharedCopyTracker).k1d = function () {
    return true;
  };
  protoOf(AlwaysSharedCopyTracker).m1d = function () {
    return Unit$instance;
  };
  function indexOf_0(_this__u8e3s4, byte, startOffset, endOffset) {
    // Inline function 'kotlin.require' call
    if (!(0 <= startOffset ? startOffset < _this__u8e3s4.e1() : false)) {
      var message = '' + startOffset;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(startOffset <= endOffset ? endOffset <= _this__u8e3s4.e1() : false)) {
      var message_0 = '' + endOffset;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var p = _this__u8e3s4.d1b_1;
    var data = _this__u8e3s4.n1d(true);
    var inductionVariable = startOffset;
    if (inductionVariable < endOffset)
      do {
        var idx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (data[p + idx | 0] === byte) {
          return idx;
        }
      }
       while (inductionVariable < endOffset);
    return -1;
  }
  function Sink() {
  }
  function Source() {
  }
  function readByteArray(_this__u8e3s4) {
    return readByteArrayImpl(_this__u8e3s4, -1);
  }
  function readByteArray_0(_this__u8e3s4, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    var byteCount_0 = fromInt(byteCount);
    // Inline function 'kotlin.require' call
    if (!(compare(byteCount_0, new Long(0, 0)) >= 0)) {
      var message = 'byteCount (' + byteCount_0.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return readByteArrayImpl(_this__u8e3s4, byteCount);
  }
  function indexOf_1(_this__u8e3s4, byte, startIndex, endIndex) {
    startIndex = startIndex === VOID ? new Long(0, 0) : startIndex;
    endIndex = endIndex === VOID ? new Long(-1, 2147483647) : endIndex;
    // Inline function 'kotlin.require' call
    if (!(compare(new Long(0, 0), startIndex) <= 0 ? compare(startIndex, endIndex) <= 0 : false)) {
      var tmp;
      if (compare(endIndex, new Long(0, 0)) < 0) {
        tmp = 'startIndex (' + startIndex.toString() + ') and endIndex (' + endIndex.toString() + ') should be non negative';
      } else {
        tmp = 'startIndex (' + startIndex.toString() + ') is not within the range [0..endIndex(' + endIndex.toString() + '))';
      }
      var message = tmp;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (equalsLong(startIndex, endIndex))
      return new Long(-1, -1);
    var offset = startIndex;
    $l$loop: while (true) {
      var tmp_0;
      if (compare(offset, endIndex) < 0) {
        // Inline function 'kotlin.Long.plus' call
        var this_0 = offset;
        var tmp$ret$2 = add(this_0, fromInt(1));
        tmp_0 = _this__u8e3s4.a1b(tmp$ret$2);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        break $l$loop;
      }
      var tmp_1 = _this__u8e3s4.x1a();
      var tmp_2 = offset;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = _this__u8e3s4.x1a().e1();
      var tmp$ret$3 = compare(endIndex, b) <= 0 ? endIndex : b;
      var idx = indexOf(tmp_1, byte, tmp_2, tmp$ret$3);
      if (!equalsLong(idx, new Long(-1, -1))) {
        return idx;
      }
      offset = _this__u8e3s4.x1a().e1();
    }
    return new Long(-1, -1);
  }
  function readByteArrayImpl(_this__u8e3s4, size) {
    var arraySize = size;
    if (size === -1) {
      var fetchSize = new Long(2147483647, 0);
      while (compare(_this__u8e3s4.x1a().e1(), new Long(2147483647, 0)) < 0 && _this__u8e3s4.a1b(fetchSize)) {
        // Inline function 'kotlin.Long.times' call
        var this_0 = fetchSize;
        fetchSize = multiply(this_0, fromInt(2));
      }
      // Inline function 'kotlin.check' call
      if (!(compare(_this__u8e3s4.x1a().e1(), new Long(2147483647, 0)) < 0)) {
        var message = "Can't create an array of size " + _this__u8e3s4.x1a().e1().toString();
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
      arraySize = convertToInt(_this__u8e3s4.x1a().e1());
    } else {
      _this__u8e3s4.z1a(fromInt(size));
    }
    var array = new Int8Array(arraySize);
    readTo(_this__u8e3s4.x1a(), array);
    return array;
  }
  function readTo(_this__u8e3s4, sink, startIndex, endIndex) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? sink.length : endIndex;
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var offset = startIndex;
    while (offset < endIndex) {
      var bytesRead = _this__u8e3s4.w1b(sink, offset, endIndex);
      if (bytesRead === -1) {
        throw EOFException$EOFException_init_$Create$_0('Source exhausted before reading ' + (endIndex - startIndex | 0) + ' bytes. ' + ('Only ' + bytesRead + ' bytes were read.'));
      }
      offset = offset + bytesRead | 0;
    }
  }
  function readString(_this__u8e3s4, byteCount) {
    _this__u8e3s4.z1a(byteCount);
    return commonReadUtf8(_this__u8e3s4.x1a(), byteCount);
  }
  function readString_0(_this__u8e3s4) {
    return commonReadUtf8(_this__u8e3s4, _this__u8e3s4.e1());
  }
  function readString_1(_this__u8e3s4) {
    _this__u8e3s4.a1b(new Long(-1, 2147483647));
    return commonReadUtf8(_this__u8e3s4.x1a(), _this__u8e3s4.x1a().e1());
  }
  function writeString(_this__u8e3s4, string, startIndex, endIndex) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? string.length : endIndex;
    // Inline function 'kotlinx.io.checkBounds' call
    var size = string.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    // Inline function 'kotlinx.io.writeToInternalBuffer' call
    // Inline function 'kotlinx.io.commonWriteUtf8' call
    var this_0 = _this__u8e3s4.x1a();
    var i = startIndex;
    while (i < endIndex) {
      var p0 = i;
      // Inline function 'kotlin.code' call
      var this_1 = charCodeAt(string, p0);
      var c = Char$toInt_impl_972ymf(this_1);
      if (c < 128) {
        $l$block_0: {
          // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
          var tail = this_0.d1c(1);
          var ctx = get_SegmentWriteContextImpl();
          var segmentOffset = -i | 0;
          // Inline function 'kotlin.comparisons.minOf' call
          var b = i + tail.i1c() | 0;
          var runLimit = Math.min(endIndex, b);
          var _unary__edvuaz = i;
          i = _unary__edvuaz + 1 | 0;
          ctx.v1d(tail, segmentOffset + _unary__edvuaz | 0, toByte(c));
          $l$loop: while (i < runLimit) {
            var p0_0 = i;
            // Inline function 'kotlin.code' call
            var this_2 = charCodeAt(string, p0_0);
            c = Char$toInt_impl_972ymf(this_2);
            if (c >= 128)
              break $l$loop;
            var _unary__edvuaz_0 = i;
            i = _unary__edvuaz_0 + 1 | 0;
            ctx.v1d(tail, segmentOffset + _unary__edvuaz_0 | 0, toByte(c));
          }
          var bytesWritten = i + segmentOffset | 0;
          if (bytesWritten === 1) {
            tail.e1b_1 = tail.e1b_1 + bytesWritten | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_3 = this_0.w1a_1;
            this_0.w1a_1 = add(this_3, fromInt(bytesWritten));
            break $l$block_0;
          }
          // Inline function 'kotlin.check' call
          if (!(0 <= bytesWritten ? bytesWritten <= tail.i1c() : false)) {
            var message = 'Invalid number of bytes written: ' + bytesWritten + '. Should be in 0..' + tail.i1c();
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
          }
          if (!(bytesWritten === 0)) {
            tail.e1b_1 = tail.e1b_1 + bytesWritten | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_4 = this_0.w1a_1;
            this_0.w1a_1 = add(this_4, fromInt(bytesWritten));
            break $l$block_0;
          }
          if (isEmpty(tail)) {
            this_0.x1c();
          }
        }
      } else if (c < 2048) {
        $l$block_2: {
          // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
          var tail_0 = this_0.d1c(2);
          get_SegmentWriteContextImpl().u1d(tail_0, 0, toByte(c >> 6 | 192), toByte(c & 63 | 128));
          var bytesWritten_0 = 2;
          if (bytesWritten_0 === 2) {
            tail_0.e1b_1 = tail_0.e1b_1 + bytesWritten_0 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_5 = this_0.w1a_1;
            this_0.w1a_1 = add(this_5, fromInt(bytesWritten_0));
            break $l$block_2;
          }
          // Inline function 'kotlin.check' call
          if (!(0 <= bytesWritten_0 ? bytesWritten_0 <= tail_0.i1c() : false)) {
            var message_0 = 'Invalid number of bytes written: ' + bytesWritten_0 + '. Should be in 0..' + tail_0.i1c();
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
          }
          if (!(bytesWritten_0 === 0)) {
            tail_0.e1b_1 = tail_0.e1b_1 + bytesWritten_0 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_6 = this_0.w1a_1;
            this_0.w1a_1 = add(this_6, fromInt(bytesWritten_0));
            break $l$block_2;
          }
          if (isEmpty(tail_0)) {
            this_0.x1c();
          }
        }
        i = i + 1 | 0;
      } else if (c < 55296 || c > 57343) {
        $l$block_4: {
          // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
          var tail_1 = this_0.d1c(3);
          get_SegmentWriteContextImpl().t1d(tail_1, 0, toByte(c >> 12 | 224), toByte(c >> 6 & 63 | 128), toByte(c & 63 | 128));
          var bytesWritten_1 = 3;
          if (bytesWritten_1 === 3) {
            tail_1.e1b_1 = tail_1.e1b_1 + bytesWritten_1 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_7 = this_0.w1a_1;
            this_0.w1a_1 = add(this_7, fromInt(bytesWritten_1));
            break $l$block_4;
          }
          // Inline function 'kotlin.check' call
          if (!(0 <= bytesWritten_1 ? bytesWritten_1 <= tail_1.i1c() : false)) {
            var message_1 = 'Invalid number of bytes written: ' + bytesWritten_1 + '. Should be in 0..' + tail_1.i1c();
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_1));
          }
          if (!(bytesWritten_1 === 0)) {
            tail_1.e1b_1 = tail_1.e1b_1 + bytesWritten_1 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_8 = this_0.w1a_1;
            this_0.w1a_1 = add(this_8, fromInt(bytesWritten_1));
            break $l$block_4;
          }
          if (isEmpty(tail_1)) {
            this_0.x1c();
          }
        }
        i = i + 1 | 0;
      } else {
        var tmp;
        if ((i + 1 | 0) < endIndex) {
          var p0_1 = i + 1 | 0;
          // Inline function 'kotlin.code' call
          var this_9 = charCodeAt(string, p0_1);
          tmp = Char$toInt_impl_972ymf(this_9);
        } else {
          tmp = 0;
        }
        var low = tmp;
        if (c > 56319 || !(56320 <= low ? low <= 57343 : false)) {
          // Inline function 'kotlin.code' call
          var this_10 = Char$__init__impl__fq95zl(63);
          var tmp$ret$29 = Char$toInt_impl_972ymf(this_10);
          this_0.r1c(toByte(tmp$ret$29));
          i = i + 1 | 0;
        } else {
          var codePoint = 65536 + ((c & 1023) << 10 | low & 1023) | 0;
          $l$block_6: {
            // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
            var tail_2 = this_0.d1c(4);
            get_SegmentWriteContextImpl().s1d(tail_2, 0, toByte(codePoint >> 18 | 240), toByte(codePoint >> 12 & 63 | 128), toByte(codePoint >> 6 & 63 | 128), toByte(codePoint & 63 | 128));
            var bytesWritten_2 = 4;
            if (bytesWritten_2 === 4) {
              tail_2.e1b_1 = tail_2.e1b_1 + bytesWritten_2 | 0;
              // Inline function 'kotlin.Long.plus' call
              var this_11 = this_0.w1a_1;
              this_0.w1a_1 = add(this_11, fromInt(bytesWritten_2));
              break $l$block_6;
            }
            // Inline function 'kotlin.check' call
            if (!(0 <= bytesWritten_2 ? bytesWritten_2 <= tail_2.i1c() : false)) {
              var message_2 = 'Invalid number of bytes written: ' + bytesWritten_2 + '. Should be in 0..' + tail_2.i1c();
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_2));
            }
            if (!(bytesWritten_2 === 0)) {
              tail_2.e1b_1 = tail_2.e1b_1 + bytesWritten_2 | 0;
              // Inline function 'kotlin.Long.plus' call
              var this_12 = this_0.w1a_1;
              this_0.w1a_1 = add(this_12, fromInt(bytesWritten_2));
              break $l$block_6;
            }
            if (isEmpty(tail_2)) {
              this_0.x1c();
            }
          }
          i = i + 2 | 0;
        }
      }
    }
    _this__u8e3s4.n1b();
  }
  function commonReadUtf8(_this__u8e3s4, byteCount) {
    if (equalsLong(byteCount, new Long(0, 0)))
      return '';
    // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.forEachSegment' call
    var curr = _this__u8e3s4.u1a_1;
    while (!(curr == null)) {
      get_SegmentReadContextImpl();
      if (compare(fromInt(curr.e1()), byteCount) >= 0) {
        var result = '';
        // Inline function 'kotlinx.io.unsafe.withData' call
        var tmp0 = curr.n1d(true);
        var tmp2 = curr.d1b_1;
        var tmp0_0 = curr.e1b_1;
        // Inline function 'kotlin.math.min' call
        var b = tmp2 + convertToInt(byteCount) | 0;
        var tmp$ret$4 = Math.min(tmp0_0, b);
        result = commonToUtf8String(tmp0, tmp2, tmp$ret$4);
        _this__u8e3s4.v1b(byteCount);
        return result;
      }
      return commonToUtf8String(readByteArray_0(_this__u8e3s4, convertToInt(byteCount)));
    }
    // Inline function 'kotlin.error' call
    var message = 'Unreacheable';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function commonToUtf8String(_this__u8e3s4, beginIndex, endIndex) {
    beginIndex = beginIndex === VOID ? 0 : beginIndex;
    endIndex = endIndex === VOID ? _this__u8e3s4.length : endIndex;
    if (beginIndex < 0 || endIndex > _this__u8e3s4.length || beginIndex > endIndex) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('size=' + _this__u8e3s4.length + ' beginIndex=' + beginIndex + ' endIndex=' + endIndex);
    }
    var chars = charArray(endIndex - beginIndex | 0);
    var length = 0;
    // Inline function 'kotlinx.io.internal.processUtf16Chars' call
    var index = beginIndex;
    while (index < endIndex) {
      var b0 = _this__u8e3s4[index];
      if (b0 >= 0) {
        var c = numberToChar(b0);
        var _unary__edvuaz = length;
        length = _unary__edvuaz + 1 | 0;
        chars[_unary__edvuaz] = c;
        index = index + 1 | 0;
        while (index < endIndex && _this__u8e3s4[index] >= 0) {
          var _unary__edvuaz_0 = index;
          index = _unary__edvuaz_0 + 1 | 0;
          var c_0 = numberToChar(_this__u8e3s4[_unary__edvuaz_0]);
          var _unary__edvuaz_1 = length;
          length = _unary__edvuaz_1 + 1 | 0;
          chars[_unary__edvuaz_1] = c_0;
        }
      } else {
        // Inline function 'kotlinx.io.shr' call
        if (b0 >> 5 === -2) {
          var tmp = index;
          var tmp2 = index;
          var tmp$ret$4;
          $l$block_0: {
            // Inline function 'kotlinx.io.internal.process2Utf8Bytes' call
            if (endIndex <= (tmp2 + 1 | 0)) {
              var c_1 = numberToChar(65533);
              var _unary__edvuaz_2 = length;
              length = _unary__edvuaz_2 + 1 | 0;
              chars[_unary__edvuaz_2] = c_1;
              tmp$ret$4 = 1;
              break $l$block_0;
            }
            var b0_0 = _this__u8e3s4[tmp2];
            var b1 = _this__u8e3s4[tmp2 + 1 | 0];
            // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
            // Inline function 'kotlinx.io.and' call
            if (!((b1 & 192) === 128)) {
              var c_2 = numberToChar(65533);
              var _unary__edvuaz_3 = length;
              length = _unary__edvuaz_3 + 1 | 0;
              chars[_unary__edvuaz_3] = c_2;
              tmp$ret$4 = 1;
              break $l$block_0;
            }
            var codePoint = 3968 ^ b1 ^ b0_0 << 6;
            if (codePoint < 128) {
              var c_3 = numberToChar(65533);
              var _unary__edvuaz_4 = length;
              length = _unary__edvuaz_4 + 1 | 0;
              chars[_unary__edvuaz_4] = c_3;
            } else {
              var c_4 = numberToChar(codePoint);
              var _unary__edvuaz_5 = length;
              length = _unary__edvuaz_5 + 1 | 0;
              chars[_unary__edvuaz_5] = c_4;
            }
            tmp$ret$4 = 2;
          }
          index = tmp + tmp$ret$4 | 0;
        } else {
          // Inline function 'kotlinx.io.shr' call
          if (b0 >> 4 === -2) {
            var tmp_0 = index;
            var tmp2_0 = index;
            var tmp$ret$16;
            $l$block_4: {
              // Inline function 'kotlinx.io.internal.process3Utf8Bytes' call
              if (endIndex <= (tmp2_0 + 2 | 0)) {
                var c_5 = numberToChar(65533);
                var _unary__edvuaz_6 = length;
                length = _unary__edvuaz_6 + 1 | 0;
                chars[_unary__edvuaz_6] = c_5;
                var tmp_1;
                if (endIndex <= (tmp2_0 + 1 | 0)) {
                  tmp_1 = true;
                } else {
                  // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                  // Inline function 'kotlinx.io.and' call
                  tmp_1 = !((_this__u8e3s4[tmp2_0 + 1 | 0] & 192) === 128);
                }
                if (tmp_1) {
                  tmp$ret$16 = 1;
                  break $l$block_4;
                } else {
                  tmp$ret$16 = 2;
                  break $l$block_4;
                }
              }
              var b0_1 = _this__u8e3s4[tmp2_0];
              var b1_0 = _this__u8e3s4[tmp2_0 + 1 | 0];
              // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
              // Inline function 'kotlinx.io.and' call
              if (!((b1_0 & 192) === 128)) {
                var c_6 = numberToChar(65533);
                var _unary__edvuaz_7 = length;
                length = _unary__edvuaz_7 + 1 | 0;
                chars[_unary__edvuaz_7] = c_6;
                tmp$ret$16 = 1;
                break $l$block_4;
              }
              var b2 = _this__u8e3s4[tmp2_0 + 2 | 0];
              // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
              // Inline function 'kotlinx.io.and' call
              if (!((b2 & 192) === 128)) {
                var c_7 = numberToChar(65533);
                var _unary__edvuaz_8 = length;
                length = _unary__edvuaz_8 + 1 | 0;
                chars[_unary__edvuaz_8] = c_7;
                tmp$ret$16 = 2;
                break $l$block_4;
              }
              var codePoint_0 = -123008 ^ b2 ^ b1_0 << 6 ^ b0_1 << 12;
              if (codePoint_0 < 2048) {
                var c_8 = numberToChar(65533);
                var _unary__edvuaz_9 = length;
                length = _unary__edvuaz_9 + 1 | 0;
                chars[_unary__edvuaz_9] = c_8;
              } else if (55296 <= codePoint_0 ? codePoint_0 <= 57343 : false) {
                var c_9 = numberToChar(65533);
                var _unary__edvuaz_10 = length;
                length = _unary__edvuaz_10 + 1 | 0;
                chars[_unary__edvuaz_10] = c_9;
              } else {
                var c_10 = numberToChar(codePoint_0);
                var _unary__edvuaz_11 = length;
                length = _unary__edvuaz_11 + 1 | 0;
                chars[_unary__edvuaz_11] = c_10;
              }
              tmp$ret$16 = 3;
            }
            index = tmp_0 + tmp$ret$16 | 0;
          } else {
            // Inline function 'kotlinx.io.shr' call
            if (b0 >> 3 === -2) {
              var tmp_2 = index;
              var tmp2_1 = index;
              var tmp$ret$36;
              $l$block_10: {
                // Inline function 'kotlinx.io.internal.process4Utf8Bytes' call
                if (endIndex <= (tmp2_1 + 3 | 0)) {
                  if (!(65533 === 65533)) {
                    var c_11 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_12 = length;
                    length = _unary__edvuaz_12 + 1 | 0;
                    chars[_unary__edvuaz_12] = c_11;
                    var c_12 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_13 = length;
                    length = _unary__edvuaz_13 + 1 | 0;
                    chars[_unary__edvuaz_13] = c_12;
                  } else {
                    var c_13 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_14 = length;
                    length = _unary__edvuaz_14 + 1 | 0;
                    chars[_unary__edvuaz_14] = c_13;
                  }
                  var tmp_3;
                  if (endIndex <= (tmp2_1 + 1 | 0)) {
                    tmp_3 = true;
                  } else {
                    // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                    // Inline function 'kotlinx.io.and' call
                    tmp_3 = !((_this__u8e3s4[tmp2_1 + 1 | 0] & 192) === 128);
                  }
                  if (tmp_3) {
                    tmp$ret$36 = 1;
                    break $l$block_10;
                  } else {
                    var tmp_4;
                    if (endIndex <= (tmp2_1 + 2 | 0)) {
                      tmp_4 = true;
                    } else {
                      // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                      // Inline function 'kotlinx.io.and' call
                      tmp_4 = !((_this__u8e3s4[tmp2_1 + 2 | 0] & 192) === 128);
                    }
                    if (tmp_4) {
                      tmp$ret$36 = 2;
                      break $l$block_10;
                    } else {
                      tmp$ret$36 = 3;
                      break $l$block_10;
                    }
                  }
                }
                var b0_2 = _this__u8e3s4[tmp2_1];
                var b1_1 = _this__u8e3s4[tmp2_1 + 1 | 0];
                // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                // Inline function 'kotlinx.io.and' call
                if (!((b1_1 & 192) === 128)) {
                  if (!(65533 === 65533)) {
                    var c_14 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_15 = length;
                    length = _unary__edvuaz_15 + 1 | 0;
                    chars[_unary__edvuaz_15] = c_14;
                    var c_15 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_16 = length;
                    length = _unary__edvuaz_16 + 1 | 0;
                    chars[_unary__edvuaz_16] = c_15;
                  } else {
                    var c_16 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_17 = length;
                    length = _unary__edvuaz_17 + 1 | 0;
                    chars[_unary__edvuaz_17] = c_16;
                  }
                  tmp$ret$36 = 1;
                  break $l$block_10;
                }
                var b2_0 = _this__u8e3s4[tmp2_1 + 2 | 0];
                // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                // Inline function 'kotlinx.io.and' call
                if (!((b2_0 & 192) === 128)) {
                  if (!(65533 === 65533)) {
                    var c_17 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_18 = length;
                    length = _unary__edvuaz_18 + 1 | 0;
                    chars[_unary__edvuaz_18] = c_17;
                    var c_18 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_19 = length;
                    length = _unary__edvuaz_19 + 1 | 0;
                    chars[_unary__edvuaz_19] = c_18;
                  } else {
                    var c_19 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_20 = length;
                    length = _unary__edvuaz_20 + 1 | 0;
                    chars[_unary__edvuaz_20] = c_19;
                  }
                  tmp$ret$36 = 2;
                  break $l$block_10;
                }
                var b3 = _this__u8e3s4[tmp2_1 + 3 | 0];
                // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                // Inline function 'kotlinx.io.and' call
                if (!((b3 & 192) === 128)) {
                  if (!(65533 === 65533)) {
                    var c_20 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_21 = length;
                    length = _unary__edvuaz_21 + 1 | 0;
                    chars[_unary__edvuaz_21] = c_20;
                    var c_21 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_22 = length;
                    length = _unary__edvuaz_22 + 1 | 0;
                    chars[_unary__edvuaz_22] = c_21;
                  } else {
                    var c_22 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_23 = length;
                    length = _unary__edvuaz_23 + 1 | 0;
                    chars[_unary__edvuaz_23] = c_22;
                  }
                  tmp$ret$36 = 3;
                  break $l$block_10;
                }
                var codePoint_1 = 3678080 ^ b3 ^ b2_0 << 6 ^ b1_1 << 12 ^ b0_2 << 18;
                if (codePoint_1 > 1114111) {
                  if (!(65533 === 65533)) {
                    var c_23 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_24 = length;
                    length = _unary__edvuaz_24 + 1 | 0;
                    chars[_unary__edvuaz_24] = c_23;
                    var c_24 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_25 = length;
                    length = _unary__edvuaz_25 + 1 | 0;
                    chars[_unary__edvuaz_25] = c_24;
                  } else {
                    var c_25 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_26 = length;
                    length = _unary__edvuaz_26 + 1 | 0;
                    chars[_unary__edvuaz_26] = c_25;
                  }
                } else if (55296 <= codePoint_1 ? codePoint_1 <= 57343 : false) {
                  if (!(65533 === 65533)) {
                    var c_26 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_27 = length;
                    length = _unary__edvuaz_27 + 1 | 0;
                    chars[_unary__edvuaz_27] = c_26;
                    var c_27 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_28 = length;
                    length = _unary__edvuaz_28 + 1 | 0;
                    chars[_unary__edvuaz_28] = c_27;
                  } else {
                    var c_28 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_29 = length;
                    length = _unary__edvuaz_29 + 1 | 0;
                    chars[_unary__edvuaz_29] = c_28;
                  }
                } else if (codePoint_1 < 65536) {
                  if (!(65533 === 65533)) {
                    var c_29 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_30 = length;
                    length = _unary__edvuaz_30 + 1 | 0;
                    chars[_unary__edvuaz_30] = c_29;
                    var c_30 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_31 = length;
                    length = _unary__edvuaz_31 + 1 | 0;
                    chars[_unary__edvuaz_31] = c_30;
                  } else {
                    var c_31 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_32 = length;
                    length = _unary__edvuaz_32 + 1 | 0;
                    chars[_unary__edvuaz_32] = c_31;
                  }
                } else {
                  if (!(codePoint_1 === 65533)) {
                    var c_32 = numberToChar((codePoint_1 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_33 = length;
                    length = _unary__edvuaz_33 + 1 | 0;
                    chars[_unary__edvuaz_33] = c_32;
                    var c_33 = numberToChar((codePoint_1 & 1023) + 56320 | 0);
                    var _unary__edvuaz_34 = length;
                    length = _unary__edvuaz_34 + 1 | 0;
                    chars[_unary__edvuaz_34] = c_33;
                  } else {
                    var c_34 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_35 = length;
                    length = _unary__edvuaz_35 + 1 | 0;
                    chars[_unary__edvuaz_35] = c_34;
                  }
                }
                tmp$ret$36 = 4;
              }
              index = tmp_2 + tmp$ret$36 | 0;
            } else {
              var c_35 = Char$__init__impl__fq95zl(65533);
              var _unary__edvuaz_36 = length;
              length = _unary__edvuaz_36 + 1 | 0;
              chars[_unary__edvuaz_36] = c_35;
              index = index + 1 | 0;
            }
          }
        }
      }
    }
    return concatToString(chars, 0, length);
  }
  function get_SegmentReadContextImpl() {
    _init_properties_UnsafeBufferOperations_kt__xw75gy();
    return SegmentReadContextImpl;
  }
  var SegmentReadContextImpl;
  function get_SegmentWriteContextImpl() {
    _init_properties_UnsafeBufferOperations_kt__xw75gy();
    return SegmentWriteContextImpl;
  }
  var SegmentWriteContextImpl;
  var BufferIterationContextImpl;
  var UnsafeBufferOperations$instance;
  function UnsafeBufferOperations() {
  }
  function SegmentReadContextImpl$1() {
  }
  protoOf(SegmentReadContextImpl$1).v1c = function (segment, offset) {
    return segment.u1b(offset);
  };
  function SegmentWriteContextImpl$1() {
  }
  protoOf(SegmentWriteContextImpl$1).v1d = function (segment, offset, value) {
    segment.o1d(offset, value);
  };
  protoOf(SegmentWriteContextImpl$1).u1d = function (segment, offset, b0, b1) {
    segment.p1d(offset, b0, b1);
  };
  protoOf(SegmentWriteContextImpl$1).t1d = function (segment, offset, b0, b1, b2) {
    segment.q1d(offset, b0, b1, b2);
  };
  protoOf(SegmentWriteContextImpl$1).s1d = function (segment, offset, b0, b1, b2, b3) {
    segment.r1d(offset, b0, b1, b2, b3);
  };
  function BufferIterationContextImpl$1() {
  }
  protoOf(BufferIterationContextImpl$1).v1c = function (segment, offset) {
    return get_SegmentReadContextImpl().v1c(segment, offset);
  };
  var properties_initialized_UnsafeBufferOperations_kt_2xfgoc;
  function _init_properties_UnsafeBufferOperations_kt__xw75gy() {
    var state = properties_initialized_UnsafeBufferOperations_kt_2xfgoc;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 0;
    try {
      SegmentReadContextImpl = new SegmentReadContextImpl$1();
      SegmentWriteContextImpl = new SegmentWriteContextImpl$1();
      BufferIterationContextImpl = new BufferIterationContextImpl$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 2;
      staticInitializationFailure(reason);
    }
  }
  function IOException$IOException_init_$Init$($this) {
    Exception$Exception_init_$Init$($this);
    IOException.call($this);
    return $this;
  }
  function IOException$IOException_init_$Create$() {
    var tmp = IOException$IOException_init_$Init$(objectCreate(protoOf(IOException)));
    captureStack(tmp, IOException$IOException_init_$Create$);
    return tmp;
  }
  function IOException$IOException_init_$Init$_0(message, $this) {
    Exception$Exception_init_$Init$_0(message, $this);
    IOException.call($this);
    return $this;
  }
  function IOException$IOException_init_$Create$_0(message) {
    var tmp = IOException$IOException_init_$Init$_0(message, objectCreate(protoOf(IOException)));
    captureStack(tmp, IOException$IOException_init_$Create$_0);
    return tmp;
  }
  function IOException$IOException_init_$Init$_1(message, cause, $this) {
    Exception$Exception_init_$Init$_1(message, cause, $this);
    IOException.call($this);
    return $this;
  }
  function IOException$IOException_init_$Create$_1(message, cause) {
    var tmp = IOException$IOException_init_$Init$_1(message, cause, objectCreate(protoOf(IOException)));
    captureStack(tmp, IOException$IOException_init_$Create$_1);
    return tmp;
  }
  function IOException() {
    captureStack(this, IOException);
  }
  function EOFException$EOFException_init_$Init$($this) {
    IOException$IOException_init_$Init$($this);
    EOFException.call($this);
    return $this;
  }
  function EOFException$EOFException_init_$Create$() {
    var tmp = EOFException$EOFException_init_$Init$(objectCreate(protoOf(EOFException)));
    captureStack(tmp, EOFException$EOFException_init_$Create$);
    return tmp;
  }
  function EOFException$EOFException_init_$Init$_0(message, $this) {
    IOException$IOException_init_$Init$_0(message, $this);
    EOFException.call($this);
    return $this;
  }
  function EOFException$EOFException_init_$Create$_0(message) {
    var tmp = EOFException$EOFException_init_$Init$_0(message, objectCreate(protoOf(EOFException)));
    captureStack(tmp, EOFException$EOFException_init_$Create$_0);
    return tmp;
  }
  function EOFException() {
    captureStack(this, EOFException);
  }
  var SegmentPool$instance;
  function SegmentPool() {
    this.e1c_1 = 0;
    this.f1c_1 = 0;
  }
  protoOf(SegmentPool).g1c = function () {
    return Segment$Companion$instance.j1d();
  };
  protoOf(SegmentPool).w1c = function (segment) {
  };
  protoOf(SegmentPool).l1d = function () {
    return AlwaysSharedCopyTracker$getInstance();
  };
  //region block: post-declaration
  protoOf(Buffer).k1c = write$default;
  //endregion
  //region block: init
  properties_initialized__Util_kt_67kc5b = 1;
  Segment$Companion$instance = new Segment$Companion();
  UnsafeBufferOperations$instance = new UnsafeBufferOperations();
  properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 1;
  SegmentPool$instance = new SegmentPool();
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = EOFException$EOFException_init_$Create$_0;
  _.$_$.b = IOException$IOException_init_$Init$_0;
  _.$_$.c = IOException$IOException_init_$Create$_0;
  _.$_$.d = IOException$IOException_init_$Init$_1;
  _.$_$.e = IOException$IOException_init_$Create$_1;
  _.$_$.f = Buffer;
  _.$_$.g = IOException;
  _.$_$.h = Source;
  _.$_$.i = indexOf_1;
  _.$_$.j = readByteArray_0;
  _.$_$.k = readByteArray;
  _.$_$.l = readByteString;
  _.$_$.m = readString_1;
  _.$_$.n = readString;
  _.$_$.o = readString_0;
  _.$_$.p = writeString;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-io-kotlinx-io-core.js.map
