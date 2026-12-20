_declareTrait_2("@Equal", "Equal");
_declareMethodList_3(["@Equal"], "Equal", [[
  ["hasEqualSlots"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLnR5cGVOYW1lID0gYW5PYmplY3QudHlwZU5hbWUgJiB7CgkJCXNlbGYuaXNFcXVhbEJ5QXROYW1lZFNsb3RzKAoJCQkJYW5PYmplY3QsCgkJCQlzZWxmLnNsb3ROYW1lTGlzdCwKCQkJCWFGdW5jdGlvbi8yCgkJCSkKCQl9Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _ampersand_2(
      _equalsSign_2(_typeName_1(_self), _typeName_1(_anObject)),
      function () {
        return _isEqualByAtNamedSlots_4(
          _self,
          _anObject,
          _slotNameList_1(_self),
          _aFunction_2,
        );
      },
    );
  },
], [
  ["hasEqualSlots"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaGFzRXF1YWxTbG90cyhhbk9iamVjdCwgaXNFcXVhbC8yKQoJfQ==",
  function (_self, _anObject) {
    return _hasEqualSlots_3(_self, _anObject, _isEqual_2);
  },
], [
  ["isEqual", "equalsSign"],
  ["y"],
  "eyA6eSB8CgkJeyA6eCB8CgkJCWlzRXF1YWwoeCwgeSkKCQl9Cgl9",
  function (_y) {
    return function (_x) {
      return _isEqual_2(_x, _y);
    };
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNFcXVhbEJ5KGFuT2JqZWN0LCBpc0VxdWFsLzIpCgl9",
  function (_self, _anObject) {
    return _isEqualBy_3(_self, _anObject, _isEqual_2);
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQkvKiBzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQEVxdWFsPj5pc0VxdWFsQnknKSAqLwoJCXNlbGYuaGFzRXF1YWxTbG90cyhhbk9iamVjdCwgYUZ1bmN0aW9uLzIpCgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _hasEqualSlots_3(_self, _anObject, _aFunction_2);
  },
], [
  ["isEqualByAtNamedSlots"],
  ["self", "operand", "slotNameList", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6c2xvdE5hbWVMaXN0IDphRnVuY3Rpb24vMiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX29wZXJhbmQ7CgkJY29uc3QgcDMgPSBfc2xvdE5hbWVMaXN0OwoJCWNvbnN0IHA0ID0gX2FGdW5jdGlvbl8yOwoJCXJldHVybiBwMy5ldmVyeSgoa2V5KSA9PiBwNChwMVtrZXldLCBwMltrZXldKSk7CgkJPgoJfQ==",
  function (_self, _operand, _slotNameList, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _slotNameList, _aFunction_2",
    );
    const p1 = _self;
    const p2 = _operand;
    const p3 = _slotNameList;
    const p4 = _aFunction_2;
    return p3.every((key) => p4(p1[key], p2[key]));
  },
], [
  ["isEqualOn"],
  ["self", "operand", "f/1"],
  "eyA6c2VsZiA6b3BlcmFuZCA6Zi8xIHwKCQlpc0VxdWFsKGYoc2VsZiksIGYob3BlcmFuZCkpCgl9",
  function (_self, _operand, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _operand, _f_1",
    );

    return _isEqual_2(_f_1(_self), _f_1(_operand));
  },
], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaXNFcXVhbEJ5KGFuT2JqZWN0LCB+KQoJfQ==",
  function (_self, _anObject) {
    return _isEqualBy_3(_self, _anObject, _tilde_2);
  },
], [
  ["isUnequal", "exclamationMarkEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWlzRXF1YWwoc2VsZiwgYW5PYmplY3QpLm5vdAoJfQ==",
  function (_self, _anObject) {
    return _not_1(_isEqual_2(_self, _anObject));
  },
]]);
