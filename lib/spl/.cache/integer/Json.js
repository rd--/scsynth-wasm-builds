_declareTrait_2("@Json", "Json");
_declareMethodList_3(["@Json"], "Json", [[
  ["encodeJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ2VuY29kZUpzb24nKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "encodeJson");
  }, ["self"]),
], [
  ["isJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["uncheckedEncodeJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIEpTT04uc3RyaW5naWZ5KF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return JSON.stringify(_self);
  }, ["self"]),
], [
  ["uncheckedEncodeJson"],
  ["self", "replacer", "space"],
  "eyA6c2VsZiA6cmVwbGFjZXIgOnNwYWNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gSlNPTi5zdHJpbmdpZnkoX3NlbGYsIF9yZXBsYWNlciwgX3NwYWNlKTs+Cgl9",
  sl.annotateFunction(function (_self, _replacer, _space) {
    /* Primitive */
    return JSON.stringify(_self, _replacer, _space);
  }, ["self", "replacer", "space"]),
]]);
