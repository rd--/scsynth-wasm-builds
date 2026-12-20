_declareType_6(
  "List",
  true,
  "List",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@Json",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Add",
    "@Remove",
    "@Sequence",
    "@Ordered",
  ],
  [],
  null,
);
_declareMethodList_3(["List"], "List", [[
  ["List", "identity"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["addFirst"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCVthbk9iamVjdF0gKysgc2VsZgoJfQ==",
  function (_self, _anObject) {
    return _plusSignPlusSign_2([_anObject], _self);
  },
], [
  ["addFirstInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hbk9iamVjdDsKCQlwMS51bnNoaWZ0KHAyKTsKCQk+CgkJYW5PYmplY3QKCX0=",
  function (_self, _anObject) {
    const p1 = _self;
    const p2 = _anObject;
    p1.unshift(p2);
    return _anObject;
  },
], [
  ["addLast"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgKysgW2FuT2JqZWN0XQoJfQ==",
  function (_self, _anObject) {
    return _plusSignPlusSign_2(_self, [_anObject]);
  },
], [
  ["addLastInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hbk9iamVjdDsKCQlwMS5wdXNoKHAyKTsKCQk+CgkJYW5PYmplY3QKCX0=",
  function (_self, _anObject) {
    const p1 = _self;
    const p2 = _anObject;
    p1.push(p2);
    return _anObject;
  },
], [
  ["addListFirstInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hTGlzdDsKCQlwMS51bnNoaWZ0KC4uLnAyKTsKCQk+CgkJYUxpc3QKCX0=",
  function (_self, _aList) {
    const p1 = _self;
    const p2 = _aList;
    p1.unshift(...p2);
    return _aList;
  },
], [
  ["addListLastInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hTGlzdDsKCQlwMS5wdXNoKC4uLnAyKTsKCQk+CgkJYUxpc3QKCX0=",
  function (_self, _aList) {
    const p1 = _self;
    const p2 = _aList;
    p1.push(...p2);
    return _aList;
  },
], [
  ["atAllPutInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hbk9iamVjdDsKCQlwMS5maWxsKHAyKTsKCQk+CgkJYW5PYmplY3QKCX0=",
  function (_self, _anObject) {
    const p1 = _self;
    const p2 = _anObject;
    p1.fill(p2);
    return _anObject;
  },
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9pbmRleDsKCQljb25zdCB6ZXJvSW5kZXggPSBzbC5hcnJheUNoZWNrSW5kZXgocDEsIHAyKTsKCQlpZih6ZXJvSW5kZXggIT0gLTEuMCkgewoJCQlyZXR1cm4gcDFbemVyb0luZGV4XTsKCQl9CgkJPgoJCWlmQWJzZW50KCkKCX0=",
  function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    );
    const p1 = _self;
    const p2 = _index;
    const zeroIndex = sl.arrayCheckIndex(p1, p2);
    if (zeroIndex != -1.0) {
      return p1[zeroIndex];
    }
    return _ifAbsent_0();
  },
], [
  ["betaContraction"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJbGV0IFtkLCBwXSA9IHNlbGY7CgkJbGV0IGUgPSAocCAtIGQuaW5kaWNlc09mKDFMKSkucmV2ZXJzZTsKCQkoYmFzZSBeIGUpLnN1bQoJfQ==",
  function (_self, _base) {
    let __SplVar1 = _assertIsOfSize_2(_self, 2n);
    let _d = _at_2(__SplVar1, 1n);
    let _p = _at_2(__SplVar1, 2n);
    let _e = _reverse_1(_hyphenMinus_2(_p, _indicesOf_2(_d, 1n)));
    return _sum_1(_circumflexAccent_2(_base, _e));
  },
], [
  ["centerList"],
  ["self", "anInteger", "anObject"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphbk9iamVjdCB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSBhbkludGVnZXI7CgkJbGV0IHggPSBhbk9iamVjdDsKCQkobiA+IG0pLmlmIHsKCQkJc2VsZi5lcnJvcignY2VudGVyTGlzdCcsIFttLCB4XSkKCQl9IHsKCQkJbGV0IHN1ZmZpeFNpemUgPSAobSAtIG4gLyAyKS5jZWlsaW5nLm1heCgwKTsKCQkJbGV0IHByZWZpeFNpemUgPSAobSAtIG4gLSBzdWZmaXhTaXplKS5tYXgoMCk7CgkJCUxpc3QocHJlZml4U2l6ZSwgeCkgKysgc2VsZiArKyBMaXN0KHN1ZmZpeFNpemUsIHgpCgkJfQoJfQ==",
  function (_self, _anInteger, _anObject) {
    let _n = _size_1(_self);
    let _m = _anInteger;
    let _x = _anObject;
    return _if_3(_greaterThanSign_2(_n, _m), function () {
      return _error_3(_self, "centerList", [_m, _x]);
    }, function () {
      let _suffixSize = _max_2(
        _ceiling_1(_solidus_2(_hyphenMinus_2(_m, _n), 2n)),
        0n,
      );
      let _prefixSize = _max_2(
        _hyphenMinus_2(_hyphenMinus_2(_m, _n), _suffixSize),
        0n,
      );
      return _plusSignPlusSign_2(
        _plusSignPlusSign_2(_List_2(_prefixSize, _x), _self),
        _List_2(_suffixSize, _x),
      );
    });
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CS8qIChMaXN0LCBGdW5jdGlvbikgLT4gTGlzdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzE7CgkJY29uc3QgZiA9IChpdGVtLCBfdW51c2VkSW5kZXgsIF91bnVzZWRBcnJheSkgPT4gcDIoaXRlbSk7CgkJcmV0dXJuIHAxLm1hcChmKTsKCQk+Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const f = (item, _unusedIndex, _unusedArray) => p2(item);
    return p1.map(f);
  },
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKGNvbmNpc2VQcmludFN0cmluZy8xKQoJfQ==",
  function (_self) {
    return _storeStringUsing_2(_self, _concisePrintString_1);
  },
], [
  ["copyList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Cgl9",
  function (_self) {
    return _copy_1(_self);
  },
], [
  ["cycle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IGNvdW50ID0gc2VsZi5zaXplICogbjsKCQkxLnRvQ29sbGVjdChjb3VudCkgeyA6aSB8CgkJCXNlbGYuYXRXcmFwKGkpCgkJfQoJfQ==",
  function (_self, _n) {
    let _count = _asterisk_2(_size_1(_self), _n);
    return _toCollect_3(1n, _count, function (_i) {
      return _atWrap_2(_self, _i);
    });
  },
], [
  ["cycle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSAwOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJaSA6PSBpICsgMTsKCQkJc2VsZi5hdFdyYXAoaSkKCQl9IHsKCQkJaSA6PSAwCgkJfQoJfQ==",
  function (_self) {
    let _i = 0n;
    return _FunctionStream_2(function () {
      _i = _plusSign_2(_i, 1n);
      return _atWrap_2(_self, _i);
    }, function () {
      return _i = 0n;
    });
  },
], [
  ["deinterleave"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJLyoKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlsZXQgbnVtYmVyT2ZDaGFubmVscyA9IG47CgkJbGV0IG51bWJlck9mRnJhbWVzID0gayAvLyBudW1iZXJPZkNoYW5uZWxzOwoJCWxldCBjaGFubmVsc0FycmF5ID0gewoJCQlMaXN0KG51bWJlck9mRnJhbWVzLCBuaWwpCgkJfSAhIG51bWJlck9mQ2hhbm5lbHM7CgkJMC50b0RvKG51bWJlck9mRnJhbWVzIC0gMSkgeyA6aSB8CgkJCTEudG9EbyhudW1iZXJPZkNoYW5uZWxzKSB7IDpqIHwKCQkJCWNoYW5uZWxzQXJyYXlbal1baSArIDFdIDo9IHNlbGZbKGkgKiBudW1iZXJPZkNoYW5uZWxzKSArIGpdCgkJCX0KCQl9OwoJCWNoYW5uZWxzQXJyYXkKCQkqLwoJCXNlbGYucGFydGl0aW9uKG4sIG4pLnRyYW5zcG9zZQoJfQ==",
  function (_self, _n) {
    return _transpose_1(_partition_3(_self, _n, _n));
  },
], [
  ["detectIfFoundIfNone"],
  ["self", "aFunction/1", "whenFound/1", "whenNone/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOndoZW5Gb3VuZC8xIDp3aGVuTm9uZS8wIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzE7CgkJY29uc3QgcDMgPSBfd2hlbkZvdW5kXzE7CgkJY29uc3QgcDQgPSBfd2hlbk5vbmVfMDsKCQljb25zdCByID0gcDEuZmluZChwMik7CgkJcmV0dXJuIChyICE9PSB1bmRlZmluZWQpID8gcDMocikgOiBwNCgpOwoJCT4KCX0=",
  function (_self, _aFunction_1, _whenFound_1, _whenNone_0) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _whenFound_1, _whenNone_0",
    );
    sl.splArityCheck(
      _whenFound_1,
      1,
      "Function definition: _self, _aFunction_1, _whenFound_1, _whenNone_0",
    );
    sl.splArityCheck(
      _whenNone_0,
      0,
      "Function definition: _self, _aFunction_1, _whenFound_1, _whenNone_0",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const p3 = _whenFound_1;
    const p4 = _whenNone_0;
    const r = p1.find(p2);
    return (r !== undefined) ? p3(r) : p4();
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMTsKCQljb25zdCBmID0gKGl0ZW0sIF91bnVzZWRJbmRleCwgX3VudXNlZEFycmF5KSA9PiBwMihpdGVtKTsKCQlwMS5mb3JFYWNoKGYpOwoJCT4KCQluaWwKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const f = (item, _unusedIndex, _unusedArray) => p2(item);
    p1.forEach(f);
    return null;
  },
], [
  ["encodeJson", "listToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWVwQWxsU2F0aXNmeShpc0pzb24vMSkuaWYgewoJCQlzZWxmLnVuY2hlY2tlZEVuY29kZUpzb24KCQl9IHsKCQkJc2VsZi5lcnJvcignZW5jb2RlSnNvbjogaW52YWxpZCBpdGVtcycpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_deepAllSatisfy_2(_self, _isJson_1), function () {
      return _uncheckedEncodeJson_1(_self);
    }, function () {
      return _error_2(_self, "encodeJson: invalid items");
    });
  },
], [
  ["findFirst"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CS8qIChMaXN0LCBGdW5jdGlvbikgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzE7CgkJY29uc3QgciA9IHAxLmZpbmRJbmRleChwMik7CgkJcmV0dXJuIEJpZ0ludChyICsgMS4wKTsKCQk+Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const r = p1.findIndex(p2);
    return BigInt(r + 1.0);
  },
], [
  ["findFirstElement"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMTsKCQljb25zdCByID0gcDEuZmluZChwMik7CgkJcmV0dXJuIChyID09PSB1bmRlZmluZWQpID8gbnVsbCA6IHI7CgkJPgoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const r = p1.find(p2);
    return (r === undefined) ? null : r;
  },
], [
  ["gather"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLmRvIHsgOnggfAoJCQlsZXQgaSA9IGFuc3dlci5kZXRlY3RJbmRleCB7IDp5IHwKCQkJCWFGdW5jdGlvbih4LCB5LmFueU9uZSkKCQkJfTsKCQkJaS5pZk5pbCB7CgkJCQlhbnN3ZXIuYWRkIShbeF0pCgkJCX0gewoJCQkJYW5zd2VyW2ldLmFkZCEoeCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _answer = [];
    _do_2(_self, function (_x) {
      let _i = _detectIndex_2(_answer, function (_y) {
        return _aFunction_2(_x, _anyOne_1(_y));
      });
      return _ifNil_3(_i, function () {
        return _addInPlace_2(_answer, [_x]);
      }, function () {
        return _addInPlace_2(_at_2(_answer, _i), _x);
      });
    });
    return _answer;
  },
], [
  ["gatherBy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhID0gW107CgkJc2VsZi5kbyB7IDp4IHwKCQkJbGV0IGsgPSBhRnVuY3Rpb24oeCk7CgkJCWxldCBpID0gYS5kZXRlY3RJbmRleCB7IDp5IHwKCQkJCWsgPSB5LmtleQoJCQl9OwoJCQlpLmlmTmlsIHsKCQkJCWEuYWRkIShrIC0+IFt4XSkKCQkJfSB7CgkJCQlhW2ldLnZhbHVlLmFkZCEoeCkKCQkJfQoJCX07CgkJYS5jb2xsZWN0KHZhbHVlLzEpCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _a = [];
    _do_2(_self, function (_x) {
      let _k = _aFunction_1(_x);
      let _i = _detectIndex_2(_a, function (_y) {
        return _equalsSign_2(_k, _key_1(_y));
      });
      return _ifNil_3(_i, function () {
        return _addInPlace_2(_a, _hyphenMinusGreaterThanSign_2(_k, [_x]));
      }, function () {
        return _addInPlace_2(_value_1(_at_2(_a, _i)), _x);
      });
    });
    return _collect_2(_a, _value_1);
  },
], [
  ["insertAtInPlace"],
  ["self", "anObject", "index"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmluZGV4IHwKCQkoCgkJCWluZGV4LmlzSW50ZWdlciAmIHsKCQkJCWluZGV4LmlzQmV0d2VlbigxTCwgc2VsZi5zaXplICsgMUwpCgkJCX0KCQkpLmlmIHsKCQkJdW5jaGVja2VkSW5zZXJ0QXQhKHNlbGYsIGFuT2JqZWN0LCBpbmRleCkKCQl9IHsKCQkJc2VsZi5lcnJvcignaW5zZXJ0QXQhJywgW2FuT2JqZWN0LCBpbmRleF0pCgkJfQoJfQ==",
  function (_self, _anObject, _index) {
    return _if_3(
      _ampersand_2(_isInteger_1(_index), function () {
        return _isBetween_3(_index, 1n, _plusSign_2(_size_1(_self), 1n));
      }),
      function () {
        return _uncheckedInsertAtInPlace_3(_self, _anObject, _index);
      },
      function () {
        return _error_3(_self, "insertAt!", [_anObject, _index]);
      },
    );
  },
], [
  ["interleave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmFuc3Bvc2VJcnJlZ3VsYXIuZmxhdHRlbgoJfQ==",
  function (_self) {
    return _flatten_1(_transposeIrregular_1(_self));
  },
], [
  ["isJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzSnNvbi8xKQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_self, _isJson_1);
  },
], [
  ["isListOf"],
  ["self", "elementType"],
  "eyA6c2VsZiA6ZWxlbWVudFR5cGUgfAoJCXNlbGYuZWxlbWVudFR5cGUgPSBlbGVtZW50VHlwZQoJfQ==",
  function (_self, _elementType) {
    return _equalsSign_2(_elementType_1(_self), _elementType);
  },
], [
  ["isLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzTGl0ZXJhbC8xKQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_self, _isLiteral_1);
  },
], [
  ["join"],
  ["self", "level"],
  "eyA6c2VsZiA6bGV2ZWwgfAoJCShsZXZlbCA8PSAxKS5pZiB7CgkJCXNlbGYuY2F0ZW5hdGUKCQl9IHsKCQkJMS50b0FzQ29sbGVjdChzZWxmLmZpcnN0LnNpemUsIHNlbGYuZmlyc3QpIHsgOmluZGV4IHwKCQkJCXNlbGYuY29sbGVjdCB7IDpyb3cgfAoJCQkJCXJvd1tpbmRleF0KCQkJCX0uam9pbihsZXZlbCAtIDEpCgkJCX0KCQl9Cgl9",
  function (_self, _level) {
    return _if_3(_lessThanSignEqualsSign_2(_level, 1n), function () {
      return _catenate_1(_self);
    }, function () {
      return _toAsCollect_4(
        1n,
        _size_1(_first_1(_self)),
        _first_1(_self),
        function (_index) {
          return _join_2(
            _collect_2(_self, function (_row) {
              return _at_2(_row, _index);
            }),
            _hyphenMinus_2(_level, 1n),
          );
        },
      );
    });
  },
], [
  ["keySortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0T24hKGtleS8xKQoJfQ==",
  function (_self) {
    return _sortOnInPlace_2(_self, _key_1);
  },
], [
  ["normalArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0FycmF5LmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCdub3JtYWxBcnJheTogbm90IGFycmF5JykKCQl9Cgl9",
  function (_self) {
    return _if_3(_isArray_1(_self), function () {
      return _self;
    }, function () {
      return _error_2(_self, "normalArray: not array");
    });
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKHByaW50U3RyaW5nLzEpCgl9",
  function (_self) {
    return _storeStringUsing_2(_self, _printString_1);
  },
], [
  ["putInPlace"],
  ["self", "index", "anObject"],
  "eyA6c2VsZiA6aW5kZXggOmFuT2JqZWN0IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfaW5kZXg7CgkJY29uc3QgcDMgPSBfYW5PYmplY3Q7CgkJY29uc3QgemVyb0luZGV4ID0gc2wuYXJyYXlDaGVja0luZGV4KHAxLCBwMik7CgkJaWYoemVyb0luZGV4ICE9IC0xLjApIHsKCQkJcDFbemVyb0luZGV4XSA9IHAzOwoJCQlyZXR1cm4gcDM7CgkJfQoJCT4KCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdwdXQhOiBpbnZhbGlkIGluZGV4JywgW2luZGV4LCBhbk9iamVjdF0pCgl9",
  function (_self, _index, _anObject) {
    const p1 = _self;
    const p2 = _index;
    const p3 = _anObject;
    const zeroIndex = sl.arrayCheckIndex(p1, p2);
    if (zeroIndex != -1.0) {
      p1[zeroIndex] = p3;
      return p3;
    }
    return _errorInvalidIndex_3(_self, "put!: invalid index", [
      _index,
      _anObject,
    ]);
  },
], [
  ["recordPositions"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucmVjb3JkVmFsdWVzQW5kUG9zaXRpb25zKGFGdW5jdGlvbi8yKS5zZWNvbmQKCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _second_1(_recordValuesAndPositions_2(_self, _aFunction_2));
  },
], [
  ["recordPositions"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWNvcmRQb3NpdGlvbnMoaXNHcmVhdGVyLzIpCgl9",
  function (_self) {
    return _recordPositions_2(_self, _isGreater_2);
  },
], [
  ["recordValues"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucmVjb3JkVmFsdWVzQW5kUG9zaXRpb25zKGFGdW5jdGlvbi8yKS5maXJzdAoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _first_1(_recordValuesAndPositions_2(_self, _aFunction_2));
  },
], [
  ["recordValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWNvcmRWYWx1ZXMoaXNHcmVhdGVyLzIpCgl9",
  function (_self) {
    return _recordValues_2(_self, _isGreater_2);
  },
], [
  ["recordValuesAndPositions"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBrID0gc2VsZi5zaXplOwoJCWxldCBtID0gc2VsZi5maXJzdDsKCQlsZXQgciA9IFttXTsKCQlsZXQgcCA9IFsxTF07CgkJMkwudG9EbyhrKSB7IDppIHwKCQkJbGV0IG4gPSBzZWxmW2ldOwoJCQlhRnVuY3Rpb24obiwgbSkuaWZUcnVlIHsKCQkJCW0gOj0gbjsKCQkJCXIuYWRkIShtKTsKCQkJCXAuYWRkIShpKQoJCQl9CgkJfTsKCQlbciwgcF0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _k = _size_1(_self);
    let _m = _first_1(_self);
    let _r = [_m];
    let _p = [1n];
    _toDo_3(2n, _k, function (_i) {
      let _n = _at_2(_self, _i);
      return _ifTrue_2(_aFunction_2(_n, _m), function () {
        _m = _n;
        _addInPlace_2(_r, _m);
        return _addInPlace_2(_p, _i);
      });
    });
    return [_r, _p];
  },
], [
  ["reflectionMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA6PSBzZWxmIC8gc2VsZi5ub3JtOwoJCXNlbGYuc2l6ZS5jYXNlT2YoCgkJCVsKCQkJCTIgLT4gewoJCQkJCWxldCBbYSwgYl0gPSBzZWxmOwoJCQkJCVsKCQkJCQkJW2Euc3F1YXJlIC0gYi5zcXVhcmUsIDIgKiBhICogYl0sCgkJCQkJCVsyICogYSAqIGIsIGIuc3F1YXJlIC0gYS5zcXVhcmVdCgkJCQkJXQoJCQkJfSwKCQkJCTMgLT4gewoJCQkJCWxldCBbYSwgYiwgY10gPSBzZWxmOwoJCQkJCVsKCQkJCQkJWzEgLSAoMiAqIGEuc3F1YXJlKSwgLTIgKiBhICogYiwgLTIgKiBhICogY10sCgkJCQkJCVstMiAqIGEgKiBiLCAxIC0gKDIgKiBiLnNxdWFyZSksIC0yICogYiAqIGNdLAoJCQkJCQlbLTIgKiBhICogYywgLTIgKiBiICogYywgMSAtICgyICogYy5zcXVhcmUpXQoJCQkJCV0KCQkJCX0KCQkJXQoJCSkgewoJCQknTGlzdD4+cmVmbGVjdGlvbk1hdHJpeDogbm90IHR3byBvciB0aHJlZSBsaXN0Jy5lcnJvcgoJCX0KCX0=",
  function (_self) {
    _self = _solidus_2(_self, _norm_1(_self));
    return _caseOf_3(_size_1(_self), [
      _hyphenMinusGreaterThanSign_2(2n, function () {
        let __SplVar2 = _assertIsOfSize_2(_self, 2n);
        let _a = _at_2(__SplVar2, 1n);
        let _b = _at_2(__SplVar2, 2n);
        return [[
          _hyphenMinus_2(_square_1(_a), _square_1(_b)),
          _asterisk_2(_asterisk_2(2n, _a), _b),
        ], [
          _asterisk_2(_asterisk_2(2n, _a), _b),
          _hyphenMinus_2(_square_1(_b), _square_1(_a)),
        ]];
      }),
      _hyphenMinusGreaterThanSign_2(3n, function () {
        let __SplVar3 = _assertIsOfSize_2(_self, 3n);
        let _a = _at_2(__SplVar3, 1n);
        let _b = _at_2(__SplVar3, 2n);
        let _c = _at_2(__SplVar3, 3n);
        return [[
          _hyphenMinus_2(1n, _asterisk_2(2n, _square_1(_a))),
          _asterisk_2(_asterisk_2(-2n, _a), _b),
          _asterisk_2(_asterisk_2(-2n, _a), _c),
        ], [
          _asterisk_2(_asterisk_2(-2n, _a), _b),
          _hyphenMinus_2(1n, _asterisk_2(2n, _square_1(_b))),
          _asterisk_2(_asterisk_2(-2n, _b), _c),
        ], [
          _asterisk_2(_asterisk_2(-2n, _a), _c),
          _asterisk_2(_asterisk_2(-2n, _b), _c),
          _hyphenMinus_2(1n, _asterisk_2(2n, _square_1(_c))),
        ]];
      }),
    ], function () {
      return _error_1("List>>reflectionMatrix: not two or three list");
    });
  },
], [
  ["rejectIndices"],
  ["self", "indices"],
  "eyA6c2VsZiA6aW5kaWNlcyB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCTEudG9EbyhzZWxmLnNpemUpIHsgOmkgfAoJCQlpbmRpY2VzLmluY2x1ZGVzKGkpLmlmRmFsc2UgewoJCQkJYW5zd2VyLmFkZCEoc2VsZltpXSkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _indices) {
    let _answer = [];
    _toDo_3(1n, _size_1(_self), function (_i) {
      return _ifFalse_2(_includes_2(_indices, _i), function () {
        return _addInPlace_2(_answer, _at_2(_self, _i));
      });
    });
    return _answer;
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXAxLnNwbGljZSgwLjApOwoJCT4KCQluaWwKCX0=",
  function (_self) {
    const p1 = _self;
    p1.splice(0.0);
    return null;
  },
], [
  ["removeAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWxldCBhbnN3ZXIgPSBzZWxmLmNvcHk7CgkJYW5zd2VyLnJlbW92ZUF0IShpbmRleCk7CgkJYW5zd2VyCgl9",
  function (_self, _index) {
    let _answer = _copy_1(_self);
    _removeAtInPlace_2(_answer, _index);
    return _answer;
  },
], [
  ["removeAtInPlace"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9pbmRleDsKCQljb25zdCB6ZXJvSW5kZXggPSBzbC5hcnJheUNoZWNrSW5kZXgocDEsIHAyKTsKCQlpZih6ZXJvSW5kZXggIT0gLTEuMCkgewoJCQljb25zdCByID0gcDEuc3BsaWNlKHplcm9JbmRleCwgMS4wKTsKCQkJcmV0dXJuIHJbMC4wXTsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ3JlbW92ZUF0ITogaW52YWxpZCBpbmRleCcsIFtpbmRleCwgc2VsZi5zaXplXSkKCX0=",
  function (_self, _index) {
    const p1 = _self;
    const p2 = _index;
    const zeroIndex = sl.arrayCheckIndex(p1, p2);
    if (zeroIndex != -1.0) {
      const r = p1.splice(zeroIndex, 1.0);
      return r[0.0];
    }
    return _error_3(_self, "removeAt!: invalid index", [
      _index,
      _size_1(_self),
    ]);
  },
], [
  ["removeAtAllInPlace"],
  ["self", "indices"],
  "eyA6c2VsZiA6aW5kaWNlcyB8CgkJbGV0IHVuaXF1ZUluZGljZXMgPSBpbmRpY2VzLnVuaXF1ZSg9PSk7CgkJbGV0IGluZGV4Q291bnQgPSB1bmlxdWVJbmRpY2VzLnNpemU7CgkJbGV0IHJlbW92ZWQgPSBzZWxmLmF0QWxsKHVuaXF1ZUluZGljZXMpOwoJCTEudG9EbyhpbmRleENvdW50KSB7IDppIHwKCQkJbGV0IGluZGV4ID0gdW5pcXVlSW5kaWNlc1tpXSAtIChpIC0gMSk7CgkJCXNlbGYucmVtb3ZlQXQhKGluZGV4KQoJCX07CgkJcmVtb3ZlZAoJfQ==",
  function (_self, _indices) {
    let _uniqueIndices = _unique_2(_indices, _equalsSignEqualsSign_2);
    let _indexCount = _size_1(_uniqueIndices);
    let _removed = _atAll_2(_self, _uniqueIndices);
    _toDo_3(1n, _indexCount, function (_i) {
      let _index = _hyphenMinus_2(
        _at_2(_uniqueIndices, _i),
        _hyphenMinus_2(_i, 1n),
      );
      return _removeAtInPlace_2(_self, _index);
    });
    return _removed;
  },
], [
  ["removeFirstInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5zaGlmdCgpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.shift();
  },
], [
  ["removeFirstInPlace"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCTxwcmltaXRpdmU6CS8qIChMaXN0LCBJbnRlZ2VyKSAtPiBMaXN0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IE51bWJlcihfY291bnQpOwoJCXJldHVybiBwMS5zcGxpY2UoMC4wLCBwMik7CgkJPgoJfQ==",
  function (_self, _count) {
    const p1 = _self;
    const p2 = Number(_count);
    return p1.splice(0.0, p2);
  },
], [
  ["removeLastInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5wb3AoKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.pop();
  },
], [
  ["removeLastInPlace"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCTxwcmltaXRpdmU6CS8qIChMaXN0LCBJbnRlZ2VyKSAtPiBMaXN0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IE51bWJlcihfY291bnQpOwoJCXJldHVybiBwMS5zcGxpY2UocDEubGVuZ3RoIC0gcDIsIHAyKTsKCQk+Cgl9",
  function (_self, _count) {
    const p1 = _self;
    const p2 = Number(_count);
    return p1.splice(p1.length - p2, p2);
  },
], [
  ["rescaleFunction"],
  ["a", "b"],
  "eyA6YSA6YiB8CgkJbGV0IFttaW4sIG1heF0gPSBhOwoJCWxldCBbeU1pbiwgeU1heF0gPSBiOwoJCXsgOnggfAoJCQkoKHggLSBtaW4pIC8gKG1heCAtIG1pbikpICogKHlNYXggLSB5TWluKSArIHlNaW4KCQl9Cgl9",
  function (_a, _b) {
    let __SplVar4 = _assertIsOfSize_2(_a, 2n);
    let _min = _at_2(__SplVar4, 1n);
    let _max = _at_2(__SplVar4, 2n);
    let __SplVar5 = _assertIsOfSize_2(_b, 2n);
    let _yMin = _at_2(__SplVar5, 1n);
    let _yMax = _at_2(__SplVar5, 2n);
    return function (_x) {
      return _plusSign_2(
        _asterisk_2(
          _solidus_2(_hyphenMinus_2(_x, _min), _hyphenMinus_2(_max, _min)),
          _hyphenMinus_2(_yMax, _yMin),
        ),
        _yMin,
      );
    };
  },
], [
  ["reverseInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXAxLnJldmVyc2UoKTsKCQk+CgkJc2VsZgoJfQ==",
  function (_self) {
    const p1 = _self;
    p1.reverse();
    return _self;
  },
], [
  ["scalingMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaWFnb25hbE1hdHJpeAoJfQ==",
  function (_self) {
    return _diagonalMatrix_1(_self);
  },
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CS8qIChMaXN0LCBGdW5jdGlvbikgLT4gTGlzdCAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYUZ1bmN0aW9uXzE7CgkJY29uc3QgZiA9IGZ1bmN0aW9uKGl0ZW0sIF91bnVzZWRJbmRleCwgX3VudXNlZEFycmF5KSB7CgkJCXJldHVybiBwMihpdGVtKTsKCQl9OwoJCXJldHVybiBwMS5maWx0ZXIoZik7CgkJPgoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const f = function (item, _unusedIndex, _unusedArray) {
      return p2(item);
    };
    return p1.filter(f);
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKExpc3QpIC0+IExpc3QgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBBcnJheS5mcm9tKHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return Array.from(p1);
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKExpc3QpIC0+IEludGVnZXIgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBCaWdJbnQocDEubGVuZ3RoKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.length);
  },
], [
  ["sort", "sortBy"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYudW5jaGVja2VkU29ydENvbXBhcmluZygKCQkJc29ydEZ1bmN0aW9uVG9UeXBlQ2hlY2tlZENvbXBhcmVGdW5jdGlvbihzb3J0RnVuY3Rpb24vMikKCQkpCgl9",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _uncheckedSortComparing_2(
      _self,
      _sortFunctionToTypeCheckedCompareFunction_1(_sortFunction_2),
    );
  },
], [
  ["sortInPlace", "sortByInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYudW5jaGVja2VkU29ydENvbXBhcmluZyEoCgkJCXNvcnRGdW5jdGlvblRvVHlwZUNoZWNrZWRDb21wYXJlRnVuY3Rpb24oc29ydEZ1bmN0aW9uLzIpCgkJKQoJfQ==",
  function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    );

    return _uncheckedSortComparingInPlace_2(
      _self,
      _sortFunctionToTypeCheckedCompareFunction_1(_sortFunction_2),
    );
  },
], [
  ["sortInPlace", "sortByOnInPlace"],
  ["self", "sortFunction/2", "keyFunction/1"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgOmtleUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9zb3J0RnVuY3Rpb25fMjsKCQljb25zdCBwMyA9IF9rZXlGdW5jdGlvbl8xOwoJCWNvbnN0IGYgPSAoeCwgeSkgPT4gcDIocDMoeCksIHAzKHkpKSA/IC0xLjAgOiAxLjA7CgkJcDEuc29ydChmKTsKCQk+CgkJc2VsZgoJfQ==",
  function (_self, _sortFunction_2, _keyFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2, _keyFunction_1",
    );
    sl.splArityCheck(
      _keyFunction_1,
      1,
      "Function definition: _self, _sortFunction_2, _keyFunction_1",
    );
    const p1 = _self;
    const p2 = _sortFunction_2;
    const p3 = _keyFunction_1;
    const f = (x, y) => p2(p3(x), p3(y)) ? -1.0 : 1.0;
    p1.sort(f);
    return _self;
  },
], [
  ["sortComparing"],
  ["self", "compareFunction/2"],
  "eyA6c2VsZiA6Y29tcGFyZUZ1bmN0aW9uLzIgfAoJCXNlbGYudW5jaGVja2VkU29ydENvbXBhcmluZygKCQkJdHlwZUNoZWNrZWRDb21wYXJlRnVuY3Rpb24oY29tcGFyZUZ1bmN0aW9uLzIpCgkJKQoJfQ==",
  function (_self, _compareFunction_2) {
    sl.splArityCheck(
      _compareFunction_2,
      2,
      "Function definition: _self, _compareFunction_2",
    );

    return _uncheckedSortComparing_2(
      _self,
      _typeCheckedCompareFunction_1(_compareFunction_2),
    );
  },
], [
  ["sortComparingInPlace"],
  ["self", "compareFunction/2"],
  "eyA6c2VsZiA6Y29tcGFyZUZ1bmN0aW9uLzIgfAoJCXNlbGYudW5jaGVja2VkU29ydENvbXBhcmluZyEoCgkJCXR5cGVDaGVja2VkQ29tcGFyZUZ1bmN0aW9uKGNvbXBhcmVGdW5jdGlvbi8yKQoJCSkKCX0=",
  function (_self, _compareFunction_2) {
    sl.splArityCheck(
      _compareFunction_2,
      2,
      "Function definition: _self, _compareFunction_2",
    );

    return _uncheckedSortComparingInPlace_2(
      _self,
      _typeCheckedCompareFunction_1(_compareFunction_2),
    );
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQluaWxMaXN0LzEKCX0=",
  function (_unused) {
    return _nilList_1;
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKHN0b3JlU3RyaW5nLzEpCgl9",
  function (_self) {
    return _storeStringUsing_2(_self, _storeString_1);
  },
], [
  ["storeStringUsing"],
  ["self", "toString/1"],
  "eyA6c2VsZiA6dG9TdHJpbmcvMSB8CgkJJ1slXScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLmNvbGxlY3QodG9TdHJpbmcvMSkuY29tbWFTZXBhcmF0ZWQKCQkJXQoJCSkKCX0=",
  function (_self, _toString_1) {
    sl.splArityCheck(
      _toString_1,
      1,
      "Function definition: _self, _toString_1",
    );

    return _format_2("[%]", [
      _commaSeparated_1(_collect_2(_self, _toString_1)),
    ]);
  },
], [
  ["unenclose"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA9IDFMKS5pZiB7CgkJCXNlbGYuYXQoMUwpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3VuZW5jbG9zZTogbm90IG9uZSBlbGVtZW50IGxpc3QnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_equalsSign_2(_size_1(_self), 1n), function () {
      return _at_2(_self, 1n);
    }, function () {
      return _error_2(_self, "unenclose: not one element list");
    });
  },
], [
  ["valueSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0T24hKHZhbHVlLzEpCgl9",
  function (_self) {
    return _sortOnInPlace_2(_self, _value_1);
  },
], [
  ["windowedReduce"],
  ["self", "windowSize", "aFunction/2"],
  "eyA6c2VsZiA6d2luZG93U2l6ZSA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucGFydGl0aW9uKHdpbmRvd1NpemUuYWJzLCAxTCkuY29sbGVjdCB7IDplYWNoIHwKCQkJd2luZG93U2l6ZS5pc05lZ2F0aXZlLmlmVHJ1ZSB7CgkJCQllYWNoLnJldmVyc2UhCgkJCX07CgkJCWVhY2guZm9sZFJpZ2h0KGFGdW5jdGlvbi8yKQoJCX0KCX0=",
  function (_self, _windowSize, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _windowSize, _aFunction_2",
    );

    return _collect_2(
      _partition_3(_self, _abs_1(_windowSize), 1n),
      function (_each) {
        _ifTrue_2(_isNegative_1(_windowSize), function () {
          return _reverseInPlace_1(_each);
        });
        return _foldRight_2(_each, _aFunction_2);
      },
    );
  },
], [
  ["xorShift32"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGY7CgkJeyA6biB8CgkJCW4gOj0gbi5iaXRYb3Iobi5iaXRTaGlmdExlZnQoYSkpOwoJCQluIDo9IG4uYml0WG9yKG4uYml0U2hpZnRSaWdodFVuc2lnbmVkKGIpKTsKCQkJbiA6PSBuLmJpdFhvcihuLmJpdFNoaWZ0TGVmdChjKSk7CgkJCW4KCQl9Cgl9",
  function (_self) {
    let __SplVar6 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar6, 1n);
    let _b = _at_2(__SplVar6, 2n);
    let _c = _at_2(__SplVar6, 3n);
    return function (_n) {
      _n = _bitXor_2(_n, _bitShiftLeft_2(_n, _a));
      _n = _bitXor_2(_n, _bitShiftRightUnsigned_2(_n, _b));
      _n = _bitXor_2(_n, _bitShiftLeft_2(_n, _c));
      return _n;
    };
  },
]]);
_declareMethodList_3(["Integer"], "List", [[
  ["List", "constantList"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CS8qIChJbnRlZ2VyLCBAT2JqZWN0KSAtPiBMaXN0ICovCgkJY29uc3QgcDEgPSBOdW1iZXIoX3NlbGYpOwoJCWNvbnN0IHAyID0gX2FuT2JqZWN0OwoJCXJldHVybiBBcnJheShwMSkuZmlsbChwMik7CgkJPgoJfQ==",
  function (_self, _anObject) {
    const p1 = Number(_self);
    const p2 = _anObject;
    return Array(p1).fill(p2);
  },
], [
  ["alternatingHarmonicSeries"],
  ["n"],
  "eyA6biB8CgkJMS50byhuKS5jb2xsZWN0IHsgOm4gfAoJCQlGcmFjdGlvbigtMSBeIChuICsgMSksIG4pCgkJfQoJfQ==",
  function (_n) {
    return _collect_2(_to_2(1n, _n), function (_n) {
      return _Fraction_2(_circumflexAccent_2(-1n, _plusSign_2(_n, 1n)), _n);
    });
  },
], [
  ["arithmeticProgression"],
  ["self", "start", "step"],
  "eyA6c2VsZiA6c3RhcnQgOnN0ZXAgfAoJCTEudG9Db2xsZWN0KHNlbGYpIHsgOmVhY2ggfAoJCQkoc3RlcCAqIChlYWNoIC0gMSkpICsgc3RhcnQKCQl9Cgl9",
  function (_self, _start, _step) {
    return _toCollect_3(1n, _self, function (_each) {
      return _plusSign_2(_asterisk_2(_step, _hyphenMinus_2(_each, 1n)), _start);
    });
  },
], [
  ["arithmeticoGeometricSequence"],
  ["n", "a", "d", "b", "r"],
  "eyA6biA6YSA6ZCA6YiA6ciB8CgkJbGV0IGkgPSBhcml0aG1ldGljUHJvZ3Jlc3Npb24obiwgYSwgZCk7CgkJbGV0IGogPSBnZW9tZXRyaWNQcm9ncmVzc2lvbihuLCBiLCByKTsKCQlpICogagoJfQ==",
  function (_n, _a, _d, _b, _r) {
    let _i = _arithmeticProgression_3(_n, _a, _d);
    let _j = _geometricProgression_3(_n, _b, _r);
    return _asterisk_2(_i, _j);
  },
], [
  ["geometricProgression"],
  ["self", "start", "grow"],
  "eyA6c2VsZiA6c3RhcnQgOmdyb3cgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgbmV4dCA9IHN0YXJ0OwoJCXNlbGYudGltZXNSZXBlYXQgewoJCQlhbnN3ZXIuYWRkIShuZXh0KTsKCQkJbmV4dCA6PSBuZXh0ICogZ3JvdwoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _start, _grow) {
    let _answer = [];
    let _next = _start;
    _timesRepeat_2(_self, function () {
      _addInPlace_2(_answer, _next);
      return _next = _asterisk_2(_next, _grow);
    });
    return _answer;
  },
], [
  ["harmonicProgression"],
  ["self", "start", "step"],
  "eyA6c2VsZiA6c3RhcnQgOnN0ZXAgfAoJCTEgLyBzZWxmLmFyaXRobWV0aWNQcm9ncmVzc2lvbihzdGFydCwgc3RlcCkKCX0=",
  function (_self, _start, _step) {
    return _solidus_2(1n, _arithmeticProgression_3(_self, _start, _step));
  },
], [
  ["harmonicSeries"],
  ["self"],
  "eyA6c2VsZiB8CgkJRnJhY3Rpb24oMSwgMS50byhzZWxmKSkKCX0=",
  function (_self) {
    return _Fraction_2(1n, _to_2(1n, _self));
  },
], [
  ["nilList"],
  ["size"],
  "eyA6c2l6ZSB8CgkJTGlzdChzaXplLCBuaWwpCgl9",
  function (_size) {
    return _List_2(_size, null);
  },
]]);
_declareMethodList_3(["@Number"], "List", [[
  ["linSpace"],
  ["x1", "x2", "n"],
  "eyA6eDEgOngyIDpuIHwKCQlsZXQgbSA9IG4gLSAxTDsKCQlsZXQgc3RlcCA9ICh4MiAtIHgxKSAvIG07CgkJeyA6eCB8CgkJCXggKyBzdGVwCgkJfS5uZXN0TGlzdCh4MSwgbSkKCX0=",
  function (_x1, _x2, _n) {
    let _m = _hyphenMinus_2(_n, 1n);
    let _step = _solidus_2(_hyphenMinus_2(_x2, _x1), _m);
    return _nestList_3(
      function (_x) {
        return _plusSign_2(_x, _step);
      },
      _x1,
      _m,
    );
  },
], [
  ["logSpace"],
  ["a", "b", "n"],
  "eyA6YSA6YiA6biB8CgkJMTAuMCBeIGEubGluU3BhY2UoYiwgbikKCX0=",
  function (_a, _b, _n) {
    return _circumflexAccent_2(10.0, _linSpace_3(_a, _b, _n));
  },
]]);
_declareMethodList_3(["Void"], "List", [[
  ["List", "emptyList"],
  [],
  "ewoJCTxwcmltaXRpdmU6CS8qICgpIC0+IExpc3QgKi8KCQlyZXR1cm4gW107CgkJPgoJfQ==",
  function () {
    return [];
  },
]]);
_declareMethodList_3(["@Collection"], "List", [[
  ["List", "collectionToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZi5zaXplLCBuaWwpOwoJCWxldCBpbmRleCA9IDE7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJYW5zd2VyW2luZGV4XSA6PSBlYWNoOwoJCQlpbmRleCA6PSBpbmRleCArIDEKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = _List_2(_size_1(_self), null);
    let _index = 1n;
    _do_2(_self, function (_each) {
      _putInPlace_3(_answer, _index, _each);
      return _index = _plusSign_2(_index, 1n);
    });
    return _answer;
  },
]]);
_declareMethodList_3(["@Sequence"], "List", [[
  ["List", "sequenceToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZi5zaXplLCBuaWwpOwoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJYW5zd2VyW2luZGV4XSA6PSBzZWxmW2luZGV4XQoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = _List_2(_size_1(_self), null);
    _indicesDo_2(_self, function (_index) {
      return _putInPlace_3(_answer, _index, _at_2(_self, _index));
    });
    return _answer;
  },
]]);
_declareMethodList_3(["@Object"], "List", [[
  ["enclose"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGZdCgl9",
  function (_self) {
    return [_self];
  },
], [
  ["nest"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xpc3QuaWYgewoJCQlzZWxmCgkJfSB7CgkJCVtzZWxmXQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isList_1(_self), function () {
      return _self;
    }, function () {
      return [_self];
    });
  },
]]);
