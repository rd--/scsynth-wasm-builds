/*  Requires: Character Function Integer List  */

_declareType_6(
  "String",
  true,
  "String",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Json",
    "@Do",
    "@At",
    "@Indices",
    "@Character",
  ],
  [],
  null,
);
_declareMethodList_3(["String"], "String", [[
  ["ByteArray", "stringToByteArray", "utf8ByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogU3RyaW5nIC0+IEJ5dGVBcnJheSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIG5ldyBUZXh0RW5jb2RlcigpLmVuY29kZShwMS5ub3JtYWxpemUoJ05GQycpKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new TextEncoder().encode(p1.normalize("NFC"));
  },
], [
  ["IdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJSWRlbnRpdHlTZXQoc2VsZi5jaGFyYWN0ZXJzKQoJfQ==",
  function (_self) {
    return _IdentitySet_1(_characters_1(_self));
  },
], [
  ["List", "characters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0SW50byEoaWRlbnRpdHkvMSwgW10pCgl9",
  function (_self) {
    return _collectIntoInPlace_3(_self, _identity_1, []);
  },
], [
  ["Set", "stringToSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJSWRlbnRpdHlTZXQoc2VsZi5jaGFyYWN0ZXJzKQoJfQ==",
  function (_self) {
    return _IdentitySet_1(_characters_1(_self));
  },
], [
  ["String", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["abbreviateTo"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnRydW5jYXRlVG8oYW5JbnRlZ2VyIC0gOEwpICsrICcuLi4gJmV0YycKCX0=",
  function (_self, _anInteger) {
    return _plusSignPlusSign_2(
      _truncateTo_2(_self, _hyphenMinus_2(_anInteger, 8n)),
      "... &etc",
    );
  },
], [
  ["abbreviatedPrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250cmFjdFRvKDMyTCkucHJpbnRTdHJpbmcKCX0=",
  function (_self) {
    return _printString_1(_contractTo_2(_self, 32n));
  },
], [
  ["allButFirst"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxCdXRGaXJzdCgxTCkKCX0=",
  function (_self) {
    return _allButFirst_2(_self, 1n);
  },
], [
  ["allButFirst"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJKG4gPj0gc2VsZi5zaXplKS5pZiB7CgkJCScnCgkJfSB7CgkJCXNlbGYuY29weUZyb21UbygKCQkJCW4gKyAxTCwKCQkJCXNlbGYuc2l6ZQoJCQkpCgkJfQoJfQ==",
  function (_self, _n) {
    return _if_3(_greaterThanSignEqualsSign_2(_n, _size_1(_self)), function () {
      return "";
    }, function () {
      return _copyFromTo_3(_self, _plusSign_2(_n, 1n), _size_1(_self));
    });
  },
], [
  ["allButLast"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxCdXRMYXN0KDFMKQoJfQ==",
  function (_self) {
    return _allButLast_2(_self, 1n);
  },
], [
  ["allButLast"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IGVuZCA9IHNlbGYuc2l6ZSAtIG47CgkJKGVuZCA9IDBMKS5pZiB7CgkJCScnCgkJfSB7CgkJCXNlbGYuY29weUZyb21UbygxTCwgZW5kKQoJCX0KCX0=",
  function (_self, _n) {
    let _end = _hyphenMinus_2(_size_1(_self), _n);
    return _if_3(_equalsSign_2(_end, 0n), function () {
      return "";
    }, function () {
      return _copyFromTo_3(_self, 1n, _end);
    });
  },
], [
  ["asBracketedComment"],
  ["self", "open", "close"],
  "eyA6c2VsZiA6b3BlbiA6Y2xvc2UgfAoJCShzZWxmLmluY2x1ZGVzU3Vic3RyaW5nKG9wZW4pIHwgewoJCQlzZWxmLmluY2x1ZGVzU3Vic3RyaW5nKGNsb3NlKQoJCX0pLmlmIHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5hc0JyYWNrZXRlZENvbW1lbnQ6IGluY2x1ZGVzIGNvbW1lbnQgYnJhY2tldHMnKQoJCX0gewoJCQlbb3Blbiwgc2VsZiwgY2xvc2VdLnVud29yZHMKCQl9Cgl9",
  function (_self, _open, _close) {
    return _if_3(
      _verticalLine_2(_includesSubstring_2(_self, _open), function () {
        return _includesSubstring_2(_self, _close);
      }),
      function () {
        return _error_2(
          _self,
          "String>>asBracketedComment: includes comment brackets",
        );
      },
      function () {
        return _unwords_1([_open, _self, _close]);
      },
    );
  },
], [
  ["asHaskellComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc0JyYWNrZXRlZENvbW1lbnQoJ3stJywgJy19JykKCX0=",
  function (_self) {
    return _asBracketedComment_3(_self, "{-", "-}");
  },
], [
  ["asMlComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc0JyYWNrZXRlZENvbW1lbnQoJygqJywgJyopJykKCX0=",
  function (_self) {
    return _asBracketedComment_3(_self, "(*", "*)");
  },
], [
  ["asPliComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc0JyYWNrZXRlZENvbW1lbnQoJy8qJywgJyovJykKCX0=",
  function (_self) {
    return _asBracketedComment_3(_self, "/*", "*/");
  },
], [
  ["asciiByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYudXRmOEJ5dGVBcnJheTsKCQlhbnN3ZXIuYWxsU2F0aXNmeShpc0FzY2lpQ29kZVBvaW50LzEpLmlmIHsKCQkJYW5zd2VyCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+YXNjaWlCeXRlQXJyYXk6IG5vbi1hc2NpaSBjaGFyYWN0ZXInKQoJCX0KCX0=",
  function (_self) {
    let _answer = _utf8ByteArray_1(_self);
    return _if_3(_allSatisfy_2(_answer, _isAsciiCodePoint_1), function () {
      return _answer;
    }, function () {
      return _error_2(_self, "String>>asciiByteArray: non-ascii character");
    });
  },
], [
  ["asciiList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc2NpaUJ5dGVBcnJheS5MaXN0Cgl9",
  function (_self) {
    return _List_1(_asciiByteArray_1(_self));
  },
], [
  ["asciiValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA9IDFMKS5pZiB7CgkJCXNlbGYuYXNjaWlCeXRlQXJyYXkuZmlyc3QKCQl9IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5hc2NpaVZhbHVlOiBub3Qgc2luZ2xlIGNoYXJhY3RlcicpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_equalsSign_2(_size_1(_self), 1n), function () {
      return _first_1(_asciiByteArray_1(_self));
    }, function () {
      return _error_2(_self, "String>>asciiValue: not single character");
    });
  },
], [
  ["assertIsCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA9IDFMKS5pZkZhbHNlIHsKCQkJc2VsZi5lcnJvcignYXNzZXJ0SXNDaGFyYWN0ZXInKQoJCX0KCX0=",
  function (_self) {
    return _ifFalse_2(_equalsSign_2(_size_1(_self), 1n), function () {
      return _error_2(_self, "assertIsCharacter");
    });
  },
], [
  ["assertIsString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["atAll"],
  ["self", "indices"],
  "eyA6c2VsZiA6aW5kaWNlcyB8CgkJc2VsZi5vbkNoYXJhY3RlcnMgeyA6YyB8CgkJCWMuYXRBbGwoaW5kaWNlcykKCQl9Cgl9",
  function (_self, _indices) {
    return _onCharacters_2(_self, function (_c) {
      return _atAll_2(_c, _indices);
    });
  },
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCS8qIE5vdGU6IGluZGV4IGlzIGluIFV0Zi0xNiBjb2RlIHVuaXRzLCBub3QgY2hhcmFjdGVycyAqLwoJCXNlbGYuaW5jbHVkZXNJbmRleChpbmRleCkuaWYgewoJCQlsZXQgY29kZVBvaW50ID0gc2VsZi5jb2RlUG9pbnRBdChpbmRleCk7CgkJCWNvZGVQb2ludC5pZk5pbCB7CgkJCQlpZkFic2VudCgpCgkJCX0gewoJCQkJY29kZVBvaW50LmlzVXRmMTZTdXJyb2dhdGVDb2RlUG9pbnQuaWYgewoJCQkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+YXQ6IGNvZGUgcG9pbnQgaXMgbG9uZSBzdXJyb2dhdGUnKQoJCQkJfSB7CgkJCQkJY29kZVBvaW50LmZyb21Db2RlUG9pbnQKCQkJCX0KCQkJfQoJCX0gewoJCQlpZkFic2VudCgpCgkJfQoJfQ==",
  function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    );

    return _if_3(_includesIndex_2(_self, _index), function () {
      let _codePoint = _codePointAt_2(_self, _index);
      return _ifNil_3(_codePoint, function () {
        return _ifAbsent_0();
      }, function () {
        return _if_3(_isUtf16SurrogateCodePoint_1(_codePoint), function () {
          return _error_2(_self, "String>>at: code point is lone surrogate");
        }, function () {
          return _fromCodePoint_1(_codePoint);
        });
      });
    }, function () {
      return _ifAbsent_0();
    });
  },
], [
  ["beginsWith"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hU3RyaW5nOwoJCWlmIChzbC5pc0pzU3RyaW5nKHAyKSkgewoJCQlyZXR1cm4gcDEuc3RhcnRzV2l0aChwMik7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdTdHJpbmc+PmJlZ2luc1dpdGg6IG5vbiBzdHJpbmcgb3BlcmFuZCcsIFthU3RyaW5nXSkKCX0=",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    if (sl.isJsString(p2)) {
      return p1.startsWith(p2);
    }
    return _error_3(_self, "String>>beginsWith: non string operand", [
      _aString,
    ]);
  },
], [
  ["beginsWithAny"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmFueVNhdGlzZnkgeyA6cHJlZml4IHwKCQkJc2VsZi5iZWdpbnNXaXRoKHByZWZpeCkKCQl9Cgl9",
  function (_self, _aCollection) {
    return _anySatisfy_2(_aCollection, function (_prefix) {
      return _beginsWith_2(_self, _prefix);
    });
  },
], [
  ["caesarCipher"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IGMgPSBbXTsKCQlzZWxmLmFzY2lpQnl0ZUFycmF5LmRvIHsgOmkgfAoJCQlpLmlzQmV0d2Vlbig5N0wsIDEyMkwpLmlmIHsKCQkJCWMuYWRkISgoaSArIG4gKyA3TCkgJSAyNkwgKyA5N0wpCgkJCX0gewoJCQkJaS5pc0JldHdlZW4oNjVMLCA5MEwpLmlmIHsKCQkJCQljLmFkZCEoKGkgKyBuICsgMTNMKSAlIDI2TCArIDY1TCkKCQkJCX0gewoJCQkJCWMuYWRkIShpKQoJCQkJfQoJCQl9CgkJfTsKCQljLmFzY2lpU3RyaW5nCgl9",
  function (_self, _n) {
    let _c = [];
    _do_2(_asciiByteArray_1(_self), function (_i) {
      return _if_3(_isBetween_3(_i, 97n, 122n), function () {
        return _addInPlace_2(
          _c,
          _plusSign_2(
            _percentSign_2(_plusSign_2(_plusSign_2(_i, _n), 7n), 26n),
            97n,
          ),
        );
      }, function () {
        return _if_3(_isBetween_3(_i, 65n, 90n), function () {
          return _addInPlace_2(
            _c,
            _plusSign_2(
              _percentSign_2(_plusSign_2(_plusSign_2(_i, _n), 13n), 26n),
              65n,
            ),
          );
        }, function () {
          return _addInPlace_2(_c, _i);
        });
      });
    });
    return _asciiString_1(_c);
  },
], [
  ["capitalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDFbMC4wXS50b1VwcGVyQ2FzZSgpICsgcDEuc2xpY2UoMS4wKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1[0.0].toUpperCase() + p1.slice(1.0);
  },
], [
  ["characterCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jaGFyYWN0ZXJzCgkJLk11bHRpc2V0KD09KQoJCS5hc3NvY2lhdGlvbnMKCQkuc29ydCEoaXNHcmVhdGVyT3JFcXVhbC8yLCB2YWx1ZS8xKQoJfQ==",
  function (_self) {
    return _sortInPlace_3(
      _associations_1(
        _Multiset_2(_characters_1(_self), _equalsSignEqualsSign_2),
      ),
      _isGreaterOrEqual_2,
      _value_1,
    );
  },
], [
  ["characterCounts"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZgoJCS5jaGFyYWN0ZXJzCgkJLnBhcnRpdGlvbihuLCAxTCkKCQkuY29sbGVjdChzdHJpbmdDYXRlbmF0ZS8xKQoJCS5NdWx0aXNldCg9PSkKCQkuYXNzb2NpYXRpb25zCgkJLnNvcnQhKGlzR3JlYXRlck9yRXF1YWwvMiwgdmFsdWUvMSkKCX0=",
  function (_self, _n) {
    return _sortInPlace_3(
      _associations_1(
        _Multiset_2(
          _collect_2(
            _partition_3(_characters_1(_self), _n, 1n),
            _stringCatenate_1,
          ),
          _equalsSignEqualsSign_2,
        ),
      ),
      _isGreaterOrEqual_2,
      _value_1,
    );
  },
], [
  ["characterList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0SW50byEoQ2hhcmFjdGVyLzEsIFtdKQoJfQ==",
  function (_self) {
    return _collectIntoInPlace_3(_self, _Character_1, []);
  },
], [
  ["characterString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NoYXJhY3Rlci5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5jaGFyYWN0ZXJTdHJpbmc6IG5vdCBzaW5nbGUgY2hhcmFjdGVyIHN0cmluZycpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isCharacter_1(_self), function () {
      return _self;
    }, function () {
      return _error_2(
        _self,
        "String>>characterString: not single character string",
      );
    });
  },
], [
  ["codePoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NoYXJhY3Rlci5pZiB7CgkJCXNlbGYuY29kZVBvaW50QXQoMUwpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+Y29kZVBvaW50OiBub3Qgc2luZ2xlIGNoYXJhY3RlciBzdHJpbmcnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isCharacter_1(_self), function () {
      return _codePointAt_2(_self, 1n);
    }, function () {
      return _error_2(_self, "String>>codePoint: not single character string");
    });
  },
], [
  ["codePointAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CS8qIChTdHJpbmcsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2luZGV4OwoJCWNvbnN0IHplcm9JbmRleCA9IE51bWJlcihwMikgLSAxLjA7CgkJcmV0dXJuIEJpZ0ludChwMS5jb2RlUG9pbnRBdCh6ZXJvSW5kZXgpKTsKCQk+Cgl9",
  function (_self, _index) {
    const p1 = _self;
    const p2 = _index;
    const zeroIndex = Number(p2) - 1.0;
    return BigInt(p1.codePointAt(zeroIndex));
  },
], [
  ["codePointCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1N0cmluZy5pZiB7CgkJCXVuY2hlY2tlZENvZGVQb2ludENvbXBhcmUoc2VsZiwgb3BlcmFuZCkKCQl9IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5jb2RlUG9pbnRDb21wYXJlOiBub24gc3RyaW5nIG9wZXJhbmQnLCBbb3BlcmFuZF0pCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isString_1(_operand), function () {
      return _uncheckedCodePointCompare_2(_self, _operand);
    }, function () {
      return _error_3(_self, "String>>codePointCompare: non string operand", [
        _operand,
      ]);
    });
  },
], [
  ["codePoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0SW50byEoY29kZVBvaW50LzEsIFtdKQoJfQ==",
  function (_self) {
    return _collectIntoInPlace_3(_self, _codePoint_1, []);
  },
], [
  ["collectIntoInPlace"],
  ["self", "aFunction/1", "aCollection"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmFDb2xsZWN0aW9uIHwKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhQ29sbGVjdGlvbi5hZGQhKGFGdW5jdGlvbihlYWNoKSkKCQl9OwoJCWFDb2xsZWN0aW9uCgl9",
  function (_self, _aFunction_1, _aCollection) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _aCollection",
    );

    _do_2(_self, function (_each) {
      return _addInPlace_2(_aCollection, _aFunction_1(_each));
    });
    return _aCollection;
  },
], [
  ["compare", "localeCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1N0cmluZy5pZiB7CgkJCXNlbGYudW5jaGVja2VkTG9jYWxlQ29tcGFyZShvcGVyYW5kKQoJCX0gewoJCQlzZWxmLmVycm9yKCdjb21wYXJlOiBvcGVyYW5kIG5vdCBzdHJpbmcnLCBbb3BlcmFuZF0pCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isString_1(_operand), function () {
      return _uncheckedLocaleCompare_2(_self, _operand);
    }, function () {
      return _error_3(_self, "compare: operand not string", [_operand]);
    });
  },
], [
  ["concatenation", "plusSignPlusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1N0cmluZy5pZiB7CgkJCXNlbGYudW5jaGVja2VkQ29uY2F0ZW5hdGlvbihvcGVyYW5kKQoJCX0gewoJCQlzZWxmLmVycm9yKCdjb25jYXRlbmF0aW9uOiBvcGVyYW5kIG5vdCBzdHJpbmcnLCBbb3BlcmFuZF0pCgkJfQoJfQ==",
  function (_self, _operand) {
    return _if_3(_isString_1(_operand), function () {
      return _uncheckedConcatenation_2(_self, _operand);
    }, function () {
      return _error_3(_self, "concatenation: operand not string", [_operand]);
    });
  },
], [
  ["contractTo"],
  ["self", "smallSize"],
  "eyA6c2VsZiA6c21hbGxTaXplIHwKCQkoc2VsZi5zaXplIDw9IHNtYWxsU2l6ZSkuaWYgewoJCQlzZWxmCgkJfSB7CgkJCShzbWFsbFNpemUgPCA1TCkuaWYgewoJCQkJc2VsZi5jb3B5RnJvbVRvKDFMLCBzbWFsbFNpemUpCgkJCX0gewoJCQkJbGV0IGxlZnRTaXplID0gc21hbGxTaXplIC0gMkwgLy8gMkw7CgkJCQlzZWxmLmNvcHlSZXBsYWNlRnJvbVRvV2l0aCgKCQkJCQlsZWZ0U2l6ZSArIDFMLAoJCQkJCXNlbGYuc2l6ZSAtIChzbWFsbFNpemUgLSBsZWZ0U2l6ZSAtIDNMKSwKCQkJCQknLi4uJwoJCQkJKQoJCQl9CgkJfQoJfQ==",
  function (_self, _smallSize) {
    return _if_3(
      _lessThanSignEqualsSign_2(_size_1(_self), _smallSize),
      function () {
        return _self;
      },
      function () {
        return _if_3(_lessThanSign_2(_smallSize, 5n), function () {
          return _copyFromTo_3(_self, 1n, _smallSize);
        }, function () {
          let _leftSize = _solidusSolidus_2(_hyphenMinus_2(_smallSize, 2n), 2n);
          return _copyReplaceFromToWith_4(
            _self,
            _plusSign_2(_leftSize, 1n),
            _hyphenMinus_2(
              _size_1(_self),
              _hyphenMinus_2(_hyphenMinus_2(_smallSize, _leftSize), 3n),
            ),
            "...",
          );
        });
      },
    );
  },
], [
  ["copyFromTo"],
  ["self", "start", "end"],
  "eyA6c2VsZiA6c3RhcnQgSW50ZWdlciA6ZW5kIEludGVnZXIgfAoJCXNlbGYuaW5jbHVkZXNJbmRleChzdGFydCkuaWZGYWxzZSB7CgkJCXNlbGYuZXJyb3IoJ2NvcHlGcm9tVG86IGludmFsaWQgc3RhcnQgaW5kZXgnLCBbc3RhcnQsIGVuZF0pCgkJfTsKCQlzZWxmLmluY2x1ZGVzSW5kZXgoZW5kKS5pZkZhbHNlIHsKCQkJc2VsZi5lcnJvcignY29weUZyb21UbzogaW52YWxpZCBlbmQgaW5kZXgnLCBbc3RhcnQsIGVuZF0pCgkJfTsKCQkoc3RhcnQgPiBlbmQpLmlmIHsKCQkJJycKCQl9IHsKCQkJc2VsZi51bmNoZWNrZWRDb3B5RnJvbVRvKHN0YXJ0LCBlbmQpCgkJfQoJfQ==",
  function (_self, _start, _end) {
    _start = _Integer_1(_start);
    _end = _Integer_1(_end);
    _ifFalse_2(_includesIndex_2(_self, _start), function () {
      return _error_3(_self, "copyFromTo: invalid start index", [_start, _end]);
    });
    _ifFalse_2(_includesIndex_2(_self, _end), function () {
      return _error_3(_self, "copyFromTo: invalid end index", [_start, _end]);
    });
    return _if_3(_greaterThanSign_2(_start, _end), function () {
      return "";
    }, function () {
      return _uncheckedCopyFromTo_3(_self, _start, _end);
    });
  },
], [
  ["copyReplaceFromToWith"],
  ["self", "start", "stop", "replacement"],
  "eyA6c2VsZiA6c3RhcnQgSW50ZWdlciA6c3RvcCBJbnRlZ2VyIDpyZXBsYWNlbWVudCBTdHJpbmcgfAoJCVsKCQkJc2VsZi5jb3B5RnJvbVRvKDFMLCBzdGFydCAtIDFMKSwKCQkJcmVwbGFjZW1lbnQsCgkJCXNlbGYuY29weUZyb21UbyhzdG9wICsgMUwsIHNlbGYuc2l6ZSkKCQldLnN0cmluZ0NhdGVuYXRlCgl9",
  function (_self, _start, _stop, _replacement) {
    _start = _Integer_1(_start);
    _stop = _Integer_1(_stop);
    _replacement = _String_1(_replacement);
    return _stringCatenate_1([
      _copyFromTo_3(_self, 1n, _hyphenMinus_2(_start, 1n)),
      _replacement,
      _copyFromTo_3(_self, _plusSign_2(_stop, 1n), _size_1(_self)),
    ]);
  },
], [
  ["countCharacters"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IDBMOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFuc3dlciA6PSBhbnN3ZXIgKyAxTAoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = 0n;
    _do_2(_self, function (_each) {
      return _answer = _plusSign_2(_answer, 1n);
    });
    return _answer;
  },
], [
  ["countUtf16CodeUnits"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIEJpZ0ludChwMS5sZW5ndGgpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.length);
  },
], [
  ["decapitalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDFbMC4wXS50b0xvd2VyQ2FzZSgpICsgcDEuc2xpY2UoMS4wKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1[0.0].toLowerCase() + p1.slice(1.0);
  },
], [
  ["difference"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jaGFyYWN0ZXJzLmRpZmZlcmVuY2UoCgkJCW9wZXJhbmQuY2hhcmFjdGVycwoJCSkuc3RyaW5nQ2F0ZW5hdGUKCX0=",
  function (_self, _operand) {
    return _stringCatenate_1(
      _difference_2(_characters_1(_self), _characters_1(_operand)),
    );
  },
], [
  ["displayString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CS8qIChTdHJpbmcsIEZ1bmN0aW9uKSAtPiBOaWwgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FGdW5jdGlvbl8xOwoJCWZvcihjb25zdCBlYWNoIG9mIHAxKSB7CgkJCXAyKGVhY2gpOwoJCX07CgkJPgoJCW5pbAoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    for (const each of p1) {
      p2(each);
    }
    return null;
  },
], [
  ["drop"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoYW5JbnRlZ2VyLmFicyA+PSBzZWxmLnNpemUpLmlmIHsKCQkJJycKCQl9IHsKCQkJYW5JbnRlZ2VyLmlzTmVnYXRpdmUuaWYgewoJCQkJc2VsZi5jb3B5RnJvbVRvKDFMLCBzZWxmLnNpemUgKyBhbkludGVnZXIpCgkJCX0gewoJCQkJc2VsZi5jb3B5RnJvbVRvKGFuSW50ZWdlciArIDFMLCBzZWxmLnNpemUpCgkJCX0KCQl9Cgl9",
  function (_self, _anInteger) {
    return _if_3(
      _greaterThanSignEqualsSign_2(_abs_1(_anInteger), _size_1(_self)),
      function () {
        return "";
      },
      function () {
        return _if_3(_isNegative_1(_anInteger), function () {
          return _copyFromTo_3(
            _self,
            1n,
            _plusSign_2(_size_1(_self), _anInteger),
          );
        }, function () {
          return _copyFromTo_3(
            _self,
            _plusSign_2(_anInteger, 1n),
            _size_1(_self),
          );
        });
      },
    );
  },
], [["empty"], ["unused"], "eyA6dW51c2VkIHwKCQknJwoJfQ==", function (_unused) {
  return "";
}], [
  ["encodeJson", "stringToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRFbmNvZGVKc29uCgl9",
  function (_self) {
    return _uncheckedEncodeJson_1(_self);
  },
], [
  ["endsWith"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hU3RyaW5nOwoJCWlmIChzbC5pc0pzU3RyaW5nKHAxKSkgewoJCQlyZXR1cm4gcDEuZW5kc1dpdGgocDIpOwoJCX0KCQk+CgkJc2VsZi5lcnJvcignU3RyaW5nPj5lbmRzV2l0aDogbm9uIHN0cmluZyBvcGVyYW5kJywgW2FTdHJpbmddKQoJfQ==",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    if (sl.isJsString(p1)) {
      return p1.endsWith(p2);
    }
    return _error_3(_self, "String>>endsWith: non string operand", [_aString]);
  },
], [
  ["equalIgnoringExtraWhitespace"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jaGFyYWN0ZXJzLmVxdWFsSWdub3JpbmdFeHRyYVdoaXRlc3BhY2UoCgkJCW9wZXJhbmQuY2hhcmFjdGVycywKCQkJaXNTZXBhcmF0b3IvMQoJCSkKCX0=",
  function (_self, _operand) {
    return _equalIgnoringExtraWhitespace_3(
      _characters_1(_self),
      _characters_1(_operand),
      _isSeparator_1,
    );
  },
], [
  ["findLastOccurrenceOfStringStartingAt"],
  ["self", "subString", "start"],
  "eyA6c2VsZiA6c3ViU3RyaW5nIDpzdGFydCB8CgkJbGV0IGxhc3QgPSBzZWxmLmZpbmRTdHJpbmdTdGFydGluZ0F0KHN1YlN0cmluZywgc3RhcnQpOwoJCShsYXN0ID0gMEwpLmlmIHsKCQkJMEwKCQl9IHsKCQkJbGV0IGFuc3dlciA9IG5pbDsKCQkJewoJCQkJbGFzdCA+IDBMCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWFuc3dlciA6PSBsYXN0OwoJCQkJbGFzdCA6PSBzZWxmLmZpbmRTdHJpbmdTdGFydGluZ0F0KHN1YlN0cmluZywgbGFzdCArIDFMKQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  function (_self, _subString, _start) {
    let _last = _findStringStartingAt_3(_self, _subString, _start);
    return _if_3(_equalsSign_2(_last, 0n), function () {
      return 0n;
    }, function () {
      let _answer = null;
      _whileTrue_2(function () {
        return _greaterThanSign_2(_last, 0n);
      }, function () {
        _answer = _last;
        return _last = _findStringStartingAt_3(
          _self,
          _subString,
          _plusSign_2(_last, 1n),
        );
      });
      return _answer;
    });
  },
], [
  ["findPreviousOccurrenceOfStringStartingAt"],
  ["self", "subString", "start"],
  "eyA6c2VsZiA6c3ViU3RyaW5nIDpzdGFydCB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nLCBJbnRlZ2VyKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9zdWJTdHJpbmc7CgkJY29uc3QgcDMgPSBfc3RhcnQ7CgkJY29uc3QgemVyb0luZGV4ID0gTnVtYmVyKHAzKSAtIDEuMDsKCQlyZXR1cm4gQmlnSW50KHAxLmxhc3RJbmRleE9mKHAyLCB6ZXJvSW5kZXgpICsgMS4wKTsKCQk+Cgl9",
  function (_self, _subString, _start) {
    const p1 = _self;
    const p2 = _subString;
    const p3 = _start;
    const zeroIndex = Number(p3) - 1.0;
    return BigInt(p1.lastIndexOf(p2, zeroIndex) + 1.0);
  },
], [
  ["findString"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5pbmRleE9mU3Vic3RyaW5nKGFTdHJpbmcpCgl9",
  function (_self, _aString) {
    return _indexOfSubstring_2(_self, _aString);
  },
], [
  ["findStringStartingAt"],
  ["self", "aString", "anInteger"],
  "eyA6c2VsZiA6YVN0cmluZyA6YW5JbnRlZ2VyIHwKCQlzZWxmLmluZGV4T2ZTdWJzdHJpbmdTdGFydGluZ0F0KAoJCQlhU3RyaW5nLAoJCQlhbkludGVnZXIKCQkpCgl9",
  function (_self, _aString, _anInteger) {
    return _indexOfSubstringStartingAt_3(_self, _aString, _anInteger);
  },
], [["first"], ["self"], "eyA6c2VsZiB8CgkJc2VsZlsxTF0KCX0=", function (_self) {
  return _at_2(_self, 1n);
}], [
  ["first"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNvcHlGcm9tVG8oMUwsIGFuSW50ZWdlcikKCX0=",
  function (_self, _anInteger) {
    return _copyFromTo_3(_self, 1n, _anInteger);
  },
], [
  ["firstBracketedComment"],
  ["self", "open", "close"],
  "eyA6c2VsZiA6b3BlbiA6Y2xvc2UgfAoJCXNlbGYuZmlyc3RCcmFja2V0ZWRDb21tZW50SWZBYnNlbnQob3BlbiwgY2xvc2UpIHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5maXJzdEJyYWNrZXRlZENvbW1lbnQ6IG5vIGNvbW1lbnQgZm91bmQnKQoJCX0KCX0=",
  function (_self, _open, _close) {
    return _firstBracketedCommentIfAbsent_4(_self, _open, _close, function () {
      return _error_2(_self, "String>>firstBracketedComment: no comment found");
    });
  },
], [
  ["firstBracketedCommentIfAbsent"],
  ["self", "open", "close", "aFunction/0"],
  "eyA6c2VsZiA6b3BlbiA6Y2xvc2UgOmFGdW5jdGlvbi8wIHwKCQlsZXQgc3RhcnQgPSBzZWxmLmZpbmRTdHJpbmcob3Blbik7CgkJbGV0IGVuZCA9IHNlbGYuZmluZFN0cmluZyhjbG9zZSk7CgkJKAoJCQlzdGFydCA9IDBMIHwgewoJCQkJZW5kID0gMEwKCQkJfQoJCSkuaWYgewoJCQlhRnVuY3Rpb24oKQoJCX0gewoJCQlzZWxmLmNvcHlGcm9tVG8oc3RhcnQgKyBvcGVuLnNpemUsIGVuZCAtIDFMKQoJCX0KCX0=",
  function (_self, _open, _close, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _open, _close, _aFunction_0",
    );

    let _start = _findString_2(_self, _open);
    let _end = _findString_2(_self, _close);
    return _if_3(
      _verticalLine_2(_equalsSign_2(_start, 0n), function () {
        return _equalsSign_2(_end, 0n);
      }),
      function () {
        return _aFunction_0();
      },
      function () {
        return _copyFromTo_3(
          _self,
          _plusSign_2(_start, _size_1(_open)),
          _hyphenMinus_2(_end, 1n),
        );
      },
    );
  },
], [
  ["firstHsComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdEhzQ29tbWVudElmQWJzZW50IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5maXJzdEhzQ29tbWVudDogbm8gY29tbWVudCBmb3VuZCcpCgkJfQoJfQ==",
  function (_self) {
    return _firstHsCommentIfAbsent_2(_self, function () {
      return _error_2(_self, "String>>firstHsComment: no comment found");
    });
  },
], [
  ["firstHsCommentIfAbsent"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuZmlyc3RCcmFja2V0ZWRDb21tZW50SWZBYnNlbnQoJ3stJywgJy19JywgYUZ1bmN0aW9uLzApCgl9",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );

    return _firstBracketedCommentIfAbsent_4(_self, "{-", "-}", _aFunction_0);
  },
], [
  ["firstMlComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdE1sQ29tbWVudElmQWJzZW50IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5maXJzdE1sQ29tbWVudDogbm8gY29tbWVudCBmb3VuZCcpCgkJfQoJfQ==",
  function (_self) {
    return _firstMlCommentIfAbsent_2(_self, function () {
      return _error_2(_self, "String>>firstMlComment: no comment found");
    });
  },
], [
  ["firstMlCommentIfAbsent"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuZmlyc3RCcmFja2V0ZWRDb21tZW50SWZBYnNlbnQoJygqJywgJyopJywgYUZ1bmN0aW9uLzApCgl9",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );

    return _firstBracketedCommentIfAbsent_4(_self, "(*", "*)", _aFunction_0);
  },
], [
  ["firstPliComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdFBsaUNvbW1lbnRJZkFic2VudCB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+Zmlyc3RQbGlDb21tZW50OiBubyBjb21tZW50IGZvdW5kJykKCQl9Cgl9",
  function (_self) {
    return _firstPliCommentIfAbsent_2(_self, function () {
      return _error_2(_self, "String>>firstPliComment: no comment found");
    });
  },
], [
  ["firstPliCommentIfAbsent"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuZmlyc3RCcmFja2V0ZWRDb21tZW50SWZBYnNlbnQoJy8qJywgJyovJywgYUZ1bmN0aW9uLzApCgl9",
  function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    );

    return _firstBracketedCommentIfAbsent_4(_self, "/*", "*/", _aFunction_0);
  },
], [
  ["format"],
  ["self", "arguments"],
  "eyA6c2VsZiA6YXJndW1lbnRzIHwKCQlsZXQgcGFydHMgPSBzZWxmLnNwbGl0T24oJyUnKTsKCQkoYXJndW1lbnRzLnNpemUgKyAxTCA9IHBhcnRzLnNpemUpLmlmIHsKCQkJcGFydHMucmlmZmxlKAoJCQkJYXJndW1lbnRzLmNvbGxlY3QoZGlzcGxheVN0cmluZy8xKQoJCQkpLnN0cmluZ0NhdGVuYXRlCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2Zvcm1hdDogaW5jb3JyZWN0IG51bWJlciBvZiBhcmd1bWVudHMnKQoJCX0KCX0=",
  function (_self, _arguments) {
    let _parts = _splitOn_2(_self, "%");
    return _if_3(
      _equalsSign_2(_plusSign_2(_size_1(_arguments), 1n), _size_1(_parts)),
      function () {
        return _stringCatenate_1(
          _riffle_2(_parts, _collect_2(_arguments, _displayString_1)),
        );
      },
      function () {
        return _error_2(_self, "format: incorrect number of arguments");
      },
    );
  },
], [
  ["fromRomanNumeral"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPSAnTicpLmlmIHsKCQkJMEwKCQl9IHsKCQkJbGV0IHZhbHVlID0gMEw7CgkJCWxldCB2MSA9IDBMOwoJCQlsZXQgdjIgPSAwTDsKCQkJbGV0IGxldHRlcnMgPSAnSVZYTENETScuYXNjaWlCeXRlQXJyYXk7CgkJCXNlbGYuYXNjaWlCeXRlQXJyYXkucmV2ZXJzZURvIHsgOmVhY2ggfAoJCQkJdjEgOj0gWzFMLCA1TCwgMTBMLCA1MEwsIDEwMEwsIDUwMEwsIDEwMDBMXS5hdChsZXR0ZXJzLmluZGV4T2YoZWFjaCkpOwoJCQkJKHYxID49IHYyKS5pZiB7CgkJCQkJdmFsdWUgOj0gdmFsdWUgKyB2MQoJCQkJfSB7CgkJCQkJdmFsdWUgOj0gdmFsdWUgLSB2MQoJCQkJfTsKCQkJCXYyIDo9IHYxCgkJCX07CgkJCXZhbHVlCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_equalsSign_2(_self, "N"), function () {
      return 0n;
    }, function () {
      let _value = 0n;
      let _v1 = 0n;
      let _v2 = 0n;
      let _letters = _asciiByteArray_1("IVXLCDM");
      _reverseDo_2(_asciiByteArray_1(_self), function (_each) {
        _v1 = _at_2(
          [1n, 5n, 10n, 50n, 100n, 500n, 1000n],
          _indexOf_2(_letters, _each),
        );
        _if_3(_greaterThanSignEqualsSign_2(_v1, _v2), function () {
          return _value = _plusSign_2(_value, _v1);
        }, function () {
          return _value = _hyphenMinus_2(_value, _v1);
        });
        return _v2 = _v1;
      });
      return _value;
    });
  },
], [
  ["hexString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc2NpaUJ5dGVBcnJheS5iYXNlMTZFbmNvZGUKCX0=",
  function (_self) {
    return _base16Encode_1(_asciiByteArray_1(_self));
  },
], [
  ["includesBy"],
  ["self", "letter", "aFunction/2"],
  "eyA6c2VsZiA6bGV0dGVyIDphRnVuY3Rpb24vMiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmluY2x1ZGVzQnkobGV0dGVyLmNoYXJhY3RlclN0cmluZywgYUZ1bmN0aW9uLzIpCgl9",
  function (_self, _letter, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _letter, _aFunction_2",
    );

    return _includesBy_3(
      _characters_1(_self),
      _characterString_1(_letter),
      _aFunction_2,
    );
  },
], [
  ["includesSubstring"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hU3RyaW5nOwoJCXJldHVybiBwMS5pbmNsdWRlcyhwMik7CgkJPgoJfQ==",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    return p1.includes(p2);
  },
], [
  ["indefiniteArticle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdC5pc1Zvd2VsLmlmIHsKCQkJJ2FuJwoJCX0gewoJCQknYScKCQl9Cgl9",
  function (_self) {
    return _if_3(_isVowel_1(_first_1(_self)), function () {
      return "an";
    }, function () {
      return "a";
    });
  },
], [
  ["indexOfSubstring"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hU3RyaW5nOwoJCXJldHVybiBCaWdJbnQocDEuaW5kZXhPZihwMikgKyAxLjApOwoJCT4KCX0=",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    return BigInt(p1.indexOf(p2) + 1.0);
  },
], [
  ["indexOfSubstringStartingAt"],
  ["self", "aString", "anInteger"],
  "eyA6c2VsZiA6YVN0cmluZyA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3RyaW5nLCBTdHJpbmcsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FTdHJpbmc7CgkJY29uc3QgcDMgPSBfYW5JbnRlZ2VyOwoJCWNvbnN0IHplcm9JbmRleCA9IE51bWJlcihwMykgLSAxLjA7CgkJcmV0dXJuIEJpZ0ludChwMS5pbmRleE9mKHAyLCB6ZXJvSW5kZXgpICsgMS4wKTsKCQk+Cgl9",
  function (_self, _aString, _anInteger) {
    const p1 = _self;
    const p2 = _aString;
    const p3 = _anInteger;
    const zeroIndex = Number(p3) - 1.0;
    return BigInt(p1.indexOf(p2, zeroIndex) + 1.0);
  },
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG8oc2VsZi5zaXplKQoJfQ==",
  function (_self) {
    return _to_2(1n, _size_1(_self));
  },
], [
  ["indicesOf"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5pc1N0cmluZy5pZiB7CgkJCWxldCBhbnN3ZXIgPSBbXTsKCQkJbGV0IGluZGV4ID0gMUw7CgkJCWxldCBlbmQgPSBzZWxmLnNpemU7CgkJCXsKCQkJCWluZGV4LmlzQmV0d2VlbigxTCwgZW5kKQoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlpbmRleCA6PSBzZWxmLmZpbmRTdHJpbmdTdGFydGluZ0F0KGFTdHJpbmcsIGluZGV4KTsKCQkJCShpbmRleCAhPSAwTCkuaWZUcnVlIHsKCQkJCQlhbnN3ZXIuYWRkIShpbmRleCk7CgkJCQkJaW5kZXggOj0gaW5kZXggKyAxTAoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIKCQl9IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5pbmRpY2VzT2Y6IG5vdCBhIHN0cmluZycsIFthU3RyaW5nXSkKCQl9Cgl9",
  function (_self, _aString) {
    return _if_3(_isString_1(_aString), function () {
      let _answer = [];
      let _index = 1n;
      let _end = _size_1(_self);
      _whileTrue_2(function () {
        return _isBetween_3(_index, 1n, _end);
      }, function () {
        _index = _findStringStartingAt_3(_self, _aString, _index);
        return _ifTrue_2(_exclamationMarkEqualsSign_2(_index, 0n), function () {
          _addInPlace_2(_answer, _index);
          return _index = _plusSign_2(_index, 1n);
        });
      });
      return _answer;
    }, function () {
      return _error_3(_self, "String>>indicesOf: not a string", [_aString]);
    });
  },
], [
  ["isAllWhiteSpace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogU3RyaW5nIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiAhL1teXHRcblxyIF0vLnRlc3QocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return !/[^\t\n\r ]/.test(p1);
  },
], [
  ["isAscii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5LmFsbFNhdGlzZnkoaXNBc2NpaUNvZGVQb2ludC8xKQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_utf8ByteArray_1(_self), _isAsciiCodePoint_1);
  },
], [
  ["isAscii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5LmFsbFNhdGlzZnkoaXNBc2NpaUNvZGVQb2ludC8xKQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_utf8ByteArray_1(_self), _isAsciiCodePoint_1);
  },
], [
  ["isBitVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5IHwgewoJCQlzZWxmLmlzQml0U3RyaW5nCgkJfQoJfQ==",
  function (_self) {
    return _verticalLine_2(_isEmpty_1(_self), function () {
      return _isBitString_1(_self);
    });
  },
], [
  ["isBlankLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5IHwgewoJCQlzZWxmLmFsbFNhdGlzZnkgeyA6ZWFjaCB8CgkJCQllYWNoLmlzU3BhY2UgfCB7CgkJCQkJZWFjaC5pc1RhYgoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _verticalLine_2(_isEmpty_1(_self), function () {
      return _allSatisfy_2(_self, function (_each) {
        return _verticalLine_2(_isSpace_1(_each), function () {
          return _isTab_1(_each);
        });
      });
    });
  },
], [
  ["isCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMUwgfCB7CgkJCXNlbGYuc2l6ZSA9IDJMICYgewoJCQkJc2VsZi5jb2RlUG9pbnRBdCgyKS5pc1V0ZjE2U3Vycm9nYXRlQ29kZVBvaW50CgkJCX0KCQl9Cgl9",
  function (_self) {
    return _verticalLine_2(_equalsSign_2(_size_1(_self), 1n), function () {
      return _ampersand_2(_equalsSign_2(_size_1(_self), 2n), function () {
        return _isUtf16SurrogateCodePoint_1(_codePointAt_2(_self, 2n));
      });
    });
  },
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMEwKCX0=",
  function (_self) {
    return _equalsSign_2(_size_1(_self), 0n);
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzSWRlbnRpY2FsKHNlbGYsIGFuT2JqZWN0KQoJfQ==",
  function (_self, _anObject) {
    return _isIdentical_2(_self, _anObject);
  },
], [
  ["isIdentical", "equalsSignEqualsSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9vcGVyYW5kOwoJCXJldHVybiBwMSA9PT0gcDI7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return p1 === p2;
  },
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isImmediateTypeName"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydOaWwnLCAnQm9vbGVhbicsICdGdW5jdGlvbicsICdGbG9hdCcsICdJbnRlZ2VyJywgJ1N0cmluZyddCgkJLmluY2x1ZGVzKHNlbGYpCgl9",
  function (_self) {
    return _includes_2([
      "Nil",
      "Boolean",
      "Function",
      "Float",
      "Integer",
      "String",
    ], _self);
  },
], [
  ["isInBasicMultilingualPlane"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3VudFV0ZjE2Q29kZVVuaXRzID0gc2VsZi5jb3VudENoYXJhY3RlcnMKCX0=",
  function (_self) {
    return _equalsSign_2(
      _countUtf16CodeUnits_1(_self),
      _countCharacters_1(_self),
    );
  },
], [
  ["isLiteral"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [
  ["isLowerCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogU3RyaW5nIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiAvXlthLXpdKyQvLnRlc3QocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return /^[a-z]+$/.test(p1);
  },
], [
  ["isNotEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5Lm5vdAoJfQ==",
  function (_self) {
    return _not_1(_isEmpty_1(_self));
  },
], [
  ["isPalindrome"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmlzUGFsaW5kcm9tZQoJfQ==",
  function (_self) {
    return _isPalindrome_1(_characters_1(_self));
  },
], [
  ["isPrefixOf"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5iZWdpbnNXaXRoKHNlbGYpCgl9",
  function (_self, _operand) {
    return _beginsWith_2(_operand, _self);
  },
], [
  ["isPrintableAscii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5LmFsbFNhdGlzZnkgeyA6ZWFjaCB8CgkJCWVhY2guaXNCZXR3ZWVuKDMyTCwgMTI2TCkKCQl9Cgl9",
  function (_self) {
    return _allSatisfy_2(_utf8ByteArray_1(_self), function (_each) {
      return _isBetween_3(_each, 32n, 126n);
    });
  },
], [
  ["isPunctuation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogU3RyaW5nIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiAvXHB7UHVuY3R1YXRpb259L3UudGVzdChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return /\p{Punctuation}/u.test(p1);
  },
], [
  ["isSameAs"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJKHNlbGYgPSBhU3RyaW5nKS5pZiB7CgkJCXRydWUKCQl9IHsKCQkJc2VsZi50b0xvd2VyQ2FzZSA9IGFTdHJpbmcudG9Mb3dlckNhc2UKCQl9Cgl9",
  function (_self, _aString) {
    return _if_3(_equalsSign_2(_self, _aString), function () {
      return true;
    }, function () {
      return _equalsSign_2(_toLowerCase_1(_self), _toLowerCase_1(_aString));
    });
  },
], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNDaGFyYWN0ZXIuaWYgewoJCQlhbk9iamVjdC5pc0NoYXJhY3RlciAmIHsKCQkJCXNlbGYuY29kZVBvaW50ID09IGFuT2JqZWN0LmNvZGVQb2ludAoJCQl9CgkJfSB7CgkJCXNlbGYgPT0gYW5PYmplY3QKCQl9Cgl9",
  function (_self, _anObject) {
    return _if_3(_isCharacter_1(_self), function () {
      return _ampersand_2(_isCharacter_1(_anObject), function () {
        return _equalsSignEqualsSign_2(
          _codePoint_1(_self),
          _codePoint_1(_anObject),
        );
      });
    }, function () {
      return _equalsSignEqualsSign_2(_self, _anObject);
    });
  },
], [
  ["isUpperCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIC9eW0EtWl0rJC8udGVzdChwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return /^[A-Z]+$/.test(p1);
  },
], [
  ["isWellFormed"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLmlzV2VsbEZvcm1lZCgpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.isWellFormed();
  },
], [
  ["last"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZltzZWxmLnNpemVdCgl9",
  function (_self) {
    return _at_2(_self, _size_1(_self));
  },
], [
  ["last"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCXNlbGYuY29weUZyb21UbyhzZWxmLnNpemUgLSBjb3VudCArIDFMLCBzZWxmLnNpemUpCgl9",
  function (_self, _count) {
    return _copyFromTo_3(
      _self,
      _plusSign_2(_hyphenMinus_2(_size_1(_self), _count), 1n),
      _size_1(_self),
    );
  },
], [
  ["lastIndexOfSubstring"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hU3RyaW5nOwoJCXJldHVybiBCaWdJbnQocDEubGFzdEluZGV4T2YocDIpICsgMS4wKTsKCQk+Cgl9",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    return BigInt(p1.lastIndexOf(p2) + 1.0);
  },
], [
  ["letterCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jaGFyYWN0ZXJzCgkJLnNlbGVjdChpc0xldHRlci8xKQoJCS5NdWx0aXNldCg9PSkKCQkuYXNzb2NpYXRpb25zCgkJLnNvcnQhKGlzR3JlYXRlck9yRXF1YWwvMiwgdmFsdWUvMSkKCX0=",
  function (_self) {
    return _sortInPlace_3(
      _associations_1(
        _Multiset_2(
          _select_2(_characters_1(_self), _isLetter_1),
          _equalsSignEqualsSign_2,
        ),
      ),
      _isGreaterOrEqual_2,
      _value_1,
    );
  },
], [
  ["letterCounts"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZgoJCS5jaGFyYWN0ZXJzCgkJLnNlbGVjdChpc0xldHRlci8xKQoJCS5wYXJ0aXRpb24obiwgMUwpCgkJLmNvbGxlY3Qoc3RyaW5nQ2F0ZW5hdGUvMSkKCQkuTXVsdGlzZXQoPT0pCgkJLmFzc29jaWF0aW9ucwoJCS5zb3J0IShpc0dyZWF0ZXJPckVxdWFsLzIsIHZhbHVlLzEpCgl9",
  function (_self, _n) {
    return _sortInPlace_3(
      _associations_1(
        _Multiset_2(
          _collect_2(
            _partition_3(_select_2(_characters_1(_self), _isLetter_1), _n, 1n),
            _stringCatenate_1,
          ),
          _equalsSignEqualsSign_2,
        ),
      ),
      _isGreaterOrEqual_2,
      _value_1,
    );
  },
], [
  ["letterNumber"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5uYW1lZEFscGhhYmV0LmluZGV4T2YoCgkJCXNlbGYudG9Mb3dlckNhc2UKCQkpCgl9",
  function (_self, _aString) {
    return _indexOf_2(_namedAlphabet_1(_aString), _toLowerCase_1(_self));
  },
], [
  ["lexicographicCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5sb2NhbGVDb21wYXJlKG9wZXJhbmQsICdlbicpCgl9",
  function (_self, _operand) {
    return _localeCompare_3(_self, _operand, "en");
  },
], [
  ["lexicographicallyLeastRotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmxleGljb2dyYXBoaWNhbGx5TGVhc3RSb3RhdGlvbi5zdHJpbmdKb2luCgl9",
  function (_self) {
    return _stringJoin_1(
      _lexicographicallyLeastRotation_1(_characters_1(_self)),
    );
  },
], [
  ["lineCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJMUwKCQl9IHsKCQkJbGV0IGFuc3dlciA9IHNlbGYubGluZUZlZWRDb3VudCArIDFMOwoJCQlzZWxmLmxhc3QuaXNMaW5lRmVlZC5pZlRydWUgewoJCQkJYW5zd2VyIDo9IGFuc3dlciAtIDFMCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  function (_self) {
    return _if_3(_isEmpty_1(_self), function () {
      return 1n;
    }, function () {
      let _answer = _plusSign_2(_lineFeedCount_1(_self), 1n);
      _ifTrue_2(_isLineFeed_1(_last_1(_self)), function () {
        return _answer = _hyphenMinus_2(_answer, 1n);
      });
      return _answer;
    });
  },
], [
  ["lineFeedCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3VudChpc0xpbmVGZWVkLzEpCgl9",
  function (_self) {
    return _count_2(_self, _isLineFeed_1);
  },
], [
  ["lines"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJW10KCQl9IHsKCQkJc2VsZi53aXRob3V0VHJhaWxpbmdMaW5lRmVlZC5zcGxpdE9uKCdcbicpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isEmpty_1(_self), function () {
      return [];
    }, function () {
      return _splitOn_2(_withoutTrailingLineFeed_1(_self), "\n");
    });
  },
], [
  ["localeCompare"],
  ["self", "operand", "locale"],
  "eyA6c2VsZiA6b3BlcmFuZCA6bG9jYWxlIHwKCQkoCgkJCW9wZXJhbmQuaXNTdHJpbmcgJiB7CgkJCQlsb2NhbGUuaXNTdHJpbmcKCQkJfQoJCSkuaWYgewoJCQlzZWxmLnVuY2hlY2tlZExvY2FsZUNvbXBhcmUob3BlcmFuZCwgbG9jYWxlKQoJCX0gewoJCQlzZWxmLmVycm9yKAoJCQkJJ2xvY2FsZUNvbXBhcmU6IG5vbiBzdHJpbmcgb3BlcmFuZCBvciBpbnZhbGlkIGxvY2FsZScsCgkJCQlbb3BlcmFuZCwgbG9jYWxlXQoJCQkpCgkJfQoJfQ==",
  function (_self, _operand, _locale) {
    return _if_3(
      _ampersand_2(_isString_1(_operand), function () {
        return _isString_1(_locale);
      }),
      function () {
        return _uncheckedLocaleCompare_3(_self, _operand, _locale);
      },
      function () {
        return _error_3(
          _self,
          "localeCompare: non string operand or invalid locale",
          [_operand, _locale],
        );
      },
    );
  },
], [
  ["localeCompare"],
  ["locale"],
  "eyA6bG9jYWxlIHwKCQl7IDpzZWxmIDpvcGVyYW5kIHwKCQkJbG9jYWxlQ29tcGFyZShzZWxmLCBvcGVyYW5kLCBsb2NhbGUpCgkJfQoJfQ==",
  function (_locale) {
    return function (_self, _operand) {
      return _localeCompare_3(_self, _operand, _locale);
    };
  },
], [
  ["namedAlphabet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdlbmdsaXNoJyAtPiB7CgkJCQkJWwoJCQkJCQknYScgJ2InICdjJyAnZCcgJ2UnICdmJyAnZycgJ2gnICdpJyAnaicKCQkJCQkJJ2snICdsJyAnbScgJ24nICdvJyAncCcgJ3EnICdyJyAncycgJ3QnCgkJCQkJCSd1JyAndicgJ3cnICd4JyAneScgJ3onCgkJCQkJXQoJCQkJfSwKCQkJCSdncmVlaycgLT4gewoJCQkJCVsKCQkJCQkJJ86xJyAnzrInICfOsycgJ860JyAnzrUnICfOticgJ863JyAnzrgnICfOuScgJ866JwoJCQkJCQknzrsnICfOvCcgJ869JyAnzr4nICfOvycgJ8+AJyAnz4EnICfPgycgJ8+EJyAnz4UnCgkJCQkJCSfPhicgJ8+HJyAnz4gnICfPiScKCQkJCQldCgkJCQl9CgkJCV0KCQkpIHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5uYW1lZEFscGhhYmV0OiB1bmtub3duIGFscGhhYmV0JykKCQl9Cgl9",
  function (_self) {
    return _caseOf_3(_self, [
      _hyphenMinusGreaterThanSign_2("english", function () {
        return [
          "a",
          "b",
          "c",
          "d",
          "e",
          "f",
          "g",
          "h",
          "i",
          "j",
          "k",
          "l",
          "m",
          "n",
          "o",
          "p",
          "q",
          "r",
          "s",
          "t",
          "u",
          "v",
          "w",
          "x",
          "y",
          "z",
        ];
      }),
      _hyphenMinusGreaterThanSign_2("greek", function () {
        return [
          "α",
          "β",
          "γ",
          "δ",
          "ε",
          "ζ",
          "η",
          "θ",
          "ι",
          "κ",
          "λ",
          "μ",
          "ν",
          "ξ",
          "ο",
          "π",
          "ρ",
          "σ",
          "τ",
          "υ",
          "φ",
          "χ",
          "ψ",
          "ω",
        ];
      }),
    ], function () {
      return _error_2(_self, "String>>namedAlphabet: unknown alphabet");
    });
  },
], [
  ["naturalCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1N0cmluZy5pZiB7CgkJCXVuY2hlY2tlZE5hdHVyYWxDb21wYXJlKHNlbGYsIG9wZXJhbmQpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+bmF0dXJhbENvbXBhcmU6IG5vbiBzdHJpbmcgb3BlcmFuZCcsIFtvcGVyYW5kXSkKCQl9Cgl9",
  function (_self, _operand) {
    return _if_3(_isString_1(_operand), function () {
      return _uncheckedNaturalCompare_2(_self, _operand);
    }, function () {
      return _error_3(_self, "String>>naturalCompare: non string operand", [
        _operand,
      ]);
    });
  },
], [
  ["nonCopyingTake"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoc2VsZi5zaXplIDw9IGFuSW50ZWdlcikuaWYgewoJCQlzZWxmCgkJfSB7CgkJCXNlbGYuY29weUZyb21UbygxTCwgYW5JbnRlZ2VyKQoJCX0KCX0=",
  function (_self, _anInteger) {
    return _if_3(
      _lessThanSignEqualsSign_2(_size_1(_self), _anInteger),
      function () {
        return _self;
      },
      function () {
        return _copyFromTo_3(_self, 1n, _anInteger);
      },
    );
  },
], [
  ["normalizeWhitespace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogU3RyaW5nIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLnJlcGxhY2UoL1xzKy9nLCAnICcpLnRyaW0oKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.replace(/\s+/g, " ").trim();
  },
], [
  ["nub"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNlZW4gPSBTZXQoW10sID09KTsKCQlzZWxmLnNlbGVjdCB7IDplYWNoIHwKCQkJc2Vlbi5pZkFic2VudEFkZCEoZWFjaCkKCQl9Cgl9",
  function (_self) {
    let _seen = _Set_2([], _equalsSignEqualsSign_2);
    return _select_2(_self, function (_each) {
      return _ifAbsentAddInPlace_2(_seen, _each);
    });
  },
], [
  ["nubSieve"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLm51YlNpZXZlKD09KQoJfQ==",
  function (_self) {
    return _nubSieve_2(_characters_1(_self), _equalsSignEqualsSign_2);
  },
], [
  ["occurrencesOf"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5pc1N0cmluZy5pZiB7CgkJCWxldCBpbmRleCA9IDFMOwoJCQlsZXQgZW5kID0gc2VsZi5zaXplOwoJCQlsZXQgdGFsbHkgPSAwTDsKCQkJewoJCQkJaW5kZXguaXNCZXR3ZWVuKDFMLCBlbmQpCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWluZGV4IDo9IHNlbGYuZmluZFN0cmluZ1N0YXJ0aW5nQXQoYVN0cmluZywgaW5kZXgpOwoJCQkJKGluZGV4ICE9IDBMKS5pZlRydWUgewoJCQkJCXRhbGx5IDo9IHRhbGx5ICsgMUw7CgkJCQkJaW5kZXggOj0gaW5kZXggKyAxTAoJCQkJfQoJCQl9OwoJCQl0YWxseQoJCX0gewoJCQlzZWxmLmVycm9yKCdTdHJpbmc+Pm9jY3VycmVuY2VzT2Y6IG5vdCBhIHN0cmluZycsIFthU3RyaW5nXSkKCQl9Cgl9",
  function (_self, _aString) {
    return _if_3(_isString_1(_aString), function () {
      let _index = 1n;
      let _end = _size_1(_self);
      let _tally = 0n;
      _whileTrue_2(function () {
        return _isBetween_3(_index, 1n, _end);
      }, function () {
        _index = _findStringStartingAt_3(_self, _aString, _index);
        return _ifTrue_2(_exclamationMarkEqualsSign_2(_index, 0n), function () {
          _tally = _plusSign_2(_tally, 1n);
          return _index = _plusSign_2(_index, 1n);
        });
      });
      return _tally;
    }, function () {
      return _error_3(_self, "String>>occurrencesOf: not a string", [_aString]);
    });
  },
], [
  ["onCharacters"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY2hhcmFjdGVycy5hRnVuY3Rpb24uc3RyaW5nQ2F0ZW5hdGUKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _stringCatenate_1(_aFunction_1(_characters_1(_self)));
  },
], [
  ["onCharactersList"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY2hhcmFjdGVycy5hRnVuY3Rpb24uY29sbGVjdChzdHJpbmdDYXRlbmF0ZS8xKQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _collect_2(_aFunction_1(_characters_1(_self)), _stringCatenate_1);
  },
], [
  ["onCodePoints"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29kZVBvaW50cy5hRnVuY3Rpb24uZnJvbUNvZGVQb2ludHMKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _fromCodePoints_1(_aFunction_1(_codePoints_1(_self)));
  },
], [
  ["padLeft"],
  ["self", "aList", "aString"],
  "eyA6c2VsZiA6YUxpc3QgOmFTdHJpbmcgfAoJCTxwcmltaXRpdmU6CS8qIChTdHJpbmcsIFtJbnRlZ2VyXSwgU3RyaW5nKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FMaXN0OwoJCWNvbnN0IHAzID0gX2FTdHJpbmc7CgkJcmV0dXJuIHAxLnBhZFN0YXJ0KE51bWJlcihwMlswLjBdKSwgcDMpOwoJCT4KCX0=",
  function (_self, _aList, _aString) {
    const p1 = _self;
    const p2 = _aList;
    const p3 = _aString;
    return p1.padStart(Number(p2[0.0]), p3);
  },
], [
  ["padRight"],
  ["self", "aList", "aString"],
  "eyA6c2VsZiA6YUxpc3QgOmFTdHJpbmcgfAoJCTxwcmltaXRpdmU6CS8qIChTdHJpbmcsIFtJbnRlZ2VyXSwgU3RyaW5nKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FMaXN0OwoJCWNvbnN0IHAzID0gX2FTdHJpbmc7CgkJcmV0dXJuIHAxLnBhZEVuZChOdW1iZXIocDJbMC4wXSksIHAzKTsKCQk+Cgl9",
  function (_self, _aList, _aString) {
    const p1 = _self;
    const p2 = _aList;
    const p3 = _aString;
    return p1.padEnd(Number(p2[0.0]), p3);
  },
], [
  ["paragraphAtIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGZbaW5kZXhdLmlzTGluZUZlZWQuaWYgewoJCQlzZWxmLnBhcmFncmFwaEF0SW5kZXgoaW5kZXggLSAxTCkKCQl9IHsKCQkJbGV0IGJlZm9yZUluZGV4ID0gc2VsZi5maW5kUHJldmlvdXNPY2N1cnJlbmNlT2ZTdHJpbmdTdGFydGluZ0F0KCdcblxuJywgaW5kZXggLSAxTCk7CgkJCWxldCBhZnRlckluZGV4ID0gc2VsZi5maW5kU3RyaW5nU3RhcnRpbmdBdCgnXG5cbicsIGluZGV4KTsKCQkJbGV0IHN0YXJ0ID0gKGJlZm9yZUluZGV4IDwgMUwpLmlmIHsgMUwgfSB7IGJlZm9yZUluZGV4ICsgMkwgfTsKCQkJbGV0IGVuZCA9IChhZnRlckluZGV4IDwgMUwpLmlmIHsgc2VsZi5zaXplIH0geyBhZnRlckluZGV4IH07CgkJCXNlbGYuY29weUZyb21UbyhzdGFydCwgZW5kKQoJCX0KCX0=",
  function (_self, _index) {
    return _if_3(_isLineFeed_1(_at_2(_self, _index)), function () {
      return _paragraphAtIndex_2(_self, _hyphenMinus_2(_index, 1n));
    }, function () {
      let _beforeIndex = _findPreviousOccurrenceOfStringStartingAt_3(
        _self,
        "\n\n",
        _hyphenMinus_2(_index, 1n),
      );
      let _afterIndex = _findStringStartingAt_3(_self, "\n\n", _index);
      let _start = _if_3(_lessThanSign_2(_beforeIndex, 1n), function () {
        return 1n;
      }, function () {
        return _plusSign_2(_beforeIndex, 2n);
      });
      let _end = _if_3(_lessThanSign_2(_afterIndex, 1n), function () {
        return _size_1(_self);
      }, function () {
        return _afterIndex;
      });
      return _copyFromTo_3(_self, _start, _end);
    });
  },
], [
  ["paragraphs"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gW1N0cmluZ10gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5zcGxpdCgnXG5cbicpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.split("\n\n");
  },
], [
  ["parseIni"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gUmVjb3JkICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gc2wucGFyc2VJbmkocDEsICdTdHJpbmc+PnBhcnNlSW5pJyk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sl.parseIni(p1, "String>>parseIni");
  },
], [
  ["parseJson"],
  ["self", "elseClause/0"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZS8wIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3RyaW5nLCBGdW5jdGlvbikgLT4gSnNvbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfZWxzZUNsYXVzZV8wOwoJCWxldCByID0gbnVsbDsKCQl0cnkgewoJCQlyID0gSlNPTi5wYXJzZSgKCQkJCXAxLAoJCQkJKF9rZXksIHZhbHVlLCBjb250ZXh0KSA9PiB7CgkJCQkJaWYgKHNsLmlzSnNGbG9hdCh2YWx1ZSkpIHsKCQkJCQkJY29uc3QgdGV4dCA9IGNvbnRleHQuc291cmNlOwoJCQkJCQljb25zdCBpc0Zsb2F0ID0gKAoJCQkJCQkJdGV4dC5pbmNsdWRlcygnLicpCgkJCQkJCQl8fCB0ZXh0LnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoJ2UnKQoJCQkJCQkpOwoJCQkJCQlyZXR1cm4gaXNGbG9hdCA/IHZhbHVlIDogQmlnSW50KHRleHQpOwoJCQkJCX0KCQkJCQlyZXR1cm4gdmFsdWU7CgkJCQl9CgkJCSk7CgkJfSBjYXRjaCAoX3VudXNlZCkgewoJCQlyZXR1cm4gcDIoKTsKCQl9OwoJCXJldHVybiByOwoJCT4KCX0=",
  function (_self, _elseClause_0) {
    sl.splArityCheck(
      _elseClause_0,
      0,
      "Function definition: _self, _elseClause_0",
    );
    const p1 = _self;
    const p2 = _elseClause_0;
    let r = null;
    try {
      r = JSON.parse(
        p1,
        (_key, value, context) => {
          if (sl.isJsFloat(value)) {
            const text = context.source;
            const isFloat = text.includes(".") ||
              text.toLowerCase().includes("e");
            return isFloat ? value : BigInt(text);
          }
          return value;
        },
      );
    } catch (_unused) {
      return p2();
    }
    return r;
  },
], [
  ["parseJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYXJzZUpzb24gewoJCQlzZWxmLmVycm9yKCdwYXJzZUpzb24nKQoJCX0KCX0=",
  function (_self) {
    return _parseJson_2(_self, function () {
      return _error_2(_self, "parseJson");
    });
  },
], [
  ["partition"],
  ["self", "n", "d"],
  "eyA6c2VsZiA6biA6ZCB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJbGV0IHAgPSBbXTsKCQlsZXQgaSA9IDFMOwoJCWxldCBqID0gbjsKCQl7CgkJCWogPD0gawoJCX0ud2hpbGVUcnVlIHsKCQkJcC5hZGQhKHNlbGYuY29weUZyb21UbyhpLCBqKSk7CgkJCWkgOj0gaSArIGQ7CgkJCWogOj0gaiArIGQKCQl9OwoJCXAKCX0=",
  function (_self, _n, _d) {
    let _k = _size_1(_self);
    let _p = [];
    let _i = 1n;
    let _j = _n;
    _whileTrue_2(function () {
      return _lessThanSignEqualsSign_2(_j, _k);
    }, function () {
      _addInPlace_2(_p, _copyFromTo_3(_self, _i, _j));
      _i = _plusSign_2(_i, _d);
      return _j = _plusSign_2(_j, _d);
    });
    return _p;
  },
], [
  ["partition"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5wYXJ0aXRpb24obiwgbikKCX0=",
  function (_self, _n) {
    return _partition_3(_self, _n, _n);
  },
], [
  ["prefixes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5MaXN0LnByZWZpeGVzLmNvbGxlY3QoU3RyaW5nLzEpCgl9",
  function (_self) {
    return _collect_2(_prefixes_1(_List_1(_self)), _String_1);
  },
], [
  ["printLine", "postLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnByaW50TGluZShzZWxmKQoJfQ==",
  function (_self) {
    return _printLine_2(_system, _self);
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydzaXplJ10KCX0=",
  function (_self) {
    return ["size"];
  },
], [
  ["removeDiacritics"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEubm9ybWFsaXplKCJORktEIikucmVwbGFjZSgvW1x1MDMwMC1cdTAzNmZdL2csICcnKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  },
], [
  ["removePunctuation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucmVwbGFjZSgvXHB7UHVuY3R1YXRpb259L2d1LCAnJyk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.replace(/\p{Punctuation}/gu, "");
  },
], [
  ["removeQuotationMarks"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucmVwbGFjZSgvW1x1MDAyMlx1MDAyN10vZ3UsICcnKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.replace(/[\u0022\u0027]/gu, "");
  },
], [
  ["replaceApostropheWithRightSingleQuotationMark"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucmVwbGFjZSgiXHV7Mjd9IiwgIlx1ezIwMTl9Iik7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.replace("\u{27}", "\u{2019}");
  },
], [
  ["replaceString"],
  ["self", "stringToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6c3RyaW5nVG9GaW5kIFN0cmluZyA6c3RyaW5nVG9SZXBsYWNlV2l0aCBTdHJpbmcgfAoJCXNlbGYudW5jaGVja2VkUmVwbGFjZVN0cmluZyhzdHJpbmdUb0ZpbmQsIHN0cmluZ1RvUmVwbGFjZVdpdGgpCgl9",
  function (_self, _stringToFind, _stringToReplaceWith) {
    _stringToFind = _String_1(_stringToFind);
    _stringToReplaceWith = _String_1(_stringToReplaceWith);
    return _uncheckedReplaceString_3(
      _self,
      _stringToFind,
      _stringToReplaceWith,
    );
  },
], [
  ["replaceStringAll"],
  ["self", "stringToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6c3RyaW5nVG9GaW5kIFN0cmluZyA6c3RyaW5nVG9SZXBsYWNlV2l0aCBTdHJpbmcgfAoJCXNlbGYudW5jaGVja2VkUmVwbGFjZVN0cmluZ0FsbChzdHJpbmdUb0ZpbmQsIHN0cmluZ1RvUmVwbGFjZVdpdGgpCgl9",
  function (_self, _stringToFind, _stringToReplaceWith) {
    _stringToFind = _String_1(_stringToFind);
    _stringToReplaceWith = _String_1(_stringToReplaceWith);
    return _uncheckedReplaceStringAll_3(
      _self,
      _stringToFind,
      _stringToReplaceWith,
    );
  },
], [
  ["rotateLeft"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlsZXQgbiA9IGFuSW50ZWdlciAlIGs7CgkJKG4gPSAwTCkuaWYgewoJCQlzZWxmCgkJfSB7CgkJCShuID4gMEwpLmlmIHsKCQkJCXNlbGYuYWxsQnV0Rmlyc3QobikgKysgc2VsZi5maXJzdChuKQoJCQl9IHsKCQkJCXNlbGYuZmlyc3QobikgKysgc2VsZi5hbGxCdXRGaXJzdChuKQoJCQl9CgkJfQoJfQ==",
  function (_self, _anInteger) {
    let _k = _size_1(_self);
    let _n = _percentSign_2(_anInteger, _k);
    return _if_3(_equalsSign_2(_n, 0n), function () {
      return _self;
    }, function () {
      return _if_3(_greaterThanSign_2(_n, 0n), function () {
        return _plusSignPlusSign_2(
          _allButFirst_2(_self, _n),
          _first_2(_self, _n),
        );
      }, function () {
        return _plusSignPlusSign_2(
          _first_2(_self, _n),
          _allButFirst_2(_self, _n),
        );
      });
    });
  },
], [
  ["rotateRight"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnJvdGF0ZUxlZnQoYW5JbnRlZ2VyLm5lZ2F0ZSkKCX0=",
  function (_self, _anInteger) {
    return _rotateLeft_2(_self, _negate_1(_anInteger));
  },
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBsaXN0ID0gW107CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGVhY2gpLmlmVHJ1ZSB7CgkJCQlsaXN0LmFkZCEoZWFjaCkKCQkJfQoJCX07CgkJbGlzdC5zdHJpbmdDYXRlbmF0ZQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _list = [];
    _do_2(_self, function (_each) {
      return _ifTrue_2(_aFunction_1(_each), function () {
        return _addInPlace_2(_list, _each);
      });
    });
    return _stringCatenate_1(_list);
  },
], [
  ["sentences"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gW1N0cmluZ10gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBzbC5zdHJpbmdUb1NlbnRlbmNlcyhwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return sl.stringToSentences(p1);
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["sortCharacterCode"],
  ["self", "encoding"],
  "eyA6c2VsZiA6ZW5jb2RpbmcgfAoJCXNlbGYudG9DaGFyYWN0ZXJDb2RlKGVuY29kaW5nKS5zb3J0IS5mcm9tQ2hhcmFjdGVyQ29kZShlbmNvZGluZykKCX0=",
  function (_self, _encoding) {
    return _fromCharacterCode_2(
      _sortInPlace_1(_toCharacterCode_2(_self, _encoding)),
      _encoding,
    );
  },
], [
  ["sortCharacters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLnNvcnQhLnN0cmluZ0pvaW4KCX0=",
  function (_self) {
    return _stringJoin_1(_sortInPlace_1(_characters_1(_self)));
  },
], [
  ["sortCodePoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnRzLnNvcnQhLmZyb21Db2RlUG9pbnRzCgl9",
  function (_self) {
    return _fromCodePoints_1(_sortInPlace_1(_codePoints_1(_self)));
  },
], [
  ["splitOnLimitedTo"],
  ["self", "aString", "count"],
  "eyA6c2VsZiA6YVN0cmluZyA6Y291bnQgfAoJCTxwcmltaXRpdmU6CS8qIChTdHJpbmcsIFN0cmluZywgSW50ZWdlcikgLT4gW1N0cmluZ10gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FTdHJpbmc7CgkJY29uc3QgcDMgPSBfY291bnQ7CgkJcmV0dXJuIHAxLnNwbGl0KHAyLCBOdW1iZXIocDMpKTsKCQk+Cgl9",
  function (_self, _aString, _count) {
    const p1 = _self;
    const p2 = _aString;
    const p3 = _count;
    return p1.split(p2, Number(p3));
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gYCcke3AxfSdgOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return `'${p1}'`;
  },
], [
  ["stringInsert"],
  ["s1", "s2", "n"],
  "eyA6czEgOnMyIDpuIHwKCQluLmlzTmVnYXRpdmUuaWZUcnVlIHsKCQkJbiA6PSBzMS5zaXplICsgbiArIDJMCgkJfTsKCQlbCgkJCXMxLnRha2UobiAtIDFMKSwKCQkJczIsCgkJCXMxLmRyb3AobiAtIDFMKQoJCV0uc3RyaW5nQ2F0ZW5hdGUKCX0=",
  function (_s1, _s2, _n) {
    _ifTrue_2(_isNegative_1(_n), function () {
      return _n = _plusSign_2(_plusSign_2(_size_1(_s1), _n), 2n);
    });
    return _stringCatenate_1([
      _take_2(_s1, _hyphenMinus_2(_n, 1n)),
      _s2,
      _drop_2(_s1, _hyphenMinus_2(_n, 1n)),
    ]);
  },
], [
  ["stringLength", "size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3VudFV0ZjE2Q29kZVVuaXRzCgl9",
  function (_self) {
    return _countUtf16CodeUnits_1(_self);
  },
], [
  ["stringRepeat", "repeat"],
  ["s", "n", "m"],
  "eyA6cyA6biA6bSB8CgkJbGV0IGsgPSBzLnNpemU7CgkJbGV0IHEgPSBtIC8vIGs7CgkJbGV0IHIgPSBtIFxcIGs7CgkJKAoJCQlbc10ucmVwbGljYXRlKHEpICsrIFtzLnRha2UocildCgkJKS5zdHJpbmdKb2luCgl9",
  function (_s, _n, _m) {
    let _k = _size_1(_s);
    let _q = _solidusSolidus_2(_m, _k);
    let _r = _reverseSolidusReverseSolidus_2(_m, _k);
    return _stringJoin_1(
      _plusSignPlusSign_2(_replicate_2([_s], _q), [_take_2(_s, _r)]),
    );
  },
], [
  ["stringRepeat", "repeat"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3RyaW5nLCBJbnRlZ2VyKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2FuSW50ZWdlcjsKCQlyZXR1cm4gcDEucmVwZWF0KE51bWJlcihwMikpOwoJCT4KCQkvKiBMaXN0KG4sIHNlbGYpLnN0cmluZ0NhdGVuYXRlICovCgl9",
  function (_self, _anInteger) {
    const p1 = _self;
    const p2 = _anInteger;
    return p1.repeat(Number(p2));
  },
], [
  ["stringReverse", "reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vbkNoYXJhY3RlcnMocmV2ZXJzZS8xKQoJfQ==",
  function (_self) {
    return _onCharacters_2(_self, _reverse_1);
  },
], [
  ["stringSplit", "splitOn"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBbU3RyaW5nXSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYVN0cmluZzsKCQlyZXR1cm4gcDEuc3BsaXQocDIpOwoJCT4KCX0=",
  function (_self, _aString) {
    const p1 = _self;
    const p2 = _aString;
    return p1.split(p2);
  },
], [
  ["suffixes"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGlzdChzZWxmKS5zdWZmaXhlcy5jb2xsZWN0KFN0cmluZy8xKQoJfQ==",
  function (_self) {
    return _collect_2(_suffixes_1(_List_1(_self)), _String_1);
  },
], [
  ["take", "truncateTo"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNvcHlGcm9tVG8oMUwsIGFuSW50ZWdlci5taW4oc2VsZi5zaXplKSkKCX0=",
  function (_self, _anInteger) {
    return _copyFromTo_3(_self, 1n, _min_2(_anInteger, _size_1(_self)));
  },
], [
  ["takeDrop"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCVtzZWxmLnRha2UoY291bnQpLCBzZWxmLmRyb3AoY291bnQpXQoJfQ==",
  function (_self, _count) {
    return [_take_2(_self, _count), _drop_2(_self, _count)];
  },
], [
  ["toCharacterCode"],
  ["self", "encoding"],
  "eyA6c2VsZiA6ZW5jb2RpbmcgfAoJCWVuY29kaW5nLmNhc2VPZigKCQkJWwoJCQkJJ0FzY2lpJyAtPiB7IHNlbGYuYXNjaWlMaXN0IH0sCgkJCQknVXRmOCcgLT4geyBzZWxmLnV0ZjhMaXN0IH0sCgkJCQknVXRmMTYnIC0+IHsgc2VsZi51dGYxNkxpc3QgfQoJCQldCgkJKQoJfQ==",
  function (_self, _encoding) {
    return _caseOf_2(_encoding, [
      _hyphenMinusGreaterThanSign_2("Ascii", function () {
        return _asciiList_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2("Utf8", function () {
        return _utf8List_1(_self);
      }),
      _hyphenMinusGreaterThanSign_2("Utf16", function () {
        return _utf16List_1(_self);
      }),
    ]);
  },
], [
  ["toLowerCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudG9Mb3dlckNhc2UoKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.toLowerCase();
  },
], [
  ["toUpperCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudG9VcHBlckNhc2UoKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.toUpperCase();
  },
], [
  ["trim"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudHJpbSgpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.trim();
  },
], [
  ["uncheckedAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuY29kZVBvaW50QXQoaW5kZXgpLmZyb21Db2RlUG9pbnQKCX0=",
  function (_self, _index) {
    return _fromCodePoint_1(_codePointAt_2(_self, _index));
  },
], [
  ["uncheckedCodePointCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9vcGVyYW5kOwoJCXJldHVybiAocDEgPT09IHAyKSA/IDBuIDogKChwMSA8IHAyKSA/IC0xbiA6IDFuKTsKCQk+Cgl9",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return (p1 === p2) ? 0n : ((p1 < p2) ? -1n : 1n);
  },
], [
  ["uncheckedConcatenation"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJcmV0dXJuIHAxICsgcDI7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return p1 + p2;
  },
], [
  ["uncheckedCopyFromTo"],
  ["self", "start", "end"],
  "eyA6c2VsZiA6c3RhcnQgOmVuZCB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgSW50ZWdlciwgSW50ZWdlcikgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9zdGFydDsKCQljb25zdCBwMyA9IF9lbmQ7CgkJcmV0dXJuIHAxLnN1YnN0cmluZyhOdW1iZXIocDIpIC0gMS4wLCBOdW1iZXIocDMpKTsKCQk+Cgl9",
  function (_self, _start, _end) {
    const p1 = _self;
    const p2 = _start;
    const p3 = _end;
    return p1.substring(Number(p2) - 1.0, Number(p3));
  },
], [
  ["uncheckedLocaleCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9vcGVyYW5kOwoJCWNvbnN0IG4gPSBwMS5sb2NhbGVDb21wYXJlKHAyKTsKCQlyZXR1cm4gKG4gPCAwLjApID8gLTFuIDogKChuID09PSAwLjApID8gMG4gOiAxbik7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    const n = p1.localeCompare(p2);
    return (n < 0.0) ? -1n : ((n === 0.0) ? 0n : 1n);
  },
], [
  ["uncheckedLocaleCompare"],
  ["self", "operand", "locale"],
  "eyA6c2VsZiA6b3BlcmFuZCA6bG9jYWxlIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3RyaW5nLCBTdHJpbmcsIFN0cmluZykgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfb3BlcmFuZDsKCQljb25zdCBwMyA9IF9sb2NhbGU7CgkJY29uc3QgbiA9IHAxLmxvY2FsZUNvbXBhcmUocDIsIHAzKTsKCQlyZXR1cm4gKG4gPCAwLjApID8gLTFuIDogKChuID09PSAwLjApID8gMG4gOiAxbik7CgkJPgoJfQ==",
  function (_self, _operand, _locale) {
    const p1 = _self;
    const p2 = _operand;
    const p3 = _locale;
    const n = p1.localeCompare(p2, p3);
    return (n < 0.0) ? -1n : ((n === 0.0) ? 0n : 1n);
  },
], [
  ["uncheckedNaturalCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZywgU3RyaW5nKSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9vcGVyYW5kOwoJCWNvbnN0IG4gPSBwMS5sb2NhbGVDb21wYXJlKHAyLCB1bmRlZmluZWQsIHsgbnVtZXJpYzogdHJ1ZSB9KTsKCQlyZXR1cm4gKG4gPCAwLjApID8gLTFuIDogKChuID09PSAwLjApID8gMG4gOiAxbik7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    const n = p1.localeCompare(p2, undefined, { numeric: true });
    return (n < 0.0) ? -1n : ((n === 0.0) ? 0n : 1n);
  },
], [
  ["uncheckedReplaceString"],
  ["self", "stringToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6c3RyaW5nVG9GaW5kIDpzdHJpbmdUb1JlcGxhY2VXaXRoIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3RyaW5nLCBTdHJpbmcsIFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9zdHJpbmdUb0ZpbmQ7CgkJY29uc3QgcDMgPSBfc3RyaW5nVG9SZXBsYWNlV2l0aDsKCQlyZXR1cm4gcDEucmVwbGFjZShwMiwgcDMpOwoJCT4KCX0=",
  function (_self, _stringToFind, _stringToReplaceWith) {
    const p1 = _self;
    const p2 = _stringToFind;
    const p3 = _stringToReplaceWith;
    return p1.replace(p2, p3);
  },
], [
  ["uncheckedReplaceStringAll"],
  ["self", "stringToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6c3RyaW5nVG9GaW5kIDpzdHJpbmdUb1JlcGxhY2VXaXRoIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3RyaW5nLCBTdHJpbmcsIFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9zdHJpbmdUb0ZpbmQ7CgkJY29uc3QgcDMgPSBfc3RyaW5nVG9SZXBsYWNlV2l0aDsKCQlyZXR1cm4gcDEucmVwbGFjZUFsbChwMiwgcDMpOwoJCT4KCX0=",
  function (_self, _stringToFind, _stringToReplaceWith) {
    const p1 = _self;
    const p2 = _stringToFind;
    const p3 = _stringToReplaceWith;
    return p1.replaceAll(p2, p3);
  },
], [
  ["uniqueString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiArKyBzeXN0ZW0udW5pcXVlSWRlbnRpZmllci5pbnRlZ2VyU3RyaW5nCgl9",
  function (_self) {
    return _plusSignPlusSign_2(
      _self,
      _integerString_1(_uniqueIdentifier_1(_system)),
    );
  },
], [
  ["utf16CodePointAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CS8qIChTdHJpbmcsIEludGVnZXIpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2luZGV4OwoJCWNvbnN0IHplcm9JbmRleCA9IE51bWJlcihwMikgLSAxLjA7CgkJcmV0dXJuIEJpZ0ludChwMS5jaGFyQ29kZUF0KHplcm9JbmRleCkpOwoJCT4KCX0=",
  function (_self, _index) {
    const p1 = _self;
    const p2 = _index;
    const zeroIndex = Number(p2) - 1.0;
    return BigInt(p1.charCodeAt(zeroIndex));
  },
], [
  ["utf16List"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCTFMLnRvRG8oc2VsZi5jb3VudFV0ZjE2Q29kZVVuaXRzKSB7IDppbmRleCB8CgkJCWFuc3dlci5hZGQhKHNlbGYudXRmMTZDb2RlUG9pbnRBdChpbmRleCkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = [];
    _toDo_3(1n, _countUtf16CodeUnits_1(_self), function (_index) {
      return _addInPlace_2(_answer, _utf16CodePointAt_2(_self, _index));
    });
    return _answer;
  },
], [
  ["utf8List"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5Lkxpc3QKCX0=",
  function (_self) {
    return _List_1(_utf8ByteArray_1(_self));
  },
], [
  ["whiteSpaceDelimitedWordAtIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuaW5jbHVkZXNJbmRleChpbmRleCkuaWYgewoJCQlsZXQgcHJldmlvdXNTcGFjZUluZGV4ID0gc2VsZi5maW5kUHJldmlvdXNPY2N1cnJlbmNlT2ZTdHJpbmdTdGFydGluZ0F0KCcgJywgaW5kZXggLSAxTCk7CgkJCWxldCBuZXh0U3BhY2VJbmRleCA9IHNlbGYuZmluZFN0cmluZ1N0YXJ0aW5nQXQoJyAnLCBpbmRleCk7CgkJCWxldCBiZWdpbiA9IChwcmV2aW91c1NwYWNlSW5kZXggPCAxTCkuaWYgeyAxTCB9IHsgcHJldmlvdXNTcGFjZUluZGV4ICsgMUwgfTsKCQkJbGV0IGVuZCA9IChuZXh0U3BhY2VJbmRleCA8IDFMKS5pZiB7IHNlbGYuc2l6ZSB9IHsgbmV4dFNwYWNlSW5kZXggLSAxTCB9OwoJCQkoYmVnaW4gPiBlbmQpLmlmIHsKCQkJCScnCgkJCX0gewoJCQkJc2VsZi5jb3B5RnJvbVRvKGJlZ2luLCBlbmQpCgkJCX0KCQl9IHsKCQkJc2VsZi5lcnJvcignd2hpdGVTcGFjZURlbGltaXRlZFdvcmRBdEluZGV4OiBpbnZhbGlkIGluZGV4JykKCQl9Cgl9",
  function (_self, _index) {
    return _if_3(_includesIndex_2(_self, _index), function () {
      let _previousSpaceIndex = _findPreviousOccurrenceOfStringStartingAt_3(
        _self,
        " ",
        _hyphenMinus_2(_index, 1n),
      );
      let _nextSpaceIndex = _findStringStartingAt_3(_self, " ", _index);
      let _begin = _if_3(_lessThanSign_2(_previousSpaceIndex, 1n), function () {
        return 1n;
      }, function () {
        return _plusSign_2(_previousSpaceIndex, 1n);
      });
      let _end = _if_3(_lessThanSign_2(_nextSpaceIndex, 1n), function () {
        return _size_1(_self);
      }, function () {
        return _hyphenMinus_2(_nextSpaceIndex, 1n);
      });
      return _if_3(_greaterThanSign_2(_begin, _end), function () {
        return "";
      }, function () {
        return _copyFromTo_3(_self, _begin, _end);
      });
    }, function () {
      return _error_2(_self, "whiteSpaceDelimitedWordAtIndex: invalid index");
    });
  },
], [
  ["withBlanksTrimmed"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmltCgl9",
  function (_self) {
    return _trim_1(_self);
  },
], [
  ["withIndefiniteArticle"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuaW5kZWZpbml0ZUFydGljbGUsIHNlbGZdLnVud29yZHMKCX0=",
  function (_self) {
    return _unwords_1([_indefiniteArticle_1(_self), _self]);
  },
], [
  ["withoutLeadingBlanks"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudHJpbVN0YXJ0KCk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.trimStart();
  },
], [
  ["withoutQuoting"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA8IDJMKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJbGV0IHF1b3RlID0gc2VsZi5maXJzdDsKCQkJKAoJCQkJcXVvdGUgPSBzZWxmLmxhc3QgJiB7CgkJCQkJWzM0TCwgMzlMLCA5NkxdLmluY2x1ZGVzKHF1b3RlLmNvZGVQb2ludCkKCQkJCX0KCQkJKS5pZiB7CgkJCQlzZWxmLmNvcHlGcm9tVG8oMkwsIHNlbGYuc2l6ZSAtIDFMKQoJCQl9IHsKCQkJCXNlbGYKCQkJfQoJCX0KCX0=",
  function (_self) {
    return _if_3(_lessThanSign_2(_size_1(_self), 2n), function () {
      return _self;
    }, function () {
      let _quote = _first_1(_self);
      return _if_3(
        _ampersand_2(_equalsSign_2(_quote, _last_1(_self)), function () {
          return _includes_2([34n, 39n, 96n], _codePoint_1(_quote));
        }),
        function () {
          return _copyFromTo_3(_self, 2n, _hyphenMinus_2(_size_1(_self), 1n));
        },
        function () {
          return _self;
        },
      );
    });
  },
], [
  ["withoutTrailingBlanks"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudHJpbUVuZCgpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.trimEnd();
  },
], [
  ["withoutTrailingLineFeed"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmxhc3QuaXNMaW5lRmVlZC5pZiB7CgkJCQlzZWxmLmFsbEJ1dExhc3QKCQkJfSB7CgkJCQlzZWxmCgkJCX0KCQl9Cgl9",
  function (_self) {
    return _if_3(_isEmpty_1(_self), function () {
      return _self;
    }, function () {
      return _if_3(_isLineFeed_1(_last_1(_self)), function () {
        return _allButLast_1(_self);
      }, function () {
        return _self;
      });
    });
  },
]]);
_declareMethodList_3(["@Object"], "String", [[
  ["printLine", "postLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmludFN0cmluZy5wcmludExpbmU7CgkJc2VsZgoJfQ==",
  function (_self) {
    _printLine_1(_printString_1(_self));
    return _self;
  },
]]);
_declareMethodList_3(["Float", "Integer"], "String", [[
  ["fromCharacterCode"],
  ["self", "encoding"],
  "eyA6c2VsZiA6ZW5jb2RpbmcgfAoJCVtzZWxmXS5mcm9tQ2hhcmFjdGVyQ29kZShlbmNvZGluZykKCX0=",
  function (_self, _encoding) {
    return _fromCharacterCode_2([_self], _encoding);
  },
], [
  ["fromCodePoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKEludGVnZXIpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIFN0cmluZy5mcm9tQ29kZVBvaW50KE51bWJlcihwMSkpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return String.fromCodePoint(Number(p1));
  },
], [
  ["isAsciiCodePoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oMEwsIDEyN0wpCgl9",
  function (_self) {
    return _isBetween_3(_self, 0n, 127n);
  },
], [
  ["isUtf16SurrogateCodePoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogMHhEODAwID0gNTUyOTYsIDB4RGZGRiA9IDU3MzQzICovCgkJc2VsZi5pc0JldHdlZW4oNTUyOTZMLCA1NzM0M0wpCgl9",
  function (_self) {
    return _isBetween_3(_self, 55296n, 57343n);
  },
]]);
_declareMethodList_3(["Integer"], "String", [[
  ["emptyString"],
  ["self"],
  "eyA6c2VsZiB8CgkJU3RyaW5nKHNlbGYsICcgJykKCX0=",
  function (_self) {
    return _String_2(_self, " ");
  },
], [
  ["repeatCharacter"],
  ["self", "letter"],
  "eyA6c2VsZiA6bGV0dGVyIHwKCQlsZXR0ZXIuYXNzZXJ0SXNDaGFyYWN0ZXI7CgkJbGV0dGVyLnJlcGVhdChzZWxmKQoJfQ==",
  function (_self, _letter) {
    _assertIsCharacter_1(_letter);
    return _repeat_2(_letter, _self);
  },
]]);
_declareMethodList_3(["List"], "String", [[
  ["String", "fromCharacters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWVhY2guZG8oYXNzZXJ0SXNDaGFyYWN0ZXIvMSk7CgkJCWVhY2gudW5jaGVja2VkU3RyaW5nSW50ZXJjYWxhdGUoJycpCgkJfQoJfQ==",
  function (_self) {
    return _atVectorOrElementwise_2(_self, function (_each) {
      _do_2(_each, _assertIsCharacter_1);
      return _uncheckedStringIntercalate_2(_each, "");
    });
  },
], [
  ["camelCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuZmlyc3RdICsrIHNlbGYuYWxsQnV0Rmlyc3QuY29sbGVjdChjYXBpdGFsaXplLzEpCgl9",
  function (_self) {
    return _plusSignPlusSign_2(
      [_first_1(_self)],
      _collect_2(_allButFirst_1(_self), _capitalize_1),
    );
  },
], [
  ["capitalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNhcGl0YWxpemUvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _capitalize_1);
  },
], [
  ["commaSeparated"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdHJpbmdJbnRlcmNhbGF0ZSgnLCAnKQoJfQ==",
  function (_self) {
    return _stringIntercalate_2(_self, ", ");
  },
], [
  ["commaSeparatedString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KAoJCQlkaXNwbGF5U3RyaW5nLzEKCQkpLnVuY2hlY2tlZFN0cmluZ0ludGVyY2FsYXRlKCcsICcpCgl9",
  function (_self) {
    return _uncheckedStringIntercalate_2(
      _collect_2(_self, _displayString_1),
      ", ",
    );
  },
], [
  ["decapitalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGRlY2FwaXRhbGl6ZS8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _decapitalize_1);
  },
], [
  ["deleteStopWords"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN0b3BXb3JkcyA9IHN5c3RlbS5lbmdsaXNoU3RvcFdvcmRzOwoJCXNlbGYucmVqZWN0IHsgOmVhY2ggfAoJCQlzdG9wV29yZHMuaW5jbHVkZXMoZWFjaC50b0xvd2VyQ2FzZSkKCQl9Cgl9",
  function (_self) {
    let _stopWords = _englishStopWords_1(_system);
    return _reject_2(_self, function (_each) {
      return _includes_2(_stopWords, _toLowerCase_1(_each));
    });
  },
], [
  ["fromCharacterCode"],
  ["self", "encoding"],
  "eyA6c2VsZiA6ZW5jb2RpbmcgfAoJCXNlbGYuYWxsU2F0aXNmeShpc0ludGVnZXJWYWx1ZWROdW1iZXIvMSkuaWYgewoJCQllbmNvZGluZy5jYXNlT2YoCgkJCQlbCgkJCQkJJ0FzY2lpJyAtPiB7IHNlbGYuYXNjaWlTdHJpbmcgfSwKCQkJCQknVXRmOCcgLT4geyBzZWxmLnV0ZjhTdHJpbmcgfSwKCQkJCQknVXRmMTYnIC0+IHsgc2VsZi51dGYxNlN0cmluZyB9CgkJCQldCgkJCSkKCQl9IHsKCQkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5mcm9tQ2hhcmFjdGVyQ29kZShlbmNvZGluZykKCQkJfQoJCX0KCX0=",
  function (_self, _encoding) {
    return _if_3(_allSatisfy_2(_self, _isIntegerValuedNumber_1), function () {
      return _caseOf_2(_encoding, [
        _hyphenMinusGreaterThanSign_2("Ascii", function () {
          return _asciiString_1(_self);
        }),
        _hyphenMinusGreaterThanSign_2("Utf8", function () {
          return _utf8String_1(_self);
        }),
        _hyphenMinusGreaterThanSign_2("Utf16", function () {
          return _utf16String_1(_self);
        }),
      ]);
    }, function () {
      return _collect_2(_self, function (_each) {
        return _fromCharacterCode_2(_each, _encoding);
      });
    });
  },
], [
  ["fromCodePoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGZyb21Db2RlUG9pbnQvMSkuc3RyaW5nSm9pbgoJfQ==",
  function (_self) {
    return _stringJoin_1(_collect_2(_self, _fromCodePoint_1));
  },
], [
  ["isPrintableAscii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGlzUHJpbnRhYmxlQXNjaWkvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _isPrintableAscii_1);
  },
], [
  ["letterNumber"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmxldHRlck51bWJlcihhU3RyaW5nKQoJCX0KCX0=",
  function (_self, _aString) {
    return _collect_2(_self, function (_each) {
      return _letterNumber_2(_each, _aString);
    });
  },
], [
  ["pascalCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNhcGl0YWxpemUvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _capitalize_1);
  },
], [
  ["removeDiacritics"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHJlbW92ZURpYWNyaXRpY3MvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _removeDiacritics_1);
  },
], [
  ["stringCatenate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdHJpbmdJbnRlcmNhbGF0ZSgnJykKCX0=",
  function (_self) {
    return _stringIntercalate_2(_self, "");
  },
], [
  ["stringIntercalate"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJKAoJCQlzZWxmLmFsbFNhdGlzZnkoaXNTdHJpbmcvMSkgJiB7CgkJCQlhU3RyaW5nLmlzU3RyaW5nCgkJCX0KCQkpLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRTdHJpbmdJbnRlcmNhbGF0ZShhU3RyaW5nKQoJCX0gewoJCQlzZWxmLmVycm9yKCdMaXN0Pj5zdHJpbmdJbnRlcmNhbGF0ZTogbm9uLXN0cmluZyBhcmd1bWVudHMnLCBbYVN0cmluZ10pCgkJfQoJfQ==",
  function (_self, _aString) {
    return _if_3(
      _ampersand_2(_allSatisfy_2(_self, _isString_1), function () {
        return _isString_1(_aString);
      }),
      function () {
        return _uncheckedStringIntercalate_2(_self, _aString);
      },
      function () {
        return _error_3(
          _self,
          "List>>stringIntercalate: non-string arguments",
          [_aString],
        );
      },
    );
  },
], [
  ["stringJoin"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZgoJCS5mbGF0dGVuCgkJLmNvbGxlY3QoCgkJCWRpc3BsYXlTdHJpbmcvMQoJCSkudW5jaGVja2VkU3RyaW5nSW50ZXJjYWxhdGUoCgkJCWFTdHJpbmcuZGlzcGxheVN0cmluZwoJCSkKCX0=",
  function (_self, _aString) {
    return _uncheckedStringIntercalate_2(
      _collect_2(_flatten_1(_self), _displayString_1),
      _displayString_1(_aString),
    );
  },
], [
  ["stringJoin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdHJpbmdKb2luKCcnKQoJfQ==",
  function (_self) {
    return _stringJoin_2(_self, "");
  },
], [
  ["stringLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHN0cmluZ0xlbmd0aC8xKQoJfQ==",
  function (_self) {
    return _collect_2(_self, _stringLength_1);
  },
], [
  ["stringReverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHN0cmluZ1JldmVyc2UvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _stringReverse_1);
  },
], [
  ["toCharacterCode"],
  ["self", "encoding"],
  "eyA6c2VsZiA6ZW5jb2RpbmcgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC50b0NoYXJhY3RlckNvZGUoZW5jb2RpbmcpCgkJfQoJfQ==",
  function (_self, _encoding) {
    return _collect_2(_self, function (_each) {
      return _toCharacterCode_2(_each, _encoding);
    });
  },
], [
  ["uncheckedStringIntercalate"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToJLyogKFtTdHJpbmddLCBTdHJpbmcpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfb3BlcmFuZDsKCQlyZXR1cm4gcDEuam9pbihwMik7CgkJPgoJfQ==",
  function (_self, _operand) {
    const p1 = _self;
    const p2 = _operand;
    return p1.join(p2);
  },
], [
  ["unlines"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoICsrICdcbicKCQl9LnN0cmluZ0pvaW4KCX0=",
  function (_self) {
    return _stringJoin_1(_collect_2(_self, function (_each) {
      return _plusSignPlusSign_2(_each, "\n");
    }));
  },
], [
  ["unparagraphs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdHJpbmdJbnRlcmNhbGF0ZSgnXG5cbicpCgl9",
  function (_self) {
    return _stringIntercalate_2(_self, "\n\n");
  },
], [
  ["unwords"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdHJpbmdJbnRlcmNhbGF0ZSgnICcpCgl9",
  function (_self) {
    return _stringIntercalate_2(_self, " ");
  },
]]);
_declareMethodList_3(["Function"], "String", [[
  ["asciiStringBuilder"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQlsZXQgYyA9IFtdOwoJCXNlbGYoYyk7CgkJYy5hc2NpaVN0cmluZwoJfQ==",
  function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    );

    let _c = [];
    _self_1(_c);
    return _asciiString_1(_c);
  },
], [
  ["utf8StringBuilder"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQlsZXQgYyA9IFtdOwoJCXNlbGYoYyk7CgkJYy51dGY4U3RyaW5nCgl9",
  function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    );

    let _c = [];
    _self_1(_c);
    return _utf8String_1(_c);
  },
]]);
_declareMethodList_3(["List"], "String", [[
  ["burrowsWheelerMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG9Db2xsZWN0KHNlbGYuc2l6ZSkgeyA6ZWFjaCB8CgkJCXNlbGYucm90YXRlTGVmdChlYWNoKQoJCX0ubGV4aWNvZ3JhcGhpY1NvcnQhCgl9",
  function (_self) {
    return _lexicographicSortInPlace_1(
      _toCollect_3(1n, _size_1(_self), function (_each) {
        return _rotateLeft_2(_self, _each);
      }),
    );
  },
], [
  ["burrowsWheelerTransform"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5idXJyb3dzV2hlZWxlck1hdHJpeC5jb2xsZWN0KGxhc3QvMSkKCX0=",
  function (_self) {
    return _collect_2(_burrowsWheelerMatrix_1(_self), _last_1);
  },
], [
  ["inverseBurrowWheelerTransform"],
  ["self", "eot"],
  "eyA6c2VsZiA6ZW90IHwKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlsZXQgdGFibGUgPSBMaXN0KGssIFtdKTsKCQlrLnRpbWVzUmVwZWF0IHsKCQkJMUwudG9EbyhrKSB7IDppIHwKCQkJCXRhYmxlW2ldIDo9IFtzZWxmW2ldXSArKyB0YWJsZVtpXQoJCQl9OwoJCQl0YWJsZS5sZXhpY29ncmFwaGljU29ydCEKCQl9OwoJCXRhYmxlLmRldGVjdCB7IDplYWNoIHwKCQkJZWFjaC5sYXN0ID0gZW90CgkJfS5jb3B5RnJvbVRvKDJMLCBrIC0gMUwpCgl9",
  function (_self, _eot) {
    let _k = _size_1(_self);
    let _table = _List_2(_k, []);
    _timesRepeat_2(_k, function () {
      _toDo_3(1n, _k, function (_i) {
        return _putInPlace_3(
          _table,
          _i,
          _plusSignPlusSign_2([_at_2(_self, _i)], _at_2(_table, _i)),
        );
      });
      return _lexicographicSortInPlace_1(_table);
    });
    return _copyFromTo_3(
      _detect_2(_table, function (_each) {
        return _equalsSign_2(_last_1(_each), _eot);
      }),
      2n,
      _hyphenMinus_2(_k, 1n),
    );
  },
]]);
_declareMethodList_3(["String"], "String", [[
  ["burrowsWheelerTransform"],
  ["self", "delimiters"],
  "eyA6c2VsZiA6ZGVsaW1pdGVycyB8CgkJbGV0IFtwLCBxXSA9IGRlbGltaXRlcnM7CgkJbGV0IGMgPSBbcF0gKysgc2VsZi5jaGFyYWN0ZXJzICsrIFtxXTsKCQljLmJ1cnJvd3NXaGVlbGVyVHJhbnNmb3JtLnN0cmluZ0pvaW4KCX0=",
  function (_self, _delimiters) {
    let __SplVar1 = _assertIsOfSize_2(_delimiters, 2n);
    let _p = _at_2(__SplVar1, 1n);
    let _q = _at_2(__SplVar1, 2n);
    let _c = _plusSignPlusSign_2(
      _plusSignPlusSign_2([_p], _characters_1(_self)),
      [_q],
    );
    return _stringJoin_1(_burrowsWheelerTransform_1(_c));
  },
], [
  ["inverseBurrowWheelerTransform"],
  ["self", "eot"],
  "eyA6c2VsZiA6ZW90IHwKCQlzZWxmCgkJLmNoYXJhY3RlcnMKCQkuaW52ZXJzZUJ1cnJvd1doZWVsZXJUcmFuc2Zvcm0oZW90KQoJCS5zdHJpbmdKb2luCgl9",
  function (_self, _eot) {
    return _stringJoin_1(
      _inverseBurrowWheelerTransform_2(_characters_1(_self), _eot),
    );
  },
]]);
_declareMethodList_3(["String"], "String", [[
  ["porterStemmer"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFN0cmluZykgLT4gU3RyaW5nICovCgkJY29uc3Qgc3RyaW5nVG9TdGVtID0gX3NlbGY7CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL3dvcmRzL3N0ZW1tZXIgKi8KCQljb25zdCBzdGVwMmxpc3QgPSB7CgkJCWF0aW9uYWw6ICdhdGUnLAoJCQl0aW9uYWw6ICd0aW9uJywKCQkJZW5jaTogJ2VuY2UnLAoJCQlhbmNpOiAnYW5jZScsCgkJCWl6ZXI6ICdpemUnLAoJCQlibGk6ICdibGUnLAoJCQlhbGxpOiAnYWwnLAoJCQllbnRsaTogJ2VudCcsCgkJCWVsaTogJ2UnLAoJCQlvdXNsaTogJ291cycsCgkJCWl6YXRpb246ICdpemUnLAoJCQlhdGlvbjogJ2F0ZScsCgkJCWF0b3I6ICdhdGUnLAoJCQlhbGlzbTogJ2FsJywKCQkJaXZlbmVzczogJ2l2ZScsCgkJCWZ1bG5lc3M6ICdmdWwnLAoJCQlvdXNuZXNzOiAnb3VzJywKCQkJYWxpdGk6ICdhbCcsCgkJCWl2aXRpOiAnaXZlJywKCQkJYmlsaXRpOiAnYmxlJywKCQkJbG9naTogJ2xvZycKCQl9OwoJCWNvbnN0IHN0ZXAzbGlzdCA9IHsKCQkJaWNhdGU6ICdpYycsCgkJCWF0aXZlOiAnJywKCQkJYWxpemU6ICdhbCcsCgkJCWljaXRpOiAnaWMnLAoJCQlpY2FsOiAnaWMnLAoJCQlmdWw6ICcnLAoJCQluZXNzOiAnJwoJCX07CgkJY29uc3QgY29uc29uYW50ID0gJ1teYWVpb3VdJzsKCQljb25zdCB2b3dlbCA9ICdbYWVpb3V5XSc7CgkJY29uc3QgY29uc29uYW50cyA9ICcoJyArIGNvbnNvbmFudCArICdbXmFlaW91eV0qKSc7CgkJY29uc3Qgdm93ZWxzID0gJygnICsgdm93ZWwgKyAnW2FlaW91XSopJzsKCQljb25zdCBndDAgPSBuZXcgUmVnRXhwKCdeJyArIGNvbnNvbmFudHMgKyAnPycgKyB2b3dlbHMgKyBjb25zb25hbnRzKTsKCQljb25zdCBlcTEgPSBuZXcgUmVnRXhwKAoJCQknXicgKyBjb25zb25hbnRzICsgJz8nICsgdm93ZWxzICsgY29uc29uYW50cyArIHZvd2VscyArICc/JCcKCQkpOwoJCWNvbnN0IGd0MSA9IG5ldyBSZWdFeHAoJ14nICsgY29uc29uYW50cyArICc/KCcgKyB2b3dlbHMgKyBjb25zb25hbnRzICsgJyl7Mix9Jyk7CgkJY29uc3Qgdm93ZWxJblN0ZW0gPSBuZXcgUmVnRXhwKCdeJyArIGNvbnNvbmFudHMgKyAnPycgKyB2b3dlbCk7CgkJY29uc3QgY29uc29uYW50TGlrZSA9IG5ldyBSZWdFeHAoJ14nICsgY29uc29uYW50cyArIHZvd2VsICsgJ1teYWVpb3V3eHldJCcpOwoJCWNvbnN0IHNmeExsID0gL2xsJC87CgkJY29uc3Qgc2Z4RSA9IC9eKC4rPyllJC87CgkJY29uc3Qgc2Z4WSA9IC9eKC4rPyl5JC87CgkJY29uc3Qgc2Z4SW9uID0gL14oLis/KHN8dCkpKGlvbikkLzsKCQljb25zdCBzZnhFZE9ySW5nID0gL14oLis/KShlZHxpbmcpJC87CgkJY29uc3Qgc2Z4QXRPckJsT3JJeiA9IC8oYXR8Ymx8aXopJC87CgkJY29uc3Qgc2Z4RUVEID0gL14oLis/KWVlZCQvOwoJCWNvbnN0IHNmeFMgPSAvXi4rP1tec11zJC87CgkJY29uc3Qgc2Z4U3Nlc09ySWVzID0gL14uKz8oc3N8aSllcyQvOwoJCWNvbnN0IHNmeE11bHRpQ29uc29uYW50TGlrZSA9IC8oW15hZWlvdXlsc3pdKVwxJC87CgkJY29uc3Qgc3RlcDIgPSAvXiguKz8pKGF0aW9uYWx8dGlvbmFsfGVuY2l8YW5jaXxpemVyfGJsaXxhbGxpfGVudGxpfGVsaXxvdXNsaXxpemF0aW9ufGF0aW9ufGF0b3J8YWxpc218aXZlbmVzc3xmdWxuZXNzfG91c25lc3N8YWxpdGl8aXZpdGl8YmlsaXRpfGxvZ2kpJC87CgkJY29uc3Qgc3RlcDMgPSAvXiguKz8pKGljYXRlfGF0aXZlfGFsaXplfGljaXRpfGljYWx8ZnVsfG5lc3MpJC87CgkJY29uc3Qgc3RlcDQgPSAvXiguKz8pKGFsfGFuY2V8ZW5jZXxlcnxpY3xhYmxlfGlibGV8YW50fGVtZW50fG1lbnR8ZW50fG91fGlzbXxhdGV8aXRpfG91c3xpdmV8aXplKSQvOwoJCWxldCByZXN1bHQgPSBzdHJpbmdUb1N0ZW0udG9Mb3dlckNhc2UoKTsKCQlpZiAocmVzdWx0Lmxlbmd0aCA8IDMpIHsKCQkJcmV0dXJuIHJlc3VsdDsKCQl9CgkJbGV0IGZpcnN0Q2hhcmFjdGVyV2FzTG93ZXJDYXNlWSA9IGZhbHNlOwoJCWlmICgKCQkJcmVzdWx0LmNvZGVQb2ludEF0KDApID09PSAxMjEKCQkpIHsKCQkJZmlyc3RDaGFyYWN0ZXJXYXNMb3dlckNhc2VZID0gdHJ1ZTsKCQkJcmVzdWx0ID0gJ1knICsgcmVzdWx0LnNsaWNlKDEpOwoJCX0KCQlpZiAoc2Z4U3Nlc09ySWVzLnRlc3QocmVzdWx0KSkgewoJCQlyZXN1bHQgPSByZXN1bHQuc2xpY2UoMCwgLTIpOwoJCX0gZWxzZSBpZiAoc2Z4Uy50ZXN0KHJlc3VsdCkpIHsKCQkJcmVzdWx0ID0gcmVzdWx0LnNsaWNlKDAsIC0xKTsKCQl9CgkJbGV0IG1hdGNoID0gbnVsbDsKCQlpZiAoKG1hdGNoID0gc2Z4RUVELmV4ZWMocmVzdWx0KSkpIHsKCQkJaWYgKGd0MC50ZXN0KG1hdGNoWzFdKSkgewoJCQkJcmVzdWx0ID0gcmVzdWx0LnNsaWNlKDAsIC0xKTsKCQkJfQoJCX0gZWxzZSBpZiAoKG1hdGNoID0gc2Z4RWRPckluZy5leGVjKHJlc3VsdCkpICYmIHZvd2VsSW5TdGVtLnRlc3QobWF0Y2hbMV0pKSB7CgkJCXJlc3VsdCA9IG1hdGNoWzFdOwoJCQlpZiAoc2Z4QXRPckJsT3JJei50ZXN0KHJlc3VsdCkpIHsKCQkJCXJlc3VsdCArPSAnZSc7CgkJCX0gZWxzZSBpZiAoc2Z4TXVsdGlDb25zb25hbnRMaWtlLnRlc3QocmVzdWx0KSkgewoJCQkJcmVzdWx0ID0gcmVzdWx0LnNsaWNlKDAsIC0xKTsKCQkJfSBlbHNlIGlmIChjb25zb25hbnRMaWtlLnRlc3QocmVzdWx0KSkgewoJCQkJcmVzdWx0ICs9ICdlJzsKCQkJfQoJCX0KCQlpZiAoKG1hdGNoID0gc2Z4WS5leGVjKHJlc3VsdCkpICYmIHZvd2VsSW5TdGVtLnRlc3QobWF0Y2hbMV0pKSB7CgkJCXJlc3VsdCA9IG1hdGNoWzFdICsgJ2knOwoJCX0KCQlpZiAoKG1hdGNoID0gc3RlcDIuZXhlYyhyZXN1bHQpKSAmJiBndDAudGVzdChtYXRjaFsxXSkpIHsKCQkJcmVzdWx0ID0gbWF0Y2hbMV0gKyBzdGVwMmxpc3RbbWF0Y2hbMl1dOwoJCX0KCQlpZiAoKG1hdGNoID0gc3RlcDMuZXhlYyhyZXN1bHQpKSAmJiBndDAudGVzdChtYXRjaFsxXSkpIHsKCQkJcmVzdWx0ID0gbWF0Y2hbMV0gKyBzdGVwM2xpc3RbbWF0Y2hbMl1dOwoJCX0KCQlpZiAoKG1hdGNoID0gc3RlcDQuZXhlYyhyZXN1bHQpKSkgewoJCQlpZiAoZ3QxLnRlc3QobWF0Y2hbMV0pKSB7CgkJCQlyZXN1bHQgPSBtYXRjaFsxXTsKCQkJfQoJCX0gZWxzZSBpZiAoKG1hdGNoID0gc2Z4SW9uLmV4ZWMocmVzdWx0KSkgJiYgZ3QxLnRlc3QobWF0Y2hbMV0pKSB7CgkJCXJlc3VsdCA9IG1hdGNoWzFdOwoJCX0KCQlpZiAoCgkJCShtYXRjaCA9IHNmeEUuZXhlYyhyZXN1bHQpKSAmJgoJCQkoZ3QxLnRlc3QobWF0Y2hbMV0pIHx8IChlcTEudGVzdChtYXRjaFsxXSkgJiYgIWNvbnNvbmFudExpa2UudGVzdChtYXRjaFsxXSkpKQoJCSkgewoJCQlyZXN1bHQgPSBtYXRjaFsxXTsKCQl9CgkJaWYgKHNmeExsLnRlc3QocmVzdWx0KSAmJiBndDEudGVzdChyZXN1bHQpKSB7CgkJCXJlc3VsdCA9IHJlc3VsdC5zbGljZSgwLCAtMSk7CgkJfQoJCWlmIChmaXJzdENoYXJhY3Rlcldhc0xvd2VyQ2FzZVkpIHsKCQkJcmVzdWx0ID0gJ3knICsgcmVzdWx0LnNsaWNlKDEpCgkJfQoJCXJldHVybiByZXN1bHQ7CgkJPgoJfQ==",
  function (_self) {
    const stringToStem = _self;
    /* https://github.com/words/stemmer */
    const step2list = {
      ational: "ate",
      tional: "tion",
      enci: "ence",
      anci: "ance",
      izer: "ize",
      bli: "ble",
      alli: "al",
      entli: "ent",
      eli: "e",
      ousli: "ous",
      ization: "ize",
      ation: "ate",
      ator: "ate",
      alism: "al",
      iveness: "ive",
      fulness: "ful",
      ousness: "ous",
      aliti: "al",
      iviti: "ive",
      biliti: "ble",
      logi: "log",
    };
    const step3list = {
      icate: "ic",
      ative: "",
      alize: "al",
      iciti: "ic",
      ical: "ic",
      ful: "",
      ness: "",
    };
    const consonant = "[^aeiou]";
    const vowel = "[aeiouy]";
    const consonants = "(" + consonant + "[^aeiouy]*)";
    const vowels = "(" + vowel + "[aeiou]*)";
    const gt0 = new RegExp("^" + consonants + "?" + vowels + consonants);
    const eq1 = new RegExp(
      "^" + consonants + "?" + vowels + consonants + vowels + "?$",
    );
    const gt1 = new RegExp(
      "^" + consonants + "?(" + vowels + consonants + "){2,}",
    );
    const vowelInStem = new RegExp("^" + consonants + "?" + vowel);
    const consonantLike = new RegExp("^" + consonants + vowel + "[^aeiouwxy]$");
    const sfxLl = /ll$/;
    const sfxE = /^(.+?)e$/;
    const sfxY = /^(.+?)y$/;
    const sfxIon = /^(.+?(s|t))(ion)$/;
    const sfxEdOrIng = /^(.+?)(ed|ing)$/;
    const sfxAtOrBlOrIz = /(at|bl|iz)$/;
    const sfxEED = /^(.+?)eed$/;
    const sfxS = /^.+?[^s]s$/;
    const sfxSsesOrIes = /^.+?(ss|i)es$/;
    const sfxMultiConsonantLike = /([^aeiouylsz])\1$/;
    const step2 =
      /^(.+?)(ational|tional|enci|anci|izer|bli|alli|entli|eli|ousli|ization|ation|ator|alism|iveness|fulness|ousness|aliti|iviti|biliti|logi)$/;
    const step3 = /^(.+?)(icate|ative|alize|iciti|ical|ful|ness)$/;
    const step4 =
      /^(.+?)(al|ance|ence|er|ic|able|ible|ant|ement|ment|ent|ou|ism|ate|iti|ous|ive|ize)$/;
    let result = stringToStem.toLowerCase();
    if (result.length < 3) {
      return result;
    }
    let firstCharacterWasLowerCaseY = false;
    if (
      result.codePointAt(0) === 121
    ) {
      firstCharacterWasLowerCaseY = true;
      result = "Y" + result.slice(1);
    }
    if (sfxSsesOrIes.test(result)) {
      result = result.slice(0, -2);
    } else if (sfxS.test(result)) {
      result = result.slice(0, -1);
    }
    let match = null;
    if ((match = sfxEED.exec(result))) {
      if (gt0.test(match[1])) {
        result = result.slice(0, -1);
      }
    } else if (
      (match = sfxEdOrIng.exec(result)) && vowelInStem.test(match[1])
    ) {
      result = match[1];
      if (sfxAtOrBlOrIz.test(result)) {
        result += "e";
      } else if (sfxMultiConsonantLike.test(result)) {
        result = result.slice(0, -1);
      } else if (consonantLike.test(result)) {
        result += "e";
      }
    }
    if ((match = sfxY.exec(result)) && vowelInStem.test(match[1])) {
      result = match[1] + "i";
    }
    if ((match = step2.exec(result)) && gt0.test(match[1])) {
      result = match[1] + step2list[match[2]];
    }
    if ((match = step3.exec(result)) && gt0.test(match[1])) {
      result = match[1] + step3list[match[2]];
    }
    if ((match = step4.exec(result))) {
      if (gt1.test(match[1])) {
        result = match[1];
      }
    } else if ((match = sfxIon.exec(result)) && gt1.test(match[1])) {
      result = match[1];
    }
    if (
      (match = sfxE.exec(result)) &&
      (gt1.test(match[1]) ||
        (eq1.test(match[1]) && !consonantLike.test(match[1])))
    ) {
      result = match[1];
    }
    if (sfxLl.test(result) && gt1.test(result)) {
      result = result.slice(0, -1);
    }
    if (firstCharacterWasLowerCaseY) {
      result = "y" + result.slice(1);
    }
    return result;
  },
]]);
_declareMethodList_3(["List"], "String", [[
  ["porterStemmer"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHBvcnRlclN0ZW1tZXIvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _porterStemmer_1);
  },
]]);
