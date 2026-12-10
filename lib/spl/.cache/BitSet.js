/*  Requires: ByteArray  */

_declareType_6(
  "BitSet",
  false,
  "BitSet",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Equal",
    "@Do",
    "@Collection",
    "@Add",
    "@Remove",
  ],
  ["bytes", "capacity", "tally"],
  "ByteArray",
);
_declareMethodList_3(["BitSet"], "BitSet", [[
  ["addInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmFzc2VydCB7CgkJCWFuSW50ZWdlci5pc0ludGVnZXJWYWx1ZWROdW1iZXIgJiB7CgkJCQlzZWxmLmluY2x1ZGVzKGFuSW50ZWdlcikubm90CgkJCX0KCQl9OwoJCXNlbGYuc2V0Qml0QXQoYW5JbnRlZ2VyKTsKCQlhbkludGVnZXIKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    _assert_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isIntegerValuedNumber_1(_anInteger),
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_includes_2(_self, _anInteger));
          }, []),
        );
      }, []),
    );
    _setBitAt_2(_self, _anInteger);
    return _anInteger;
  }, ["self", "anInteger"]),
], [
  ["bitAt", "at"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYnl0ZUluZGV4ID0gYW5JbnRlZ2VyLmJpdFNoaWZ0KC0zTCkgKyAxTDsKCQlsZXQgYml0SW5kZXggPSAwTCAtIGFuSW50ZWdlci5iaXRBbmQoN0wpOwoJCXNlbGYuYnl0ZXNbYnl0ZUluZGV4XS5iaXRTaGlmdChiaXRJbmRleCkuYml0QW5kKDFMKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _byteIndex = _plusSign_2(_bitShift_2(_anInteger, -3n), 1n);
    let _bitIndex = _hyphenMinus_2(0n, _bitAnd_2(_anInteger, 7n));
    return _bitAnd_2(
      _bitShift_2(_at_2(_bytes_1(_self), _byteIndex), _bitIndex),
      1n,
    );
  }, ["self", "anInteger"]),
], [
  ["bitCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IDBMOwoJCXNlbGYuYml0c0RvIHsgOmVhY2ggfAoJCQlhbnN3ZXIgOj0gYW5zd2VyICsgZWFjaAoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = 0n;
    _bitsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _answer = _plusSign_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["bitNot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iaXRzV2l0aEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQlzZWxmW2luZGV4XSA6PSAxTCAtIGVhY2gKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _bitsWithIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _putInPlace_3(_self, _index, _hyphenMinus_2(1n, _each));
      }, ["each", "index"]),
    );
  }, ["self"]),
], [
  ["bitPutInPlace", "putInPlace"],
  ["self", "anInteger", "aBit"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphQml0IHwKCQlhQml0LmNhc2VPZigKCQkJWwoJCQkJMEwgLT4geyBzZWxmLmNsZWFyQml0QXQoYW5JbnRlZ2VyKSB9LAoJCQkJMUwgLT4geyBzZWxmLnNldEJpdEF0KGFuSW50ZWdlcikgfQoJCQldCgkJKTsKCQlhQml0Cgl9",
  sl.annotateFunction(function (_self, _anInteger, _aBit) {
    /* Statements */
    _caseOf_2(_aBit, [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _clearBitAt_2(_self, _anInteger);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _setBitAt_2(_self, _anInteger);
        }, []),
      ),
    ]);
    return _aBit;
  }, ["self", "anInteger", "aBit"]),
], [
  ["bitString", "bitSetToString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFzY2lpID0gQnl0ZUFycmF5KHNlbGYuY2FwYWNpdHksIDBMKTsKCQlzZWxmLmJpdHNXaXRoSW5kZXhEbyB7IDplYWNoIDppbmRleCB8CgkJCWFzY2lpW2luZGV4ICsgMUxdIDo9IDQ4TCArIGVhY2gKCQl9OwoJCWFzY2lpLmFzY2lpU3RyaW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _ascii = _ByteArray_2(_capacity_1(_self), 0n);
    _bitsWithIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _putInPlace_3(
          _ascii,
          _plusSign_2(_index, 1n),
          _plusSign_2(48n, _each),
        );
      }, ["each", "index"]),
    );
    return _asciiString_1(_ascii);
  }, ["self"]),
], [
  ["bitVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pdGVtcyhiaXRzRG8vMikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _items_2(_self, _bitsDo_2);
  }, ["self"]),
], [
  ["bitsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaW5kaWNlcy5kbyB7IDppbmRleCB8CgkJCWFGdW5jdGlvbihzZWxmLmJpdEF0KGluZGV4KSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(
      _indices_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aFunction_1(_bitAt_2(_self, _index));
      }, ["index"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["bitsWithIndexDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuaW5kaWNlcy5kbyB7IDppbmRleCB8CgkJCWFGdW5jdGlvbihzZWxmLmJpdEF0KGluZGV4KSwgaW5kZXgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _do_2(
      _indices_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aFunction_2(_bitAt_2(_self, _index), _index);
      }, ["index"]),
    );
  }, ["self", "aFunction/2"]),
], [
  ["boxNotation"],
  ["self", "zeroOne"],
  "eyA6c2VsZiA6emVyb09uZSB8CgkJbGV0IFt6ZXJvQ29kZSwgb25lQ29kZV0gPSB6ZXJvT25lLmNvbGxlY3QoY29kZVBvaW50LzEpOwoJCWxldCB1bmljb2RlID0gTGlzdChzZWxmLmNhcGFjaXR5LCB6ZXJvQ29kZSk7CgkJc2VsZi5iaXRzV2l0aEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQkoZWFjaCA9IDFMKS5pZlRydWUgewoJCQkJdW5pY29kZVtpbmRleCArIDFMXSA6PSBvbmVDb2RlCgkJCX0KCQl9OwoJCXVuaWNvZGUudXRmMTZTdHJpbmcKCX0=",
  sl.annotateFunction(function (_self, _zeroOne) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_collect_2(_zeroOne, _codePoint_1), 2n);
    let _zeroCode = _at_2(__SplVar1, 1n);
    let _oneCode = _at_2(__SplVar1, 2n);
    let _unicode = _List_2(_capacity_1(_self), _zeroCode);
    _bitsWithIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_each, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(_unicode, _plusSign_2(_index, 1n), _oneCode);
          }, []),
        );
      }, ["each", "index"]),
    );
    return _utf16String_1(_unicode);
  }, ["self", "zeroOne"]),
], [
  ["boxNotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ib3hOb3RhdGlvbihbJ+KXuycgJ+KXvCddKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boxNotation_2(_self, ["◻", "◼"]);
  }, ["self"]),
], [
  ["clearBitAt"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYnl0ZUluZGV4ID0gYW5JbnRlZ2VyLmJpdFNoaWZ0KC0zTCkgKyAxTDsKCQlsZXQgdmFsdWUgPSBzZWxmLmJ5dGVzW2J5dGVJbmRleF07CgkJbGV0IG1hc2sgPSAxTC5iaXRTaGlmdChhbkludGVnZXIuYml0QW5kKDdMKSk7CgkJbGV0IG5ld1ZhbHVlID0gdmFsdWUuYml0T3IobWFzaykgLSBtYXNrOwoJCShuZXdWYWx1ZSA9IHZhbHVlKS5pZiB7CgkJCWZhbHNlCgkJfSB7CgkJCXNlbGYuYnl0ZXNbYnl0ZUluZGV4XSA6PSBuZXdWYWx1ZTsKCQkJc2VsZi50YWxseSA6PSBzZWxmLnRhbGx5IC0gMUw7CgkJCXRydWUKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _byteIndex = _plusSign_2(_bitShift_2(_anInteger, -3n), 1n);
    let _value = _at_2(_bytes_1(_self), _byteIndex);
    let _mask = _bitShift_2(1n, _bitAnd_2(_anInteger, 7n));
    let _newValue = _hyphenMinus_2(_bitOr_2(_value, _mask), _mask);
    return _if_3(
      _equalsSign_2(_newValue, _value),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_bytes_1(_self), _byteIndex, _newValue);
        _tallyMutateInPlace_2(_self, _hyphenMinus_2(_tally_1(_self), 1n));
        return true;
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["complement"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYuY29weTsKCQlhbnN3ZXIuYml0Tm90OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _copy_1(_self);
    _bitNot_1(_answer);
    return _answer;
  }, ["self"]),
], [
  ["includeInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnNldEJpdEF0KGFuSW50ZWdlcik7CgkJYW5JbnRlZ2VyCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    _setBitAt_2(_self, _anInteger);
    return _anInteger;
  }, ["self", "anInteger"]),
], [
  ["includes"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmluY2x1ZGVzSW5kZXgoYW5JbnRlZ2VyKS5pZiB7CgkJCXNlbGYuYml0QXQoYW5JbnRlZ2VyKSA9IDFMCgkJfSB7CgkJCWZhbHNlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _includesIndex_2(_self, _anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_bitAt_2(_self, _anInteger), 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["includesIndex"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIuaXNJbnRlZ2VyVmFsdWVkTnVtYmVyICYgewoJCQkwTCA8PSBhbkludGVnZXIgJiB7CgkJCQlhbkludGVnZXIgPCBzZWxmLmNhcGFjaXR5CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _ampersand_2(
      _isIntegerValuedNumber_1(_anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSignEqualsSign_2(0n, _anInteger),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_anInteger, _capacity_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJMEwudG8oc2VsZi5jYXBhY2l0eSAtIDFMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _to_2(0n, _hyphenMinus_2(_capacity_1(_self), 1n));
  }, ["self"]),
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50YWxseSA9IDBMCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_tally_1(_self), 0n);
  }, ["self"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzQml0U2V0ICYgewoJCQlhbk9iamVjdC5zaXplID0gc2VsZi50YWxseSAmIHsKCQkJCWFuT2JqZWN0LmJ5dGVzID0gc2VsZi5ieXRlcwoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _isBitSet_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_anObject), _tally_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_bytes_1(_anObject), _bytes_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["occurrencesOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5jbHVkZXMoYW5PYmplY3QpLmJvb2xlCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _boole_1(_includes_2(_self, _anObject));
  }, ["self", "anObject"]),
], [
  ["positionVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pdGVtcyhwb3NpdGlvbnNEby8yKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _items_2(_self, _positionsDo_2);
  }, ["self"]),
], [
  ["positionsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCByZW1haW5pbmdCaXRzID0gc2VsZi50YWxseTsKCQlsZXQgbG93Qml0cyA9IHN5c3RlbS5sb3dCaXRQZXJCeXRlVGFibGU7CgkJMUwudG9EbyhzZWxmLmJ5dGVzLnNpemUpIHsgOmluZGV4IHwKCQkJKDFMIDw9IHJlbWFpbmluZ0JpdHMpLmlmIHsKCQkJCWxldCBieXRlID0gc2VsZi5ieXRlc1tpbmRleF07CgkJCQkoYnl0ZSA9IDBMKS5pZkZhbHNlIHsKCQkJCQlsZXQgYnl0ZU9mZnNldCA9IGluZGV4LmJpdFNoaWZ0KDNMKSAtIDlMOwoJCQkJCXsKCQkJCQkJYUZ1bmN0aW9uKGxvd0JpdHNbYnl0ZV0gKyBieXRlT2Zmc2V0KTsKCQkJCQkJcmVtYWluaW5nQml0cyA6PSByZW1haW5pbmdCaXRzIC0gMUw7CgkJCQkJCWJ5dGUgOj0gYnl0ZS5iaXRBbmQoYnl0ZSAtIDFMKTsKCQkJCQkJYnl0ZSA9IDBMCgkJCQkJfS53aGlsZUZhbHNlCgkJCQl9CgkJCX0gewoJCQkJc2VsZgoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _remainingBits = _tally_1(_self);
    let _lowBits = _lowBitPerByteTable_1(_system);
    return _toDo_3(
      1n,
      _size_1(_bytes_1(_self)),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(1n, _remainingBits),
          sl.annotateFunction(function () {
            /* Statements */
            let _byte = _at_2(_bytes_1(_self), _index);
            return _ifFalse_2(
              _equalsSign_2(_byte, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                let _byteOffset = _hyphenMinus_2(_bitShift_2(_index, 3n), 9n);
                return _whileFalse_1(sl.annotateFunction(function () {
                  /* Statements */
                  _aFunction_1(
                    _plusSign_2(_at_2(_lowBits, _byte), _byteOffset),
                  );
                  _remainingBits = _hyphenMinus_2(_remainingBits, 1n);
                  _byte = _bitAnd_2(_byte, _hyphenMinus_2(_byte, 1n));
                  return _equalsSign_2(_byte, 0n);
                }, []));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
        );
      }, ["index"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ieXRlcyA6PSBzZWxmLmJ5dGVzLmNvcHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _bytesMutateInPlace_2(_self, _copy_1(_bytes_1(_self)));
  }, ["self"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHRhbGx5ID4gMEwpLmlmIHsKCQkJc2VsZi5ieXRlcy5hdEFsbFB1dCEoMEwpOwoJCQlzZWxmLnRhbGx5IDo9IDBMCgkJfTsKCQluaWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _if_2(
      _greaterThanSign_2(_tally, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _atAllPutInPlace_2(_bytes_1(_self), 0n);
        return _tallyMutateInPlace_2(_self, 0n);
      }, []),
    );
    return null;
  }, ["self"]),
], [
  ["removeIfAbsentInPlace"],
  ["self", "anInteger", "absentFunction/0"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphYnNlbnRGdW5jdGlvbi8wIHwKCQlzZWxmLmNsZWFyQml0QXQoYW5JbnRlZ2VyKS5pZiB7CgkJCWFuSW50ZWdlcgoJCX0gewoJCQlhYnNlbnRGdW5jdGlvbigpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger, _absentFunction_0) {
    sl.splArityCheck(
      _absentFunction_0,
      0,
      "Function definition: _self, _anInteger, _absentFunction_0",
    ); /* Statements */
    return _if_3(
      _clearBitAt_2(_self, _anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _anInteger;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _absentFunction_0();
      }, []),
    );
  }, ["self", "anInteger", "absentFunction/0"]),
], [
  ["setBitAt"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgaW5kZXggPSBhbkludGVnZXIuYml0U2hpZnQoLTNMKSArIDFMOwoJCWxldCB2YWx1ZSA9IHNlbGYuYnl0ZXNbaW5kZXhdOwoJCWxldCBuZXdWYWx1ZSA9IDFMLmJpdFNoaWZ0KGFuSW50ZWdlci5iaXRBbmQoN0wpKS5iaXRPcih2YWx1ZSk7CgkJKG5ld1ZhbHVlID0gdmFsdWUpLmlmIHsKCQkJZmFsc2UKCQl9IHsKCQkJc2VsZi5ieXRlc1tpbmRleF0gOj0gbmV3VmFsdWU7CgkJCXNlbGYudGFsbHkgOj0gc2VsZi50YWxseSArIDFMOwoJCQl0cnVlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _index = _plusSign_2(_bitShift_2(_anInteger, -3n), 1n);
    let _value = _at_2(_bytes_1(_self), _index);
    let _newValue = _bitOr_2(
      _bitShift_2(1n, _bitAnd_2(_anInteger, 7n)),
      _value,
    );
    return _if_3(
      _equalsSign_2(_newValue, _value),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_bytes_1(_self), _index, _newValue);
        _tallyMutateInPlace_2(_self, _plusSign_2(_tally_1(_self), 1n));
        return true;
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50YWxseQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _tally_1(_self);
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0JpdFNldCglLCAlKScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLnBvc2l0aW9uVmVjdG9yLmNvbmNpc2VQcmludFN0cmluZywKCQkJCXNlbGYuY2FwYWNpdHkKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("BitSet(%, %)", [
      _concisePrintString_1(_positionVector_1(_self)),
      _capacity_1(_self),
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "BitSet", [[
  ["BitSet"],
  ["capacity"],
  "eyA6Y2FwYWNpdHkgfAoJCWxldCBieXRlQ291bnQgPSBjYXBhY2l0eS5taW4oY2FwYWNpdHkgLy8gOEwgKyAxTCk7CgkJdW5jaGVja2VkQml0U2V0KAoJCQlCeXRlQXJyYXkoYnl0ZUNvdW50LCAwTCksCgkJCWNhcGFjaXR5LAoJCQkwTAoJCSkKCX0=",
  sl.annotateFunction(function (_capacity) {
    /* Statements */
    let _byteCount = _min_2(
      _capacity,
      _plusSign_2(_solidusSolidus_2(_capacity, 8n), 1n),
    );
    return _uncheckedBitSet_3(_ByteArray_2(_byteCount, 0n), _capacity, 0n);
  }, ["capacity"]),
]]);
_declareMethodList_3(["@Collection"], "BitSet", [[
  ["BitSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JpdFZlY3Rvci5pZiB7CgkJCWxldCBhbnN3ZXIgPSBCaXRTZXQoc2VsZi5zaXplKTsKCQkJc2VsZi53aXRoSW5kZXhEbyB7IDplYWNoIDppbmRleCB8CgkJCQllYWNoLmlzT25lLmlmVHJ1ZSB7CgkJCQkJYW5zd2VyLmFkZCEoaW5kZXggLSAxTCkKCQkJCX0KCQkJfTsKCQkJYW5zd2VyCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0JpdFNldDogbm90IGJpdCB2ZWN0b3InKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBitVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _BitSet_1(_size_1(_self));
        _withIndexDo_2(
          _self,
          sl.annotateFunction(function (_each, _index) {
            /* Statements */
            return _ifTrue_2(
              _isOne_1(_each),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_answer, _hyphenMinus_2(_index, 1n));
              }, []),
            );
          }, ["each", "index"]),
        );
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "BitSet: not bit vector");
      }, []),
    );
  }, ["self"]),
], [
  ["BitSet"],
  ["self", "capacity"],
  "eyA6c2VsZiA6Y2FwYWNpdHkgfAoJCWxldCBhbnN3ZXIgPSBCaXRTZXQoY2FwYWNpdHkpOwoJCWFuc3dlci5hZGRBbGwhKHNlbGYpOwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _capacity) {
    /* Statements */
    let _answer = _BitSet_1(_capacity);
    _addAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self", "capacity"]),
]]);
_declareMethodList_3(["String"], "BitSet", [[
  ["BitSet", "parseBitSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JpdFZlY3Rvci5pZiB7CgkJCUJpdFNldChzZWxmLmNvZGVQb2ludHMgLSA0OEwpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+cGFyc2VCaXRTZXQ6IG5vdCBiaXQgdmVjdG9yJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isBitVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _BitSet_1(_hyphenMinus_2(_codePoints_1(_self), 48n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>parseBitSet: not bit vector");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["ByteArray"], "BitSet", [[
  ["BitSet"],
  ["self", "capacity"],
  "eyA6c2VsZiA6Y2FwYWNpdHkgfAoJCShzZWxmLnNpemUgKiA4TCAhPSBjYXBhY2l0eSkuaWYgewoJCQlzZWxmLmVycm9yKCdCeXRlQXJyYXk+PkJpdFNldDogaW5jb3JyZWN0IGNhcGFjaXR5JykKCQl9IHsKCQkJdW5jaGVja2VkQml0U2V0KAoJCQkJc2VsZiwKCQkJCWNhcGFjaXR5LAoJCQkJc2VsZi5iaXRDb3VudAoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _capacity) {
    /* Statements */
    return _if_3(
      _exclamationMarkEqualsSign_2(_asterisk_2(_size_1(_self), 8n), _capacity),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "ByteArray>>BitSet: incorrect capacity");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedBitSet_3(_self, _capacity, _bitCount_1(_self));
      }, []),
    );
  }, ["self", "capacity"]),
], [
  ["BitSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJQml0U2V0KHNlbGYsIHNlbGYuc2l6ZSAqIDhMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _BitSet_2(_self, _asterisk_2(_size_1(_self), 8n));
  }, ["self"]),
]]);
