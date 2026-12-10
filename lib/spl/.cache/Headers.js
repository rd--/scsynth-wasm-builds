_declareType_6("Headers", true, "Headers", ["@Object"], [], null);
_declareMethodList_3(["Headers"], "Headers", [[
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBhbnN3ZXIgPSB7fTsKCQlfc2VsZi5mb3JFYWNoKAoJCQlmdW5jdGlvbih2YWx1ZSwga2V5KSB7CgkJCQlhbnN3ZXJba2V5XSA9IHZhbHVlOwoJCQl9CgkJKTsKCQlyZXR1cm4gYW5zd2VyOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const answer = {};
    _self.forEach(
      function (value, key) {
        answer[key] = value;
      },
    );
    return answer;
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
  ["atIfAbsent"],
  ["self", "name", "aFunction/0"],
  "eyA6c2VsZiA6bmFtZSA6YUZ1bmN0aW9uLzAgfAoJCXNlbGYuaW5jbHVkZXNLZXkobmFtZSkuaWYgewoJCQlzZWxmW25hbWVdCgkJfSB7CgkJCWFGdW5jdGlvbigpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _name, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _name, _aFunction_0",
    ); /* Statements */
    return _if_3(
      _includesKey_2(_self, _name),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_self, _name);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
    );
  }, ["self", "name", "aFunction/0"]),
], [
  ["contentType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdElmQWJzZW50KCdDb250ZW50LVR5cGUnKSB7CgkJCScnCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsent_3(
      _self,
      "Content-Type",
      sl.annotateFunction(function () {
        /* Statements */
        return "";
      }, []),
    );
  }, ["self"]),
], [
  ["includesKey"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaGFzKF9uYW1lKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.has(_name);
  }, ["self", "name"]),
], [
  ["putInPlace"],
  ["self", "name", "value"],
  "eyA6c2VsZiA6bmFtZSA6dmFsdWUgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLnNldChfbmFtZSwgX3ZhbHVlKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _name, _value) {
    /* Primitive */
    return _self.set(_name, _value);
  }, ["self", "name", "value"]),
], [
  ["removeKeyInPlace"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuZGVsZXRlKF9uYW1lKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Primitive */
    return _self.delete(_name);
  }, ["self", "name"]),
]]);
_declareMethodList_3(["Record"], "Headers", [[
  ["Headers"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IEhlYWRlcnMoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Headers(_self);
  }, ["self"]),
]]);
