_declareTrait_2("@UrlQueryParameters", "UrlQueryParameters");
_declareMethodList_3(["@UrlQueryParameters"], "UrlQueryParameters", [[
  ["UrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ1VybFF1ZXJ5UGFyYW1ldGVycycpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "UrlQueryParameters");
  }, ["self"]),
]]);
_declareType_6(
  "URLSearchParams",
  true,
  "UrlQueryParameters",
  ["@Object", "@Do", "@UrlQueryParameters"],
  [],
  null,
);
_declareMethodList_3(["URLSearchParams"], "UrlQueryParameters", [[
  ["UrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["addInPlace"],
  ["self", "anAssociation"],
  "eyA6c2VsZiA6YW5Bc3NvY2lhdGlvbiB8CgkJc2VsZi51bmNoZWNrZWRBcHBlbmQoCgkJCWFuQXNzb2NpYXRpb24ua2V5LAoJCQlhbkFzc29jaWF0aW9uLnZhbHVlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _anAssociation) {
    /* Statements */
    return _uncheckedAppend_3(
      _self,
      _key_1(_anAssociation),
      _value_1(_anAssociation),
    );
  }, ["self", "anAssociation"]),
], [
  ["associations"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQlhbnN3ZXIuYWRkIShrZXkgLT4gdmFsdWUpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _hyphenMinusGreaterThanSign_2(_key, _value),
        );
      }, ["key", "value"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["at"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0KF9uYW1lKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.get(_name);
  }, ["self", "name"]),
], [
  ["atAllEntries"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZ2V0QWxsKF9uYW1lKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.getAll(_name);
  }, ["self", "name"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOnVudXNlZEtleSA6dmFsdWUgfAoJCQlhRnVuY3Rpb24odmFsdWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_unusedKey, _value) {
        /* Statements */
        return _aFunction_1(_value);
      }, ["unusedKey", "value"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["includes"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGFzKF9uYW1lKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.has(_name);
  }, ["self", "name"]),
], [
  ["indices", "keys"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBhbnN3ZXIgPSBbXTsKCQlmb3IoY29uc3Qga2V5IG9mIF9zZWxmLmtleXMoKSkgewoJCQlhbnN3ZXIucHVzaChrZXkpOwoJCX0KCQlyZXR1cm4gYW5zd2VyOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const answer = [];
    for (const key of _self.keys()) {
      answer.push(key);
    }
    return answer;
  }, ["self"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzVXJsUXVlcnlQYXJhbWV0ZXJzICYgewoJCQlpc0VxdWFsT24oc2VsZiwgYW5PYmplY3QsIHF1ZXJ5U3RyaW5nLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ampersand_2(
      _isUrlQueryParameters_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _isEqualOn_3(_self, _anObject, _queryString_1);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["isUrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuZm9yRWFjaCgKCQkJZnVuY3Rpb24odmFsdWUsIGtleSwgX215c2VsZikgewoJCQkJX2FGdW5jdGlvbl8yKGtleSwgdmFsdWUpOwoJCQl9CgkJKTsKCQk+CgkJbmlsCgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Primitive */
    _self.forEach(
      function (value, key, _myself) {
        _aFunction_2(key, value);
      },
    );
    /* Statements */
    return null;
  }, ["self", "aFunction/2"]),
], [
  ["putInPlace"],
  ["self", "name", "value"],
  "eyA6c2VsZiA6bmFtZSA6dmFsdWUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNldChfbmFtZSwgX3ZhbHVlKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _name, _value) {
    /* Primitive */
    return _self.set(_name, _value);
  }, ["self", "name", "value"]),
], [
  ["queryString"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudG9TdHJpbmcoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.toString();
  }, ["self"]),
], [
  ["removeKeyInPlace"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZi5kZWxldGUoX25hbWUpOwoJCT4KCQluaWwKCX0=",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    _self.delete(_name);
    /* Statements */
    return null;
  }, ["self", "name"]),
], [
  ["size"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLnNpemUpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return sl.toInteger(_self.size);
  }, ["self", "name"]),
], [
  ["sortInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlfc2VsZi5zb3J0KCk7CgkJcmV0dXJuIG51bGw7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    _self.sort();
    return null;
  }, ["self"]),
], [
  ["uncheckedAppend"],
  ["self", "name", "value"],
  "eyA6c2VsZiA6bmFtZSA6dmFsdWUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmFwcGVuZChfbmFtZSwgX3ZhbHVlKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _name, _value) {
    /* Primitive */
    return _self.append(_name, _value);
  }, ["self", "name", "value"]),
], [
  ["values"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBhbnN3ZXIgPSBbXTsKCQlmb3IoY29uc3QgdmFsdWUgb2YgX3NlbGYudmFsdWVzKCkpIHsKCQkJYW5zd2VyLnB1c2godmFsdWUpOwoJCX0KCQlyZXR1cm4gYW5zd2VyOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const answer = [];
    for (const value of _self.values()) {
      answer.push(value);
    }
    return answer;
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "UrlQueryParameters", [[
  ["isUrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "UrlQueryParameters", [[
  ["UrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFVSTFNlYXJjaFBhcmFtcyhfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new URLSearchParams(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "UrlQueryParameters", [[
  ["UrlQueryParameters"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFVSTFNlYXJjaFBhcmFtcyhfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new URLSearchParams(_self);
  }, ["self"]),
]]);
