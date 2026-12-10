/*  Requires: ByteArray Float32Array Float64Array  */

_declareMethodList_3(
  ["ByteArray", "Float32Array", "Float64Array"],
  "PrimitiveArray",
  [[
    ["List", "arrayToList"],
    ["self"],
    "eyA6c2VsZiB8CgkJTGlzdChzZWxmLnNpemUsIG5pbCkuZmlsbEZyb20hKHNlbGYpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _fillFromInPlace_2(_List_2(_size_1(_self), null), _self);
    }, ["self"]),
  ], [
    ["storeString"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5zdG9yZVN0cmluZ1VzaW5nKHN0b3JlU3RyaW5nLzEpCgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _storeStringUsing_2(_self, _storeString_1);
    }, ["self"]),
  ], [
    ["storeStringUsing"],
    ["self", "aFunction/1"],
    "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCSclKCUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYudHlwZU5hbWUsCgkJCQlMaXN0KHNlbGYpLnN0b3JlU3RyaW5nVXNpbmcoc3RvcmVTdHJpbmcvMSkKCQkJXQoJCSkKCX0=",
    sl.annotateFunction(function (_self, _aFunction_1) {
      sl.splArityCheck(
        _aFunction_1,
        1,
        "Function definition: _self, _aFunction_1",
      ); /* Statements */
      return _format_2("%(%)", [
        _typeName_1(_self),
        _storeStringUsing_2(_List_1(_self), _storeString_1),
      ]);
    }, ["self", "aFunction/1"]),
  ]],
);
