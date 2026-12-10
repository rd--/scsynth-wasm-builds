/*  Requires: List Float  */

_declareTrait_2("@Binary", "Binary");
_declareMethodList_3(["@Binary"], "Binary", [[
  ["bitAnd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BCaW5hcnk+PmJpdEFuZCcpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Binary>>bitAnd");
  }, ["self", "operand"]),
], [
  ["bitAt"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5iaXRTaGlmdCgxTCAtIG9wZXJhbmQpLmJpdEFuZCgxTCkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _bitAnd_2(_bitShift_2(_self, _hyphenMinus_2(1n, _operand)), 1n);
  }, ["self", "operand"]),
], [
  ["bitCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3IoJ0BCaW5hcnk+PmJpdENvdW50OiBjYW5ub3QgY291bnQgYml0cyBvZiBuZWdhdGl2ZSBpbnRlZ2VycycpCgkJfTsKCQlsZXQgbiA9IHNlbGY7CgkJbGV0IGJpdENvdW50ID0gMEw7CgkJbGV0IHRhYmxlID0gc3lzdGVtLmJpdENvdW50UGVyQnl0ZVRhYmxlOwoJCXsKCQkJbiA9IDBMCgkJfS53aGlsZUZhbHNlIHsKCQkJbGV0IGJ5dGUgPSBuLmJpdEFuZCgxNmJGRikgKyAxTDsKCQkJYml0Q291bnQgOj0gYml0Q291bnQgKyB0YWJsZVtieXRlXTsKCQkJbiA6PSBuLmJpdFNoaWZ0KC04TCkKCQl9OwoJCWJpdENvdW50Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifTrue_2(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "@Binary>>bitCount: cannot count bits of negative integers",
        );
      }, []),
    );
    let _n = _self;
    let _bitCount = 0n;
    let _table = _bitCountPerByteTable_1(_system);
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_n, 0n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _byte = _plusSign_2(_bitAnd_2(_n, 255n), 1n);
        _bitCount = _plusSign_2(_bitCount, _at_2(_table, _byte));
        return _n = _bitShift_2(_n, -8n);
      }, []),
    );
    return _bitCount;
  }, ["self"]),
], [
  ["bitCountOfByte"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmJpdENvdW50UGVyQnl0ZVRhYmxlW3NlbGYgKyAxTF0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_bitCountPerByteTable_1(_system), _plusSign_2(_self, 1n));
  }, ["self"]),
], [
  ["bitNot"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0Tm90JykKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Binary>>bitNot");
  }, ["self", "anInteger"]),
], [
  ["bitOr"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0T3InKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Binary>>bitOr");
  }, ["self", "anInteger"]),
], [
  ["bitPut"],
  ["self", "anInteger", "value"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDp2YWx1ZSB8CgkJbGV0IGIgPSBzZWxmLmJpdEF0KGFuSW50ZWdlcik7CgkJdmFsdWUuY2FzZU9mKAoJCQlbCgkJCQliIC0+IHsKCQkJCQlzZWxmCgkJCQl9LAoJCQkJMEwgLT4gewoJCQkJCXNlbGYuYml0QW5kKDFMLmJpdFNoaWZ0KGFuSW50ZWdlciAtIDFMKS5iaXROb3QpCgkJCQl9LAoJCQkJMUwgLT4gewoJCQkJCXNlbGYuYml0T3IoMUwuYml0U2hpZnQoYW5JbnRlZ2VyIC0gMUwpKQoJCQkJfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ0BCaW5hcnk+PmJpdFB1dDogYml0IHZhbHVlIHNob3VsZCBiZSAwIG9yIDEnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anInteger, _value) {
    /* Statements */
    let _b = _bitAt_2(_self, _anInteger);
    return _caseOf_3(
      _value,
      [
        _hyphenMinusGreaterThanSign_2(
          _b,
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          0n,
          sl.annotateFunction(function () {
            /* Statements */
            return _bitAnd_2(
              _self,
              _bitNot_1(_bitShift_2(1n, _hyphenMinus_2(_anInteger, 1n))),
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          1n,
          sl.annotateFunction(function () {
            /* Statements */
            return _bitOr_2(
              _self,
              _bitShift_2(1n, _hyphenMinus_2(_anInteger, 1n)),
            );
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Binary>>bitPut: bit value should be 0 or 1");
      }, []),
    );
  }, ["self", "anInteger", "value"]),
], [
  ["bitReverse"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmludGVnZXJEaWdpdHMoMkwsIGFuSW50ZWdlcikKCQkucmV2ZXJzZQoJCS5mcm9tRGlnaXRzKDJMKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _fromDigits_2(
      _reverse_1(_integerDigits_3(_self, 2n, _anInteger)),
      2n,
    );
  }, ["self", "anInteger"]),
], [
  ["bitRotateLeft"],
  ["self", "shift", "k"],
  "eyA6c2VsZiA6c2hpZnQgOmsgfAoJCWxldCBtYXNrID0gKDFMIDw8IGspIC0gMUw7CgkJKChzZWxmIDw8IHNoaWZ0KS5iaXRPcigKCQkJc2VsZiA+PiAoayAtIHNoaWZ0KSkKCQkpLmJpdEFuZChtYXNrKQoJfQ==",
  sl.annotateFunction(function (_self, _shift, _k) {
    /* Statements */
    let _mask = _hyphenMinus_2(_lessThanSignLessThanSign_2(1n, _k), 1n);
    return _bitAnd_2(
      _bitOr_2(
        _lessThanSignLessThanSign_2(_self, _shift),
        _greaterThanSignGreaterThanSign_2(_self, _hyphenMinus_2(_k, _shift)),
      ),
      _mask,
    );
  }, ["self", "shift", "k"]),
], [
  ["bitRotateRight"],
  ["self", "shift", "k"],
  "eyA6c2VsZiA6c2hpZnQgOmsgfAoJCWxldCBtYXNrID0gKDFMIDw8IGspIC0gMUw7CgkJKChzZWxmID4+IHNoaWZ0KS5iaXRPcigKCQkJc2VsZiA8PCAoayAtIHNoaWZ0KSkKCQkpLmJpdEFuZChtYXNrKQoJfQ==",
  sl.annotateFunction(function (_self, _shift, _k) {
    /* Statements */
    let _mask = _hyphenMinus_2(_lessThanSignLessThanSign_2(1n, _k), 1n);
    return _bitAnd_2(
      _bitOr_2(
        _greaterThanSignGreaterThanSign_2(_self, _shift),
        _lessThanSignLessThanSign_2(_self, _hyphenMinus_2(_k, _shift)),
      ),
      _mask,
    );
  }, ["self", "shift", "k"]),
], [
  ["bitSet"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmJpdE9yKAoJCQkxTC5iaXRTaGlmdChhbkludGVnZXIpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _bitOr_2(_self, _bitShift_2(1n, _anInteger));
  }, ["self", "anInteger"]),
], [
  ["bitShift"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIuaXNOZWdhdGl2ZS5pZiB7CgkJCXNlbGYgPj4gYW5JbnRlZ2VyLm5lZ2F0ZQoJCX0gewoJCQlzZWxmIDw8IGFuSW50ZWdlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _isNegative_1(_anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignGreaterThanSign_2(_self, _negate_1(_anInteger));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignLessThanSign_2(_self, _anInteger);
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["bitShiftLeft", "lessThanSignLessThanSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0U2hpZnRMZWZ0JykKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Binary>>bitShiftLeft");
  }, ["self", "anInteger"]),
], [
  ["bitShiftRight", "greaterThanSignGreaterThanSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0U2hpZnRSaWdodCcpCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Binary>>bitShiftRight");
  }, ["self", "anInteger"]),
], [
  ["bitShiftRightUnsigned", "greaterThanSignGreaterThanSignGreaterThanSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0U2hpZnRSaWdodFVuc2lnbmVkJykKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Binary>>bitShiftRightUnsigned");
  }, ["self", "anInteger"]),
], [
  ["bitXor"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0WG9yJykKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Binary>>bitXor");
  }, ["self", "anInteger"]),
], [
  ["highBit"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAwTCkuaWYgewoJCQlzZWxmLmVycm9yKCdAQmluYXJ5Pj5oaWdoQml0IGlzIG5vdCBkZWZpbmVkIGZvciBuZWdhdGl2ZSBpbnRlZ2VycycpCgkJfSB7CgkJCXNlbGYuaGlnaEJpdE9mUG9zaXRpdmVJbnRlZ2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "@Binary>>highBit is not defined for negative integers",
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _highBitOfPositiveInteger_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["highBitOfByte"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmhpZ2hCaXRQZXJCeXRlVGFibGVbc2VsZiArIDFMXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_highBitPerByteTable_1(_system), _plusSign_2(_self, 1n));
  }, ["self"]),
], [
  ["highBitOfInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAwTCkuaWYgewoJCQlzZWxmLm5lZ2F0ZS5oaWdoQml0CgkJfSB7CgkJCXNlbGYuaGlnaEJpdE9mUG9zaXRpdmVJbnRlZ2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _highBit_1(_negate_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _highBitOfPositiveInteger_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["highBitOfPositiveInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNoaWZ0ZWQgPSBzZWxmOwoJCWxldCBiaXRObyA9IDBMOwoJCXsKCQkJc2hpZnRlZCA8IDY1NTM2TCAvKiAyIF4gMTYgKi8KCQl9LndoaWxlRmFsc2UgewoJCQlzaGlmdGVkIDo9IHNoaWZ0ZWQuYml0U2hpZnRSaWdodCgxNkwpOwoJCQliaXRObyA6PSBiaXRObyArIDE2TAoJCX07CgkJKHNoaWZ0ZWQgPCAyNTZMKS5pZkZhbHNlIHsKCQkJc2hpZnRlZCA6PSBzaGlmdGVkLmJpdFNoaWZ0UmlnaHQoOEwpOwoJCQliaXRObyA6PSBiaXRObyArIDhMCgkJfTsKCQliaXRObyArIHNoaWZ0ZWQuaGlnaEJpdE9mQnl0ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _shifted = _self;
    let _bitNo = 0n;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_shifted, 65536n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _shifted = _bitShiftRight_2(_shifted, 16n);
        return _bitNo = _plusSign_2(_bitNo, 16n);
      }, []),
    );
    _ifFalse_2(
      _lessThanSign_2(_shifted, 256n),
      sl.annotateFunction(function () {
        /* Statements */
        _shifted = _bitShiftRight_2(_shifted, 8n);
        return _bitNo = _plusSign_2(_bitNo, 8n);
      }, []),
    );
    return _plusSign_2(_bitNo, _highBitOfByte_1(_shifted));
  }, ["self"]),
], [
  ["lowBit"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPSAwTCkuaWYgewoJCQkwTAoJCX0gewoJCQlsZXQgbiA9IHNlbGY7CgkJCWxldCByZXN1bHQgPSAwTDsKCQkJbGV0IGxhc3RCeXRlID0gbmlsOwoJCQl7CgkJCQlsYXN0Qnl0ZSA6PSBuLmJpdEFuZCgxNmJGRik7CgkJCQluID0gMEwKCQkJfS53aGlsZVRydWUgewoJCQkJcmVzdWx0IDo9IHJlc3VsdCArIDhMOwoJCQkJbiA6PSBuLmJpdFNoaWZ0KC04TCkKCQkJfTsKCQkJcmVzdWx0ICsgc3lzdGVtLmxvd0JpdFBlckJ5dGVUYWJsZVtsYXN0Qnl0ZV0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _self;
        let _result = 0n;
        let _lastByte = null;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            _lastByte = _bitAnd_2(_n, 255n);
            return _equalsSign_2(_n, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _result = _plusSign_2(_result, 8n);
            return _n = _bitShift_2(_n, -8n);
          }, []),
        );
        return _plusSign_2(
          _result,
          _at_2(_lowBitPerByteTable_1(_system), _lastByte),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Cache"], "Binary", [[
  ["bitCountPerByteTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2JpdENvdW50UGVyQnl0ZVRhYmxlJykgewoJCQkwTC50b0NvbGxlY3QoMjU1TCkgeyA6aSB8CgkJCQlsZXQgYml0Q291bnQgPSAwTDsKCQkJCWxldCBuID0gaTsKCQkJCXsKCQkJCQluID0gMEwKCQkJCX0ud2hpbGVGYWxzZSB7CgkJCQkJYml0Q291bnQgOj0gYml0Q291bnQgKyAxTDsKCQkJCQluIDo9IG4uYml0QW5kKG4gLSAxTCkKCQkJCX07CgkJCQliaXRDb3VudAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "bitCountPerByteTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _toCollect_3(
          0n,
          255n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _bitCount = 0n;
            let _n = _i;
            _whileFalse_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_n, 0n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _bitCount = _plusSign_2(_bitCount, 1n);
                return _n = _bitAnd_2(_n, _hyphenMinus_2(_n, 1n));
              }, []),
            );
            return _bitCount;
          }, ["i"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["highBitPerByteTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2hpZ2hCaXRQZXJCeXRlVGFibGUnKSB7CgkJCTFMLnRvKDhMKS5pbmplY3RJbnRvKFswTF0pIHsgOmhpZ2hCaXRzIDpyYW5rIHwKCQkJCWhpZ2hCaXRzICsrIGhpZ2hCaXRzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJcmFuawoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "highBitPerByteTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _injectInto_3(
          _to_2(1n, 8n),
          [0n],
          sl.annotateFunction(function (_highBits, _rank) {
            /* Statements */
            return _plusSignPlusSign_2(
              _highBits,
              _collect_2(
                _highBits,
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _rank;
                }, ["each"]),
              ),
            );
          }, ["highBits", "rank"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["lowBitPerByteTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2xvd0JpdFBlckJ5dGVUYWJsZScpIHsKCQkJMUwudG8oOEwpLmluamVjdEludG8oWzFMXSkgeyA6bG93Qml0cyA6dW51c2VkUmFuayB8CgkJCQlsZXQgcHJlZml4ID0gbG93Qml0cy5jb3B5OwoJCQkJcHJlZml4WzFMXSA6PSBsb3dCaXRzWzFMXSArIDFMOwoJCQkJcHJlZml4ICsrIGxvd0JpdHMKCQkJfS5hbGxCdXRGaXJzdAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "lowBitPerByteTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _allButFirst_1(
          _injectInto_3(
            _to_2(1n, 8n),
            [1n],
            sl.annotateFunction(function (_lowBits, _unusedRank) {
              /* Statements */
              let _prefix = _copy_1(_lowBits);
              _putInPlace_3(_prefix, 1n, _plusSign_2(_at_2(_lowBits, 1n), 1n));
              return _plusSignPlusSign_2(_prefix, _lowBits);
            }, ["lowBits", "unusedRank"]),
          ),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Binary", [[
  ["xorShift32"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGY7CgkJeyA6biB8CgkJCW4gOj0gbi5iaXRYb3Iobi5iaXRTaGlmdExlZnQoYSkpOwoJCQluIDo9IG4uYml0WG9yKG4uYml0U2hpZnRSaWdodFVuc2lnbmVkKGIpKTsKCQkJbiA6PSBuLmJpdFhvcihuLmJpdFNoaWZ0TGVmdChjKSk7CgkJCW4KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    return sl.annotateFunction(function (_n) {
      /* Statements */
      _n = _bitXor_2(_n, _bitShiftLeft_2(_n, _a));
      _n = _bitXor_2(_n, _bitShiftRightUnsigned_2(_n, _b));
      _n = _bitXor_2(_n, _bitShiftLeft_2(_n, _c));
      return _n;
    }, ["n"]);
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "Binary", [[
  ["xorShift32"],
  ["n", "shape"],
  "eyA6biA6c2hhcGUgfAoJCWxldCBrID0gc2hhcGUucHJvZHVjdDsKCQlbMTNMLCAxN0wsIDVMXS54b3JTaGlmdDMyLm5lc3RMaXN0KG4sIGspLnJlc2hhcGUoc2hhcGUpCgl9",
  sl.annotateFunction(function (_n, _shape) {
    /* Statements */
    let _k = _product_1(_shape);
    return _reshape_2(
      _nestList_3(_xorShift32_1([13n, 17n, 5n]), _n, _k),
      _shape,
    );
  }, ["n", "shape"]),
]]);
_declareMethodList_3(["@Binary"], "Binary", [[
  ["isPowerOfTwo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAhPSAwTCAmIHsKCQkJc2VsZi5iaXRBbmQoc2VsZiAtIDFMKSA9IDBMCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _exclamationMarkEqualsSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_bitAnd_2(_self, _hyphenMinus_2(_self, 1n)), 0n);
      }, []),
    );
  }, ["self"]),
], [
  ["nextPowerOfTwo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Bvd2VyT2ZUd28uaWYgewoJCQlzZWxmCgkJfSB7CgkJCXNlbGYuaXNOb25OZWdhdGl2ZS5pZiB7CgkJCQlzZWxmLm9uZS5iaXRTaGlmdExlZnQoc2VsZi5oaWdoQml0T2ZQb3NpdGl2ZUludGVnZXIpCgkJCX0gewoJCQkJc2VsZi5lcnJvcignQEJpbmFyeT4+bmV4dFBvd2VyT2ZUd286IG5vbi1wb3NpdGl2ZScpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPowerOfTwo_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNonNegative_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _bitShiftLeft_2(
              _one_1(_self),
              _highBitOfPositiveInteger_1(_self),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "@Binary>>nextPowerOfTwo: non-positive");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["previousPowerOfTwo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Bvd2VyT2ZUd28uaWYgewoJCQlzZWxmCgkJfSB7CgkJCXNlbGYuaXNOb25OZWdhdGl2ZS5pZiB7CgkJCQlzZWxmLm9uZS5iaXRTaGlmdExlZnQoCgkJCQkJc2VsZi5oaWdoQml0T2ZQb3NpdGl2ZUludGVnZXIgLSAxTAoJCQkJKQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ0BCaW5hcnk+PnByZXZpb3VzUG93ZXJPZlR3bzogbm9uLXBvc2l0aXZlJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isPowerOfTwo_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNonNegative_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _bitShiftLeft_2(
              _one_1(_self),
              _hyphenMinus_2(_highBitOfPositiveInteger_1(_self), 1n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "@Binary>>previousPowerOfTwo: non-positive");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Binary"], "Binary", [[
  ["encodeFloat32"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5ieXRlQXJyYXkoCgkJCXNjLmVuY29kZUZsb2F0MzIoCgkJCXNsLnRvRmxvYXQoX3NlbGYpLAoJCQkJX2xpdHRsZUVuZGlhbgoJCQkpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _littleEndian) {
    /* Primitive */
    return sl.byteArray(
      sc.encodeFloat32(
        sl.toFloat(_self),
        _littleEndian,
      ),
    );
  }, ["self", "littleEndian"]),
], [
  ["encodeFloat64"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5ieXRlQXJyYXkoCgkJCXNjLmVuY29kZUZsb2F0NjQoCgkJCQlzbC50b0Zsb2F0KF9zZWxmKSwKCQkJCV9saXR0bGVFbmRpYW4KCQkJKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _littleEndian) {
    /* Primitive */
    return sl.byteArray(
      sc.encodeFloat64(
        sl.toFloat(_self),
        _littleEndian,
      ),
    );
  }, ["self", "littleEndian"]),
], [
  ["encodeInt16"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5ieXRlQXJyYXkoCgkJCXNjLmVuY29kZUludDE2KAoJCQkJc2wudG9GbG9hdChfc2VsZiksCgkJCQlfbGl0dGxlRW5kaWFuCgkJCSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _littleEndian) {
    /* Primitive */
    return sl.byteArray(
      sc.encodeInt16(
        sl.toFloat(_self),
        _littleEndian,
      ),
    );
  }, ["self", "littleEndian"]),
], [
  ["encodeInt32"],
  ["self", "littleEndian"],
  "eyA6c2VsZiA6bGl0dGxlRW5kaWFuIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5ieXRlQXJyYXkoCgkJCXNjLmVuY29kZUludDMyKAoJCQkJc2wudG9GbG9hdChfc2VsZiksCgkJCQlfbGl0dGxlRW5kaWFuCgkJCSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _littleEndian) {
    /* Primitive */
    return sl.byteArray(
      sc.encodeInt32(
        sl.toFloat(_self),
        _littleEndian,
      ),
    );
  }, ["self", "littleEndian"]),
], [
  ["encodeInt8"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYnl0ZUFycmF5KAoJCQlzYy5lbmNvZGVJbnQ4KAoJCQkJc2wudG9GbG9hdChfc2VsZikKCQkJKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.byteArray(
      sc.encodeInt8(
        sl.toFloat(_self),
      ),
    );
  }, ["self"]),
]]);
