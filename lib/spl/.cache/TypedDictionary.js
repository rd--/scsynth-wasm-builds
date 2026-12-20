_declareType_6(
  "TypedDictionary",
  false,
  "TypedDictionary",
  [
    "@Object",
    "@Store",
    "@Equal",
    "@Do",
    "@At",
    "@Indices",
    "@Put",
    "@Collection",
    "@Dictionary",
  ],
  ["keyType", "untypedDictionary"],
  "String",
);
_declareMethodList_3(["TypedDictionary"], "TypedDictionary", [[
  ["atIfAbsent"],
  ["self", "key", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDphRnVuY3Rpb24vMCB8CgkJc2VsZi51bnR5cGVkRGljdGlvbmFyeS5hdElmQWJzZW50KAoJCQlzZWxmLnR5cGVDaGVja0tleShrZXkpLAoJCQlhRnVuY3Rpb24vMAoJCSkKCX0=",
  function (_self, _key, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _aFunction_0",
    );

    return _atIfAbsent_3(
      _untypedDictionary_1(_self),
      _typeCheckKey_2(_self, _key),
      _aFunction_0,
    );
  },
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudW50eXBlZERpY3Rpb25hcnkuY29sbGVjdChhRnVuY3Rpb24vMSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _collect_2(_untypedDictionary_1(_self), _aFunction_1);
  },
], [
  ["comparator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bnR5cGVkRGljdGlvbmFyeS5jb21wYXJhdG9yCgl9",
  function (_self) {
    return _comparator_1(_untypedDictionary_1(_self));
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudW50eXBlZERpY3Rpb25hcnkuZG8oYUZ1bmN0aW9uLzEpCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_untypedDictionary_1(_self), _aFunction_1);
  },
], [
  ["indices", "keys"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bnR5cGVkRGljdGlvbmFyeS5pbmRpY2VzCgl9",
  function (_self) {
    return _indices_1(_untypedDictionary_1(_self));
  },
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYudW50eXBlZERpY3Rpb25hcnkua2V5c0FuZFZhbHVlc0RvKGFGdW5jdGlvbi8yKQoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _keysAndValuesDo_2(_untypedDictionary_1(_self), _aFunction_2);
  },
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJc2VsZi51bnR5cGVkRGljdGlvbmFyeS5wdXQhKAoJCQlzZWxmLnR5cGVDaGVja0tleShrZXkpLAoJCQl2YWx1ZQoJCSkKCX0=",
  function (_self, _key, _value) {
    return _putInPlace_3(
      _untypedDictionary_1(_self),
      _typeCheckKey_2(_self, _key),
      _value,
    );
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bnR5cGVkRGljdGlvbmFyeS5zaXplCgl9",
  function (_self) {
    return _size_1(_untypedDictionary_1(_self));
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1R5cGVkRGljdGlvbmFyeSglLCAlKScuZm9ybWF0KAoJCQlbCgkJCQlzZWxmLnVudHlwZWREaWN0aW9uYXJ5LmFzc29jaWF0aW9ucywKCQkJCXNlbGYua2V5VHlwZS5zdG9yZVN0cmluZwoJCQldCgkJKQoJfQ==",
  function (_self) {
    return _format_2("TypedDictionary(%, %)", [
      _associations_1(_untypedDictionary_1(_self)),
      _storeString_1(_keyType_1(_self)),
    ]);
  },
], [
  ["typeCheckKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQkoa2V5LnR5cGVOYW1lID0gc2VsZi5rZXlUeXBlKS5pZiB7CgkJCWtleQoJCX0gewoJCQlzZWxmLmVycm9yKCdpbnZhbGlkIGtleScsIGtleSkKCQl9Cgl9",
  function (_self, _key) {
    return _if_3(
      _equalsSign_2(_typeName_1(_key), _keyType_1(_self)),
      function () {
        return _key;
      },
      function () {
        return _error_3(_self, "invalid key", _key);
      },
    );
  },
], [
  ["values"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bnR5cGVkRGljdGlvbmFyeS52YWx1ZXMKCX0=",
  function (_self) {
    return _values_1(_untypedDictionary_1(_self));
  },
]]);
_declareMethodList_3(["List"], "TypedDictionary", [[
  ["TypedDictionary"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCWxldCBkaWN0aW9uYXJ5ID0gWwoJCQl7IHR5cGVOYW1lID0gJ1N0cmluZycgfSAtPiB7IFJlY29yZCgpIH0sCgkJCXsgdHlwZU5hbWUuaXNJbW1lZGlhdGVUeXBlTmFtZSB9IC0+IHsgTWFwKCkgfSwKCQkJeyB0cnVlIH0gLT4geyBEaWN0aW9uYXJ5KCkgfQoJCV0ud2hpY2g7CgkJbGV0IGFuc3dlciA9IHVuY2hlY2tlZFR5cGVkRGljdGlvbmFyeSh0eXBlTmFtZSwgZGljdGlvbmFyeSk7CgkJYW5zd2VyLmFkZEFsbCEoc2VsZik7CgkJYW5zd2VyCgl9",
  function (_self, _typeName) {
    let _dictionary = _which_1([
      _hyphenMinusGreaterThanSign_2(function () {
        return _equalsSign_2(_typeName, "String");
      }, function () {
        return _Record_0();
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return _isImmediateTypeName_1(_typeName);
      }, function () {
        return _Map_0();
      }),
      _hyphenMinusGreaterThanSign_2(function () {
        return true;
      }, function () {
        return _Dictionary_0();
      }),
    ]);
    let _answer = _uncheckedTypedDictionary_2(_typeName, _dictionary);
    _addAllInPlace_2(_answer, _self);
    return _answer;
  },
], [
  ["TypedDictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJVHlwZWREaWN0aW9uYXJ5KHNlbGYsIHNlbGYua2V5VHlwZSkKCX0=",
  function (_self) {
    return _TypedDictionary_2(_self, _keyType_1(_self));
  },
]]);
