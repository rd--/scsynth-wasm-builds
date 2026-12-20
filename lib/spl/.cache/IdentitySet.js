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
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKElkZW50aXR5U2V0KSAtPiBMaXN0ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gQXJyYXkuZnJvbShwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return Array.from(p1);
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hRnVuY3Rpb25fMTsKCQljb25zdCBmID0gKGl0ZW0sIF91bnVzZWRLZXksIF91bnVzZWRTZXQpID0+IHAyKGl0ZW0pOwoJCXAxLmZvckVhY2goZik7CgkJPgoJCW5pbAoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );
    const p1 = _self;
    const p2 = _aFunction_1;
    const f = (item, _unusedKey, _unusedSet) => p2(item);
    p1.forEach(f);
    return null;
  },
], [
  ["includeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzSW1tZWRpYXRlLmlmRmFsc2UgewoJCQlzZWxmLmVycm9yKCdJZGVudGl0eVNldD4+aW5jbHVkZTogbm9uLWltbWVkaWF0ZSBlbnRyeScsIFthbk9iamVjdF0pCgkJfTsKCQlzZWxmLnVuY2hlY2tlZEluY2x1ZGUhKGFuT2JqZWN0KQoJfQ==",
  function (_self, _anObject) {
    _ifFalse_2(_isImmediate_1(_anObject), function () {
      return _error_3(_self, "IdentitySet>>include: non-immediate entry", [
        _anObject,
      ]);
    });
    return _uncheckedIncludeInPlace_2(_self, _anObject);
  },
], [
  ["includes"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CS8qIChJZGVudGl0eVNldCwgQE9iamVjdCkgLT4gQm9vbGVhbiAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYW5PYmplY3Q7CgkJcmV0dXJuIHAxLmhhcyhwMik7CgkJPgoJfQ==",
  function (_self, _anObject) {
    const p1 = _self;
    const p2 = _anObject;
    return p1.has(p2);
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydzaXplJ10KCX0=",
  function (_self) {
    return ["size"];
  },
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXAxLmNsZWFyKCk7CgkJPgoJCW5pbAoJfQ==",
  function (_self) {
    const p1 = _self;
    p1.clear();
    return null;
  },
], [
  ["removeIfAbsentInPlace"],
  ["self", "anObject", "aFunction/0"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8wIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYW5PYmplY3Q7CgkJaWYocDEuaGFzKHAyKSkgewoJCQlwMS5kZWxldGUocDIpOwoJCQlyZXR1cm4gcDI7CgkJfQoJCT4KCQlhRnVuY3Rpb24oKQoJfQ==",
  function (_self, _anObject, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _anObject, _aFunction_0",
    );
    const p1 = _self;
    const p2 = _anObject;
    if (p1.has(p2)) {
      p1.delete(p2);
      return p2;
    }
    return _aFunction_0();
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKElkZW50aXR5U2V0KSAtPiBJZGVudGl0eVNldCAgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBuZXcgU2V0KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Set(p1);
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKElkZW50aXR5U2V0KSAtPiBJbnRlZ2VyICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gQmlnSW50KHAxLnNpemUpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.size);
  },
], [
  ["species"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlJZGVudGl0eVNldC8wLmVtcHR5U3BlY2llcwoJfQ==",
  function (_unused) {
    return _emptySpecies_1(_IdentitySet_0);
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0lkZW50aXR5U2V0KCUpJy5mb3JtYXQoW3NlbGYuTGlzdC5zdG9yZVN0cmluZ10pCgl9",
  function (_self) {
    return _format_2("IdentitySet(%)", [_storeString_1(_List_1(_self))]);
  },
], [
  ["uncheckedIncludeInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hbk9iamVjdDsKCQlwMS5hZGQocDIpOwoJCT4KCQlhbk9iamVjdAoJfQ==",
  function (_self, _anObject) {
    const p1 = _self;
    const p2 = _anObject;
    p1.add(p2);
    return _anObject;
  },
], [
  ["uncheckedIncludeAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hQ29sbGVjdGlvbjsKCQlmb3IgKGNvbnN0IGl0ZW0gb2YgcDIpIHsKCQkJcDEuYWRkKGl0ZW0pOwoJCX07CgkJPgoJCWFDb2xsZWN0aW9uCgl9",
  function (_self, _aCollection) {
    const p1 = _self;
    const p2 = _aCollection;
    for (const item of p2) {
      p1.add(item);
    }
    return _aCollection;
  },
], [
  ["uncheckedRemove"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgcDEgPSBfc2VsZjsKCQljb25zdCBwMiA9IF9hbk9iamVjdDsKCQlwMS5kZWxldGUocDIpCgkJPgoJCWFuT2JqZWN0Cgl9",
  function (_self, _anObject) {
    const p1 = _self;
    const p2 = _anObject;
    p1.delete(p2);
    return _anObject;
  },
]]);
_declareMethodList_3(["Void"], "IdentitySet", [[
  ["IdentitySet"],
  [],
  "ewoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBTZXQoKTsKCQk+Cgl9",
  function () {
    return new Set();
  },
]]);
_declareMethodList_3(["@Collection"], "IdentitySet", [[
  ["IdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IElkZW50aXR5U2V0KCk7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKHNlbGYpOwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _answer = _IdentitySet_0();
    _includeAllInPlace_2(_answer, _self);
    return _answer;
  },
]]);
_declareMethodList_3(["@Dictionary"], "IdentitySet", [[
  ["IdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXMuSWRlbnRpdHlTZXQKCX0=",
  function (_self) {
    return _IdentitySet_1(_values_1(_self));
  },
]]);
_declareMethodList_3(["List"], "IdentitySet", [[
  ["IdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzSW1tZWRpYXRlLzEpLmlmRmFsc2UgewoJCQknTGlzdD4+SWRlbnRpdHlTZXQ6IG5vbi1pbW1lZGlhdGUgZW50cnknLmVycm9yCgkJfTsKCQlzZWxmLnVuY2hlY2tlZElkZW50aXR5U2V0Cgl9",
  function (_self) {
    _ifFalse_2(_allSatisfy_2(_self, _isImmediate_1), function () {
      return _error_1("List>>IdentitySet: non-immediate entry");
    });
    return _uncheckedIdentitySet_1(_self);
  },
], [
  ["uncheckedIdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBuZXcgU2V0KHAxKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return new Set(p1);
  },
]]);
