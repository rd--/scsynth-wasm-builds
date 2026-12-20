_declareType_6("CacheStorage", true, "CacheStorage", ["@Object"], [], null);
_declareMethodList_3(["CacheStorage"], "CacheStorage", [[
  ["atIfAbsent"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IFN0cmluZyA6aWZBYnNlbnQvMCB8CgkJc2VsZi5pbmNsdWRlc0tleShrZXkpLnRoZW4geyA6YW5zd2VyIHwKCQkJYW5zd2VyLmlmIHsKCQkJCXNlbGYudW5jaGVja2VkT3BlbihrZXkpCgkJCX0gewoJCQkJaWZBYnNlbnQoKQoJCQl9CgkJfQoJfQ==",
  function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    );

    _key = _String_1(_key);
    return _then_2(_includesKey_2(_self, _key), function (_answer) {
      return _if_3(_answer, function () {
        return _uncheckedOpen_2(_self, _key);
      }, function () {
        return _ifAbsent_0();
      });
    });
  },
], [
  ["atIfPresent"],
  ["self", "key", "ifPresent/1"],
  "eyA6c2VsZiA6a2V5IFN0cmluZyA6aWZQcmVzZW50LzEgfAoJCXNlbGYudW5jaGVja2VkT3BlbihrZXkpLnRoZW4geyA6Y2FjaGUgfAoJCQlpZlByZXNlbnQoY2FjaGUpCgkJfQoJfQ==",
  function (_self, _key, _ifPresent_1) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _key, _ifPresent_1",
    );

    _key = _String_1(_key);
    return _then_2(_uncheckedOpen_2(_self, _key), function (_cache) {
      return _ifPresent_1(_cache);
    });
  },
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IFN0cmluZyB8CgkJc2VsZi51bmNoZWNrZWRIYXMoa2V5KQoJfQ==",
  function (_self, _key) {
    _key = _String_1(_key);
    return _uncheckedHas_2(_self, _key);
  },
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQlzZWxmLmluY2x1ZGVzS2V5KGtleSkudGhlbiB7IDphbnN3ZXIgfAoJCQlhbnN3ZXIuaWYgewoJCQkJc2VsZi51bmNoZWNrZWREZWxldGUoa2V5KQoJCQl9IHsKCQkJCWlmQWJzZW50KCkKCQkJfQoJCX0KCX0=",
  function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    );

    return _then_2(_includesKey_2(_self, _key), function (_answer) {
      return _if_3(_answer, function () {
        return _uncheckedDelete_2(_self, _key);
      }, function () {
        return _ifAbsent_0();
      });
    });
  },
], [
  ["uncheckedDelete"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiBDYWNoZVN0b3JhZ2UgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXJldHVybiBwMS5kZWxldGUocDIpOwoJCT4KCX0=",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1.delete(p2);
  },
], [
  ["uncheckedHas"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiBDYWNoZVN0b3JhZ2UgLT4gUHJvbWlzZTxCb29sZWFuPiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXJldHVybiBwMS5oYXMocDIpOwoJCT4KCX0=",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1.has(p2);
  },
], [
  ["uncheckedOpen"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiBDYWNoZVN0b3JhZ2UgLT4gUHJvbWlzZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXJldHVybiBwMS5vcGVuKHAyKTsKCQk+Cgl9",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1.open(p2);
  },
]]);
