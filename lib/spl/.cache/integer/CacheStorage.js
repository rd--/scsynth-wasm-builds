_declareType_6("CacheStorage", true, "CacheStorage", ["@Object"], [], null);
_declareMethodList_3(["CacheStorage"], "CacheStorage", [[
  ["atIfAbsent"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQlzZWxmLmluY2x1ZGVzS2V5KGtleSkudGhlbiB7IDphbnN3ZXIgfAoJCQlhbnN3ZXIuaWYgewoJCQkJc2VsZi51bmNoZWNrZWRPcGVuKGtleSkKCQkJfSB7CgkJCQlpZkFic2VudCgpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    ); /* Statements */
    return _then_2(
      _includesKey_2(_self, _key),
      sl.annotateFunction(function (_answer) {
        /* Statements */
        return _if_3(
          _answer,
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedOpen_2(_self, _key);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifAbsent_0();
          }, []),
        );
      }, ["answer"]),
    );
  }, ["self", "key", "ifAbsent/0"]),
], [
  ["atIfPresent"],
  ["self", "key", "ifPresent/1"],
  "eyA6c2VsZiA6a2V5IDppZlByZXNlbnQvMSB8CgkJbGV0IHZhbGlkS2V5ID0gc2VsZi52YWxpZGF0ZUtleShrZXkpOwoJCXNlbGYudW5jaGVja2VkT3BlbihrZXkpLnRoZW4geyA6Y2FjaGUgfAoJCQlpZlByZXNlbnQoY2FjaGUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _key, _ifPresent_1) {
    sl.splArityCheck(
      _ifPresent_1,
      1,
      "Function definition: _self, _key, _ifPresent_1",
    ); /* Statements */
    let _validKey = _validateKey_2(_self, _key);
    return _then_2(
      _uncheckedOpen_2(_self, _key),
      sl.annotateFunction(function (_cache) {
        /* Statements */
        return _ifPresent_1(_cache);
      }, ["cache"]),
    );
  }, ["self", "key", "ifPresent/1"]),
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlsZXQgdmFsaWRLZXkgPSBzZWxmLnZhbGlkYXRlS2V5KGtleSk7CgkJc2VsZi51bmNoZWNrZWRIYXModmFsaWRLZXkpCgl9",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    let _validKey = _validateKey_2(_self, _key);
    return _uncheckedHas_2(_self, _validKey);
  }, ["self", "key"]),
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQlzZWxmLmluY2x1ZGVzS2V5KGtleSkudGhlbiB7IDphbnN3ZXIgfAoJCQlhbnN3ZXIuaWYgewoJCQkJc2VsZi51bmNoZWNrZWREZWxldGUoa2V5KQoJCQl9IHsKCQkJCWlmQWJzZW50KCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    ); /* Statements */
    return _then_2(
      _includesKey_2(_self, _key),
      sl.annotateFunction(function (_answer) {
        /* Statements */
        return _if_3(
          _answer,
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedDelete_2(_self, _key);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifAbsent_0();
          }, []),
        );
      }, ["answer"]),
    );
  }, ["self", "key", "ifAbsent/0"]),
], [
  ["uncheckedDelete"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5kZWxldGUoX2tleSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.delete(_key);
  }, ["self", "key"]),
], [
  ["uncheckedHas"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5oYXMoX2tleSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.has(_key);
  }, ["self", "key"]),
], [
  ["uncheckedOpen"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5vcGVuKF9rZXkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.open(_key);
  }, ["self", "key"]),
], [
  ["validateKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlrZXkuaXNTdHJpbmcuaWYgewoJCQlrZXkKCQl9IHsKCQkJc2VsZi5lcnJvcignQ2FjaGVTdG9yYWdlPj52YWxpZGF0ZUtleToga2V5IG5vdCBTdHJpbmcnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _if_3(
      _isString_1(_key),
      sl.annotateFunction(function () {
        /* Statements */
        return _key;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "CacheStorage>>validateKey: key not String");
      }, []),
    );
  }, ["self", "key"]),
]]);
