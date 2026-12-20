/*  Requires: Map WeakMap  */

_declareMethodList_3(["Map", "WeakMap"], "PrimitiveMap", [[
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlzLmFsbFNhdGlzZnkoaXNTdHJpbmcvMSkuaWYgewoJCQlzZWxmLnVuY2hlY2tlZE1hcFRvUmVjb3JkCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0BSZWNvcmQ6IG5vdCBhbGwga2V5cyBhcmUgc3RyaW5ncycpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_allSatisfy_2(_keys_1(_self), _isString_1), function () {
      return _uncheckedMapToRecord_1(_self);
    }, function () {
      return _error_2(_self, "@Record: not all keys are strings");
    });
  },
], [
  ["atIfAbsent"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCWlmKHAxLmhhcyhwMikpIHsKCQkJcmV0dXJuIHAxLmdldChwMik7CgkJfTsKCQk+CgkJaWZBYnNlbnQoKQoJfQ==",
  function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    );
    const p1 = _self;
    const p2 = _key;
    if (p1.has(p2)) {
      return p1.get(p2);
    }
    return _ifAbsent_0();
  },
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgkvKiAoTWFwLCBAT2JqZWN0KSAtPiBCb29sZWFuICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9rZXk7CgkJcmV0dXJuIHAxLmhhcyhwMik7CgkJPgoJfQ==",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1.has(p2);
  },
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDphRnVuY3Rpb24vMCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX2tleTsKCQlpZihwMS5oYXMocDIpKSB7CgkJCWNvbnN0IHIgPSBwMS5nZXQocDIpOwoJCQlwMS5kZWxldGUocDIpOwoJCQlyZXR1cm4gcjsKCQl9OwoJCT4KCQlhRnVuY3Rpb24oKQoJfQ==",
  function (_self, _key, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _aFunction_0",
    );
    const p1 = _self;
    const p2 = _key;
    if (p1.has(p2)) {
      const r = p1.get(p2);
      p1.delete(p2);
      return r;
    }
    return _aFunction_0();
  },
], [
  ["uncheckedAt"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfa2V5OwoJCXJldHVybiBwMS5nZXQocDIpOwoJCT4KCX0=",
  function (_self, _key) {
    const p1 = _self;
    const p2 = _key;
    return p1.get(p2);
  },
]]);
