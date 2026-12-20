_declareType_6(
  "IntegerMap",
  false,
  "IntegerMap",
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
  ["map"],
  "Map",
);
_declareMethodList_3(["IntegerMap"], "IntegerMap", [[
  ["atIfAbsent"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IEludGVnZXIgOmlmQWJzZW50LzAgfAoJCXNlbGYubWFwLmF0SWZBYnNlbnQoa2V5LCBpZkFic2VudC8wKQoJfQ==",
  function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    );

    _key = _Integer_1(_key);
    return _atIfAbsent_3(_map_1(_self), _key, _ifAbsent_0);
  },
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IEludGVnZXIgfAoJCXNlbGYubWFwLmluY2x1ZGVzS2V5KGtleSkKCX0=",
  function (_self, _key) {
    _key = _Integer_1(_key);
    return _includesKey_2(_map_1(_self), _key);
  },
], [
  ["keys", "indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXAuaW50ZWdlcktleXMKCX0=",
  function (_self) {
    return _integerKeys_1(_map_1(_self));
  },
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYubWFwLmludGVnZXJLZXlzQW5kVmFsdWVzRG8oYUZ1bmN0aW9uLzIpCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _integerKeysAndValuesDo_2(_map_1(_self), _aFunction_2);
  },
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IEludGVnZXIgOnZhbHVlIHwKCQlzZWxmLm1hcC5wdXQhKGtleSwgdmFsdWUpCgl9",
  function (_self, _key, _value) {
    _key = _Integer_1(_key);
    return _putInPlace_3(_map_1(_self), _key, _value);
  },
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IEludGVnZXIgOmFGdW5jdGlvbi8wIHwKCQlzZWxmLm1hcC5yZW1vdmVLZXlJZkFic2VudCEoa2V5LCBhRnVuY3Rpb24vMCkKCX0=",
  function (_self, _key, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _aFunction_0",
    );

    _key = _Integer_1(_key);
    return _removeKeyIfAbsentInPlace_3(_map_1(_self), _key, _aFunction_0);
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXAuc2l6ZQoJfQ==",
  function (_self) {
    return _size_1(_map_1(_self));
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlJbnRlZ2VyTWFwLzAuZW1wdHlTcGVjaWVzCgl9",
  function (_unused) {
    return _emptySpecies_1(_IntegerMap_0);
  },
]]);
_declareMethodList_3(["Map"], "IntegerMap", [[
  ["IntegerMap", "mapToIntegerMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlzLmFsbFNhdGlzZnkoaXNJbnRlZ2VyLzEpLmlmIHsKCQkJdW5jaGVja2VkSW50ZWdlck1hcChzZWxmKQoJCX0gewoJCQlzZWxmLmVycm9yKCdtYXBUb0ludGVnZXJNYXA6IG5vdCBpbnRlZ2VyIG1hcCcpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_allSatisfy_2(_keys_1(_self), _isInteger_1), function () {
      return _uncheckedIntegerMap_1(_self);
    }, function () {
      return _error_2(_self, "mapToIntegerMap: not integer map");
    });
  },
]]);
_declareMethodList_3(["List"], "IntegerMap", [[
  ["IntegerMap", "listToIntegerMap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saXN0VG9NYXAubWFwVG9JbnRlZ2VyTWFwCgl9",
  function (_self) {
    return _mapToIntegerMap_1(_listToMap_1(_self));
  },
]]);
_declareMethodList_3(["Void"], "IntegerMap", [[
  ["IntegerMap"],
  [],
  "ewoJCXVuY2hlY2tlZEludGVnZXJNYXAoTWFwKCkpCgl9",
  function () {
    return _uncheckedIntegerMap_1(_Map_0());
  },
]]);
