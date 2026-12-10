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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYnl0ZUFycmF5KAoJCQluZXcgVGV4dEVuY29kZXIoKQoJCQkuZW5jb2RlKF9zZWxmLm5vcm1hbGl6ZSgnTkZDJykpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.byteArray(
      new TextEncoder()
        .encode(_self.normalize("NFC")),
    );
  }, ["self"]),
], [
  ["IdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJSWRlbnRpdHlTZXQoc2VsZi5jaGFyYWN0ZXJzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _IdentitySet_1(_characters_1(_self));
  }, ["self"]),
], [
  ["List", "characters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmltaXRpdmVDb2xsZWN0SW50byEoaWRlbnRpdHkvMSwgW10pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _primitiveCollectIntoInPlace_3(_self, _identity_1, []);
  }, ["self"]),
], [
  ["Set", "stringToSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJSWRlbnRpdHlTZXQoc2VsZi5jaGFyYWN0ZXJzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _IdentitySet_1(_characters_1(_self));
  }, ["self"]),
], [
  ["String", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["abbreviateTo"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnRydW5jYXRlVG8oYW5JbnRlZ2VyIC0gOEwpICsrICcuLi4gJmV0YycKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _plusSignPlusSign_2(
      _truncateTo_2(_self, _hyphenMinus_2(_anInteger, 8n)),
      "... &etc",
    );
  }, ["self", "anInteger"]),
], [
  ["abbreviatedPrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250cmFjdFRvKDMyTCkucHJpbnRTdHJpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _printString_1(_contractTo_2(_self, 32n));
  }, ["self"]),
], [
  ["allButFirst"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxCdXRGaXJzdCgxTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allButFirst_2(_self, 1n);
  }, ["self"]),
], [
  ["allButFirst"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5jb3B5RnJvbVRvKG4gKyAxTCwgc2VsZi5zaXplKQoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _copyFromTo_3(_self, _plusSign_2(_n, 1n), _size_1(_self));
  }, ["self", "n"]),
], [
  ["allButLast"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxCdXRMYXN0KDFMKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allButLast_2(_self, 1n);
  }, ["self"]),
], [
  ["allButLast"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IGVuZCA9IHNlbGYuc2l6ZSAtIG47CgkJKGVuZCA9IDBMKS5pZiB7CgkJCScnCgkJfSB7CgkJCXNlbGYuY29weUZyb21UbygxTCwgZW5kKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _end = _hyphenMinus_2(_size_1(_self), _n);
    return _if_3(
      _equalsSign_2(_end, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _copyFromTo_3(_self, 1n, _end);
      }, []),
    );
  }, ["self", "n"]),
], [
  ["asBracketedComment"],
  ["self", "open", "close"],
  "eyA6c2VsZiA6b3BlbiA6Y2xvc2UgfAoJCShzZWxmLmluY2x1ZGVzU3Vic3RyaW5nKG9wZW4pIHwgewoJCQlzZWxmLmluY2x1ZGVzU3Vic3RyaW5nKGNsb3NlKQoJCX0pLmlmIHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5hc0JyYWNrZXRlZENvbW1lbnQ6IGluY2x1ZGVzIGNvbW1lbnQgYnJhY2tldHMnKQoJCX0gewoJCQlbb3Blbiwgc2VsZiwgY2xvc2VdLnVud29yZHMKCQl9Cgl9",
  sl.annotateFunction(function (_self, _open, _close) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _includesSubstring_2(_self, _open),
        sl.annotateFunction(function () {
          /* Statements */
          return _includesSubstring_2(_self, _close);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "String>>asBracketedComment: includes comment brackets",
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unwords_1([_open, _self, _close]);
      }, []),
    );
  }, ["self", "open", "close"]),
], [
  ["asHaskellComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc0JyYWNrZXRlZENvbW1lbnQoJ3stJywgJy19JykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asBracketedComment_3(_self, "{-", "-}");
  }, ["self"]),
], [
  ["asMlComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc0JyYWNrZXRlZENvbW1lbnQoJygqJywgJyopJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asBracketedComment_3(_self, "(*", "*)");
  }, ["self"]),
], [
  ["asPliComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc0JyYWNrZXRlZENvbW1lbnQoJy8qJywgJyovJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asBracketedComment_3(_self, "/*", "*/");
  }, ["self"]),
], [
  ["asciiByteArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYudXRmOEJ5dGVBcnJheTsKCQlhbnN3ZXIuYWxsU2F0aXNmeShpc0FzY2lpQ29kZVBvaW50LzEpLmlmIHsKCQkJYW5zd2VyCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+YXNjaWlCeXRlQXJyYXk6IG5vbi1hc2NpaSBjaGFyYWN0ZXInKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _utf8ByteArray_1(_self);
    return _if_3(
      _allSatisfy_2(_answer, _isAsciiCodePoint_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>asciiByteArray: non-ascii character");
      }, []),
    );
  }, ["self"]),
], [
  ["asciiList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc2NpaUJ5dGVBcnJheS5MaXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_asciiByteArray_1(_self));
  }, ["self"]),
], [
  ["asciiValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA9IDFMKS5pZiB7CgkJCXNlbGYuYXNjaWlCeXRlQXJyYXkuZmlyc3QKCQl9IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5hc2NpaVZhbHVlOiBub3Qgc2luZ2xlIGNoYXJhY3RlcicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _first_1(_asciiByteArray_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>asciiValue: not single character");
      }, []),
    );
  }, ["self"]),
], [
  ["assertIsCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA9IDFMKS5pZkZhbHNlIHsKCQkJc2VsZi5lcnJvcignYXNzZXJ0SXNDaGFyYWN0ZXInKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifFalse_2(
      _equalsSign_2(_size_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "assertIsCharacter");
      }, []),
    );
  }, ["self"]),
], [
  ["assertIsString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["atAll"],
  ["self", "indices"],
  "eyA6c2VsZiA6aW5kaWNlcyB8CgkJc2VsZi5vbkNoYXJhY3RlcnMgeyA6YyB8CgkJCWMuYXRBbGwoaW5kaWNlcykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _indices) {
    /* Statements */
    return _onCharacters_2(
      _self,
      sl.annotateFunction(function (_c) {
        /* Statements */
        return _atAll_2(_c, _indices);
      }, ["c"]),
    );
  }, ["self", "indices"]),
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCS8qIE5vdGU6IGluZGV4IGlzIGluIFV0Zi0xNiBjb2RlIHVuaXRzLCBub3QgY2hhcmFjdGVycyAqLwoJCXNlbGYuaW5jbHVkZXNJbmRleChpbmRleCkuaWYgewoJCQlsZXQgY29kZVBvaW50ID0gc2VsZi5jb2RlUG9pbnRBdChpbmRleCk7CgkJCWNvZGVQb2ludC5pZk5pbCB7CgkJCQlpZkFic2VudCgpCgkJCX0gewoJCQkJY29kZVBvaW50LmlzVXRmMTZTdXJyb2dhdGVDb2RlUG9pbnQuaWYgewoJCQkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+YXQ6IGNvZGUgcG9pbnQgaXMgbG9uZSBzdXJyb2dhdGUnKQoJCQkJfSB7CgkJCQkJY29kZVBvaW50LmZyb21Db2RlUG9pbnQKCQkJCX0KCQkJfQoJCX0gewoJCQlpZkFic2VudCgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    return _if_3(
      _includesIndex_2(_self, _index),
      sl.annotateFunction(function () {
        /* Statements */
        let _codePoint = _codePointAt_2(_self, _index);
        return _ifNil_3(
          _codePoint,
          sl.annotateFunction(function () {
            /* Statements */
            return _ifAbsent_0();
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isUtf16SurrogateCodePoint_1(_codePoint),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(
                  _self,
                  "String>>at: code point is lone surrogate",
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _fromCodePoint_1(_codePoint);
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifAbsent_0();
      }, []),
    );
  }, ["self", "index", "ifAbsent/0"]),
], [
  ["beginsWith"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlpZiAoc2wuaXNTdHJpbmcoX2FTdHJpbmcpKSB7CgkJCXJldHVybiBzbC5ib29sZWFuKAoJCQkJX3NlbGYuc3RhcnRzV2l0aChfYVN0cmluZykKCQkJKTsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ1N0cmluZz4+YmVnaW5zV2l0aDogbm9uIHN0cmluZyBvcGVyYW5kJywgW2FTdHJpbmddKQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    if (sl.isString(_aString)) {
      return sl.boolean(
        _self.startsWith(_aString),
      );
    }
    /* Statements */
    return _error_3(_self, "String>>beginsWith: non string operand", [
      _aString,
    ]);
  }, ["self", "aString"]),
], [
  ["beginsWithAny"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmFueVNhdGlzZnkgeyA6cHJlZml4IHwKCQkJc2VsZi5iZWdpbnNXaXRoKHByZWZpeCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _anySatisfy_2(
      _aCollection,
      sl.annotateFunction(function (_prefix) {
        /* Statements */
        return _beginsWith_2(_self, _prefix);
      }, ["prefix"]),
    );
  }, ["self", "aCollection"]),
], [
  ["caesarCipher"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IGMgPSBbXTsKCQlzZWxmLmFzY2lpQnl0ZUFycmF5LmRvIHsgOmkgfAoJCQlpLmlzQmV0d2Vlbig5N0wsIDEyMkwpLmlmIHsKCQkJCWMuYWRkISgoaSArIG4gKyA3TCkgJSAyNkwgKyA5N0wpCgkJCX0gewoJCQkJaS5pc0JldHdlZW4oNjVMLCA5MEwpLmlmIHsKCQkJCQljLmFkZCEoKGkgKyBuICsgMTNMKSAlIDI2TCArIDY1TCkKCQkJCX0gewoJCQkJCWMuYWRkIShpKQoJCQkJfQoJCQl9CgkJfTsKCQljLmFzY2lpU3RyaW5nCgl9",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _c = [];
    _do_2(
      _asciiByteArray_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _if_3(
          _isBetween_3(_i, 97n, 122n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(
              _c,
              _plusSign_2(
                _percentSign_2(_plusSign_2(_plusSign_2(_i, _n), 7n), 26n),
                97n,
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _isBetween_3(_i, 65n, 90n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _c,
                  _plusSign_2(
                    _percentSign_2(_plusSign_2(_plusSign_2(_i, _n), 13n), 26n),
                    65n,
                  ),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_c, _i);
              }, []),
            );
          }, []),
        );
      }, ["i"]),
    );
    return _asciiString_1(_c);
  }, ["self", "n"]),
], [
  ["capitalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZlswLjBdLnRvVXBwZXJDYXNlKCkgKyBfc2VsZi5zbGljZSgxLjApCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self[0.0].toUpperCase() + _self.slice(1.0),
    );
  }, ["self"]),
], [
  ["characterCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jaGFyYWN0ZXJzCgkJLk11bHRpc2V0KD09KQoJCS5hc3NvY2lhdGlvbnMKCQkuc29ydCEoaXNHcmVhdGVyT3JFcXVhbC8yLCB2YWx1ZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortInPlace_3(
      _associations_1(
        _Multiset_2(_characters_1(_self), _equalsSignEqualsSign_2),
      ),
      _isGreaterOrEqual_2,
      _value_1,
    );
  }, ["self"]),
], [
  ["characterCounts"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZgoJCS5jaGFyYWN0ZXJzCgkJLnBhcnRpdGlvbihuLCAxTCkKCQkuY29sbGVjdChzdHJpbmdDYXRlbmF0ZS8xKQoJCS5NdWx0aXNldCg9PSkKCQkuYXNzb2NpYXRpb25zCgkJLnNvcnQhKGlzR3JlYXRlck9yRXF1YWwvMiwgdmFsdWUvMSkKCX0=",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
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
  }, ["self", "n"]),
], [
  ["characterList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0SW50byEoaWRlbnRpdHkvMSwgW10pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collectIntoInPlace_3(_self, _identity_1, []);
  }, ["self"]),
], [
  ["characterString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NoYXJhY3Rlci5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5jaGFyYWN0ZXJTdHJpbmc6IG5vdCBzaW5nbGUgY2hhcmFjdGVyIHN0cmluZycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isCharacter_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "String>>characterString: not single character string",
        );
      }, []),
    );
  }, ["self"]),
], [
  ["codePoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NoYXJhY3Rlci5pZiB7CgkJCXNlbGYuY29kZVBvaW50QXQoMUwpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+Y29kZVBvaW50OiBub3Qgc2luZ2xlIGNoYXJhY3RlciBzdHJpbmcnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isCharacter_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _codePointAt_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "String>>codePoint: not single character string",
        );
      }, []),
    );
  }, ["self"]),
], [
  ["codePointAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgemVyb0luZGV4ID0gc2wudG9GbG9hdChfaW5kZXgpIC0gMS4wOwoJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQlfc2VsZi5jb2RlUG9pbnRBdCh6ZXJvSW5kZXgpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    const zeroIndex = sl.toFloat(_index) - 1.0;
    return sl.integer(
      _self.codePointAt(zeroIndex),
    );
  }, ["self", "index"]),
], [
  ["codePointCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1N0cmluZy5pZiB7CgkJCXVuY2hlY2tlZENvZGVQb2ludENvbXBhcmUoc2VsZiwgb3BlcmFuZCkKCQl9IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5jb2RlUG9pbnRDb21wYXJlOiBub24gc3RyaW5nIG9wZXJhbmQnLCBbb3BlcmFuZF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isString_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedCodePointCompare_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "String>>codePointCompare: non string operand", [
          _operand,
        ]);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["codePoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0SW50byEoY29kZVBvaW50LzEsIFtdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collectIntoInPlace_3(_self, _codePoint_1, []);
  }, ["self"]),
], [
  ["collectIntoInPlace"],
  ["self", "aFunction/1", "aCollection"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmFDb2xsZWN0aW9uIHwKCQlzZWxmLnByaW1pdGl2ZUNvbGxlY3RJbnRvISgKCQkJeyA6ZWFjaCB8CgkJCQlhRnVuY3Rpb24oZWFjaC5DaGFyYWN0ZXIpCgkJCX0sCgkJCVtdCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1, _aCollection) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _aCollection",
    ); /* Statements */
    return _primitiveCollectIntoInPlace_3(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_1(_Character_1(_each));
      }, ["each"]),
      [],
    );
  }, ["self", "aFunction/1", "aCollection"]),
], [
  ["compare", "localeCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1N0cmluZy5pZiB7CgkJCXNlbGYudW5jaGVja2VkTG9jYWxlQ29tcGFyZShvcGVyYW5kKQoJCX0gewoJCQlzZWxmLmVycm9yKCdjb21wYXJlOiBvcGVyYW5kIG5vdCBzdHJpbmcnLCBbb3BlcmFuZF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isString_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedLocaleCompare_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "compare: operand not string", [_operand]);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["concatenation", "plusSignPlusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1N0cmluZy5pZiB7CgkJCXNlbGYudW5jaGVja2VkQ29uY2F0ZW5hdGlvbihvcGVyYW5kKQoJCX0gewoJCQlzZWxmLmVycm9yKCdjb25jYXRlbmF0aW9uOiBvcGVyYW5kIG5vdCBzdHJpbmcnLCBbb3BlcmFuZF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isString_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedConcatenation_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "concatenation: operand not string", [_operand]);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["contractTo"],
  ["self", "smallSize"],
  "eyA6c2VsZiA6c21hbGxTaXplIHwKCQkoc2VsZi5zaXplIDw9IHNtYWxsU2l6ZSkuaWYgewoJCQlzZWxmCgkJfSB7CgkJCShzbWFsbFNpemUgPCA1TCkuaWYgewoJCQkJc2VsZi5jb3B5RnJvbVRvKDFMLCBzbWFsbFNpemUpCgkJCX0gewoJCQkJbGV0IGxlZnRTaXplID0gc21hbGxTaXplIC0gMkwgLy8gMkw7CgkJCQlzZWxmLmNvcHlSZXBsYWNlRnJvbVRvV2l0aCgKCQkJCQlsZWZ0U2l6ZSArIDFMLAoJCQkJCXNlbGYuc2l6ZSAtIChzbWFsbFNpemUgLSBsZWZ0U2l6ZSAtIDNMKSwKCQkJCQknLi4uJwoJCQkJKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _smallSize) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_size_1(_self), _smallSize),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_smallSize, 5n),
          sl.annotateFunction(function () {
            /* Statements */
            return _copyFromTo_3(_self, 1n, _smallSize);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _leftSize = _solidusSolidus_2(
              _hyphenMinus_2(_smallSize, 2n),
              2n,
            );
            return _copyReplaceFromToWith_4(
              _self,
              _plusSign_2(_leftSize, 1n),
              _hyphenMinus_2(
                _size_1(_self),
                _hyphenMinus_2(_hyphenMinus_2(_smallSize, _leftSize), 3n),
              ),
              "...",
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "smallSize"]),
], [
  ["copyFromTo"],
  ["self", "start", "end"],
  "eyA6c2VsZiA6c3RhcnQgOmVuZCB8CgkJc2VsZi5pbmNsdWRlc0luZGV4KHN0YXJ0KS5pZkZhbHNlIHsKCQkJc2VsZi5lcnJvcignY29weUZyb21UbzogaW52YWxpZCBzdGFydCBpbmRleCcpCgkJfTsKCQlzZWxmLmluY2x1ZGVzSW5kZXgoZW5kKS5pZkZhbHNlIHsKCQkJc2VsZi5lcnJvcignY29weUZyb21UbzogaW52YWxpZCBlbmQgaW5kZXgnKQoJCX07CgkJKHN0YXJ0ID4gZW5kKS5pZiB7CgkJCScnCgkJfSB7CgkJCXNlbGYudW5jaGVja2VkQ29weUZyb21UbyhzdGFydCwgZW5kKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _start, _end) {
    /* Statements */
    _ifFalse_2(
      _includesIndex_2(_self, _start),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "copyFromTo: invalid start index");
      }, []),
    );
    _ifFalse_2(
      _includesIndex_2(_self, _end),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "copyFromTo: invalid end index");
      }, []),
    );
    return _if_3(
      _greaterThanSign_2(_start, _end),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedCopyFromTo_3(_self, _start, _end);
      }, []),
    );
  }, ["self", "start", "end"]),
], [
  ["copyReplaceFromToWith"],
  ["self", "start", "stop", "replacement"],
  "eyA6c2VsZiA6c3RhcnQgOnN0b3AgOnJlcGxhY2VtZW50IHwKCQlbCgkJCXNlbGYuY29weUZyb21UbygxTCwgc3RhcnQgLSAxTCksCgkJCXJlcGxhY2VtZW50LAoJCQlzZWxmLmNvcHlGcm9tVG8oc3RvcCArIDFMLCBzZWxmLnNpemUpCgkJXS5zdHJpbmdDYXRlbmF0ZQoJfQ==",
  sl.annotateFunction(function (_self, _start, _stop, _replacement) {
    /* Statements */
    return _stringCatenate_1([
      _copyFromTo_3(_self, 1n, _hyphenMinus_2(_start, 1n)),
      _replacement,
      _copyFromTo_3(_self, _plusSign_2(_stop, 1n), _size_1(_self)),
    ]);
  }, ["self", "start", "stop", "replacement"]),
], [
  ["countCharacters"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IDBMOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFuc3dlciA6PSBhbnN3ZXIgKyAxTAoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = 0n;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _answer = _plusSign_2(_answer, 1n);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["countUtf16CodeUnits"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJX3NlbGYubGVuZ3RoCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.integer(
      _self.length,
    );
  }, ["self"]),
], [
  ["decapitalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZlswLjBdLnRvTG93ZXJDYXNlKCkgKyBfc2VsZi5zbGljZSgxLjApCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self[0.0].toLowerCase() + _self.slice(1.0),
    );
  }, ["self"]),
], [
  ["difference"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jaGFyYWN0ZXJzLmRpZmZlcmVuY2UoCgkJCW9wZXJhbmQuY2hhcmFjdGVycwoJCSkuc3RyaW5nQ2F0ZW5hdGUKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _stringCatenate_1(
      _difference_2(_characters_1(_self), _characters_1(_operand)),
    );
  }, ["self", "operand"]),
], [
  ["displayString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYucHJpbWl0aXZlRG8geyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _primitiveDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_1(_each);
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["drop"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoYW5JbnRlZ2VyLmFicyA+PSBzZWxmLnNpemUpLmlmIHsKCQkJJycKCQl9IHsKCQkJYW5JbnRlZ2VyLmlzTmVnYXRpdmUuaWYgewoJCQkJc2VsZi5jb3B5RnJvbVRvKDFMLCBzZWxmLnNpemUgKyBhbkludGVnZXIpCgkJCX0gewoJCQkJc2VsZi5jb3B5RnJvbVRvKGFuSW50ZWdlciArIDFMLCBzZWxmLnNpemUpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_abs_1(_anInteger), _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isNegative_1(_anInteger),
          sl.annotateFunction(function () {
            /* Statements */
            return _copyFromTo_3(
              _self,
              1n,
              _plusSign_2(_size_1(_self), _anInteger),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _copyFromTo_3(
              _self,
              _plusSign_2(_anInteger, 1n),
              _size_1(_self),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["empty"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQknJwoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return "";
  }, ["unused"]),
], [
  ["encodeJson", "stringToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRFbmNvZGVKc29uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_self);
  }, ["self"]),
], [
  ["endsWith"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlpZiAoc2wuaXNTdHJpbmcoX2FTdHJpbmcpKSB7CgkJCXJldHVybiBzbC5ib29sZWFuKAoJCQkJX3NlbGYuZW5kc1dpdGgoX2FTdHJpbmcpCgkJCSk7CgkJfQoJCT4KCQlzZWxmLmVycm9yKCdTdHJpbmc+PmVuZHNXaXRoOiBub24gc3RyaW5nIG9wZXJhbmQnLCBbYVN0cmluZ10pCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    if (sl.isString(_aString)) {
      return sl.boolean(
        _self.endsWith(_aString),
      );
    }
    /* Statements */
    return _error_3(_self, "String>>endsWith: non string operand", [_aString]);
  }, ["self", "aString"]),
], [
  ["equalIgnoringExtraWhitespace"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5jaGFyYWN0ZXJzLmVxdWFsSWdub3JpbmdFeHRyYVdoaXRlc3BhY2UoCgkJCW9wZXJhbmQuY2hhcmFjdGVycywKCQkJaXNTZXBhcmF0b3IvMQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _equalIgnoringExtraWhitespace_3(
      _characters_1(_self),
      _characters_1(_operand),
      _isSeparator_1,
    );
  }, ["self", "operand"]),
], [
  ["findLastOccurrenceOfStringStartingAt"],
  ["self", "subString", "start"],
  "eyA6c2VsZiA6c3ViU3RyaW5nIDpzdGFydCB8CgkJbGV0IGxhc3QgPSBzZWxmLmZpbmRTdHJpbmdTdGFydGluZ0F0KHN1YlN0cmluZywgc3RhcnQpOwoJCShsYXN0ID0gMEwpLmlmIHsKCQkJMEwKCQl9IHsKCQkJbGV0IGFuc3dlciA9IG5pbDsKCQkJewoJCQkJbGFzdCA+IDBMCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWFuc3dlciA6PSBsYXN0OwoJCQkJbGFzdCA6PSBzZWxmLmZpbmRTdHJpbmdTdGFydGluZ0F0KHN1YlN0cmluZywgbGFzdCArIDFMKQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self, _subString, _start) {
    /* Statements */
    let _last = _findStringStartingAt_3(_self, _subString, _start);
    return _if_3(
      _equalsSign_2(_last, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = null;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_last, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _answer = _last;
            return _last = _findStringStartingAt_3(
              _self,
              _subString,
              _plusSign_2(_last, 1n),
            );
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["self", "subString", "start"]),
], [
  ["findPreviousOccurrenceOfStringStartingAt"],
  ["self", "subString", "start"],
  "eyA6c2VsZiA6c3ViU3RyaW5nIDpzdGFydCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCB6ZXJvSW5kZXggPSBzbC50b0Zsb2F0KF9zdGFydCkgLSAxLjA7CgkJcmV0dXJuIHNsLmludGVnZXIoCgkJCV9zZWxmLmxhc3RJbmRleE9mKF9zdWJTdHJpbmcsIHplcm9JbmRleCkgKyAxLjAKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _subString, _start) {
    /* Primitive */
    const zeroIndex = sl.toFloat(_start) - 1.0;
    return sl.integer(
      _self.lastIndexOf(_subString, zeroIndex) + 1.0,
    );
  }, ["self", "subString", "start"]),
], [
  ["findString"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5pbmRleE9mU3Vic3RyaW5nKGFTdHJpbmcpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _indexOfSubstring_2(_self, _aString);
  }, ["self", "aString"]),
], [
  ["findStringStartingAt"],
  ["self", "aString", "anInteger"],
  "eyA6c2VsZiA6YVN0cmluZyA6YW5JbnRlZ2VyIHwKCQlzZWxmLmluZGV4T2ZTdWJzdHJpbmdTdGFydGluZ0F0KGFTdHJpbmcsIGFuSW50ZWdlcikKCX0=",
  sl.annotateFunction(function (_self, _aString, _anInteger) {
    /* Statements */
    return _indexOfSubstringStartingAt_3(_self, _aString, _anInteger);
  }, ["self", "aString", "anInteger"]),
], [
  ["first"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZlsxTF0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_self, 1n);
  }, ["self"]),
], [
  ["first"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNvcHlGcm9tVG8oMUwsIGFuSW50ZWdlcikKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _copyFromTo_3(_self, 1n, _anInteger);
  }, ["self", "anInteger"]),
], [
  ["firstBracketedComment"],
  ["self", "open", "close"],
  "eyA6c2VsZiA6b3BlbiA6Y2xvc2UgfAoJCXNlbGYuZmlyc3RCcmFja2V0ZWRDb21tZW50SWZBYnNlbnQob3BlbiwgY2xvc2UpIHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5maXJzdEJyYWNrZXRlZENvbW1lbnQ6IG5vIGNvbW1lbnQgZm91bmQnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _open, _close) {
    /* Statements */
    return _firstBracketedCommentIfAbsent_4(
      _self,
      _open,
      _close,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "String>>firstBracketedComment: no comment found",
        );
      }, []),
    );
  }, ["self", "open", "close"]),
], [
  ["firstBracketedCommentIfAbsent"],
  ["self", "open", "close", "aFunction/0"],
  "eyA6c2VsZiA6b3BlbiA6Y2xvc2UgOmFGdW5jdGlvbi8wIHwKCQlsZXQgc3RhcnQgPSBzZWxmLmZpbmRTdHJpbmcob3Blbik7CgkJbGV0IGVuZCA9IHNlbGYuZmluZFN0cmluZyhjbG9zZSk7CgkJKAoJCQlzdGFydCA9IDBMIHwgewoJCQkJZW5kID0gMEwKCQkJfQoJCSkuaWYgewoJCQlhRnVuY3Rpb24oKQoJCX0gewoJCQlzZWxmLmNvcHlGcm9tVG8oc3RhcnQgKyBvcGVuLnNpemUsIGVuZCAtIDFMKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _open, _close, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _open, _close, _aFunction_0",
    ); /* Statements */
    let _start = _findString_2(_self, _open);
    let _end = _findString_2(_self, _close);
    return _if_3(
      _verticalLine_2(
        _equalsSign_2(_start, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_end, 0n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _copyFromTo_3(
          _self,
          _plusSign_2(_start, _size_1(_open)),
          _hyphenMinus_2(_end, 1n),
        );
      }, []),
    );
  }, ["self", "open", "close", "aFunction/0"]),
], [
  ["firstHsComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdEhzQ29tbWVudElmQWJzZW50IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5maXJzdEhzQ29tbWVudDogbm8gY29tbWVudCBmb3VuZCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _firstHsCommentIfAbsent_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>firstHsComment: no comment found");
      }, []),
    );
  }, ["self"]),
], [
  ["firstHsCommentIfAbsent"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuZmlyc3RCcmFja2V0ZWRDb21tZW50SWZBYnNlbnQoJ3stJywgJy19JywgYUZ1bmN0aW9uLzApCgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _firstBracketedCommentIfAbsent_4(_self, "{-", "-}", _aFunction_0);
  }, ["self", "aFunction/0"]),
], [
  ["firstMlComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdE1sQ29tbWVudElmQWJzZW50IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5maXJzdE1sQ29tbWVudDogbm8gY29tbWVudCBmb3VuZCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _firstMlCommentIfAbsent_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>firstMlComment: no comment found");
      }, []),
    );
  }, ["self"]),
], [
  ["firstMlCommentIfAbsent"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuZmlyc3RCcmFja2V0ZWRDb21tZW50SWZBYnNlbnQoJygqJywgJyopJywgYUZ1bmN0aW9uLzApCgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _firstBracketedCommentIfAbsent_4(_self, "(*", "*)", _aFunction_0);
  }, ["self", "aFunction/0"]),
], [
  ["firstPliComment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdFBsaUNvbW1lbnRJZkFic2VudCB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+Zmlyc3RQbGlDb21tZW50OiBubyBjb21tZW50IGZvdW5kJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _firstPliCommentIfAbsent_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>firstPliComment: no comment found");
      }, []),
    );
  }, ["self"]),
], [
  ["firstPliCommentIfAbsent"],
  ["self", "aFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuZmlyc3RCcmFja2V0ZWRDb21tZW50SWZBYnNlbnQoJy8qJywgJyovJywgYUZ1bmN0aW9uLzApCgl9",
  sl.annotateFunction(function (_self, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _aFunction_0",
    ); /* Statements */
    return _firstBracketedCommentIfAbsent_4(_self, "/*", "*/", _aFunction_0);
  }, ["self", "aFunction/0"]),
], [
  ["format"],
  ["self", "arguments"],
  "eyA6c2VsZiA6YXJndW1lbnRzIHwKCQlsZXQgcGFydHMgPSBzZWxmLnNwbGl0T24oJyUnKTsKCQkoYXJndW1lbnRzLnNpemUgKyAxTCA9IHBhcnRzLnNpemUpLmlmIHsKCQkJcGFydHMucmlmZmxlKAoJCQkJYXJndW1lbnRzLmNvbGxlY3QoZGlzcGxheVN0cmluZy8xKQoJCQkpLnN0cmluZ0NhdGVuYXRlCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2Zvcm1hdDogaW5jb3JyZWN0IG51bWJlciBvZiBhcmd1bWVudHMnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _arguments) {
    /* Statements */
    let _parts = _splitOn_2(_self, "%");
    return _if_3(
      _equalsSign_2(_plusSign_2(_size_1(_arguments), 1n), _size_1(_parts)),
      sl.annotateFunction(function () {
        /* Statements */
        return _stringCatenate_1(
          _riffle_2(_parts, _collect_2(_arguments, _displayString_1)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "format: incorrect number of arguments");
      }, []),
    );
  }, ["self", "arguments"]),
], [
  ["fromRomanNumeral"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPSAnTicpLmlmIHsKCQkJMEwKCQl9IHsKCQkJbGV0IHZhbHVlID0gMEw7CgkJCWxldCB2MSA9IDBMOwoJCQlsZXQgdjIgPSAwTDsKCQkJbGV0IGxldHRlcnMgPSAnSVZYTENETScuYXNjaWlCeXRlQXJyYXk7CgkJCXNlbGYuYXNjaWlCeXRlQXJyYXkucmV2ZXJzZURvIHsgOmVhY2ggfAoJCQkJdjEgOj0gWzFMLCA1TCwgMTBMLCA1MEwsIDEwMEwsIDUwMEwsIDEwMDBMXS5hdChsZXR0ZXJzLmluZGV4T2YoZWFjaCkpOwoJCQkJKHYxID49IHYyKS5pZiB7CgkJCQkJdmFsdWUgOj0gdmFsdWUgKyB2MQoJCQkJfSB7CgkJCQkJdmFsdWUgOj0gdmFsdWUgLSB2MQoJCQkJfTsKCQkJCXYyIDo9IHYxCgkJCX07CgkJCXZhbHVlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, "N"),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _value = 0n;
        let _v1 = 0n;
        let _v2 = 0n;
        let _letters = _asciiByteArray_1("IVXLCDM");
        _reverseDo_2(
          _asciiByteArray_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            _v1 = _at_2(
              [1n, 5n, 10n, 50n, 100n, 500n, 1000n],
              _indexOf_2(_letters, _each),
            );
            _if_3(
              _greaterThanSignEqualsSign_2(_v1, _v2),
              sl.annotateFunction(function () {
                /* Statements */
                return _value = _plusSign_2(_value, _v1);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _value = _hyphenMinus_2(_value, _v1);
              }, []),
            );
            return _v2 = _v1;
          }, ["each"]),
        );
        return _value;
      }, []),
    );
  }, ["self"]),
], [
  ["hexString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc2NpaUJ5dGVBcnJheS5iYXNlMTZFbmNvZGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _base16Encode_1(_asciiByteArray_1(_self));
  }, ["self"]),
], [
  ["includesBy"],
  ["self", "letter", "aFunction/2"],
  "eyA6c2VsZiA6bGV0dGVyIDphRnVuY3Rpb24vMiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmluY2x1ZGVzQnkobGV0dGVyLmNoYXJhY3RlclN0cmluZywgYUZ1bmN0aW9uLzIpCgl9",
  sl.annotateFunction(function (_self, _letter, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _letter, _aFunction_2",
    ); /* Statements */
    return _includesBy_3(
      _characters_1(_self),
      _characterString_1(_letter),
      _aFunction_2,
    );
  }, ["self", "letter", "aFunction/2"]),
], [
  ["indefiniteArticle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5maXJzdC5pc1Zvd2VsLmlmIHsKCQkJJ2FuJwoJCX0gewoJCQknYScKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVowel_1(_first_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return "an";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return "a";
      }, []),
    );
  }, ["self"]),
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG8oc2VsZi5zaXplKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _to_2(1n, _size_1(_self));
  }, ["self"]),
], [
  ["indicesOf"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5pc1N0cmluZy5pZiB7CgkJCWxldCBhbnN3ZXIgPSBbXTsKCQkJbGV0IGluZGV4ID0gMUw7CgkJCWxldCBlbmQgPSBzZWxmLnNpemU7CgkJCXsKCQkJCWluZGV4LmlzQmV0d2VlbigxTCwgZW5kKQoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlpbmRleCA6PSBzZWxmLmZpbmRTdHJpbmdTdGFydGluZ0F0KGFTdHJpbmcsIGluZGV4KTsKCQkJCShpbmRleCAhPSAwTCkuaWZUcnVlIHsKCQkJCQlhbnN3ZXIuYWRkIShpbmRleCk7CgkJCQkJaW5kZXggOj0gaW5kZXggKyAxTAoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIKCQl9IHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5pbmRpY2VzT2Y6IG5vdCBhIHN0cmluZycsIFthU3RyaW5nXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _if_3(
      _isString_1(_aString),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        let _index = 1n;
        let _end = _size_1(_self);
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isBetween_3(_index, 1n, _end);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _index = _findStringStartingAt_3(_self, _aString, _index);
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_index, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_answer, _index);
                return _index = _plusSign_2(_index, 1n);
              }, []),
            );
          }, []),
        );
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "String>>indicesOf: not a string", [_aString]);
      }, []),
    );
  }, ["self", "aString"]),
], [
  ["isAllWhiteSpace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJIS9bXlx0XG5cciBdLy50ZXN0KF9zZWxmKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      !/[^\t\n\r ]/.test(_self),
    );
  }, ["self"]),
], [
  ["isAscii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5LmFsbFNhdGlzZnkoaXNBc2NpaUNvZGVQb2ludC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_utf8ByteArray_1(_self), _isAsciiCodePoint_1);
  }, ["self"]),
], [
  ["isAscii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5LmFsbFNhdGlzZnkoaXNBc2NpaUNvZGVQb2ludC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_utf8ByteArray_1(_self), _isAsciiCodePoint_1);
  }, ["self"]),
], [
  ["isBitVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5IHwgewoJCQlzZWxmLmlzQml0U3RyaW5nCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _isBitString_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["isBlankLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5IHwgewoJCQlzZWxmLmFsbFNhdGlzZnkgeyA6ZWFjaCB8CgkJCQllYWNoLmlzU3BhY2UgfCB7CgkJCQkJZWFjaC5pc1RhYgoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _verticalLine_2(
              _isSpace_1(_each),
              sl.annotateFunction(function () {
                /* Statements */
                return _isTab_1(_each);
              }, []),
            );
          }, ["each"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isCharacter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMUwgfCB7CgkJCXNlbGYuc2l6ZSA9IDJMICYgewoJCQkJc2VsZi5jb2RlUG9pbnRBdCgyKS5pc1V0ZjE2U3Vycm9nYXRlQ29kZVBvaW50CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _equalsSign_2(_size_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_self), 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _isUtf16SurrogateCodePoint_1(_codePointAt_2(_self, 2n));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gMEwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_self), 0n);
  }, ["self"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzSWRlbnRpY2FsKHNlbGYsIGFuT2JqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isIdentical_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isImmediateTypeName"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydOaWwnLCAnQm9vbGVhbicsICdGdW5jdGlvbicsICdGbG9hdCcsICdJbnRlZ2VyJywgJ1N0cmluZyddCgkJLmluY2x1ZGVzKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includes_2([
      "Nil",
      "Boolean",
      "Function",
      "Float",
      "Integer",
      "String",
    ], _self);
  }, ["self"]),
], [
  ["isInBasicMultilingualPlane"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3VudFV0ZjE2Q29kZVVuaXRzID0gc2VsZi5jb3VudENoYXJhY3RlcnMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(
      _countUtf16CodeUnits_1(_self),
      _countCharacters_1(_self),
    );
  }, ["self"]),
], [
  ["isLiteral"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isLowerCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJL15bYS16XSskLy50ZXN0KF9zZWxmKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      /^[a-z]+$/.test(_self),
    );
  }, ["self"]),
], [
  ["isNotEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5Lm5vdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isEmpty_1(_self));
  }, ["self"]),
], [
  ["isPalindrome"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmlzUGFsaW5kcm9tZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isPalindrome_1(_characters_1(_self));
  }, ["self"]),
], [
  ["isPrefixOf"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5iZWdpbnNXaXRoKHNlbGYpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _beginsWith_2(_operand, _self);
  }, ["self", "operand"]),
], [
  ["isPrintableAscii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5LmFsbFNhdGlzZnkgeyA6ZWFjaCB8CgkJCWVhY2guaXNCZXR3ZWVuKDMyTCwgMTI2TCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _utf8ByteArray_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _isBetween_3(_each, 32n, 126n);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["isPunctuation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJL1xwe1B1bmN0dWF0aW9ufS91LnRlc3QoX3NlbGYpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      /\p{Punctuation}/u.test(_self),
    );
  }, ["self"]),
], [
  ["isSameAs"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJKHNlbGYgPSBhU3RyaW5nKS5pZiB7CgkJCXRydWUKCQl9IHsKCQkJc2VsZi50b0xvd2VyQ2FzZSA9IGFTdHJpbmcudG9Mb3dlckNhc2UKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, _aString),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_toLowerCase_1(_self), _toLowerCase_1(_aString));
      }, []),
    );
  }, ["self", "aString"]),
], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNDaGFyYWN0ZXIuaWYgewoJCQlhbk9iamVjdC5pc0NoYXJhY3RlciAmIHsKCQkJCXNlbGYuY29kZVBvaW50ID09IGFuT2JqZWN0LmNvZGVQb2ludAoJCQl9CgkJfSB7CgkJCXNlbGYgPT0gYW5PYmplY3QKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _if_3(
      _isCharacter_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isCharacter_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSignEqualsSign_2(
              _codePoint_1(_self),
              _codePoint_1(_anObject),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSignEqualsSign_2(_self, _anObject);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["isUpperCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJL15bQS1aXSskLy50ZXN0KF9zZWxmKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      /^[A-Z]+$/.test(_self),
    );
  }, ["self"]),
], [
  ["isWellFormed"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuYm9vbGVhbigKCQkJX3NlbGYuaXNXZWxsRm9ybWVkKCkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.boolean(
      _self.isWellFormed(),
    );
  }, ["self"]),
], [
  ["last"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZltzZWxmLnNpemVdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_self, _size_1(_self));
  }, ["self"]),
], [
  ["last"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCXNlbGYuY29weUZyb21UbyhzZWxmLnNpemUgLSBjb3VudCArIDFMLCBzZWxmLnNpemUpCgl9",
  sl.annotateFunction(function (_self, _count) {
    /* Statements */
    return _copyFromTo_3(
      _self,
      _plusSign_2(_hyphenMinus_2(_size_1(_self), _count), 1n),
      _size_1(_self),
    );
  }, ["self", "count"]),
], [
  ["letterCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jaGFyYWN0ZXJzCgkJLnNlbGVjdChpc0xldHRlci8xKQoJCS5NdWx0aXNldCg9PSkKCQkuYXNzb2NpYXRpb25zCgkJLnNvcnQhKGlzR3JlYXRlck9yRXF1YWwvMiwgdmFsdWUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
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
  }, ["self"]),
], [
  ["letterCounts"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZgoJCS5jaGFyYWN0ZXJzCgkJLnNlbGVjdChpc0xldHRlci8xKQoJCS5wYXJ0aXRpb24obiwgMUwpCgkJLmNvbGxlY3Qoc3RyaW5nQ2F0ZW5hdGUvMSkKCQkuTXVsdGlzZXQoPT0pCgkJLmFzc29jaWF0aW9ucwoJCS5zb3J0IShpc0dyZWF0ZXJPckVxdWFsLzIsIHZhbHVlLzEpCgl9",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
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
  }, ["self", "n"]),
], [
  ["letterNumber"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5uYW1lZEFscGhhYmV0LmluZGV4T2YoCgkJCXNlbGYudG9Mb3dlckNhc2UKCQkpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _indexOf_2(_namedAlphabet_1(_aString), _toLowerCase_1(_self));
  }, ["self", "aString"]),
], [
  ["lexicographicCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5sb2NhbGVDb21wYXJlKG9wZXJhbmQsICdlbicpCgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _localeCompare_3(_self, _operand, "en");
  }, ["self", "operand"]),
], [
  ["lexicographicallyLeastRotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLmxleGljb2dyYXBoaWNhbGx5TGVhc3RSb3RhdGlvbi5zdHJpbmdKb2luCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_1(
      _lexicographicallyLeastRotation_1(_characters_1(_self)),
    );
  }, ["self"]),
], [
  ["lineCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJMUwKCQl9IHsKCQkJbGV0IGFuc3dlciA9IHNlbGYubGluZUZlZWRDb3VudCArIDFMOwoJCQlzZWxmLmxhc3QuaXNMaW5lRmVlZC5pZlRydWUgewoJCQkJYW5zd2VyIDo9IGFuc3dlciAtIDFMCgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _plusSign_2(_lineFeedCount_1(_self), 1n);
        _ifTrue_2(
          _isLineFeed_1(_last_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer = _hyphenMinus_2(_answer, 1n);
          }, []),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["lineFeedCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3VudChpc0xpbmVGZWVkLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _count_2(_self, _isLineFeed_1);
  }, ["self"]),
], [
  ["lines"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJW10KCQl9IHsKCQkJc2VsZi53aXRob3V0VHJhaWxpbmdMaW5lRmVlZC5zcGxpdE9uKCdcbicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _splitOn_2(_withoutTrailingLineFeed_1(_self), "\n");
      }, []),
    );
  }, ["self"]),
], [
  ["localeCompare"],
  ["self", "operand", "locale"],
  "eyA6c2VsZiA6b3BlcmFuZCA6bG9jYWxlIHwKCQkoCgkJCW9wZXJhbmQuaXNTdHJpbmcgJiB7CgkJCQlsb2NhbGUuaXNTdHJpbmcKCQkJfQoJCSkuaWYgewoJCQlzZWxmLnVuY2hlY2tlZExvY2FsZUNvbXBhcmUob3BlcmFuZCwgbG9jYWxlKQoJCX0gewoJCQlzZWxmLmVycm9yKAoJCQkJJ2xvY2FsZUNvbXBhcmU6IG5vbiBzdHJpbmcgb3BlcmFuZCBvciBpbnZhbGlkIGxvY2FsZScsCgkJCQlbb3BlcmFuZCwgbG9jYWxlXQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _operand, _locale) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isString_1(_operand),
        sl.annotateFunction(function () {
          /* Statements */
          return _isString_1(_locale);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedLocaleCompare_3(_self, _operand, _locale);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(
          _self,
          "localeCompare: non string operand or invalid locale",
          [_operand, _locale],
        );
      }, []),
    );
  }, ["self", "operand", "locale"]),
], [
  ["localeCompare"],
  ["locale"],
  "eyA6bG9jYWxlIHwKCQl7IDpzZWxmIDpvcGVyYW5kIHwKCQkJbG9jYWxlQ29tcGFyZShzZWxmLCBvcGVyYW5kLCBsb2NhbGUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_locale) {
    /* Statements */
    return sl.annotateFunction(function (_self, _operand) {
      /* Statements */
      return _localeCompare_3(_self, _operand, _locale);
    }, ["self", "operand"]);
  }, ["locale"]),
], [
  ["namedAlphabet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdlbmdsaXNoJyAtPiB7CgkJCQkJWwoJCQkJCQknYScgJ2InICdjJyAnZCcgJ2UnICdmJyAnZycgJ2gnICdpJyAnaicKCQkJCQkJJ2snICdsJyAnbScgJ24nICdvJyAncCcgJ3EnICdyJyAncycgJ3QnCgkJCQkJCSd1JyAndicgJ3cnICd4JyAneScgJ3onCgkJCQkJXQoJCQkJfSwKCQkJCSdncmVlaycgLT4gewoJCQkJCVsKCQkJCQkJJ86xJyAnzrInICfOsycgJ860JyAnzrUnICfOticgJ863JyAnzrgnICfOuScgJ866JwoJCQkJCQknzrsnICfOvCcgJ869JyAnzr4nICfOvycgJ8+AJyAnz4EnICfPgycgJ8+EJyAnz4UnCgkJCQkJCSfPhicgJ8+HJyAnz4gnICfPiScKCQkJCQldCgkJCQl9CgkJCV0KCQkpIHsKCQkJc2VsZi5lcnJvcignU3RyaW5nPj5uYW1lZEFscGhhYmV0OiB1bmtub3duIGFscGhhYmV0JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _self,
      [
        _hyphenMinusGreaterThanSign_2(
          "english",
          sl.annotateFunction(function () {
            /* Statements */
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
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "greek",
          sl.annotateFunction(function () {
            /* Statements */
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
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "String>>namedAlphabet: unknown alphabet");
      }, []),
    );
  }, ["self"]),
], [
  ["naturalCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc1N0cmluZy5pZiB7CgkJCXVuY2hlY2tlZE5hdHVyYWxDb21wYXJlKHNlbGYsIG9wZXJhbmQpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1N0cmluZz4+bmF0dXJhbENvbXBhcmU6IG5vbiBzdHJpbmcgb3BlcmFuZCcsIFtvcGVyYW5kXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isString_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedNaturalCompare_2(_self, _operand);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "String>>naturalCompare: non string operand", [
          _operand,
        ]);
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["nonCopyingTake"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoc2VsZi5zaXplIDw9IGFuSW50ZWdlcikuaWYgewoJCQlzZWxmCgkJfSB7CgkJCXNlbGYuY29weUZyb21UbygxTCwgYW5JbnRlZ2VyKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_size_1(_self), _anInteger),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _copyFromTo_3(_self, 1n, _anInteger);
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["normalizeWhitespace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5yZXBsYWNlKC9ccysvZywgJyAnKS50cmltKCkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.replace(/\s+/g, " ").trim(),
    );
  }, ["self"]),
], [
  ["nub"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNlZW4gPSBTZXQoW10sID09KTsKCQlzZWxmLnNlbGVjdCB7IDplYWNoIHwKCQkJc2Vlbi5pZkFic2VudEFkZCEoZWFjaCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _seen = _Set_2([], _equalsSignEqualsSign_2);
    return _select_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifAbsentAddInPlace_2(_seen, _each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["nubSieve"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLm51YlNpZXZlKD09KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _nubSieve_2(_characters_1(_self), _equalsSignEqualsSign_2);
  }, ["self"]),
], [
  ["occurrencesOf"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJYVN0cmluZy5pc1N0cmluZy5pZiB7CgkJCWxldCBpbmRleCA9IDFMOwoJCQlsZXQgZW5kID0gc2VsZi5zaXplOwoJCQlsZXQgdGFsbHkgPSAwTDsKCQkJewoJCQkJaW5kZXguaXNCZXR3ZWVuKDFMLCBlbmQpCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWluZGV4IDo9IHNlbGYuZmluZFN0cmluZ1N0YXJ0aW5nQXQoYVN0cmluZywgaW5kZXgpOwoJCQkJKGluZGV4ICE9IDBMKS5pZlRydWUgewoJCQkJCXRhbGx5IDo9IHRhbGx5ICsgMUw7CgkJCQkJaW5kZXggOj0gaW5kZXggKyAxTAoJCQkJfQoJCQl9OwoJCQl0YWxseQoJCX0gewoJCQlzZWxmLmVycm9yKCdTdHJpbmc+Pm9jY3VycmVuY2VzT2Y6IG5vdCBhIHN0cmluZycsIFthU3RyaW5nXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _if_3(
      _isString_1(_aString),
      sl.annotateFunction(function () {
        /* Statements */
        let _index = 1n;
        let _end = _size_1(_self);
        let _tally = 0n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _isBetween_3(_index, 1n, _end);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _index = _findStringStartingAt_3(_self, _aString, _index);
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_index, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _tally = _plusSign_2(_tally, 1n);
                return _index = _plusSign_2(_index, 1n);
              }, []),
            );
          }, []),
        );
        return _tally;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "String>>occurrencesOf: not a string", [
          _aString,
        ]);
      }, []),
    );
  }, ["self", "aString"]),
], [
  ["onCharacters"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY2hhcmFjdGVycy5hRnVuY3Rpb24uc3RyaW5nQ2F0ZW5hdGUKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _stringCatenate_1(_aFunction_1(_characters_1(_self)));
  }, ["self", "aFunction/1"]),
], [
  ["onCharactersList"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY2hhcmFjdGVycy5hRnVuY3Rpb24uY29sbGVjdChzdHJpbmdDYXRlbmF0ZS8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _collect_2(_aFunction_1(_characters_1(_self)), _stringCatenate_1);
  }, ["self", "aFunction/1"]),
], [
  ["onCodePoints"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29kZVBvaW50cy5hRnVuY3Rpb24uZnJvbUNvZGVQb2ludHMKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _fromCodePoints_1(_aFunction_1(_codePoints_1(_self)));
  }, ["self", "aFunction/1"]),
], [
  ["padLeft"],
  ["self", "aList", "aString"],
  "eyA6c2VsZiA6YUxpc3QgOmFTdHJpbmcgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLnN0cmluZygKCQkJX3NlbGYucGFkU3RhcnQoCgkJCQlzbC50b0Zsb2F0KF9hTGlzdFswLjBdKSwKCQkJCV9hU3RyaW5nCgkJCSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aList, _aString) {
    /* Primitive */
    return sl.string(
      _self.padStart(
        sl.toFloat(_aList[0.0]),
        _aString,
      ),
    );
  }, ["self", "aList", "aString"]),
], [
  ["padRight"],
  ["self", "aList", "aString"],
  "eyA6c2VsZiA6YUxpc3QgOmFTdHJpbmcgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLnN0cmluZygKCQkJX3NlbGYucGFkRW5kKAoJCQkJc2wudG9GbG9hdChfYUxpc3RbMC4wXSksCgkJCQlfYVN0cmluZwoJCQkpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aList, _aString) {
    /* Primitive */
    return sl.string(
      _self.padEnd(
        sl.toFloat(_aList[0.0]),
        _aString,
      ),
    );
  }, ["self", "aList", "aString"]),
], [
  ["paragraphAtIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGZbaW5kZXhdLmlzTGluZUZlZWQuaWYgewoJCQlzZWxmLnBhcmFncmFwaEF0SW5kZXgoaW5kZXggLSAxTCkKCQl9IHsKCQkJbGV0IGJlZm9yZUluZGV4ID0gc2VsZi5maW5kUHJldmlvdXNPY2N1cnJlbmNlT2ZTdHJpbmdTdGFydGluZ0F0KCdcblxuJywgaW5kZXggLSAxTCk7CgkJCWxldCBhZnRlckluZGV4ID0gc2VsZi5maW5kU3RyaW5nU3RhcnRpbmdBdCgnXG5cbicsIGluZGV4KTsKCQkJbGV0IHN0YXJ0ID0gKGJlZm9yZUluZGV4IDwgMUwpLmlmIHsgMUwgfSB7IGJlZm9yZUluZGV4ICsgMkwgfTsKCQkJbGV0IGVuZCA9IChhZnRlckluZGV4IDwgMUwpLmlmIHsgc2VsZi5zaXplIH0geyBhZnRlckluZGV4IH07CgkJCXNlbGYuY29weUZyb21UbyhzdGFydCwgZW5kKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _if_3(
      _isLineFeed_1(_at_2(_self, _index)),
      sl.annotateFunction(function () {
        /* Statements */
        return _paragraphAtIndex_2(_self, _hyphenMinus_2(_index, 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _beforeIndex = _findPreviousOccurrenceOfStringStartingAt_3(
          _self,
          "\n\n",
          _hyphenMinus_2(_index, 1n),
        );
        let _afterIndex = _findStringStartingAt_3(_self, "\n\n", _index);
        let _start = _if_3(
          _lessThanSign_2(_beforeIndex, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_beforeIndex, 2n);
          }, []),
        );
        let _end = _if_3(
          _lessThanSign_2(_afterIndex, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _size_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _afterIndex;
          }, []),
        );
        return _copyFromTo_3(_self, _start, _end);
      }, []),
    );
  }, ["self", "index"]),
], [
  ["paragraphs"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nTGlzdCgKCQkJX3NlbGYuc3BsaXQoJ1xuXG4nKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.stringList(
      _self.split("\n\n"),
    );
  }, ["self"]),
], [
  ["parseIni"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZnJvbUpzb25UeXBlKAoJCQlzbC5wYXJzZUluaShfc2VsZiwgJ1N0cmluZz4+cGFyc2VJbmknKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.fromJsonType(
      sl.parseIni(_self, "String>>parseIni"),
    );
  }, ["self"]),
], [
  ["parseJson"],
  ["self", "elseClause"],
  "eyA6c2VsZiA6ZWxzZUNsYXVzZSB8CgkJPHByaW1pdGl2ZToKCQlsZXQgYW5zd2VyID0gbnVsbDsKCQl0cnkgewoJCQlhbnN3ZXIgPSBKU09OLnBhcnNlKF9zZWxmKTsKCQl9IGNhdGNoIChfdW51c2VkKSB7CgkJCXJldHVybiBfZWxzZUNsYXVzZSgpOwoJCX07CgkJcmV0dXJuIHNsLmZyb21Kc29uVHlwZSgKCQkJYW5zd2VyLAoJCQknU3RyaW5nPj5wYXJzZUpzb24nCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _elseClause) {
    /* Primitive */
    let answer = null;
    try {
      answer = JSON.parse(_self);
    } catch (_unused) {
      return _elseClause();
    }
    return sl.fromJsonType(
      answer,
      "String>>parseJson",
    );
  }, ["self", "elseClause"]),
], [
  ["parseJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuZnJvbUpzb25UeXBlKAoJCQlKU09OLnBhcnNlKF9zZWxmKSwKCQkJJ1N0cmluZz4+cGFyc2VKc29uJwoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.fromJsonType(
      JSON.parse(_self),
      "String>>parseJson",
    );
  }, ["self"]),
], [
  ["partition"],
  ["self", "n", "d"],
  "eyA6c2VsZiA6biA6ZCB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJbGV0IHAgPSBbXTsKCQlsZXQgaSA9IDFMOwoJCWxldCBqID0gbjsKCQl7CgkJCWogPD0gawoJCX0ud2hpbGVUcnVlIHsKCQkJcC5hZGQhKHNlbGYuY29weUZyb21UbyhpLCBqKSk7CgkJCWkgOj0gaSArIGQ7CgkJCWogOj0gaiArIGQKCQl9OwoJCXAKCX0=",
  sl.annotateFunction(function (_self, _n, _d) {
    /* Statements */
    let _k = _size_1(_self);
    let _p = [];
    let _i = 1n;
    let _j = _n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_j, _k);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_p, _copyFromTo_3(_self, _i, _j));
        _i = _plusSign_2(_i, _d);
        return _j = _plusSign_2(_j, _d);
      }, []),
    );
    return _p;
  }, ["self", "n", "d"]),
], [
  ["partition"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5wYXJ0aXRpb24obiwgbikKCX0=",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _partition_3(_self, _n, _n);
  }, ["self", "n"]),
], [
  ["prefixes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5MaXN0LnByZWZpeGVzLmNvbGxlY3QoU3RyaW5nLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_prefixes_1(_List_1(_self)), _String_1);
  }, ["self"]),
], [
  ["primitiveCollectIntoInPlace"],
  ["self", "aFunction/1", "aCollection"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmFDb2xsZWN0aW9uIHwKCQlzZWxmLnByaW1pdGl2ZURvIHsgOmVhY2ggfAoJCQlhQ29sbGVjdGlvbi5hZGQhKGFGdW5jdGlvbihlYWNoKSkKCQl9OwoJCWFDb2xsZWN0aW9uCgl9",
  sl.annotateFunction(function (_self, _aFunction_1, _aCollection) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _aCollection",
    ); /* Statements */
    _primitiveDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_aCollection, _aFunction_1(_each));
      }, ["each"]),
    );
    return _aCollection;
  }, ["self", "aFunction/1", "aCollection"]),
], [
  ["primitiveDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJZm9yKGNvbnN0IGVhY2ggb2YgX3NlbGYpIHsKCQkJX2FGdW5jdGlvbl8xKGVhY2gpOwoJCX07CgkJPgoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    for (const each of _self) {
      _aFunction_1(each);
    }
    /* Statements */
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["printLine", "postLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnByaW50TGluZShzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _printLine_2(_system, _self);
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydzaXplJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["size"];
  }, ["self"]),
], [
  ["removeDiacritics"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5ub3JtYWxpemUoIk5GS0QiKS5yZXBsYWNlKC9bXHUwMzAwLVx1MDM2Zl0vZywgJycpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.normalize("NFKD").replace(/[\u0300-\u036f]/g, ""),
    );
  }, ["self"]),
], [
  ["removePunctuation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5yZXBsYWNlKC9ccHtQdW5jdHVhdGlvbn0vZ3UsICcnKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.replace(/\p{Punctuation}/gu, ""),
    );
  }, ["self"]),
], [
  ["removeQuotationMarks"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5yZXBsYWNlKC9bXHUwMDIyXHUwMDI3XS9ndSwgJycpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.replace(/[\u0022\u0027]/gu, ""),
    );
  }, ["self"]),
], [
  ["replaceApostropheWithRightSingleQuotationMark"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5yZXBsYWNlKCJcdXsyN30iLCAiXHV7MjAxOX0iKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.replace("\u{27}", "\u{2019}"),
    );
  }, ["self"]),
], [
  ["replaceString"],
  ["self", "stringToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6c3RyaW5nVG9GaW5kIDpzdHJpbmdUb1JlcGxhY2VXaXRoIHwKCQlzdHJpbmdUb0ZpbmQuYXNzZXJ0SXNTdHJpbmc7CgkJc3RyaW5nVG9SZXBsYWNlV2l0aC5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZFJlcGxhY2VTdHJpbmcoc3RyaW5nVG9GaW5kLCBzdHJpbmdUb1JlcGxhY2VXaXRoKQoJfQ==",
  sl.annotateFunction(function (_self, _stringToFind, _stringToReplaceWith) {
    /* Statements */
    _assertIsString_1(_stringToFind);
    _assertIsString_1(_stringToReplaceWith);
    return _uncheckedReplaceString_3(
      _self,
      _stringToFind,
      _stringToReplaceWith,
    );
  }, ["self", "stringToFind", "stringToReplaceWith"]),
], [
  ["replaceStringAll"],
  ["self", "stringToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6c3RyaW5nVG9GaW5kIDpzdHJpbmdUb1JlcGxhY2VXaXRoIHwKCQlzdHJpbmdUb0ZpbmQuYXNzZXJ0SXNTdHJpbmc7CgkJc3RyaW5nVG9SZXBsYWNlV2l0aC5hc3NlcnRJc1N0cmluZzsKCQlzZWxmLnVuY2hlY2tlZFJlcGxhY2VTdHJpbmdBbGwoc3RyaW5nVG9GaW5kLCBzdHJpbmdUb1JlcGxhY2VXaXRoKQoJfQ==",
  sl.annotateFunction(function (_self, _stringToFind, _stringToReplaceWith) {
    /* Statements */
    _assertIsString_1(_stringToFind);
    _assertIsString_1(_stringToReplaceWith);
    return _uncheckedReplaceStringAll_3(
      _self,
      _stringToFind,
      _stringToReplaceWith,
    );
  }, ["self", "stringToFind", "stringToReplaceWith"]),
], [
  ["rotateLeft"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlsZXQgbiA9IGFuSW50ZWdlciAlIGs7CgkJKG4gPSAwTCkuaWYgewoJCQlzZWxmCgkJfSB7CgkJCShuID4gMEwpLmlmIHsKCQkJCXNlbGYuYWxsQnV0Rmlyc3QobikgKysgc2VsZi5maXJzdChuKQoJCQl9IHsKCQkJCXNlbGYuZmlyc3QobikgKysgc2VsZi5hbGxCdXRGaXJzdChuKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _k = _size_1(_self);
    let _n = _percentSign_2(_anInteger, _k);
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_n, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSignPlusSign_2(
              _allButFirst_2(_self, _n),
              _first_2(_self, _n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSignPlusSign_2(
              _first_2(_self, _n),
              _allButFirst_2(_self, _n),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["rotateRight"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLnJvdGF0ZUxlZnQoYW5JbnRlZ2VyLm5lZ2F0ZSkKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _rotateLeft_2(_self, _negate_1(_anInteger));
  }, ["self", "anInteger"]),
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBsaXN0ID0gW107CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGVhY2gpLmlmVHJ1ZSB7CgkJCQlsaXN0LmFkZCEoZWFjaCkKCQkJfQoJCX07CgkJbGlzdC5zdHJpbmdDYXRlbmF0ZQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _list = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_list, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _stringCatenate_1(_list);
  }, ["self", "aFunction/1"]),
], [
  ["sentences"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nTGlzdCgKCQkJc2wuc3RyaW5nVG9TZW50ZW5jZXMoX3NlbGYpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.stringList(
      sl.stringToSentences(_self),
    );
  }, ["self"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["sortCharacterCode"],
  ["self", "encoding"],
  "eyA6c2VsZiA6ZW5jb2RpbmcgfAoJCXNlbGYudG9DaGFyYWN0ZXJDb2RlKGVuY29kaW5nKS5zb3J0IS5mcm9tQ2hhcmFjdGVyQ29kZShlbmNvZGluZykKCX0=",
  sl.annotateFunction(function (_self, _encoding) {
    /* Statements */
    return _fromCharacterCode_2(
      _sortInPlace_1(_toCharacterCode_2(_self, _encoding)),
      _encoding,
    );
  }, ["self", "encoding"]),
], [
  ["sortCharacters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaGFyYWN0ZXJzLnNvcnQhLnN0cmluZ0pvaW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_1(_sortInPlace_1(_characters_1(_self)));
  }, ["self"]),
], [
  ["sortCodePoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2RlUG9pbnRzLnNvcnQhLmZyb21Db2RlUG9pbnRzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fromCodePoints_1(_sortInPlace_1(_codePoints_1(_self)));
  }, ["self"]),
], [
  ["splitOnLimitedTo"],
  ["self", "aString", "count"],
  "eyA6c2VsZiA6YVN0cmluZyA6Y291bnQgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLnN0cmluZ0xpc3QoCgkJCV9zZWxmLnNwbGl0KAoJCQkJX2FTdHJpbmcsCgkJCQlzbC50b0Zsb2F0KF9jb3VudCkKCQkJKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aString, _count) {
    /* Primitive */
    return sl.stringList(
      _self.split(
        _aString,
        sl.toFloat(_count),
      ),
    );
  }, ["self", "aString", "count"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlgJyR7X3NlbGZ9J2AKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      `'${_self}'`,
    );
  }, ["self"]),
], [
  ["stringInsert"],
  ["s1", "s2", "n"],
  "eyA6czEgOnMyIDpuIHwKCQluLmlzTmVnYXRpdmUuaWZUcnVlIHsKCQkJbiA6PSBzMS5zaXplICsgbiArIDJMCgkJfTsKCQlbCgkJCXMxLnRha2UobiAtIDFMKSwKCQkJczIsCgkJCXMxLmRyb3AobiAtIDFMKQoJCV0uc3RyaW5nQ2F0ZW5hdGUKCX0=",
  sl.annotateFunction(function (_s1, _s2, _n) {
    /* Statements */
    _ifTrue_2(
      _isNegative_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _n = _plusSign_2(_plusSign_2(_size_1(_s1), _n), 2n);
      }, []),
    );
    return _stringCatenate_1([
      _take_2(_s1, _hyphenMinus_2(_n, 1n)),
      _s2,
      _drop_2(_s1, _hyphenMinus_2(_n, 1n)),
    ]);
  }, ["s1", "s2", "n"]),
], [
  ["stringLength", "size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3VudFV0ZjE2Q29kZVVuaXRzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _countUtf16CodeUnits_1(_self);
  }, ["self"]),
], [
  ["stringRepeat", "repeat"],
  ["s", "n", "m"],
  "eyA6cyA6biA6bSB8CgkJbGV0IGsgPSBzLnNpemU7CgkJbGV0IHEgPSBtIC8vIGs7CgkJbGV0IHIgPSBtIFxcIGs7CgkJKAoJCQlbc10ucmVwbGljYXRlKHEpICsrIFtzLnRha2UocildCgkJKS5zdHJpbmdKb2luCgl9",
  sl.annotateFunction(function (_s, _n, _m) {
    /* Statements */
    let _k = _size_1(_s);
    let _q = _solidusSolidus_2(_m, _k);
    let _r = _reverseSolidusReverseSolidus_2(_m, _k);
    return _stringJoin_1(
      _plusSignPlusSign_2(_replicate_2([_s], _q), [_take_2(_s, _r)]),
    );
  }, ["s", "n", "m"]),
], [
  ["stringRepeat", "repeat"],
  ["s", "n"],
  "eyA6cyA6biB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfcy5yZXBlYXQoc2wudG9GbG9hdChfbikpCgkJKTsKCQk+CgkJLyogTGlzdChuLCBzZWxmKS5zdHJpbmdDYXRlbmF0ZSAqLwoJfQ==",
  sl.annotateFunction(function (_s, _n) {
    /* Primitive */
    return sl.string(
      _s.repeat(sl.toFloat(_n)),
    );
  }, ["s", "n"]),
], [
  ["stringReverse", "reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vbkNoYXJhY3RlcnMocmV2ZXJzZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _onCharacters_2(_self, _reverse_1);
  }, ["self"]),
], [
  ["stringSplit", "splitOn"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nTGlzdCgKCQkJX3NlbGYuc3BsaXQoX2FTdHJpbmcpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return sl.stringList(
      _self.split(_aString),
    );
  }, ["self", "aString"]),
], [
  ["suffixes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5MaXN0LnN1ZmZpeGVzLmNvbGxlY3QoU3RyaW5nLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_suffixes_1(_List_1(_self)), _String_1);
  }, ["self"]),
], [
  ["take", "truncateTo"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNvcHlGcm9tVG8oMUwsIGFuSW50ZWdlci5taW4oc2VsZi5zaXplKSkKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _copyFromTo_3(_self, 1n, _min_2(_anInteger, _size_1(_self)));
  }, ["self", "anInteger"]),
], [
  ["takeDrop"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCVtzZWxmLnRha2UoY291bnQpLCBzZWxmLmRyb3AoY291bnQpXQoJfQ==",
  sl.annotateFunction(function (_self, _count) {
    /* Statements */
    return [_take_2(_self, _count), _drop_2(_self, _count)];
  }, ["self", "count"]),
], [
  ["toCharacterCode"],
  ["self", "encoding"],
  "eyA6c2VsZiA6ZW5jb2RpbmcgfAoJCWVuY29kaW5nLmNhc2VPZigKCQkJWwoJCQkJJ0FzY2lpJyAtPiB7IHNlbGYuYXNjaWlMaXN0IH0sCgkJCQknVXRmOCcgLT4geyBzZWxmLnV0ZjhMaXN0IH0sCgkJCQknVXRmMTYnIC0+IHsgc2VsZi51dGYxNkxpc3QgfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _encoding) {
    /* Statements */
    return _caseOf_2(_encoding, [
      _hyphenMinusGreaterThanSign_2(
        "Ascii",
        sl.annotateFunction(function () {
          /* Statements */
          return _asciiList_1(_self);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Utf8",
        sl.annotateFunction(function () {
          /* Statements */
          return _utf8List_1(_self);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Utf16",
        sl.annotateFunction(function () {
          /* Statements */
          return _utf16List_1(_self);
        }, []),
      ),
    ]);
  }, ["self", "encoding"]),
], [
  ["toLowerCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi50b0xvd2VyQ2FzZSgpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.toLowerCase(),
    );
  }, ["self"]),
], [
  ["toUpperCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi50b1VwcGVyQ2FzZSgpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.toUpperCase(),
    );
  }, ["self"]),
], [
  ["trim"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi50cmltKCkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.trim(),
    );
  }, ["self"]),
], [
  ["uncheckedAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuY29kZVBvaW50QXQoaW5kZXgpLmZyb21Db2RlUG9pbnQKCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _fromCodePoint_1(_codePointAt_2(_self, _index));
  }, ["self", "index"]),
], [
  ["uncheckedCodePointCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJKF9zZWxmID09PSBfb3BlcmFuZCkKCQkJPyAwbgoJCQk6ICgKCQkJCShfc2VsZiA8IF9vcGVyYW5kKQoJCQkJPyAtMW4KCQkJCTogMW4KCQkJKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    return sl.integer(
      (_self === _operand) ? 0n : (
        (_self < _operand) ? -1n : 1n
      ),
    );
  }, ["self", "operand"]),
], [
  ["uncheckedConcatenation"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZiArIF9hU3RyaW5nCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return sl.string(
      _self + _aString,
    );
  }, ["self", "aString"]),
], [
  ["uncheckedCopyFromTo"],
  ["self", "start", "end"],
  "eyA6c2VsZiA6c3RhcnQgOmVuZCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5zdWJzdHJpbmcoCgkJCQlzbC50b0Zsb2F0KF9zdGFydCkgLSAxLjAsCgkJCQlzbC50b0Zsb2F0KF9lbmQpCgkJCSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _start, _end) {
    /* Primitive */
    return sl.string(
      _self.substring(
        sl.toFloat(_start) - 1.0,
        sl.toFloat(_end),
      ),
    );
  }, ["self", "start", "end"]),
], [
  ["uncheckedLocaleCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBuID0gX3NlbGYubG9jYWxlQ29tcGFyZShfb3BlcmFuZCk7CgkJcmV0dXJuIHNsLmludGVnZXIoCgkJCShuIDwgMC4wKQoJCQk/IC0xbgoJCQk6ICgKCQkJCShuID09PSAwLjApCgkJCQk/IDBuIDoKCQkJCTFuCgkJCSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const n = _self.localeCompare(_operand);
    return sl.integer(
      (n < 0.0) ? -1n : (
        (n === 0.0) ? 0n : 1n
      ),
    );
  }, ["self", "operand"]),
], [
  ["uncheckedLocaleCompare"],
  ["self", "operand", "locale"],
  "eyA6c2VsZiA6b3BlcmFuZCA6bG9jYWxlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IG4gPSBfc2VsZi5sb2NhbGVDb21wYXJlKF9vcGVyYW5kLCBfbG9jYWxlKTsKCQlyZXR1cm4gc2wuaW50ZWdlcigKCQkJKG4gPCAwLjApCgkJCT8gLTFuCgkJCTogKAoJCQkJKG4gPT09IDAuMCkKCQkJCT8gMG4KCQkJCTogMW4KCQkJKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _operand, _locale) {
    /* Primitive */
    const n = _self.localeCompare(_operand, _locale);
    return sl.integer(
      (n < 0.0) ? -1n : (
        (n === 0.0) ? 0n : 1n
      ),
    );
  }, ["self", "operand", "locale"]),
], [
  ["uncheckedNaturalCompare"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBuID0gX3NlbGYubG9jYWxlQ29tcGFyZShfb3BlcmFuZCwgdW5kZWZpbmVkLCB7IG51bWVyaWM6IHRydWUgfSk7CgkJcmV0dXJuIHNsLmludGVnZXIoCgkJCShuIDwgMC4wKQoJCQk/IC0xbgoJCQk6ICgKCQkJCShuID09PSAwLjApCgkJCQk/IDBuCgkJCQk6IDFuCgkJCSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Primitive */
    const n = _self.localeCompare(_operand, undefined, { numeric: true });
    return sl.integer(
      (n < 0.0) ? -1n : (
        (n === 0.0) ? 0n : 1n
      ),
    );
  }, ["self", "operand"]),
], [
  ["uncheckedReplaceString"],
  ["self", "stringToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6c3RyaW5nVG9GaW5kIDpzdHJpbmdUb1JlcGxhY2VXaXRoIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5zdHJpbmcoCgkJCV9zZWxmLnJlcGxhY2UoX3N0cmluZ1RvRmluZCwgX3N0cmluZ1RvUmVwbGFjZVdpdGgpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _stringToFind, _stringToReplaceWith) {
    /* Primitive */
    return sl.string(
      _self.replace(_stringToFind, _stringToReplaceWith),
    );
  }, ["self", "stringToFind", "stringToReplaceWith"]),
], [
  ["uncheckedReplaceStringAll"],
  ["self", "stringToFind", "stringToReplaceWith"],
  "eyA6c2VsZiA6c3RyaW5nVG9GaW5kIDpzdHJpbmdUb1JlcGxhY2VXaXRoIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzbC5zdHJpbmcoCgkJCV9zZWxmLnJlcGxhY2VBbGwoX3N0cmluZ1RvRmluZCwgX3N0cmluZ1RvUmVwbGFjZVdpdGgpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _stringToFind, _stringToReplaceWith) {
    /* Primitive */
    return sl.string(
      _self.replaceAll(_stringToFind, _stringToReplaceWith),
    );
  }, ["self", "stringToFind", "stringToReplaceWith"]),
], [
  ["uniqueString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiArKyBzeXN0ZW0udW5pcXVlSWRlbnRpZmllci5pbnRlZ2VyU3RyaW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(
      _self,
      _integerString_1(_uniqueIdentifier_1(_system)),
    );
  }, ["self"]),
], [
  ["utf16CodePointAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgemVyb0luZGV4ID0gc2wudG9GbG9hdChfaW5kZXgpIC0gMS4wOwoJCXJldHVybiBzbC5pbnRlZ2VyKAoJCQlfc2VsZi5jaGFyQ29kZUF0KHplcm9JbmRleCkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    const zeroIndex = sl.toFloat(_index) - 1.0;
    return sl.integer(
      _self.charCodeAt(zeroIndex),
    );
  }, ["self", "index"]),
], [
  ["utf16List"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCTFMLnRvRG8oc2VsZi5jb3VudFV0ZjE2Q29kZVVuaXRzKSB7IDppbmRleCB8CgkJCWFuc3dlci5hZGQhKHNlbGYudXRmMTZDb2RlUG9pbnRBdChpbmRleCkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      1n,
      _countUtf16CodeUnits_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _addInPlace_2(_answer, _utf16CodePointAt_2(_self, _index));
      }, ["index"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["utf8List"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51dGY4Qnl0ZUFycmF5Lkxpc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_utf8ByteArray_1(_self));
  }, ["self"]),
], [
  ["whiteSpaceDelimitedWordAtIndex"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuaW5jbHVkZXNJbmRleChpbmRleCkuaWYgewoJCQlsZXQgcHJldmlvdXNTcGFjZUluZGV4ID0gc2VsZi5maW5kUHJldmlvdXNPY2N1cnJlbmNlT2ZTdHJpbmdTdGFydGluZ0F0KCcgJywgaW5kZXggLSAxTCk7CgkJCWxldCBuZXh0U3BhY2VJbmRleCA9IHNlbGYuZmluZFN0cmluZ1N0YXJ0aW5nQXQoJyAnLCBpbmRleCk7CgkJCWxldCBiZWdpbiA9IChwcmV2aW91c1NwYWNlSW5kZXggPCAxTCkuaWYgeyAxTCB9IHsgcHJldmlvdXNTcGFjZUluZGV4ICsgMUwgfTsKCQkJbGV0IGVuZCA9IChuZXh0U3BhY2VJbmRleCA8IDFMKS5pZiB7IHNlbGYuc2l6ZSB9IHsgbmV4dFNwYWNlSW5kZXggLSAxTCB9OwoJCQkoYmVnaW4gPiBlbmQpLmlmIHsKCQkJCScnCgkJCX0gewoJCQkJc2VsZi5jb3B5RnJvbVRvKGJlZ2luLCBlbmQpCgkJCX0KCQl9IHsKCQkJc2VsZi5lcnJvcignd2hpdGVTcGFjZURlbGltaXRlZFdvcmRBdEluZGV4OiBpbnZhbGlkIGluZGV4JykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _if_3(
      _includesIndex_2(_self, _index),
      sl.annotateFunction(function () {
        /* Statements */
        let _previousSpaceIndex = _findPreviousOccurrenceOfStringStartingAt_3(
          _self,
          " ",
          _hyphenMinus_2(_index, 1n),
        );
        let _nextSpaceIndex = _findStringStartingAt_3(_self, " ", _index);
        let _begin = _if_3(
          _lessThanSign_2(_previousSpaceIndex, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_previousSpaceIndex, 1n);
          }, []),
        );
        let _end = _if_3(
          _lessThanSign_2(_nextSpaceIndex, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _size_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_nextSpaceIndex, 1n);
          }, []),
        );
        return _if_3(
          _greaterThanSign_2(_begin, _end),
          sl.annotateFunction(function () {
            /* Statements */
            return "";
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _copyFromTo_3(_self, _begin, _end);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "whiteSpaceDelimitedWordAtIndex: invalid index");
      }, []),
    );
  }, ["self", "index"]),
], [
  ["withBlanksTrimmed"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmltCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _trim_1(_self);
  }, ["self"]),
], [
  ["withIndefiniteArticle"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuaW5kZWZpbml0ZUFydGljbGUsIHNlbGZdLnVud29yZHMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _unwords_1([_indefiniteArticle_1(_self), _self]);
  }, ["self"]),
], [
  ["withoutLeadingBlanks"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi50cmltU3RhcnQoKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.trimStart(),
    );
  }, ["self"]),
], [
  ["withoutQuoting"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA8IDJMKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJbGV0IHF1b3RlID0gc2VsZi5maXJzdDsKCQkJKAoJCQkJcXVvdGUgPSBzZWxmLmxhc3QgJiB7CgkJCQkJWzM0TCwgMzlMLCA5NkxdLmluY2x1ZGVzKHF1b3RlLmNvZGVQb2ludCkKCQkJCX0KCQkJKS5pZiB7CgkJCQlzZWxmLmNvcHlGcm9tVG8oMkwsIHNlbGYuc2l6ZSAtIDFMKQoJCQl9IHsKCQkJCXNlbGYKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_size_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _quote = _first_1(_self);
        return _if_3(
          _ampersand_2(
            _equalsSign_2(_quote, _last_1(_self)),
            sl.annotateFunction(function () {
              /* Statements */
              return _includes_2([34n, 39n, 96n], _codePoint_1(_quote));
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _copyFromTo_3(_self, 2n, _hyphenMinus_2(_size_1(_self), 1n));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["withoutTrailingBlanks"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi50cmltRW5kKCkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      _self.trimEnd(),
    );
  }, ["self"]),
], [
  ["withoutTrailingLineFeed"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmxhc3QuaXNMaW5lRmVlZC5pZiB7CgkJCQlzZWxmLmFsbEJ1dExhc3QKCQkJfSB7CgkJCQlzZWxmCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isLineFeed_1(_last_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _allButLast_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []),
        );
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "String", [[
  ["printLine", "postLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcmludFN0cmluZy5wcmludExpbmU7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _printLine_1(_printString_1(_self));
    return _self;
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Integer"], "String", [[
  ["fromCharacterCode"],
  ["self", "encoding"],
  "eyA6c2VsZiA6ZW5jb2RpbmcgfAoJCVtzZWxmXS5mcm9tQ2hhcmFjdGVyQ29kZShlbmNvZGluZykKCX0=",
  sl.annotateFunction(function (_self, _encoding) {
    /* Statements */
    return _fromCharacterCode_2([_self], _encoding);
  }, ["self", "encoding"]),
], [
  ["fromCodePoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlTdHJpbmcuZnJvbUNvZGVQb2ludCgKCQkJCXNsLnRvRmxvYXQoX3NlbGYpCgkJCSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.string(
      String.fromCodePoint(
        sl.toFloat(_self),
      ),
    );
  }, ["self"]),
], [
  ["isAsciiCodePoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0JldHdlZW4oMEwsIDEyN0wpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_self, 0n, 127n);
  }, ["self"]),
], [
  ["isUtf16SurrogateCodePoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogMHhEODAwID0gNTUyOTYsIDB4RGZGRiA9IDU3MzQzICovCgkJc2VsZi5pc0JldHdlZW4oNTUyOTZMLCA1NzM0M0wpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isBetween_3(_self, 55296n, 57343n);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "String", [[
  ["emptyString"],
  ["self"],
  "eyA6c2VsZiB8CgkJU3RyaW5nKHNlbGYsICcgJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _String_2(_self, " ");
  }, ["self"]),
], [
  ["repeatCharacter"],
  ["self", "letter"],
  "eyA6c2VsZiA6bGV0dGVyIHwKCQlsZXR0ZXIuYXNzZXJ0SXNDaGFyYWN0ZXI7CgkJbGV0dGVyLnJlcGVhdChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self, _letter) {
    /* Statements */
    _assertIsCharacter_1(_letter);
    return _repeat_2(_letter, _self);
  }, ["self", "letter"]),
]]);
_declareMethodList_3(["List"], "String", [[
  ["String", "fromCharacters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWVhY2guZG8oYXNzZXJ0SXNDaGFyYWN0ZXIvMSk7CgkJCWVhY2gudW5jaGVja2VkU3RyaW5nSW50ZXJjYWxhdGUoJycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _do_2(_each, _assertIsCharacter_1);
        return _uncheckedStringIntercalate_2(_each, "");
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["camelCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuZmlyc3RdICsrIHNlbGYuYWxsQnV0Rmlyc3QuY29sbGVjdChjYXBpdGFsaXplLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(
      [_first_1(_self)],
      _collect_2(_allButFirst_1(_self), _capitalize_1),
    );
  }, ["self"]),
], [
  ["capitalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNhcGl0YWxpemUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _capitalize_1);
  }, ["self"]),
], [
  ["commaSeparated"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdHJpbmdJbnRlcmNhbGF0ZSgnLCAnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2(_self, ", ");
  }, ["self"]),
], [
  ["commaSeparatedString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KAoJCQlkaXNwbGF5U3RyaW5nLzEKCQkpLnVuY2hlY2tlZFN0cmluZ0ludGVyY2FsYXRlKCcsICcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedStringIntercalate_2(
      _collect_2(_self, _displayString_1),
      ", ",
    );
  }, ["self"]),
], [
  ["decapitalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGRlY2FwaXRhbGl6ZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _decapitalize_1);
  }, ["self"]),
], [
  ["deleteStopWords"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN0b3BXb3JkcyA9IHN5c3RlbS5lbmdsaXNoU3RvcFdvcmRzOwoJCXNlbGYucmVqZWN0IHsgOmVhY2ggfAoJCQlzdG9wV29yZHMuaW5jbHVkZXMoZWFjaC50b0xvd2VyQ2FzZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _stopWords = _englishStopWords_1(_system);
    return _reject_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_stopWords, _toLowerCase_1(_each));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["fromCharacterCode"],
  ["self", "encoding"],
  "eyA6c2VsZiA6ZW5jb2RpbmcgfAoJCXNlbGYuYWxsU2F0aXNmeShpc0ludGVnZXJWYWx1ZWROdW1iZXIvMSkuaWYgewoJCQllbmNvZGluZy5jYXNlT2YoCgkJCQlbCgkJCQkJJ0FzY2lpJyAtPiB7IHNlbGYuYXNjaWlTdHJpbmcgfSwKCQkJCQknVXRmOCcgLT4geyBzZWxmLnV0ZjhTdHJpbmcgfSwKCQkJCQknVXRmMTYnIC0+IHsgc2VsZi51dGYxNlN0cmluZyB9CgkJCQldCgkJCSkKCQl9IHsKCQkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5mcm9tQ2hhcmFjdGVyQ29kZShlbmNvZGluZykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _encoding) {
    /* Statements */
    return _if_3(
      _allSatisfy_2(_self, _isIntegerValuedNumber_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_2(_encoding, [
          _hyphenMinusGreaterThanSign_2(
            "Ascii",
            sl.annotateFunction(function () {
              /* Statements */
              return _asciiString_1(_self);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Utf8",
            sl.annotateFunction(function () {
              /* Statements */
              return _utf8String_1(_self);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Utf16",
            sl.annotateFunction(function () {
              /* Statements */
              return _utf16String_1(_self);
            }, []),
          ),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _fromCharacterCode_2(_each, _encoding);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "encoding"]),
], [
  ["fromCodePoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGZyb21Db2RlUG9pbnQvMSkuc3RyaW5nSm9pbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_1(_collect_2(_self, _fromCodePoint_1));
  }, ["self"]),
], [
  ["isPrintableAscii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGlzUHJpbnRhYmxlQXNjaWkvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _isPrintableAscii_1);
  }, ["self"]),
], [
  ["letterNumber"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmxldHRlck51bWJlcihhU3RyaW5nKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _letterNumber_2(_each, _aString);
      }, ["each"]),
    );
  }, ["self", "aString"]),
], [
  ["pascalCase"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNhcGl0YWxpemUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _capitalize_1);
  }, ["self"]),
], [
  ["removeDiacritics"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHJlbW92ZURpYWNyaXRpY3MvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _removeDiacritics_1);
  }, ["self"]),
], [
  ["stringCatenate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdHJpbmdJbnRlcmNhbGF0ZSgnJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2(_self, "");
  }, ["self"]),
], [
  ["stringIntercalate"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJKAoJCQlzZWxmLmFsbFNhdGlzZnkoaXNTdHJpbmcvMSkgJiB7CgkJCQlhU3RyaW5nLmlzU3RyaW5nCgkJCX0KCQkpLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRTdHJpbmdJbnRlcmNhbGF0ZShhU3RyaW5nKQoJCX0gewoJCQlzZWxmLmVycm9yKCdMaXN0Pj5zdHJpbmdJbnRlcmNhbGF0ZTogbm9uLXN0cmluZyBhcmd1bWVudHMnLCBbYVN0cmluZ10pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _allSatisfy_2(_self, _isString_1),
        sl.annotateFunction(function () {
          /* Statements */
          return _isString_1(_aString);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedStringIntercalate_2(_self, _aString);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(
          _self,
          "List>>stringIntercalate: non-string arguments",
          [_aString],
        );
      }, []),
    );
  }, ["self", "aString"]),
], [
  ["stringJoin"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZgoJCS5mbGF0dGVuCgkJLmNvbGxlY3QoCgkJCWRpc3BsYXlTdHJpbmcvMQoJCSkudW5jaGVja2VkU3RyaW5nSW50ZXJjYWxhdGUoCgkJCWFTdHJpbmcuZGlzcGxheVN0cmluZwoJCSkKCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _uncheckedStringIntercalate_2(
      _collect_2(_flatten_1(_self), _displayString_1),
      _displayString_1(_aString),
    );
  }, ["self", "aString"]),
], [
  ["stringJoin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdHJpbmdKb2luKCcnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_2(_self, "");
  }, ["self"]),
], [
  ["stringLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHN0cmluZ0xlbmd0aC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _stringLength_1);
  }, ["self"]),
], [
  ["stringReverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHN0cmluZ1JldmVyc2UvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _stringReverse_1);
  }, ["self"]),
], [
  ["toCharacterCode"],
  ["self", "encoding"],
  "eyA6c2VsZiA6ZW5jb2RpbmcgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC50b0NoYXJhY3RlckNvZGUoZW5jb2RpbmcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _encoding) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _toCharacterCode_2(_each, _encoding);
      }, ["each"]),
    );
  }, ["self", "encoding"]),
], [
  ["uncheckedStringIntercalate"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wuc3RyaW5nKAoJCQlfc2VsZi5qb2luKF9hU3RyaW5nKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Primitive */
    return sl.string(
      _self.join(_aString),
    );
  }, ["self", "aString"]),
], [
  ["unlines"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoICsrICdcbicKCQl9LnN0cmluZ0pvaW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_1(
      _collect_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSignPlusSign_2(_each, "\n");
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["unparagraphs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdHJpbmdJbnRlcmNhbGF0ZSgnXG5cbicpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2(_self, "\n\n");
  }, ["self"]),
], [
  ["unwords"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdHJpbmdJbnRlcmNhbGF0ZSgnICcpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2(_self, " ");
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "String", [[
  ["asciiStringBuilder"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQlsZXQgYyA9IFtdOwoJCXNlbGYoYyk7CgkJYy5hc2NpaVN0cmluZwoJfQ==",
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    ); /* Statements */
    let _c = [];
    _self_1(_c);
    return _asciiString_1(_c);
  }, ["self/1"]),
], [
  ["utf8StringBuilder"],
  ["self/1"],
  "eyA6c2VsZi8xIHwKCQlsZXQgYyA9IFtdOwoJCXNlbGYoYyk7CgkJYy51dGY4U3RyaW5nCgl9",
  sl.annotateFunction(function (_self_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1",
    ); /* Statements */
    let _c = [];
    _self_1(_c);
    return _utf8String_1(_c);
  }, ["self/1"]),
]]);
_declareMethodList_3(["List"], "String", [[
  ["burrowsWheelerMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG9Db2xsZWN0KHNlbGYuc2l6ZSkgeyA6ZWFjaCB8CgkJCXNlbGYucm90YXRlTGVmdChlYWNoKQoJCX0ubGV4aWNvZ3JhcGhpY1NvcnQhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lexicographicSortInPlace_1(
      _toCollect_3(
        1n,
        _size_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _rotateLeft_2(_self, _each);
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["burrowsWheelerTransform"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5idXJyb3dzV2hlZWxlck1hdHJpeC5jb2xsZWN0KGxhc3QvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_burrowsWheelerMatrix_1(_self), _last_1);
  }, ["self"]),
], [
  ["inverseBurrowWheelerTransform"],
  ["self", "eot"],
  "eyA6c2VsZiA6ZW90IHwKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlsZXQgdGFibGUgPSBMaXN0KGssIFtdKTsKCQlrLnRpbWVzUmVwZWF0IHsKCQkJMUwudG9EbyhrKSB7IDppIHwKCQkJCXRhYmxlW2ldIDo9IFtzZWxmW2ldXSArKyB0YWJsZVtpXQoJCQl9OwoJCQl0YWJsZS5sZXhpY29ncmFwaGljU29ydCEKCQl9OwoJCXRhYmxlLmRldGVjdCB7IDplYWNoIHwKCQkJZWFjaC5sYXN0ID0gZW90CgkJfS5jb3B5RnJvbVRvKDJMLCBrIC0gMUwpCgl9",
  sl.annotateFunction(function (_self, _eot) {
    /* Statements */
    let _k = _size_1(_self);
    let _table = _List_2(_k, []);
    _timesRepeat_2(
      _k,
      sl.annotateFunction(function () {
        /* Statements */
        _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _putInPlace_3(
              _table,
              _i,
              _plusSignPlusSign_2([_at_2(_self, _i)], _at_2(_table, _i)),
            );
          }, ["i"]),
        );
        return _lexicographicSortInPlace_1(_table);
      }, []),
    );
    return _copyFromTo_3(
      _detect_2(
        _table,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_last_1(_each), _eot);
        }, ["each"]),
      ),
      2n,
      _hyphenMinus_2(_k, 1n),
    );
  }, ["self", "eot"]),
]]);
_declareMethodList_3(["String"], "String", [[
  ["burrowsWheelerTransform"],
  ["self", "delimiters"],
  "eyA6c2VsZiA6ZGVsaW1pdGVycyB8CgkJbGV0IFtwLCBxXSA9IGRlbGltaXRlcnM7CgkJbGV0IGMgPSBbcF0gKysgc2VsZi5jaGFyYWN0ZXJzICsrIFtxXTsKCQljLmJ1cnJvd3NXaGVlbGVyVHJhbnNmb3JtLnN0cmluZ0pvaW4KCX0=",
  sl.annotateFunction(function (_self, _delimiters) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_delimiters, 2n);
    let _p = _at_2(__SplVar1, 1n);
    let _q = _at_2(__SplVar1, 2n);
    let _c = _plusSignPlusSign_2(
      _plusSignPlusSign_2([_p], _characters_1(_self)),
      [_q],
    );
    return _stringJoin_1(_burrowsWheelerTransform_1(_c));
  }, ["self", "delimiters"]),
], [
  ["inverseBurrowWheelerTransform"],
  ["self", "eot"],
  "eyA6c2VsZiA6ZW90IHwKCQlzZWxmCgkJLmNoYXJhY3RlcnMKCQkuaW52ZXJzZUJ1cnJvd1doZWVsZXJUcmFuc2Zvcm0oZW90KQoJCS5zdHJpbmdKb2luCgl9",
  sl.annotateFunction(function (_self, _eot) {
    /* Statements */
    return _stringJoin_1(
      _inverseBurrowWheelerTransform_2(_characters_1(_self), _eot),
    );
  }, ["self", "eot"]),
]]);
_declareMethodList_3(["String"], "String", [[
  ["porterStemmer"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogaHR0cHM6Ly9naXRodWIuY29tL3dvcmRzL3N0ZW1tZXIgKi8KCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHN0ZXAybGlzdCA9IHsKCQkJYXRpb25hbDogJ2F0ZScsCgkJCXRpb25hbDogJ3Rpb24nLAoJCQllbmNpOiAnZW5jZScsCgkJCWFuY2k6ICdhbmNlJywKCQkJaXplcjogJ2l6ZScsCgkJCWJsaTogJ2JsZScsCgkJCWFsbGk6ICdhbCcsCgkJCWVudGxpOiAnZW50JywKCQkJZWxpOiAnZScsCgkJCW91c2xpOiAnb3VzJywKCQkJaXphdGlvbjogJ2l6ZScsCgkJCWF0aW9uOiAnYXRlJywKCQkJYXRvcjogJ2F0ZScsCgkJCWFsaXNtOiAnYWwnLAoJCQlpdmVuZXNzOiAnaXZlJywKCQkJZnVsbmVzczogJ2Z1bCcsCgkJCW91c25lc3M6ICdvdXMnLAoJCQlhbGl0aTogJ2FsJywKCQkJaXZpdGk6ICdpdmUnLAoJCQliaWxpdGk6ICdibGUnLAoJCQlsb2dpOiAnbG9nJwoJCX07CgkJY29uc3Qgc3RlcDNsaXN0ID0gewoJCQlpY2F0ZTogJ2ljJywKCQkJYXRpdmU6ICcnLAoJCQlhbGl6ZTogJ2FsJywKCQkJaWNpdGk6ICdpYycsCgkJCWljYWw6ICdpYycsCgkJCWZ1bDogJycsCgkJCW5lc3M6ICcnCgkJfTsKCQljb25zdCBjb25zb25hbnQgPSAnW15hZWlvdV0nOwoJCWNvbnN0IHZvd2VsID0gJ1thZWlvdXldJzsKCQljb25zdCBjb25zb25hbnRzID0gJygnICsgY29uc29uYW50ICsgJ1teYWVpb3V5XSopJzsKCQljb25zdCB2b3dlbHMgPSAnKCcgKyB2b3dlbCArICdbYWVpb3VdKiknOwoJCWNvbnN0IGd0MCA9IG5ldyBSZWdFeHAoJ14nICsgY29uc29uYW50cyArICc/JyArIHZvd2VscyArIGNvbnNvbmFudHMpOwoJCWNvbnN0IGVxMSA9IG5ldyBSZWdFeHAoCgkJCSdeJyArIGNvbnNvbmFudHMgKyAnPycgKyB2b3dlbHMgKyBjb25zb25hbnRzICsgdm93ZWxzICsgJz8kJwoJCSk7CgkJY29uc3QgZ3QxID0gbmV3IFJlZ0V4cCgnXicgKyBjb25zb25hbnRzICsgJz8oJyArIHZvd2VscyArIGNvbnNvbmFudHMgKyAnKXsyLH0nKTsKCQljb25zdCB2b3dlbEluU3RlbSA9IG5ldyBSZWdFeHAoJ14nICsgY29uc29uYW50cyArICc/JyArIHZvd2VsKTsKCQljb25zdCBjb25zb25hbnRMaWtlID0gbmV3IFJlZ0V4cCgnXicgKyBjb25zb25hbnRzICsgdm93ZWwgKyAnW15hZWlvdXd4eV0kJyk7CgkJY29uc3Qgc2Z4TGwgPSAvbGwkLzsKCQljb25zdCBzZnhFID0gL14oLis/KWUkLzsKCQljb25zdCBzZnhZID0gL14oLis/KXkkLzsKCQljb25zdCBzZnhJb24gPSAvXiguKz8oc3x0KSkoaW9uKSQvOwoJCWNvbnN0IHNmeEVkT3JJbmcgPSAvXiguKz8pKGVkfGluZykkLzsKCQljb25zdCBzZnhBdE9yQmxPckl6ID0gLyhhdHxibHxpeikkLzsKCQljb25zdCBzZnhFRUQgPSAvXiguKz8pZWVkJC87CgkJY29uc3Qgc2Z4UyA9IC9eLis/W15zXXMkLzsKCQljb25zdCBzZnhTc2VzT3JJZXMgPSAvXi4rPyhzc3xpKWVzJC87CgkJY29uc3Qgc2Z4TXVsdGlDb25zb25hbnRMaWtlID0gLyhbXmFlaW91eWxzel0pXDEkLzsKCQljb25zdCBzdGVwMiA9IC9eKC4rPykoYXRpb25hbHx0aW9uYWx8ZW5jaXxhbmNpfGl6ZXJ8YmxpfGFsbGl8ZW50bGl8ZWxpfG91c2xpfGl6YXRpb258YXRpb258YXRvcnxhbGlzbXxpdmVuZXNzfGZ1bG5lc3N8b3VzbmVzc3xhbGl0aXxpdml0aXxiaWxpdGl8bG9naSkkLzsKCQljb25zdCBzdGVwMyA9IC9eKC4rPykoaWNhdGV8YXRpdmV8YWxpemV8aWNpdGl8aWNhbHxmdWx8bmVzcykkLzsKCQljb25zdCBzdGVwNCA9IC9eKC4rPykoYWx8YW5jZXxlbmNlfGVyfGljfGFibGV8aWJsZXxhbnR8ZW1lbnR8bWVudHxlbnR8b3V8aXNtfGF0ZXxpdGl8b3VzfGl2ZXxpemUpJC87CgkJbGV0IHJlc3VsdCA9IFN0cmluZyhfc2VsZikudG9Mb3dlckNhc2UoKTsKCQlpZiAocmVzdWx0Lmxlbmd0aCA8IDMpIHsKCQkJcmV0dXJuIHJlc3VsdDsKCQl9CgkJbGV0IGZpcnN0Q2hhcmFjdGVyV2FzTG93ZXJDYXNlWSA9IGZhbHNlOwoJCWlmICgKCQkJcmVzdWx0LmNvZGVQb2ludEF0KDApID09PSAxMjEKCQkpIHsKCQkJZmlyc3RDaGFyYWN0ZXJXYXNMb3dlckNhc2VZID0gdHJ1ZTsKCQkJcmVzdWx0ID0gJ1knICsgcmVzdWx0LnNsaWNlKDEpOwoJCX0KCQlpZiAoc2Z4U3Nlc09ySWVzLnRlc3QocmVzdWx0KSkgewoJCQlyZXN1bHQgPSByZXN1bHQuc2xpY2UoMCwgLTIpOwoJCX0gZWxzZSBpZiAoc2Z4Uy50ZXN0KHJlc3VsdCkpIHsKCQkJcmVzdWx0ID0gcmVzdWx0LnNsaWNlKDAsIC0xKTsKCQl9CgkJbGV0IG1hdGNoID0gbnVsbDsKCQlpZiAoKG1hdGNoID0gc2Z4RUVELmV4ZWMocmVzdWx0KSkpIHsKCQkJaWYgKGd0MC50ZXN0KG1hdGNoWzFdKSkgewoJCQkJcmVzdWx0ID0gcmVzdWx0LnNsaWNlKDAsIC0xKTsKCQkJfQoJCX0gZWxzZSBpZiAoKG1hdGNoID0gc2Z4RWRPckluZy5leGVjKHJlc3VsdCkpICYmIHZvd2VsSW5TdGVtLnRlc3QobWF0Y2hbMV0pKSB7CgkJCXJlc3VsdCA9IG1hdGNoWzFdOwoJCQlpZiAoc2Z4QXRPckJsT3JJei50ZXN0KHJlc3VsdCkpIHsKCQkJCXJlc3VsdCArPSAnZSc7CgkJCX0gZWxzZSBpZiAoc2Z4TXVsdGlDb25zb25hbnRMaWtlLnRlc3QocmVzdWx0KSkgewoJCQkJcmVzdWx0ID0gcmVzdWx0LnNsaWNlKDAsIC0xKTsKCQkJfSBlbHNlIGlmIChjb25zb25hbnRMaWtlLnRlc3QocmVzdWx0KSkgewoJCQkJcmVzdWx0ICs9ICdlJzsKCQkJfQoJCX0KCQlpZiAoKG1hdGNoID0gc2Z4WS5leGVjKHJlc3VsdCkpICYmIHZvd2VsSW5TdGVtLnRlc3QobWF0Y2hbMV0pKSB7CgkJCXJlc3VsdCA9IG1hdGNoWzFdICsgJ2knOwoJCX0KCQlpZiAoKG1hdGNoID0gc3RlcDIuZXhlYyhyZXN1bHQpKSAmJiBndDAudGVzdChtYXRjaFsxXSkpIHsKCQkJcmVzdWx0ID0gbWF0Y2hbMV0gKyBzdGVwMmxpc3RbbWF0Y2hbMl1dOwoJCX0KCQlpZiAoKG1hdGNoID0gc3RlcDMuZXhlYyhyZXN1bHQpKSAmJiBndDAudGVzdChtYXRjaFsxXSkpIHsKCQkJcmVzdWx0ID0gbWF0Y2hbMV0gKyBzdGVwM2xpc3RbbWF0Y2hbMl1dOwoJCX0KCQlpZiAoKG1hdGNoID0gc3RlcDQuZXhlYyhyZXN1bHQpKSkgewoJCQlpZiAoZ3QxLnRlc3QobWF0Y2hbMV0pKSB7CgkJCQlyZXN1bHQgPSBtYXRjaFsxXTsKCQkJfQoJCX0gZWxzZSBpZiAoKG1hdGNoID0gc2Z4SW9uLmV4ZWMocmVzdWx0KSkgJiYgZ3QxLnRlc3QobWF0Y2hbMV0pKSB7CgkJCXJlc3VsdCA9IG1hdGNoWzFdOwoJCX0KCQlpZiAoCgkJCShtYXRjaCA9IHNmeEUuZXhlYyhyZXN1bHQpKSAmJgoJCQkoZ3QxLnRlc3QobWF0Y2hbMV0pIHx8IChlcTEudGVzdChtYXRjaFsxXSkgJiYgIWNvbnNvbmFudExpa2UudGVzdChtYXRjaFsxXSkpKQoJCSkgewoJCQlyZXN1bHQgPSBtYXRjaFsxXTsKCQl9CgkJaWYgKHNmeExsLnRlc3QocmVzdWx0KSAmJiBndDEudGVzdChyZXN1bHQpKSB7CgkJCXJlc3VsdCA9IHJlc3VsdC5zbGljZSgwLCAtMSk7CgkJfQoJCWlmIChmaXJzdENoYXJhY3Rlcldhc0xvd2VyQ2FzZVkpIHsKCQkJcmVzdWx0ID0gJ3knICsgcmVzdWx0LnNsaWNlKDEpCgkJfQoJCXJldHVybiBzbC5zdHJpbmcoCgkJCXJlc3VsdAoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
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
    let result = String(_self).toLowerCase();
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
    return sl.string(
      result,
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "String", [[
  ["porterStemmer"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHBvcnRlclN0ZW1tZXIvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _porterStemmer_1);
  }, ["self"]),
]]);
