/*  Requires: List  */

_declareType_6(
  "Association",
  false,
  "Association",
  ["@Object", "@Store", "@Copy", "@Equal", "@Compare"],
  ["key", "value"],
  "@Object",
);
_declareMethodList_3(["Association"], "Association", [[
  ["compare"],
  ["self", "anAssociation"],
  "eyA6c2VsZiA6YW5Bc3NvY2lhdGlvbiB8CgkJY29tcGFyZU9uKHNlbGYsIGFuQXNzb2NpYXRpb24sIGtleS8xKQoJfQ==",
  function (_self, _anAssociation) {
    return _compareOn_3(_self, _anAssociation, _key_1);
  },
], [
  ["depth"],
  ["self"],
  "eyA6c2VsZiB8CgkJMSArIHNlbGYudmFsdWUuZGVwdGgKCX0=",
  function (_self) {
    return _plusSign_2(1n, _depth_1(_value_1(_self)));
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc0Fzc29jaWF0aW9uICYgewoJCQlzZWxmLmtleSA9IGFuT2JqZWN0LmtleSAmIHsKCQkJCWFGdW5jdGlvbihzZWxmLnZhbHVlLCBhbk9iamVjdC52YWx1ZSkKCQkJfQoJCX0KCX0=",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(_isAssociation_1(_anObject), function () {
      return _ampersand_2(
        _equalsSign_2(_key_1(_self), _key_1(_anObject)),
        function () {
          return _aFunction_2(_value_1(_self), _value_1(_anObject));
        },
      );
    });
  },
], [
  ["keyAndValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYua2V5LCBzZWxmLnZhbHVlXQoJfQ==",
  function (_self) {
    return [_key_1(_self), _value_1(_self)];
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJyUgLT4gJScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLmtleS5wcmludFN0cmluZywKCQkJCXNlbGYudmFsdWUucHJpbnRTdHJpbmcKCQkJXQoJCSkKCX0=",
  function (_self) {
    return _format_2("% -> %", [
      _printString_1(_key_1(_self)),
      _printString_1(_value_1(_self)),
    ]);
  },
]]);
_declareMethodList_3(["@Object"], "Association", [[
  ["Association", "hyphenMinusGreaterThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXVuY2hlY2tlZEFzc29jaWF0aW9uKHNlbGYsIGFuT2JqZWN0KQoJfQ==",
  function (_self, _anObject) {
    return _uncheckedAssociation_2(_self, _anObject);
  },
], [
  ["reverseAssociation", "lessThanSignHyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCUFzc29jaWF0aW9uKGFuT2JqZWN0LCBzZWxmKQoJfQ==",
  function (_self, _anObject) {
    return _Association_2(_anObject, _self);
  },
]]);
_declareMethodList_3(["List"], "Association", [[
  ["Association", "hyphenMinusGreaterThanSign"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBba2V5LCB2YWx1ZV0gPSBlYWNoOwoJCQlBc3NvY2lhdGlvbihrZXksIHZhbHVlKQoJCX0KCX0=",
  function (_self) {
    return _atVectorOrElementwise_2(_self, function (_each) {
      let __SplVar1 = _assertIsOfSize_2(_each, 2n);
      let _key = _at_2(__SplVar1, 1n);
      let _value = _at_2(__SplVar1, 2n);
      return _Association_2(_key, _value);
    });
  },
]]);
_declareMethodList_3(["@Collection"], "Association", [[
  ["keyAndValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGtleUFuZFZhbHVlLzEpCgl9",
  function (_self) {
    return _collect_2(_self, _keyAndValue_1);
  },
]]);
