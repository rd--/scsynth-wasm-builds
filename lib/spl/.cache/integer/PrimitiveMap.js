/*  Requires: Map WeakMap  */

_declareMethodList_3(["Map", "WeakMap"], "PrimitiveMap", [[
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlzLmFsbFNhdGlzZnkoaXNTdHJpbmcvMSkuaWYgewoJCQlzZWxmLnVuY2hlY2tlZE1hcFRvUmVjb3JkCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0BSZWNvcmQ6IG5vdCBhbGwga2V5cyBhcmUgc3RyaW5ncycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _allSatisfy_2(_keys_1(_self), _isString_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedMapToRecord_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Record: not all keys are strings");
      }, []),
    );
  }, ["self"]),
], [
  ["atIfAbsent"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQk8cHJpbWl0aXZlOgoJCWlmKF9zZWxmLmhhcyhfa2V5KSkgewoJCQlyZXR1cm4gX3NlbGYuZ2V0KF9rZXkpOwoJCX07CgkJcmV0dXJuIF9pZkFic2VudF8wKCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    ); /* Primitive */
    if (_self.has(_key)) {
      return _self.get(_key);
    }
    return _ifAbsent_0();
  }, ["self", "key", "ifAbsent/0"]),
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5oYXMoX2tleSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.has(_key);
  }, ["self", "key"]),
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDphRnVuY3Rpb24vMCB8CgkJPHByaW1pdGl2ZToKCQlpZihfc2VsZi5oYXMoX2tleSkpIHsKCQkJY29uc3QgcmVtb3ZlZCA9IF9zZWxmLmdldChfa2V5KTsKCQkJX3NlbGYuZGVsZXRlKF9rZXkpOwoJCQlyZXR1cm4gcmVtb3ZlZDsKCQl9IGVsc2UgewoJCQlyZXR1cm4gX2FGdW5jdGlvbl8wKCk7CgkJfQoJCT4KCX0=",
  sl.annotateFunction(function (_self, _key, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _aFunction_0",
    ); /* Primitive */
    if (_self.has(_key)) {
      const removed = _self.get(_key);
      _self.delete(_key);
      return removed;
    } else {
      return _aFunction_0();
    }
  }, ["self", "key", "aFunction/0"]),
], [
  ["uncheckedAt"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5nZXQoX2tleSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.get(_key);
  }, ["self", "key"]),
]]);
