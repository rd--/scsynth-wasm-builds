/*  Requires: Cache  */

_declareTrait_2("@Binary", "Binary");
_declareMethodList_3(["@Binary"], "Binary", [[
  ["bitAnd"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BCaW5hcnk+PmJpdEFuZCcpCgl9",
  function (_self, _operand) {
    return _typeResponsibility_2(_self, "@Binary>>bitAnd");
  },
], [
  ["bitAt"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5iaXRTaGlmdCgxTCAtIG9wZXJhbmQpLmJpdEFuZCgxTCkKCX0=",
  function (_self, _operand) {
    return _bitAnd_2(_bitShift_2(_self, _hyphenMinus_2(1n, _operand)), 1n);
  },
], [
  ["bitCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc05lZ2F0aXZlLmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3IoJ0BCaW5hcnk+PmJpdENvdW50OiBjYW5ub3QgY291bnQgYml0cyBvZiBuZWdhdGl2ZSBpbnRlZ2VycycpCgkJfTsKCQlsZXQgbiA9IHNlbGY7CgkJbGV0IGJpdENvdW50ID0gMEw7CgkJbGV0IHRhYmxlID0gc3lzdGVtLmJpdENvdW50UGVyQnl0ZVRhYmxlOwoJCXsKCQkJbiA9IDBMCgkJfS53aGlsZUZhbHNlIHsKCQkJbGV0IGJ5dGUgPSBuLmJpdEFuZCgxNmJGRikgKyAxTDsKCQkJYml0Q291bnQgOj0gYml0Q291bnQgKyB0YWJsZVtieXRlXTsKCQkJbiA6PSBuLmJpdFNoaWZ0KC04TCkKCQl9OwoJCWJpdENvdW50Cgl9",
  function (_self) {
    _ifTrue_2(_isNegative_1(_self), function () {
      return _error_2(
        _self,
        "@Binary>>bitCount: cannot count bits of negative integers",
      );
    });
    let _n = _self;
    let _bitCount = 0n;
    let _table = _bitCountPerByteTable_1(_system);
    _whileFalse_2(function () {
      return _equalsSign_2(_n, 0n);
    }, function () {
      let _byte = _plusSign_2(_bitAnd_2(_n, 255n), 1n);
      _bitCount = _plusSign_2(_bitCount, _at_2(_table, _byte));
      return _n = _bitShift_2(_n, -8n);
    });
    return _bitCount;
  },
], [
  ["bitCountOfByte"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmJpdENvdW50UGVyQnl0ZVRhYmxlW3NlbGYgKyAxTF0KCX0=",
  function (_self) {
    return _at_2(_bitCountPerByteTable_1(_system), _plusSign_2(_self, 1n));
  },
], [
  ["bitNot"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0Tm90JykKCX0=",
  function (_self, _anInteger) {
    return _typeResponsibility_2(_self, "@Binary>>bitNot");
  },
], [
  ["bitOr"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0T3InKQoJfQ==",
  function (_self, _anInteger) {
    return _typeResponsibility_2(_self, "@Binary>>bitOr");
  },
], [
  ["bitPut"],
  ["self", "anInteger", "value"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDp2YWx1ZSB8CgkJbGV0IGIgPSBzZWxmLmJpdEF0KGFuSW50ZWdlcik7CgkJdmFsdWUuY2FzZU9mKAoJCQlbCgkJCQliIC0+IHsKCQkJCQlzZWxmCgkJCQl9LAoJCQkJMEwgLT4gewoJCQkJCXNlbGYuYml0QW5kKDFMLmJpdFNoaWZ0KGFuSW50ZWdlciAtIDFMKS5iaXROb3QpCgkJCQl9LAoJCQkJMUwgLT4gewoJCQkJCXNlbGYuYml0T3IoMUwuYml0U2hpZnQoYW5JbnRlZ2VyIC0gMUwpKQoJCQkJfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ0BCaW5hcnk+PmJpdFB1dDogYml0IHZhbHVlIHNob3VsZCBiZSAwIG9yIDEnKQoJCX0KCX0=",
  function (_self, _anInteger, _value) {
    let _b = _bitAt_2(_self, _anInteger);
    return _caseOf_3(_value, [
      _hyphenMinusGreaterThanSign_2(_b, function () {
        return _self;
      }),
      _hyphenMinusGreaterThanSign_2(0n, function () {
        return _bitAnd_2(
          _self,
          _bitNot_1(_bitShift_2(1n, _hyphenMinus_2(_anInteger, 1n))),
        );
      }),
      _hyphenMinusGreaterThanSign_2(1n, function () {
        return _bitOr_2(_self, _bitShift_2(1n, _hyphenMinus_2(_anInteger, 1n)));
      }),
    ], function () {
      return _error_2(_self, "@Binary>>bitPut: bit value should be 0 or 1");
    });
  },
], [
  ["bitReverse"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmludGVnZXJEaWdpdHMoMkwsIGFuSW50ZWdlcikKCQkucmV2ZXJzZQoJCS5mcm9tRGlnaXRzKDJMKQoJfQ==",
  function (_self, _anInteger) {
    return _fromDigits_2(
      _reverse_1(_integerDigits_3(_self, 2n, _anInteger)),
      2n,
    );
  },
], [
  ["bitRotateLeft"],
  ["self", "shift", "k"],
  "eyA6c2VsZiA6c2hpZnQgOmsgfAoJCWxldCBtYXNrID0gKDFMIDw8IGspIC0gMUw7CgkJKChzZWxmIDw8IHNoaWZ0KS5iaXRPcigKCQkJc2VsZiA+PiAoayAtIHNoaWZ0KSkKCQkpLmJpdEFuZChtYXNrKQoJfQ==",
  function (_self, _shift, _k) {
    let _mask = _hyphenMinus_2(_lessThanSignLessThanSign_2(1n, _k), 1n);
    return _bitAnd_2(
      _bitOr_2(
        _lessThanSignLessThanSign_2(_self, _shift),
        _greaterThanSignGreaterThanSign_2(_self, _hyphenMinus_2(_k, _shift)),
      ),
      _mask,
    );
  },
], [
  ["bitRotateRight"],
  ["self", "shift", "k"],
  "eyA6c2VsZiA6c2hpZnQgOmsgfAoJCWxldCBtYXNrID0gKDFMIDw8IGspIC0gMUw7CgkJKChzZWxmID4+IHNoaWZ0KS5iaXRPcigKCQkJc2VsZiA8PCAoayAtIHNoaWZ0KSkKCQkpLmJpdEFuZChtYXNrKQoJfQ==",
  function (_self, _shift, _k) {
    let _mask = _hyphenMinus_2(_lessThanSignLessThanSign_2(1n, _k), 1n);
    return _bitAnd_2(
      _bitOr_2(
        _greaterThanSignGreaterThanSign_2(_self, _shift),
        _lessThanSignLessThanSign_2(_self, _hyphenMinus_2(_k, _shift)),
      ),
      _mask,
    );
  },
], [
  ["bitSet"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmJpdE9yKAoJCQkxTC5iaXRTaGlmdChhbkludGVnZXIpCgkJKQoJfQ==",
  function (_self, _anInteger) {
    return _bitOr_2(_self, _bitShift_2(1n, _anInteger));
  },
], [
  ["bitShift"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlhbkludGVnZXIuaXNOZWdhdGl2ZS5pZiB7CgkJCXNlbGYgPj4gYW5JbnRlZ2VyLm5lZ2F0ZQoJCX0gewoJCQlzZWxmIDw8IGFuSW50ZWdlcgoJCX0KCX0=",
  function (_self, _anInteger) {
    return _if_3(_isNegative_1(_anInteger), function () {
      return _greaterThanSignGreaterThanSign_2(_self, _negate_1(_anInteger));
    }, function () {
      return _lessThanSignLessThanSign_2(_self, _anInteger);
    });
  },
], [
  ["bitShiftLeft", "lessThanSignLessThanSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0U2hpZnRMZWZ0JykKCX0=",
  function (_self, _anInteger) {
    return _typeResponsibility_2(_self, "@Binary>>bitShiftLeft");
  },
], [
  ["bitShiftRight", "greaterThanSignGreaterThanSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0U2hpZnRSaWdodCcpCgl9",
  function (_self, _anInteger) {
    return _typeResponsibility_2(_self, "@Binary>>bitShiftRight");
  },
], [
  ["bitShiftRightUnsigned", "greaterThanSignGreaterThanSignGreaterThanSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0U2hpZnRSaWdodFVuc2lnbmVkJykKCX0=",
  function (_self, _anInteger) {
    return _typeResponsibility_2(_self, "@Binary>>bitShiftRightUnsigned");
  },
], [
  ["bitXor"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEJpbmFyeT4+Yml0WG9yJykKCX0=",
  function (_self, _anInteger) {
    return _typeResponsibility_2(_self, "@Binary>>bitXor");
  },
], [
  ["highBit"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAwTCkuaWYgewoJCQlzZWxmLmVycm9yKCdAQmluYXJ5Pj5oaWdoQml0IGlzIG5vdCBkZWZpbmVkIGZvciBuZWdhdGl2ZSBpbnRlZ2VycycpCgkJfSB7CgkJCXNlbGYuaGlnaEJpdE9mUG9zaXRpdmVJbnRlZ2VyCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_lessThanSign_2(_self, 0n), function () {
      return _error_2(
        _self,
        "@Binary>>highBit is not defined for negative integers",
      );
    }, function () {
      return _highBitOfPositiveInteger_1(_self);
    });
  },
], [
  ["highBitOfByte"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmhpZ2hCaXRQZXJCeXRlVGFibGVbc2VsZiArIDFMXQoJfQ==",
  function (_self) {
    return _at_2(_highBitPerByteTable_1(_system), _plusSign_2(_self, 1n));
  },
], [
  ["highBitOfInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAwTCkuaWYgewoJCQlzZWxmLm5lZ2F0ZS5oaWdoQml0CgkJfSB7CgkJCXNlbGYuaGlnaEJpdE9mUG9zaXRpdmVJbnRlZ2VyCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_lessThanSign_2(_self, 0n), function () {
      return _highBit_1(_negate_1(_self));
    }, function () {
      return _highBitOfPositiveInteger_1(_self);
    });
  },
], [
  ["highBitOfPositiveInteger"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNoaWZ0ZWQgPSBzZWxmOwoJCWxldCBiaXRObyA9IDBMOwoJCXsKCQkJc2hpZnRlZCA8IDY1NTM2TCAvKiAyIF4gMTYgKi8KCQl9LndoaWxlRmFsc2UgewoJCQlzaGlmdGVkIDo9IHNoaWZ0ZWQuYml0U2hpZnRSaWdodCgxNkwpOwoJCQliaXRObyA6PSBiaXRObyArIDE2TAoJCX07CgkJKHNoaWZ0ZWQgPCAyNTZMKS5pZkZhbHNlIHsKCQkJc2hpZnRlZCA6PSBzaGlmdGVkLmJpdFNoaWZ0UmlnaHQoOEwpOwoJCQliaXRObyA6PSBiaXRObyArIDhMCgkJfTsKCQliaXRObyArIHNoaWZ0ZWQuaGlnaEJpdE9mQnl0ZQoJfQ==",
  function (_self) {
    let _shifted = _self;
    let _bitNo = 0n;
    _whileFalse_2(function () {
      return _lessThanSign_2(_shifted, 65536n);
    }, function () {
      _shifted = _bitShiftRight_2(_shifted, 16n);
      return _bitNo = _plusSign_2(_bitNo, 16n);
    });
    _ifFalse_2(_lessThanSign_2(_shifted, 256n), function () {
      _shifted = _bitShiftRight_2(_shifted, 8n);
      return _bitNo = _plusSign_2(_bitNo, 8n);
    });
    return _plusSign_2(_bitNo, _highBitOfByte_1(_shifted));
  },
], [
  ["isPowerOfTwo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAhPSAwTCAmIHsKCQkJc2VsZi5iaXRBbmQoc2VsZiAtIDFMKSA9IDBMCgkJfQoJfQ==",
  function (_self) {
    return _ampersand_2(_exclamationMarkEqualsSign_2(_self, 0n), function () {
      return _equalsSign_2(_bitAnd_2(_self, _hyphenMinus_2(_self, 1n)), 0n);
    });
  },
], [
  ["lowBit"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPSAwTCkuaWYgewoJCQkwTAoJCX0gewoJCQlsZXQgbiA9IHNlbGY7CgkJCWxldCByZXN1bHQgPSAwTDsKCQkJbGV0IGxhc3RCeXRlID0gbmlsOwoJCQl7CgkJCQlsYXN0Qnl0ZSA6PSBuLmJpdEFuZCgxNmJGRik7CgkJCQluID0gMEwKCQkJfS53aGlsZVRydWUgewoJCQkJcmVzdWx0IDo9IHJlc3VsdCArIDhMOwoJCQkJbiA6PSBuLmJpdFNoaWZ0KC04TCkKCQkJfTsKCQkJcmVzdWx0ICsgc3lzdGVtLmxvd0JpdFBlckJ5dGVUYWJsZVtsYXN0Qnl0ZV0KCQl9Cgl9",
  function (_self) {
    return _if_3(_equalsSign_2(_self, 0n), function () {
      return 0n;
    }, function () {
      let _n = _self;
      let _result = 0n;
      let _lastByte = null;
      _whileTrue_2(function () {
        _lastByte = _bitAnd_2(_n, 255n);
        return _equalsSign_2(_n, 0n);
      }, function () {
        _result = _plusSign_2(_result, 8n);
        return _n = _bitShift_2(_n, -8n);
      });
      return _plusSign_2(
        _result,
        _at_2(_lowBitPerByteTable_1(_system), _lastByte),
      );
    });
  },
], [
  ["nextPowerOfTwo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Bvd2VyT2ZUd28uaWYgewoJCQlzZWxmCgkJfSB7CgkJCXNlbGYuaXNOb25OZWdhdGl2ZS5pZiB7CgkJCQlzZWxmLm9uZS5iaXRTaGlmdExlZnQoc2VsZi5oaWdoQml0T2ZQb3NpdGl2ZUludGVnZXIpCgkJCX0gewoJCQkJc2VsZi5lcnJvcignQEJpbmFyeT4+bmV4dFBvd2VyT2ZUd286IG5vbi1wb3NpdGl2ZScpCgkJCX0KCQl9Cgl9",
  function (_self) {
    return _if_3(_isPowerOfTwo_1(_self), function () {
      return _self;
    }, function () {
      return _if_3(_isNonNegative_1(_self), function () {
        return _bitShiftLeft_2(
          _one_1(_self),
          _highBitOfPositiveInteger_1(_self),
        );
      }, function () {
        return _error_2(_self, "@Binary>>nextPowerOfTwo: non-positive");
      });
    });
  },
], [
  ["previousPowerOfTwo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1Bvd2VyT2ZUd28uaWYgewoJCQlzZWxmCgkJfSB7CgkJCXNlbGYuaXNOb25OZWdhdGl2ZS5pZiB7CgkJCQlzZWxmLm9uZS5iaXRTaGlmdExlZnQoCgkJCQkJc2VsZi5oaWdoQml0T2ZQb3NpdGl2ZUludGVnZXIgLSAxTAoJCQkJKQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ0BCaW5hcnk+PnByZXZpb3VzUG93ZXJPZlR3bzogbm9uLXBvc2l0aXZlJykKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isPowerOfTwo_1(_self), function () {
      return _self;
    }, function () {
      return _if_3(_isNonNegative_1(_self), function () {
        return _bitShiftLeft_2(
          _one_1(_self),
          _hyphenMinus_2(_highBitOfPositiveInteger_1(_self), 1n),
        );
      }, function () {
        return _error_2(_self, "@Binary>>previousPowerOfTwo: non-positive");
      });
    });
  },
]]);
_declareMethodList_3(["@Cache"], "Binary", [[
  ["bitCountPerByteTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2JpdENvdW50UGVyQnl0ZVRhYmxlJykgewoJCQkwTC50b0NvbGxlY3QoMjU1TCkgeyA6aSB8CgkJCQlsZXQgYml0Q291bnQgPSAwTDsKCQkJCWxldCBuID0gaTsKCQkJCXsKCQkJCQluID0gMEwKCQkJCX0ud2hpbGVGYWxzZSB7CgkJCQkJYml0Q291bnQgOj0gYml0Q291bnQgKyAxTDsKCQkJCQluIDo9IG4uYml0QW5kKG4gLSAxTCkKCQkJCX07CgkJCQliaXRDb3VudAoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "bitCountPerByteTable", function () {
      return _toCollect_3(0n, 255n, function (_i) {
        let _bitCount = 0n;
        let _n = _i;
        _whileFalse_2(function () {
          return _equalsSign_2(_n, 0n);
        }, function () {
          _bitCount = _plusSign_2(_bitCount, 1n);
          return _n = _bitAnd_2(_n, _hyphenMinus_2(_n, 1n));
        });
        return _bitCount;
      });
    });
  },
], [
  ["highBitPerByteTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2hpZ2hCaXRQZXJCeXRlVGFibGUnKSB7CgkJCTFMLnRvKDhMKS5pbmplY3RJbnRvKFswTF0pIHsgOmhpZ2hCaXRzIDpyYW5rIHwKCQkJCWhpZ2hCaXRzICsrIGhpZ2hCaXRzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJcmFuawoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "highBitPerByteTable", function () {
      return _injectInto_3(_to_2(1n, 8n), [0n], function (_highBits, _rank) {
        return _plusSignPlusSign_2(
          _highBits,
          _collect_2(_highBits, function (_each) {
            return _rank;
          }),
        );
      });
    });
  },
], [
  ["lowBitPerByteTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2xvd0JpdFBlckJ5dGVUYWJsZScpIHsKCQkJMUwudG8oOEwpLmluamVjdEludG8oWzFMXSkgeyA6bG93Qml0cyA6dW51c2VkUmFuayB8CgkJCQlsZXQgcHJlZml4ID0gbG93Qml0cy5jb3B5OwoJCQkJcHJlZml4WzFMXSA6PSBsb3dCaXRzWzFMXSArIDFMOwoJCQkJcHJlZml4ICsrIGxvd0JpdHMKCQkJfS5hbGxCdXRGaXJzdAoJCX0KCX0=",
  function (_self) {
    return _cached_3(_self, "lowBitPerByteTable", function () {
      return _allButFirst_1(
        _injectInto_3(_to_2(1n, 8n), [1n], function (_lowBits, _unusedRank) {
          let _prefix = _copy_1(_lowBits);
          _putInPlace_3(_prefix, 1n, _plusSign_2(_at_2(_lowBits, 1n), 1n));
          return _plusSignPlusSign_2(_prefix, _lowBits);
        }),
      );
    });
  },
]]);
