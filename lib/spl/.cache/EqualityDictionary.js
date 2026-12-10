_declareType_6(
  "Dictionary",
  false,
  "EqualityDictionary",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Add",
    "@Remove",
    "@Dictionary",
  ],
  ["keys", "values", "comparator"],
  "List",
);
_declareMethodList_3(["Dictionary"], "EqualityDictionary", [[
  ["atIfAbsent"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQlsZXQgaW5kZXggPSBzZWxmLmtleXMuaW5kZXhPZkJ5KGtleSwgc2VsZi5jb21wYXJhdG9yKTsKCQkoaW5kZXggPSAwKS5pZiB7CgkJCWlmQWJzZW50KCkKCQl9IHsKCQkJc2VsZi52YWx1ZXNbaW5kZXhdCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    ); /* Statements */
    let _index = _indexOfBy_3(_keys_1(_self), _key, _comparator_1(_self));
    return _if_3(
      _equalsSign_2(_index, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifAbsent_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_values_1(_self), _index);
      }, []),
    );
  }, ["self", "key", "ifAbsent/0"]),
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBrZXlzID0gc2VsZi5rZXlzOwoJCWxldCB2YWx1ZXMgPSBzZWxmLnZhbHVlczsKCQlsZXQgc2l6ZSA9IGtleXMuc2l6ZTsKCQkxLnRvRG8oc2l6ZSkgeyA6aW5kZXggfAoJCQlhRnVuY3Rpb24oa2V5c1tpbmRleF0sIHZhbHVlc1tpbmRleF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _keys = _keys_1(_self);
    let _values = _values_1(_self);
    let _size = _size_1(_keys);
    return _toDo_3(
      1n,
      _size,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _aFunction_2(_at_2(_keys, _index), _at_2(_values, _index));
      }, ["index"]),
    );
  }, ["self", "aFunction/2"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlzIDo9IHNlbGYua2V5cy5jb3B5OwoJCXNlbGYudmFsdWVzIDo9IHNlbGYudmFsdWVzLmNvcHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _keysMutateInPlace_2(_self, _copy_1(_keys_1(_self)));
    return _valuesMutateInPlace_2(_self, _copy_1(_values_1(_self)));
  }, ["self"]),
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJbGV0IGluZGV4ID0gc2VsZi5rZXlzLmluZGV4T2ZCeShrZXksIHNlbGYuY29tcGFyYXRvcik7CgkJKGluZGV4ID0gMCkuaWYgewoJCQlzZWxmLmtleXMuYWRkIShrZXkpOwoJCQlzZWxmLnZhbHVlcy5hZGQhKHZhbHVlKQoJCX0gewoJCQlzZWxmLnZhbHVlc1tpbmRleF0gOj0gdmFsdWUKCQl9OwoJCXZhbHVlCgl9",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Statements */
    let _index = _indexOfBy_3(_keys_1(_self), _key, _comparator_1(_self));
    _if_3(
      _equalsSign_2(_index, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_keys_1(_self), _key);
        return _addInPlace_2(_values_1(_self), _value);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(_values_1(_self), _index, _value);
      }, []),
    );
    return _value;
  }, ["self", "key", "value"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlzLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_keys_1(_self));
  }, ["self"]),
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlEaWN0aW9uYXJ5LzAuZW1wdHlTcGVjaWVzCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _emptySpecies_1(_Dictionary_0);
  }, ["unused"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0RpY3Rpb25hcnkoJSknLmZvcm1hdChbc2VsZi5hc3NvY2lhdGlvbnNdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("Dictionary(%)", [_associations_1(_self)]);
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "EqualityDictionary", [[
  ["Dictionary", "emptyDictionary"],
  [],
  "ewoJCXVuY2hlY2tlZERpY3Rpb25hcnkoW10sIFtdLCA9KQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _uncheckedDictionary_3([], [], _equalsSign_2);
  }, []),
]]);
_declareMethodList_3(["List"], "EqualityDictionary", [[
  ["Dictionary", "listToDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJRGljdGlvbmFyeSgpCgkJfSB7CgkJCXNlbGYuaXNBc3NvY2lhdGlvbkxpc3QuaWYgewoJCQkJc2VsZi5hc3NvY2F0aW9uTGlzdFRvRGljaW9uYXJ5CgkJCX0gewoJCQkJbGV0IFtfLCBtXSA9IHNlbGYuZGltZW5zaW9ucygyKTsKCQkJCShtID0gMikuaWYgewoJCQkJCXNlbGYudHdvQ29sdW1uTWF0cml4VG9EaWN0aW9uYXJ5CgkJCQl9IHsKCQkJCQlzZWxmLmVycm9yKCdsaXN0VG9EaWN0aW9uYXJ5JykKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _Dictionary_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isAssociationList_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _assocationListToDicionary_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar1 = _assertIsOfSize_2(_dimensions_2(_self, 2n), 2n);
            let __SplUnused3 = _at_2(__SplVar1, 1n);
            let _m = _at_2(__SplVar1, 2n);
            return _if_3(
              _equalsSign_2(_m, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                return _twoColumnMatrixToDictionary_1(_self);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_self, "listToDictionary");
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["assocationListToDicionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KAoJCQlrZXlBbmRWYWx1ZS8xCgkJKS50d29Db2x1bW5NYXRyaXhUb0RpY3Rpb25hcnkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _twoColumnMatrixToDictionary_1(_collect_2(_self, _keyAndValue_1));
  }, ["self"]),
], [
  ["twoColumnMatrixToDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtrZXlzLCB2YWx1ZXNdID0gc2VsZi50cmFuc3Bvc2U7CgkJa2V5cy5pc0R1cGxpY2F0ZUZyZWUoPSkuaWZGYWxzZSB7CgkJCXNlbGYuZXJyb3IoJ3R3b0NvbHVtbk1hdHJpeFRvRGljdGlvbmFyeTogZHVwbGljYXRlIGtleXMnKQoJCX07CgkJbGV0IGFuc3dlciA9IERpY3Rpb25hcnkoKTsKCQlhbnN3ZXIua2V5cyA6PSBrZXlzOwoJCWFuc3dlci52YWx1ZXMgOj0gdmFsdWVzOwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_transpose_1(_self), 2n);
    let _keys = _at_2(__SplVar2, 1n);
    let _values = _at_2(__SplVar2, 2n);
    _ifFalse_2(
      _isDuplicateFree_2(_keys, _equalsSign_2),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "twoColumnMatrixToDictionary: duplicate keys");
      }, []),
    );
    let _answer = _Dictionary_0();
    _keysMutateInPlace_2(_answer, _keys);
    _valuesMutateInPlace_2(_answer, _values);
    return _answer;
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "EqualityDictionary", [[
  ["comparatorToDictionary"],
  ["comparator/2"],
  "eyA6Y29tcGFyYXRvci8yIHwKCQlbCgkJCXsgY29tcGFyYXRvci8yID09ID0gfSAtPiB7IERpY3Rpb25hcnkoKSB9LAoJCQl7IGNvbXBhcmF0b3IvMiA9PSA9PSB9IC0+IHsgTWFwKCkgfSwKCQkJeyB0cnVlIH0gLT4gewoJCQkJY29tcGFyYXRvci8yLmVycm9yKCdjb21wYXJhdG9yVG9EaWN0aW9uYXJ5JykKCQkJfQoJCV0ud2hpY2gKCX0=",
  sl.annotateFunction(function (_comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _comparator_2",
    ); /* Statements */
    return _which_1([
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(_comparator_2, _equalsSign_2);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _Dictionary_0();
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSignEqualsSign_2(
            _comparator_2,
            _equalsSignEqualsSign_2,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _Map_0();
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        sl.annotateFunction(function () {
          /* Statements */
          return true;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_comparator_2, "comparatorToDictionary");
        }, []),
      ),
    ]);
  }, ["comparator/2"]),
]]);
