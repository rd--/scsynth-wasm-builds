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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["addFirst"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCVthbk9iamVjdF0gKysgc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _plusSignPlusSign_2([_anObject], _self);
  }, ["self", "anObject"]),
], [
  ["addFirstInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYudW5zaGlmdChfYW5PYmplY3QpOwoJCT4KCQlhbk9iamVjdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.unshift(_anObject);
    /* Statements */
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["addLast"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgKysgW2FuT2JqZWN0XQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _plusSignPlusSign_2(_self, [_anObject]);
  }, ["self", "anObject"]),
], [
  ["addLastInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYucHVzaChfYW5PYmplY3QpOwoJCT4KCQlhbk9iamVjdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.push(_anObject);
    /* Statements */
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["addListFirstInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYudW5zaGlmdCguLi5fYUxpc3QpOwoJCXJldHVybiBfYUxpc3Q7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Primitive */
    _self.unshift(..._aList);
    return _aList;
  }, ["self", "aList"]),
], [
  ["addListLastInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYucHVzaCguLi5fYUxpc3QpOwoJCXJldHVybiBfYUxpc3Q7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Primitive */
    _self.push(..._aList);
    return _aList;
  }, ["self", "aList"]),
], [
  ["atAllPutInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuZmlsbChfYW5PYmplY3QpOwoJCXJldHVybiBfYW5PYmplY3Q7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.fill(_anObject);
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgemVyb0luZGV4ID0gc2wuYXJyYXlDaGVja0luZGV4KF9zZWxmLCBfaW5kZXgpOwoJCWlmKHplcm9JbmRleCAhPSAtMS4wKSB7CgkJCXJldHVybiBfc2VsZlt6ZXJvSW5kZXhdOwoJCX0KCQk+CgkJaWZBYnNlbnQoKQoJfQ==",
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    ); /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    if (zeroIndex != -1.0) {
      return _self[zeroIndex];
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "index", "ifAbsent/0"]),
], [
  ["centerList"],
  ["self", "anInteger", "anObject"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIDphbk9iamVjdCB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSBhbkludGVnZXI7CgkJbGV0IHggPSBhbk9iamVjdDsKCQkobiA+IG0pLmlmIHsKCQkJc2VsZi5lcnJvcignY2VudGVyTGlzdCcsIFttLCB4XSkKCQl9IHsKCQkJbGV0IHN1ZmZpeFNpemUgPSAobSAtIG4gLyAyKS5jZWlsaW5nLm1heCgwKTsKCQkJbGV0IHByZWZpeFNpemUgPSAobSAtIG4gLSBzdWZmaXhTaXplKS5tYXgoMCk7CgkJCUxpc3QocHJlZml4U2l6ZSwgeCkgKysgc2VsZiArKyBMaXN0KHN1ZmZpeFNpemUsIHgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger, _anObject) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _anInteger;
    let _x = _anObject;
    return _if_3(
      _greaterThanSign_2(_n, _m),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "centerList", [_m, _x]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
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
      }, []),
    );
  }, ["self", "anInteger", "anObject"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJaWYoX2FGdW5jdGlvbl8xIGluc3RhbmNlb2YgRnVuY3Rpb24pIHsKCQkJcmV0dXJuIF9zZWxmLm1hcCgKCQkJCWZ1bmN0aW9uKGVsZW1lbnQsIF91bnVzZWRJbmRleCwgX3VudXNlZEFycmF5KSB7CgkJCQkJcmV0dXJuIF9hRnVuY3Rpb25fMShlbGVtZW50KTsKCQkJCX0KCQkJKTsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ2NvbGxlY3Q6IG5vdCBhIGZ1bmN0aW9uJywgW2FGdW5jdGlvbi8xXSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    if (_aFunction_1 instanceof Function) {
      return _self.map(
        function (element, _unusedIndex, _unusedArray) {
          return _aFunction_1(element);
        },
      );
    }
    /* Statements */
    return _error_3(_self, "collect: not a function", [_aFunction_1]);
  }, ["self", "aFunction/1"]),
], [
  ["concisePrintString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKGNvbmNpc2VQcmludFN0cmluZy8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _concisePrintString_1);
  }, ["self"]),
], [
  ["copyList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_self);
  }, ["self"]),
], [
  ["cycle"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IGNvdW50ID0gc2VsZi5zaXplICogbjsKCQkxLnRvQ29sbGVjdChjb3VudCkgeyA6aSB8CgkJCXNlbGYuYXRXcmFwKGkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _count = _asterisk_2(_size_1(_self), _n);
    return _toCollect_3(
      1n,
      _count,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _atWrap_2(_self, _i);
      }, ["i"]),
    );
  }, ["self", "n"]),
], [
  ["cycle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGkgPSAwOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJaSA6PSBpICsgMTsKCQkJc2VsZi5hdFdyYXAoaSkKCQl9IHsKCQkJaSA6PSAwCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _i = 0n;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        _i = _plusSign_2(_i, 1n);
        return _atWrap_2(_self, _i);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _i = 0n;
      }, []),
    );
  }, ["self"]),
], [
  ["deinterleave"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJLyoKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQlsZXQgbnVtYmVyT2ZDaGFubmVscyA9IG47CgkJbGV0IG51bWJlck9mRnJhbWVzID0gayAvLyBudW1iZXJPZkNoYW5uZWxzOwoJCWxldCBjaGFubmVsc0FycmF5ID0gewoJCQlMaXN0KG51bWJlck9mRnJhbWVzLCBuaWwpCgkJfSAhIG51bWJlck9mQ2hhbm5lbHM7CgkJMC50b0RvKG51bWJlck9mRnJhbWVzIC0gMSkgeyA6aSB8CgkJCTEudG9EbyhudW1iZXJPZkNoYW5uZWxzKSB7IDpqIHwKCQkJCWNoYW5uZWxzQXJyYXlbal1baSArIDFdIDo9IHNlbGZbKGkgKiBudW1iZXJPZkNoYW5uZWxzKSArIGpdCgkJCX0KCQl9OwoJCWNoYW5uZWxzQXJyYXkKCQkqLwoJCXNlbGYucGFydGl0aW9uKG4sIG4pLnRyYW5zcG9zZQoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _transpose_1(_partition_3(_self, _n, _n));
  }, ["self", "n"]),
], [
  ["detectIfFoundIfNone"],
  ["self", "aFunction/1", "whenFound/1", "whenNone/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOndoZW5Gb3VuZC8xIDp3aGVuTm9uZS8wIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IGl0ZW0gPSBfc2VsZi5maW5kKAoJCQlmdW5jdGlvbihlbGVtZW50KSB7CgkJCQlyZXR1cm4gX2FGdW5jdGlvbl8xKGVsZW1lbnQpOwoJCQl9CgkJKTsKCQlyZXR1cm4gKGl0ZW0gIT09IHVuZGVmaW5lZCkgPyBfd2hlbkZvdW5kXzEoaXRlbSkgOiBfd2hlbk5vbmVfMCgpOwoJCT4KCX0=",
  sl.annotateFunction(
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
      ); /* Primitive */
      const item = _self.find(
        function (element) {
          return _aFunction_1(element);
        },
      );
      return (item !== undefined) ? _whenFound_1(item) : _whenNone_0();
    },
    ["self", "aFunction/1", "whenFound/1", "whenNone/0"],
  ),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuZm9yRWFjaCgKCQkJZnVuY3Rpb24oaXRlbSwgX3VudXNlZEluZGV4LCBfdW51c2VkQXJyYXkpIHsKCQkJCXJldHVybiBfYUZ1bmN0aW9uXzEoaXRlbSkKCQkJfQoJCSk7CgkJPgoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    _self.forEach(
      function (item, _unusedIndex, _unusedArray) {
        return _aFunction_1(item);
      },
    );
    /* Statements */
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["encodeJson", "listToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWVwQWxsU2F0aXNmeShpc0pzb24vMSkuaWYgewoJCQlzZWxmLnVuY2hlY2tlZEVuY29kZUpzb24KCQl9IHsKCQkJc2VsZi5lcnJvcignZW5jb2RlSnNvbjogaW52YWxpZCBpdGVtcycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _deepAllSatisfy_2(_self, _isJson_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedEncodeJson_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "encodeJson: invalid items");
      }, []),
    );
  }, ["self"]),
], [
  ["findFirst"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgaW5kZXggPSBfc2VsZi5maW5kSW5kZXgoCgkJCWZ1bmN0aW9uKGVsZW1lbnQpIHsKCQkJCXJldHVybiBfYUZ1bmN0aW9uXzEoZWxlbWVudCk7CgkJCX0KCQkpOwoJCXJldHVybiBzbC50b0ludGVnZXIoaW5kZXgpICsgMW47CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    const index = _self.findIndex(
      function (element) {
        return _aFunction_1(element);
      },
    );
    return sl.toInteger(index) + 1n;
  }, ["self", "aFunction/1"]),
], [
  ["findFirstElement"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgaXRlbSA9IF9zZWxmLmZpbmQoCgkJCWZ1bmN0aW9uKGVsZW1lbnQpIHsKCQkJCXJldHVybiBfYUZ1bmN0aW9uXzEoZWxlbWVudCk7CgkJCX0KCQkpOwoJCXJldHVybiAoaXRlbSA9PT0gdW5kZWZpbmVkKSA/IG51bGwgOiBpdGVtOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    const item = _self.find(
      function (element) {
        return _aFunction_1(element);
      },
    );
    return (item === undefined) ? null : item;
  }, ["self", "aFunction/1"]),
], [
  ["gather"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLmRvIHsgOnggfAoJCQlsZXQgaSA9IGFuc3dlci5kZXRlY3RJbmRleCB7IDp5IHwKCQkJCWFGdW5jdGlvbih4LCB5LmFueU9uZSkKCQkJfTsKCQkJaS5pZk5pbCB7CgkJCQlhbnN3ZXIuYWRkIShbeF0pCgkJCX0gewoJCQkJYW5zd2VyW2ldLmFkZCEoeCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _answer = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _i = _detectIndex_2(
          _answer,
          sl.annotateFunction(function (_y) {
            /* Statements */
            return _aFunction_2(_x, _anyOne_1(_y));
          }, ["y"]),
        );
        return _ifNil_3(
          _i,
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, [_x]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_at_2(_answer, _i), _x);
          }, []),
        );
      }, ["x"]),
    );
    return _answer;
  }, ["self", "aFunction/2"]),
], [
  ["gatherBy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhID0gW107CgkJc2VsZi5kbyB7IDp4IHwKCQkJbGV0IGsgPSBhRnVuY3Rpb24oeCk7CgkJCWxldCBpID0gYS5kZXRlY3RJbmRleCB7IDp5IHwKCQkJCWsgPSB5LmtleQoJCQl9OwoJCQlpLmlmTmlsIHsKCQkJCWEuYWRkIShrIC0+IFt4XSkKCQkJfSB7CgkJCQlhW2ldLnZhbHVlLmFkZCEoeCkKCQkJfQoJCX07CgkJYS5jb2xsZWN0KHZhbHVlLzEpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _a = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _k = _aFunction_1(_x);
        let _i = _detectIndex_2(
          _a,
          sl.annotateFunction(function (_y) {
            /* Statements */
            return _equalsSign_2(_k, _key_1(_y));
          }, ["y"]),
        );
        return _ifNil_3(
          _i,
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_a, _hyphenMinusGreaterThanSign_2(_k, [_x]));
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_value_1(_at_2(_a, _i)), _x);
          }, []),
        );
      }, ["x"]),
    );
    return _collect_2(_a, _value_1);
  }, ["self", "aFunction/1"]),
], [
  ["insertAtInPlace"],
  ["self", "anObject", "index"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmluZGV4IHwKCQkoCgkJCWluZGV4LmlzSW50ZWdlciAmIHsKCQkJCWluZGV4LmlzQmV0d2VlbigxTCwgc2VsZi5zaXplICsgMUwpCgkJCX0KCQkpLmlmIHsKCQkJdW5jaGVja2VkSW5zZXJ0QXQhKHNlbGYsIGFuT2JqZWN0LCBpbmRleCkKCQl9IHsKCQkJc2VsZi5lcnJvcignaW5zZXJ0QXQhJywgW2FuT2JqZWN0LCBpbmRleF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject, _index) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isInteger_1(_index),
        sl.annotateFunction(function () {
          /* Statements */
          return _isBetween_3(_index, 1n, _plusSign_2(_size_1(_self), 1n));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedInsertAtInPlace_3(_self, _anObject, _index);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "insertAt!", [_anObject, _index]);
      }, []),
    );
  }, ["self", "anObject", "index"]),
], [
  ["interleave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmFuc3Bvc2VJcnJlZ3VsYXIuZmxhdHRlbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _flatten_1(_transposeIrregular_1(_self));
  }, ["self"]),
], [
  ["isJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzSnNvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isJson_1);
  }, ["self"]),
], [
  ["isListOf"],
  ["self", "elementType"],
  "eyA6c2VsZiA6ZWxlbWVudFR5cGUgfAoJCXNlbGYuZWxlbWVudFR5cGUgPSBlbGVtZW50VHlwZQoJfQ==",
  sl.annotateFunction(function (_self, _elementType) {
    /* Statements */
    return _equalsSign_2(_elementType_1(_self), _elementType);
  }, ["self", "elementType"]),
], [
  ["isLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzTGl0ZXJhbC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isLiteral_1);
  }, ["self"]),
], [
  ["join"],
  ["self", "level"],
  "eyA6c2VsZiA6bGV2ZWwgfAoJCShsZXZlbCA8PSAxKS5pZiB7CgkJCXNlbGYuY2F0ZW5hdGUKCQl9IHsKCQkJMS50b0FzQ29sbGVjdChzZWxmLmZpcnN0LnNpemUsIHNlbGYuZmlyc3QpIHsgOmluZGV4IHwKCQkJCXNlbGYuY29sbGVjdCB7IDpyb3cgfAoJCQkJCXJvd1tpbmRleF0KCQkJCX0uam9pbihsZXZlbCAtIDEpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _level) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_level, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _catenate_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _toAsCollect_4(
          1n,
          _size_1(_first_1(_self)),
          _first_1(_self),
          sl.annotateFunction(function (_index) {
            /* Statements */
            return _join_2(
              _collect_2(
                _self,
                sl.annotateFunction(function (_row) {
                  /* Statements */
                  return _at_2(_row, _index);
                }, ["row"]),
              ),
              _hyphenMinus_2(_level, 1n),
            );
          }, ["index"]),
        );
      }, []),
    );
  }, ["self", "level"]),
], [
  ["keySortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0T24hKGtleS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortOnInPlace_2(_self, _key_1);
  }, ["self"]),
], [
  ["normalArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0FycmF5LmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmVycm9yKCdub3JtYWxBcnJheTogbm90IGFycmF5JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isArray_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "normalArray: not array");
      }, []),
    );
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKHByaW50U3RyaW5nLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _printString_1);
  }, ["self"]),
], [
  ["putInPlace"],
  ["self", "index", "anObject"],
  "eyA6c2VsZiA6aW5kZXggOmFuT2JqZWN0IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHplcm9JbmRleCA9IHNsLmFycmF5Q2hlY2tJbmRleChfc2VsZiwgX2luZGV4KTsKCQlpZih6ZXJvSW5kZXggIT0gLTEuMCkgewoJCQlfc2VsZlt6ZXJvSW5kZXhdID0gX2FuT2JqZWN0OwoJCQlyZXR1cm4gX2FuT2JqZWN0OwoJCX0KCQk+CgkJc2VsZi5lcnJvckludmFsaWRJbmRleCgncHV0ITogaW52YWxpZCBpbmRleCcsIFtpbmRleCwgYW5PYmplY3RdKQoJfQ==",
  sl.annotateFunction(function (_self, _index, _anObject) {
    /* Primitive */
    const zeroIndex = sl.arrayCheckIndex(_self, _index);
    if (zeroIndex != -1.0) {
      _self[zeroIndex] = _anObject;
      return _anObject;
    }
    /* Statements */
    return _errorInvalidIndex_3(_self, "put!: invalid index", [
      _index,
      _anObject,
    ]);
  }, ["self", "index", "anObject"]),
], [
  ["recordPositions"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucmVjb3JkVmFsdWVzQW5kUG9zaXRpb25zKGFGdW5jdGlvbi8yKS5zZWNvbmQKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _second_1(_recordValuesAndPositions_2(_self, _aFunction_2));
  }, ["self", "aFunction/2"]),
], [
  ["recordPositions"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWNvcmRQb3NpdGlvbnMoaXNHcmVhdGVyLzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _recordPositions_2(_self, _isGreater_2);
  }, ["self"]),
], [
  ["recordValues"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucmVjb3JkVmFsdWVzQW5kUG9zaXRpb25zKGFGdW5jdGlvbi8yKS5maXJzdAoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _first_1(_recordValuesAndPositions_2(_self, _aFunction_2));
  }, ["self", "aFunction/2"]),
], [
  ["recordValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWNvcmRWYWx1ZXMoaXNHcmVhdGVyLzIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _recordValues_2(_self, _isGreater_2);
  }, ["self"]),
], [
  ["recordValuesAndPositions"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBrID0gc2VsZi5zaXplOwoJCWxldCBtID0gc2VsZi5maXJzdDsKCQlsZXQgciA9IFttXTsKCQlsZXQgcCA9IFsxTF07CgkJMkwudG9EbyhrKSB7IDppIHwKCQkJbGV0IG4gPSBzZWxmW2ldOwoJCQlhRnVuY3Rpb24obiwgbSkuaWZUcnVlIHsKCQkJCW0gOj0gbjsKCQkJCXIuYWRkIShtKTsKCQkJCXAuYWRkIShpKQoJCQl9CgkJfTsKCQlbciwgcF0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _k = _size_1(_self);
    let _m = _first_1(_self);
    let _r = [_m];
    let _p = [1n];
    _toDo_3(
      2n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _n = _at_2(_self, _i);
        return _ifTrue_2(
          _aFunction_2(_n, _m),
          sl.annotateFunction(function () {
            /* Statements */
            _m = _n;
            _addInPlace_2(_r, _m);
            return _addInPlace_2(_p, _i);
          }, []),
        );
      }, ["i"]),
    );
    return [_r, _p];
  }, ["self", "aFunction/2"]),
], [
  ["reflectionMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA6PSBzZWxmIC8gc2VsZi5ub3JtOwoJCXNlbGYuc2l6ZS5jYXNlT2YoCgkJCVsKCQkJCTIgLT4gewoJCQkJCWxldCBbYSwgYl0gPSBzZWxmOwoJCQkJCVsKCQkJCQkJW2Euc3F1YXJlIC0gYi5zcXVhcmUsIDIgKiBhICogYl0sCgkJCQkJCVsyICogYSAqIGIsIGIuc3F1YXJlIC0gYS5zcXVhcmVdCgkJCQkJXQoJCQkJfSwKCQkJCTMgLT4gewoJCQkJCWxldCBbYSwgYiwgY10gPSBzZWxmOwoJCQkJCVsKCQkJCQkJWzEgLSAoMiAqIGEuc3F1YXJlKSwgLTIgKiBhICogYiwgLTIgKiBhICogY10sCgkJCQkJCVstMiAqIGEgKiBiLCAxIC0gKDIgKiBiLnNxdWFyZSksIC0yICogYiAqIGNdLAoJCQkJCQlbLTIgKiBhICogYywgLTIgKiBiICogYywgMSAtICgyICogYy5zcXVhcmUpXQoJCQkJCV0KCQkJCX0KCQkJXQoJCSkgewoJCQknTGlzdD4+cmVmbGVjdGlvbk1hdHJpeDogbm90IHR3byBvciB0aHJlZSBsaXN0Jy5lcnJvcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _self = _solidus_2(_self, _norm_1(_self));
    return _caseOf_3(
      _size_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar1 = _assertIsOfSize_2(_self, 2n);
            let _a = _at_2(__SplVar1, 1n);
            let _b = _at_2(__SplVar1, 2n);
            return [[
              _hyphenMinus_2(_square_1(_a), _square_1(_b)),
              _asterisk_2(_asterisk_2(2n, _a), _b),
            ], [
              _asterisk_2(_asterisk_2(2n, _a), _b),
              _hyphenMinus_2(_square_1(_b), _square_1(_a)),
            ]];
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar2 = _assertIsOfSize_2(_self, 3n);
            let _a = _at_2(__SplVar2, 1n);
            let _b = _at_2(__SplVar2, 2n);
            let _c = _at_2(__SplVar2, 3n);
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
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("List>>reflectionMatrix: not two or three list");
      }, []),
    );
  }, ["self"]),
], [
  ["rejectIndices"],
  ["self", "indices"],
  "eyA6c2VsZiA6aW5kaWNlcyB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCTEudG9EbyhzZWxmLnNpemUpIHsgOmkgfAoJCQlpbmRpY2VzLmluY2x1ZGVzKGkpLmlmRmFsc2UgewoJCQkJYW5zd2VyLmFkZCEoc2VsZltpXSkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _indices) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      1n,
      _size_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifFalse_2(
          _includes_2(_indices, _i),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _at_2(_self, _i));
          }, []),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self", "indices"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZi5zcGxpY2UoMCk7CgkJPgoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    _self.splice(0);
    /* Statements */
    return null;
  }, ["self"]),
], [
  ["removeAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWxldCBhbnN3ZXIgPSBzZWxmLmNvcHk7CgkJYW5zd2VyLnJlbW92ZUF0IShpbmRleCk7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    let _answer = _copy_1(_self);
    _removeAtInPlace_2(_answer, _index);
    return _answer;
  }, ["self", "index"]),
], [
  ["removeAtInPlace"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWxldCByZW1vdmVkID0gc2VsZltpbmRleF07CgkJc2VsZi51bmNoZWNrZWRSZW1vdmVBdChpbmRleCk7CgkJcmVtb3ZlZAoJfQ==",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    let _removed = _at_2(_self, _index);
    _uncheckedRemoveAt_2(_self, _index);
    return _removed;
  }, ["self", "index"]),
], [
  ["removeAtAllInPlace"],
  ["self", "indices"],
  "eyA6c2VsZiA6aW5kaWNlcyB8CgkJbGV0IHVuaXF1ZUluZGljZXMgPSBpbmRpY2VzLnVuaXF1ZSg9PSk7CgkJbGV0IGluZGV4Q291bnQgPSB1bmlxdWVJbmRpY2VzLnNpemU7CgkJbGV0IHJlbW92ZWQgPSBzZWxmLmF0QWxsKHVuaXF1ZUluZGljZXMpOwoJCTEudG9EbyhpbmRleENvdW50KSB7IDppIHwKCQkJbGV0IGluZGV4ID0gdW5pcXVlSW5kaWNlc1tpXSAtIChpIC0gMSk7CgkJCXNlbGYudW5jaGVja2VkUmVtb3ZlQXQoaW5kZXgpCgkJfTsKCQlyZW1vdmVkCgl9",
  sl.annotateFunction(function (_self, _indices) {
    /* Statements */
    let _uniqueIndices = _unique_2(_indices, _equalsSignEqualsSign_2);
    let _indexCount = _size_1(_uniqueIndices);
    let _removed = _atAll_2(_self, _uniqueIndices);
    _toDo_3(
      1n,
      _indexCount,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _index = _hyphenMinus_2(
          _at_2(_uniqueIndices, _i),
          _hyphenMinus_2(_i, 1n),
        );
        return _uncheckedRemoveAt_2(_self, _index);
      }, ["i"]),
    );
    return _removed;
  }, ["self", "indices"]),
], [
  ["removeFirstInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2hpZnQoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.shift();
  }, ["self"]),
], [
  ["removeFirstInPlace"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNwbGljZSgKCQkJMCwKCQkJc2wudG9GbG9hdChfY291bnQpCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _count) {
    /* Primitive */
    return _self.splice(
      0,
      sl.toFloat(_count),
    );
  }, ["self", "count"]),
], [
  ["removeLastInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucG9wKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.pop();
  }, ["self"]),
], [
  ["removeLastInPlace"],
  ["self", "count"],
  "eyA6c2VsZiA6Y291bnQgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgayA9IHNsLnRvRmxvYXQoX2NvdW50KTsKCQlyZXR1cm4gX3NlbGYuc3BsaWNlKAoJCQlfc2VsZi5sZW5ndGggLSBrLAoJCQlrCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _count) {
    /* Primitive */
    const k = sl.toFloat(_count);
    return _self.splice(
      _self.length - k,
      k,
    );
  }, ["self", "count"]),
], [
  ["reverseInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmV2ZXJzZSgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.reverse();
  }, ["self"]),
], [
  ["scalingMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaWFnb25hbE1hdHJpeAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _diagonalMatrix_1(_self);
  }, ["self"]),
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJaWYoX2FGdW5jdGlvbl8xIGluc3RhbmNlb2YgRnVuY3Rpb24pIHsKCQkJcmV0dXJuIF9zZWxmLmZpbHRlcigKCQkJCWZ1bmN0aW9uKGVsZW1lbnQsIF91bnVzZWRJbmRleCwgX3VudXNlZEFycmF5KSB7CgkJCQkJcmV0dXJuIF9hRnVuY3Rpb25fMShlbGVtZW50KTsKCQkJCX0KCQkJKTsKCQl9CgkJPgoJCXNlbGYuZXJyb3IoJ3NlbGVjdDogbm90IGEgZnVuY3Rpb24nKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    if (_aFunction_1 instanceof Function) {
      return _self.filter(
        function (element, _unusedIndex, _unusedArray) {
          return _aFunction_1(element);
        },
      );
    }
    /* Statements */
    return _error_2(_self, "select: not a function");
  }, ["self", "aFunction/1"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gQXJyYXkuZnJvbShfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self);
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLmxlbmd0aCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.length);
  }, ["self"]),
], [
  ["sort", "sortBy"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYudW5jaGVja2VkU29ydENvbXBhcmluZygKCQkJc29ydEZ1bmN0aW9uVG9UeXBlQ2hlY2tlZENvbXBhcmVGdW5jdGlvbihzb3J0RnVuY3Rpb24vMikKCQkpCgl9",
  sl.annotateFunction(function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _sortFunctionToTypeCheckedCompareFunction_1(_sortFunction_2),
    );
  }, ["self", "sortFunction/2"]),
], [
  ["sortInPlace", "sortByInPlace"],
  ["self", "sortFunction/2"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgfAoJCXNlbGYudW5jaGVja2VkU29ydENvbXBhcmluZyEoCgkJCXNvcnRGdW5jdGlvblRvVHlwZUNoZWNrZWRDb21wYXJlRnVuY3Rpb24oc29ydEZ1bmN0aW9uLzIpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _sortFunction_2) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _sortFunctionToTypeCheckedCompareFunction_1(_sortFunction_2),
    );
  }, ["self", "sortFunction/2"]),
], [
  ["sortInPlace", "sortByOnInPlace"],
  ["self", "sortFunction/2", "keyFunction/1"],
  "eyA6c2VsZiA6c29ydEZ1bmN0aW9uLzIgOmtleUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNvcnQoCgkJCShwLCBxKSA9PiBfc29ydEZ1bmN0aW9uXzIoCgkJCQlfa2V5RnVuY3Rpb25fMShwKSwKCQkJCV9rZXlGdW5jdGlvbl8xKHEpCgkJCSkgPyAtMS4wIDogMS4wCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _sortFunction_2, _keyFunction_1) {
    sl.splArityCheck(
      _sortFunction_2,
      2,
      "Function definition: _self, _sortFunction_2, _keyFunction_1",
    );
    sl.splArityCheck(
      _keyFunction_1,
      1,
      "Function definition: _self, _sortFunction_2, _keyFunction_1",
    ); /* Primitive */
    return _self.sort(
      (p, q) =>
        _sortFunction_2(
            _keyFunction_1(p),
            _keyFunction_1(q),
          )
          ? -1.0
          : 1.0,
    );
  }, ["self", "sortFunction/2", "keyFunction/1"]),
], [
  ["sortComparing"],
  ["self", "compareFunction/2"],
  "eyA6c2VsZiA6Y29tcGFyZUZ1bmN0aW9uLzIgfAoJCXNlbGYudW5jaGVja2VkU29ydENvbXBhcmluZygKCQkJdHlwZUNoZWNrZWRDb21wYXJlRnVuY3Rpb24oY29tcGFyZUZ1bmN0aW9uLzIpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _compareFunction_2) {
    sl.splArityCheck(
      _compareFunction_2,
      2,
      "Function definition: _self, _compareFunction_2",
    ); /* Statements */
    return _uncheckedSortComparing_2(
      _self,
      _typeCheckedCompareFunction_1(_compareFunction_2),
    );
  }, ["self", "compareFunction/2"]),
], [
  ["sortComparingInPlace"],
  ["self", "compareFunction/2"],
  "eyA6c2VsZiA6Y29tcGFyZUZ1bmN0aW9uLzIgfAoJCXNlbGYudW5jaGVja2VkU29ydENvbXBhcmluZyEoCgkJCXR5cGVDaGVja2VkQ29tcGFyZUZ1bmN0aW9uKGNvbXBhcmVGdW5jdGlvbi8yKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _compareFunction_2) {
    sl.splArityCheck(
      _compareFunction_2,
      2,
      "Function definition: _self, _compareFunction_2",
    ); /* Statements */
    return _uncheckedSortComparingInPlace_2(
      _self,
      _typeCheckedCompareFunction_1(_compareFunction_2),
    );
  }, ["self", "compareFunction/2"]),
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQluaWxMaXN0LzEKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _nilList_1;
  }, ["unused"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKHN0b3JlU3RyaW5nLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _storeStringUsing_2(_self, _storeString_1);
  }, ["self"]),
], [
  ["storeStringUsing"],
  ["self", "toString/1"],
  "eyA6c2VsZiA6dG9TdHJpbmcvMSB8CgkJJ1slXScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLmNvbGxlY3QodG9TdHJpbmcvMSkuY29tbWFTZXBhcmF0ZWQKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _toString_1) {
    sl.splArityCheck(
      _toString_1,
      1,
      "Function definition: _self, _toString_1",
    ); /* Statements */
    return _format_2("[%]", [
      _commaSeparated_1(_collect_2(_self, _toString_1)),
    ]);
  }, ["self", "toString/1"]),
], [
  ["uncheckedAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmW3NsLnRvRmxvYXQoX2luZGV4KSAtIDEuMF07CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self[sl.toFloat(_index) - 1.0];
  }, ["self", "index"]),
], [
  ["uncheckedAtIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCTxwcmltaXRpdmU6CgkJbGV0IGFuc3dlciA9IF9zZWxmW3NsLnRvRmxvYXQoaW5kZXgpIC0gMS4wXTsKCQlpZiAoYW5zd2VyICE9PSB1bmRlZmluZWQpIHsKCQkJcmV0dXJuIGFuc3dlcjsKCQl9CgkJPgoJCWlmQWJzZW50KCkKCX0=",
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    ); /* Primitive */
    let answer = _self[sl.toFloat(index) - 1.0];
    if (answer !== undefined) {
      return answer;
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "index", "ifAbsent/0"]),
], [
  ["uncheckedAtIfPresentIfAbsent"],
  ["self", "index", "ifPresent/1", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmUHJlc2VudC8xIDppZkFic2VudC8wIHwKCQk8cHJpbWl0aXZlOgoJCWxldCBhbnN3ZXIgPSBfc2VsZltzbC50b0Zsb2F0KF9pbmRleCkgLSAxLjBdOwoJCWlmIChhbnN3ZXIgIT09IHVuZGVmaW5lZCkgewoJCQlyZXR1cm4gX2lmUHJlc2VudF8xKGFuc3dlcik7CgkJfQoJCT4KCQlpZkFic2VudCgpCgl9",
  sl.annotateFunction(function (_self, _index, _ifPresent_1, _ifAbsent_0) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _index, _ifPresent_1, _ifAbsent_0",
    );
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifPresent_1, _ifAbsent_0",
    ); /* Primitive */
    let answer = _self[sl.toFloat(_index) - 1.0];
    if (answer !== undefined) {
      return _ifPresent_1(answer);
    }
    /* Statements */
    return _ifAbsent_0();
  }, ["self", "index", "ifPresent/1", "ifAbsent/0"]),
], [
  ["uncheckedDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuZm9yRWFjaCgKCQkJZnVuY3Rpb24oaXRlbSwgX3VudXNlZEluZGV4LCBfdW51c2VkQXJyYXkpIHsKCQkJCXJldHVybiBfYUZ1bmN0aW9uXzEoaXRlbSkKCQkJfQoJCSk7CgkJPgoJCW5pbAoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    _self.forEach(
      function (item, _unusedIndex, _unusedArray) {
        return _aFunction_1(item);
      },
    );
    /* Statements */
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["uncheckedInsertAtInPlace"],
  ["self", "anObject", "index"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmluZGV4IHwKCQk8cHJpbWl0aXZlOgoJCV9zZWxmLnNwbGljZShzbC50b0Zsb2F0KF9pbmRleCkgLSAxLCAwLCBfYW5PYmplY3QpOwoJCT4KCQlhbk9iamVjdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject, _index) {
    /* Primitive */
    _self.splice(sl.toFloat(_index) - 1, 0, _anObject);
    /* Statements */
    return _anObject;
  }, ["self", "anObject", "index"]),
], [
  ["uncheckedPutInPlace"],
  ["self", "index", "value"],
  "eyA6c2VsZiA6aW5kZXggOnZhbHVlIHwKCQk8cHJpbWl0aXZlOgoJCV9zZWxmW3NsLnRvRmxvYXQoX2luZGV4KSAtIDEuMF0gPSBfdmFsdWU7CgkJPgoJCXZhbHVlCgl9",
  sl.annotateFunction(function (_self, _index, _value) {
    /* Primitive */
    _self[sl.toFloat(_index) - 1.0] = _value;
    /* Statements */
    return _value;
  }, ["self", "index", "value"]),
], [
  ["uncheckedRemoveAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNwbGljZShzbC50b0Zsb2F0KF9pbmRleCkgLSAxLjAsIDEuMClbMC4wXTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    return _self.splice(sl.toFloat(_index) - 1.0, 1.0)[0.0];
  }, ["self", "index"]),
], [
  ["uncheckedSortComparing"],
  ["self", "compareFunction/2"],
  "eyA6c2VsZiA6Y29tcGFyZUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnRvU29ydGVkKAoJCQkocCwgcSkgPT4gTnVtYmVyKF9jb21wYXJlRnVuY3Rpb25fMihwLCBxKSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _compareFunction_2) {
    sl.splArityCheck(
      _compareFunction_2,
      2,
      "Function definition: _self, _compareFunction_2",
    ); /* Primitive */
    return _self.toSorted(
      (p, q) => Number(_compareFunction_2(p, q)),
    );
  }, ["self", "compareFunction/2"]),
], [
  ["uncheckedSortComparingInPlace"],
  ["self", "compareFunction/2"],
  "eyA6c2VsZiA6Y29tcGFyZUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNvcnQoCgkJCShwLCBxKSA9PiBOdW1iZXIoX2NvbXBhcmVGdW5jdGlvbl8yKHAsIHEpKQoJCSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _compareFunction_2) {
    sl.splArityCheck(
      _compareFunction_2,
      2,
      "Function definition: _self, _compareFunction_2",
    ); /* Primitive */
    return _self.sort(
      (p, q) => Number(_compareFunction_2(p, q)),
    );
  }, ["self", "compareFunction/2"]),
], [
  ["unenclose"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA9IDEpLmlmIHsKCQkJc2VsZi5hdCgxKQoJCX0gewoJCQlzZWxmLmVycm9yKCd1bmVuY2xvc2U6IG5vdCBvbmUgZWxlbWVudCBsaXN0JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "unenclose: not one element list");
      }, []),
    );
  }, ["self"]),
], [
  ["valueSortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zb3J0T24hKHZhbHVlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortOnInPlace_2(_self, _value_1);
  }, ["self"]),
], [
  ["windowedReduce"],
  ["self", "windowSize", "aFunction/2"],
  "eyA6c2VsZiA6d2luZG93U2l6ZSA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucGFydGl0aW9uKHdpbmRvd1NpemUuYWJzLCAxKS5jb2xsZWN0IHsgOmVhY2ggfAoJCQl3aW5kb3dTaXplLmlzTmVnYXRpdmUuaWZUcnVlIHsKCQkJCWVhY2gucmV2ZXJzZSEKCQkJfTsKCQkJZWFjaC5mb2xkUmlnaHQoYUZ1bmN0aW9uLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _windowSize, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _windowSize, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _partition_3(_self, _abs_1(_windowSize), 1n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        _ifTrue_2(
          _isNegative_1(_windowSize),
          sl.annotateFunction(function () {
            /* Statements */
            return _reverseInPlace_1(_each);
          }, []),
        );
        return _foldRight_2(_each, _aFunction_2);
      }, ["each"]),
    );
  }, ["self", "windowSize", "aFunction/2"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "List", [[
  ["List", "constantList"],
  ["size", "anObject"],
  "eyA6c2l6ZSA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIEFycmF5KAoJCQlzbC50b0Zsb2F0KF9zaXplKQoJCSkuZmlsbCgKCQkJX2FuT2JqZWN0CgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_size, _anObject) {
    /* Primitive */
    return Array(
      sl.toFloat(_size),
    ).fill(
      _anObject,
    );
  }, ["size", "anObject"]),
], [
  ["alternatingHarmonicSeries"],
  ["n"],
  "eyA6biB8CgkJMS50byhuKS5jb2xsZWN0IHsgOm4gfAoJCQlGcmFjdGlvbigtMSBeIChuICsgMSksIG4pCgkJfQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(
      _to_2(1n, _n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _Fraction_2(_circumflexAccent_2(-1n, _plusSign_2(_n, 1n)), _n);
      }, ["n"]),
    );
  }, ["n"]),
], [
  ["arithmeticProgression"],
  ["self", "start", "step"],
  "eyA6c2VsZiA6c3RhcnQgOnN0ZXAgfAoJCTEudG9Db2xsZWN0KHNlbGYpIHsgOmVhY2ggfAoJCQkoc3RlcCAqIChlYWNoIC0gMSkpICsgc3RhcnQKCQl9Cgl9",
  sl.annotateFunction(function (_self, _start, _step) {
    /* Statements */
    return _toCollect_3(
      1n,
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _plusSign_2(
          _asterisk_2(_step, _hyphenMinus_2(_each, 1n)),
          _start,
        );
      }, ["each"]),
    );
  }, ["self", "start", "step"]),
], [
  ["arithmeticoGeometricSequence"],
  ["n", "a", "d", "b", "r"],
  "eyA6biA6YSA6ZCA6YiA6ciB8CgkJbGV0IGkgPSBhcml0aG1ldGljUHJvZ3Jlc3Npb24obiwgYSwgZCk7CgkJbGV0IGogPSBnZW9tZXRyaWNQcm9ncmVzc2lvbihuLCBiLCByKTsKCQlpICogagoJfQ==",
  sl.annotateFunction(function (_n, _a, _d, _b, _r) {
    /* Statements */
    let _i = _arithmeticProgression_3(_n, _a, _d);
    let _j = _geometricProgression_3(_n, _b, _r);
    return _asterisk_2(_i, _j);
  }, ["n", "a", "d", "b", "r"]),
], [
  ["geometricProgression"],
  ["self", "start", "grow"],
  "eyA6c2VsZiA6c3RhcnQgOmdyb3cgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgbmV4dCA9IHN0YXJ0OwoJCXNlbGYudGltZXNSZXBlYXQgewoJCQlhbnN3ZXIuYWRkIShuZXh0KTsKCQkJbmV4dCA6PSBuZXh0ICogZ3JvdwoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _start, _grow) {
    /* Statements */
    let _answer = [];
    let _next = _start;
    _timesRepeat_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _next);
        return _next = _asterisk_2(_next, _grow);
      }, []),
    );
    return _answer;
  }, ["self", "start", "grow"]),
], [
  ["harmonicProgression"],
  ["self", "start", "step"],
  "eyA6c2VsZiA6c3RhcnQgOnN0ZXAgfAoJCTEgLyBzZWxmLmFyaXRobWV0aWNQcm9ncmVzc2lvbihzdGFydCwgc3RlcCkKCX0=",
  sl.annotateFunction(function (_self, _start, _step) {
    /* Statements */
    return _solidus_2(1n, _arithmeticProgression_3(_self, _start, _step));
  }, ["self", "start", "step"]),
], [
  ["harmonicSeries"],
  ["self"],
  "eyA6c2VsZiB8CgkJRnJhY3Rpb24oMSwgMS50byhzZWxmKSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Fraction_2(1n, _to_2(1n, _self));
  }, ["self"]),
], [
  ["nilList"],
  ["size"],
  "eyA6c2l6ZSB8CgkJTGlzdChzaXplLCBuaWwpCgl9",
  sl.annotateFunction(function (_size) {
    /* Statements */
    return _List_2(_size, null);
  }, ["size"]),
]]);
_declareMethodList_3(["@Number"], "List", [[
  ["linSpace"],
  ["x1", "x2", "n"],
  "eyA6eDEgOngyIDpuIHwKCQlsZXQgbSA9IG4gLSAxTDsKCQlsZXQgc3RlcCA9ICh4MiAtIHgxKSAvIG07CgkJeyA6eCB8CgkJCXggKyBzdGVwCgkJfS5uZXN0TGlzdCh4MSwgbSkKCX0=",
  sl.annotateFunction(function (_x1, _x2, _n) {
    /* Statements */
    let _m = _hyphenMinus_2(_n, 1n);
    let _step = _solidus_2(_hyphenMinus_2(_x2, _x1), _m);
    return _nestList_3(
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _plusSign_2(_x, _step);
      }, ["x"]),
      _x1,
      _m,
    );
  }, ["x1", "x2", "n"]),
], [
  ["logSpace"],
  ["a", "b", "n"],
  "eyA6YSA6YiA6biB8CgkJMTAuMCBeIGEubGluU3BhY2UoYiwgbikKCX0=",
  sl.annotateFunction(function (_a, _b, _n) {
    /* Statements */
    return _circumflexAccent_2(10.0, _linSpace_3(_a, _b, _n));
  }, ["a", "b", "n"]),
]]);
_declareMethodList_3(["Void"], "List", [[
  ["List", "emptyList"],
  [],
  "ewoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNsLmxpc3QoW10pOwoJCT4KCX0=",
  sl.annotateFunction(function () {
    /* Primitive */
    return sl.list([]);
  }, []),
]]);
_declareMethodList_3(["@Collection"], "List", [[
  ["List", "collectionToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZi5zaXplLCBuaWwpOwoJCWxldCBpbmRleCA9IDE7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJYW5zd2VyW2luZGV4XSA6PSBlYWNoOwoJCQlpbmRleCA6PSBpbmRleCArIDEKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_size_1(_self), null);
    let _index = 1n;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _putInPlace_3(_answer, _index, _each);
        return _index = _plusSign_2(_index, 1n);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
]]);
_declareMethodList_3(["@Sequence"], "List", [[
  ["List", "sequenceToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZi5zaXplLCBuaWwpOwoJCXNlbGYuaW5kaWNlc0RvIHsgOmluZGV4IHwKCQkJYW5zd2VyW2luZGV4XSA6PSBzZWxmW2luZGV4XQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_size_1(_self), null);
    _indicesDo_2(
      _self,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _putInPlace_3(_answer, _index, _at_2(_self, _index));
      }, ["index"]),
    );
    return _answer;
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "List", [[
  ["enclose"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGZdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_self];
  }, ["self"]),
], [
  ["nest"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xpc3QuaWYgewoJCQlzZWxmCgkJfSB7CgkJCVtzZWxmXQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isList_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_self];
      }, []),
    );
  }, ["self"]),
]]);
