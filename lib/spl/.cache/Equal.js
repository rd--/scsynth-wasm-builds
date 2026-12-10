_declareTrait_2("@Equal", "Equal");
_declareMethodList_3(["@Equal"], "Equal", [[
  ["hasEqualSlots"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLnR5cGVOYW1lID0gYW5PYmplY3QudHlwZU5hbWUgJiB7CgkJCXNlbGYuaXNFcXVhbEJ5QXROYW1lZFNsb3RzKAoJCQkJYW5PYmplY3QsCgkJCQlzZWxmLnNsb3ROYW1lTGlzdCwKCQkJCWFGdW5jdGlvbi8yCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _equalsSign_2(_typeName_1(_self), _typeName_1(_anObject)),
      sl.annotateFunction(function () {
        /* Statements */
        return _isEqualByAtNamedSlots_4(
          _self,
          _anObject,
          _slotNameList_1(_self),
          _aFunction_2,
        );
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["hasEqualSlots"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaGFzRXF1YWxTbG90cyhhbk9iamVjdCwgaXNFcXVhbC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _hasEqualSlots_3(_self, _anObject, _isEqual_2);
  }, ["self", "anObject"]),
], [
  ["isEqual"],
  ["y"],
  "eyA6eSB8CgkJeyA6eCB8CgkJCWlzRXF1YWwoeCwgeSkKCQl9Cgl9",
  sl.annotateFunction(function (_y) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _isEqual_2(_x, _y);
    }, ["x"]);
  }, ["y"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNFcXVhbEJ5KGFuT2JqZWN0LCBpc0VxdWFsLzIpCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isEqualBy_3(_self, _anObject, _isEqual_2);
  }, ["self", "anObject"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQkvKiBzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEVxdWFsPj5pc0VxdWFsQnknKSAqLwoJCXNlbGYuaGFzRXF1YWxTbG90cyhhbk9iamVjdCwgYUZ1bmN0aW9uLzIpCgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _hasEqualSlots_3(_self, _anObject, _aFunction_2);
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isEqualByAtNamedSlots"],
  ["self", "anObject", "slotNameList", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOnNsb3ROYW1lTGlzdCA6YUZ1bmN0aW9uLzIgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zbG90TmFtZUxpc3QuZXZlcnkoZnVuY3Rpb24gKGtleSkgewoJCQlyZXR1cm4gX2FGdW5jdGlvbl8yKF9zZWxmW2tleV0sIF9hbk9iamVjdFtrZXldKTsKCQl9KTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _anObject, _slotNameList, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _slotNameList, _aFunction_2",
    ); /* Primitive */
    return _slotNameList.every(function (key) {
      return _aFunction_2(_self[key], _anObject[key]);
    });
  }, ["self", "anObject", "slotNameList", "aFunction/2"]),
], [
  ["isEqualOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQlpc0VxdWFsKGYoc2VsZiksIGYob3BlcmFuZCkpCgl9",
  sl.annotateFunction(function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    ); /* Statements */
    return _isEqual_2(_f_1(_self), _f_1(_operand));
  }, ["self", "operand", "f/1"]),
], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNFcXVhbEJ5KGFuT2JqZWN0LCB+KQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isEqualBy_3(_self, _anObject, _tilde_2);
  }, ["self", "anObject"]),
], [
  ["isUnequal", "exclamationMarkEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzRXF1YWwoc2VsZiwgYW5PYmplY3QpLm5vdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _not_1(_isEqual_2(_self, _anObject));
  }, ["self", "anObject"]),
]]);
