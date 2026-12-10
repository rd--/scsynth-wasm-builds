/*  Requires: List  */

_declareType_6(
  "IdentitySet",
  true,
  "IdentitySet",
  [
    "@Object",
    "@New",
    "@Copy",
    "@Store",
    "@Equal",
    "@Do",
    "@Collection",
    "@Add",
    "@Remove",
    "@Unordered",
    "@Set",
  ],
  [],
  null,
);
_declareMethodList_3(["IdentitySet"], "IdentitySet", [[
  ["List", "identitySetToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gQXJyYXkuZnJvbShfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self);
  }, ["self"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuZm9yRWFjaCgKCQkJZnVuY3Rpb24oaXRlbSwgX3VudXNlZEtleSwgX3VudXNlZFNldCkgewoJCQkJX2FGdW5jdGlvbl8xKGl0ZW0pOwoJCQl9CgkJKTsKCQk+CgkJbmlsCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Primitive */
    _self.forEach(
      function (item, _unusedKey, _unusedSet) {
        _aFunction_1(item);
      },
    );
    /* Statements */
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["includeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzSW1tZWRpYXRlLmlmRmFsc2UgewoJCQlzZWxmLmVycm9yKCdJZGVudGl0eVNldD4+aW5jbHVkZTogbm9uLWltbWVkaWF0ZSBlbnRyeScsIFthbk9iamVjdF0pCgkJfTsKCQlzZWxmLnVuY2hlY2tlZEluY2x1ZGUhKGFuT2JqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _ifFalse_2(
      _isImmediate_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "IdentitySet>>include: non-immediate entry", [
          _anObject,
        ]);
      }, []),
    );
    return _uncheckedIncludeInPlace_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["includes"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIF9zZWxmLmhhcyhfYW5PYmplY3QpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self.has(_anObject);
  }, ["self", "anObject"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydzaXplJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["size"];
  }, ["self"]),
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
  ["removeIfAbsentInPlace"],
  ["self", "anObject", "aFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8wIHwKCQk8cHJpbWl0aXZlOgoJCWlmKF9zZWxmLmhhcyhfYW5PYmplY3QpKSB7CgkJCV9zZWxmLmRlbGV0ZShfYW5PYmplY3QpOwoJCQlyZXR1cm4gX2FuT2JqZWN0OwoJCX0gZWxzZSB7CgkJCXJldHVybiBfYUZ1bmN0aW9uXzAoKTsKCQl9CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _anObject, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _anObject, _aFunction_0",
    ); /* Primitive */
    if (_self.has(_anObject)) {
      _self.delete(_anObject);
      return _anObject;
    } else {
      return _aFunction_0();
    }
  }, ["self", "anObject", "aFunction/0"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFNldChfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Set(_self);
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLnNpemUpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.size);
  }, ["self"]),
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlJZGVudGl0eVNldC8wLmVtcHR5U3BlY2llcwoJfQ==",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _emptySpecies_1(_IdentitySet_0);
  }, ["unused"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0lkZW50aXR5U2V0KCUpJy5mb3JtYXQoW3NlbGYuTGlzdC5zdG9yZVN0cmluZ10pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("IdentitySet(%)", [_storeString_1(_List_1(_self))]);
  }, ["self"]),
], [
  ["uncheckedIncludeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuYWRkKF9hbk9iamVjdCk7CgkJPgoJCWFuT2JqZWN0Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.add(_anObject);
    /* Statements */
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["uncheckedIncludeAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCTxwcmltaXRpdmU6CgkJZm9yIChjb25zdCBpdGVtIG9mIF9hQ29sbGVjdGlvbikgewoJCQlfc2VsZi5hZGQoaXRlbSk7CgkJfTsKCQk+CgkJYUNvbGxlY3Rpb24KCX0=",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Primitive */
    for (const item of _aCollection) {
      _self.add(item);
    }
    /* Statements */
    return _aCollection;
  }, ["self", "aCollection"]),
], [
  ["uncheckedRemove"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYuZGVsZXRlKF9hbk9iamVjdCk7CgkJcmV0dXJuIF9hbk9iamVjdDsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    _self.delete(_anObject);
    return _anObject;
  }, ["self", "anObject"]),
]]);
_declareMethodList_3(["Void"], "IdentitySet", [[
  ["IdentitySet"],
  [],
  "ewoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBTZXQoKTsKCQk+Cgl9",
  sl.annotateFunction(function () {
    /* Primitive */
    return new Set();
  }, []),
]]);
_declareMethodList_3(["@Collection"], "IdentitySet", [[
  ["IdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IElkZW50aXR5U2V0KCk7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKHNlbGYpOwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _IdentitySet_0();
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  }, ["self"]),
]]);
_declareMethodList_3(["@Dictionary"], "IdentitySet", [[
  ["IdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXMuSWRlbnRpdHlTZXQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _IdentitySet_1(_values_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "IdentitySet", [[
  ["IdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzSW1tZWRpYXRlLzEpLmlmRmFsc2UgewoJCQknTGlzdD4+SWRlbnRpdHlTZXQ6IG5vbi1pbW1lZGlhdGUgZW50cnknLmVycm9yCgkJfTsKCQlzZWxmLnVuY2hlY2tlZElkZW50aXR5U2V0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifFalse_2(
      _allSatisfy_2(_self, _isImmediate_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("List>>IdentitySet: non-immediate entry");
      }, []),
    );
    return _uncheckedIdentitySet_1(_self);
  }, ["self"]),
], [
  ["uncheckedIdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IFNldChfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new Set(_self);
  }, ["self"]),
]]);
