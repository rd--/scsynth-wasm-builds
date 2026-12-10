_declareType_6(
  "Storage",
  true,
  "Storage",
  ["@Object", "@Collection", "@Dictionary"],
  [],
  null,
);
_declareMethodList_3(["Storage"], "Storage", [[
  ["at"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlrZXkuYXNzZXJ0SXNTdHJpbmc7CgkJc2VsZi5hc3NlcnRJc1ZhbGlkS2V5KGtleSk7CgkJc2VsZi51bmNoZWNrZWRBdChrZXkpCgl9",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    _assertIsString_1(_key);
    _assertIsValidKey_2(_self, _key);
    return _uncheckedAt_2(_self, _key);
  }, ["self", "key"]),
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmtleXMuaW5jbHVkZXMoa2V5KQoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _includes_2(_keys_1(_self), _key);
  }, ["self", "key"]),
], [
  ["indices", "keys"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBhbnN3ZXIgPSBbXTsKCQlmb3IobGV0IGluZGV4ID0gMDsgaW5kZXggPCBfc2VsZi5sZW5ndGg7IGluZGV4KyspIHsKCQkJYW5zd2VyLnB1c2goX3NlbGYua2V5KGluZGV4KSk7CgkJfTsKCQlyZXR1cm4gYW5zd2VyOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const answer = [];
    for (let index = 0; index < _self.length; index++) {
      answer.push(_self.key(index));
    }
    return answer;
  }, ["self"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzSWRlbnRpY2FsKHNlbGYsIGFuT2JqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isIdentical_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJa2V5LmFzc2VydElzU3RyaW5nOwoJCXZhbHVlLmFzc2VydElzU3RyaW5nOwoJCXNlbGYudW5jaGVja2VkUHV0IShrZXksIHZhbHVlKQoJfQ==",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Statements */
    _assertIsString_1(_key);
    _assertIsString_1(_value);
    return _uncheckedPutInPlace_3(_self, _key, _value);
  }, ["self", "key", "value"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZi5jbGVhcigpOwoJCT4KCQluaWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    _self.clear();
    /* Statements */
    return null;
  }, ["self"]),
], [
  ["removeKeyInPlace"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLnJlbW92ZUtleUlmQWJzZW50IShrZXkpIHsKCQkJc2VsZi5lcnJvcigncmVtb3ZlS2V5ITogaW52YWxpZCBrZXknKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _removeKeyIfAbsentInPlace_3(
      _self,
      _key,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "removeKey!: invalid key");
      }, []),
    );
  }, ["self", "key"]),
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDphRnVuY3Rpb24vMCB8CgkJc2VsZi5pbmNsdWRlc0tleShrZXkpLmlmIHsKCQkJc2VsZi51bmNoZWNrZWRSZW1vdmVLZXkoa2V5KQoJCX0gewoJCQlhRnVuY3Rpb24oKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _key, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _aFunction_0",
    ); /* Statements */
    return _if_3(
      _includesKey_2(_self, _key),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedRemoveKey_2(_self, _key);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
    );
  }, ["self", "key", "aFunction/0"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLmxlbmd0aCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.length);
  }, ["self"]),
], [
  ["uncheckedAt"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5nZXRJdGVtKF9rZXkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self.getItem(_key);
  }, ["self", "key"]),
], [
  ["uncheckedPutInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZi5zZXRJdGVtKF9rZXksIF92YWx1ZSk7CgkJPgoJCXZhbHVlCgl9",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Primitive */
    _self.setItem(_key, _value);
    /* Statements */
    return _value;
  }, ["self", "key", "value"]),
], [
  ["uncheckedRemoveKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IGFuc3dlciA9IF9zZWxmLmdldEl0ZW0oX2tleSk7CgkJX3NlbGYucmVtb3ZlSXRlbShfa2V5KTsKCQlyZXR1cm4gYW5zd2VyOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    const answer = _self.getItem(_key);
    _self.removeItem(_key);
    return answer;
  }, ["self", "key"]),
]]);
