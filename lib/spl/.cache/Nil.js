_declareType_6(
  "Nil",
  true,
  "Nil",
  ["@Object", "@Copy", "@Store", "@Equal", "@Compare", "@Json"],
  [],
  null,
);
_declareMethodList_3(["Nil"], "Nil", [[
  ["compare"],
  ["unused", "operand"],
  "eyA6dW51c2VkIDpvcGVyYW5kIHwKCQlvcGVyYW5kLmlmTmlsIHsKCQkJMAoJCX0gewoJCQktMQoJCX0KCX0=",
  function (_unused, _operand) {
    return _ifNil_3(_operand, function () {
      return 0n;
    }, function () {
      return -1n;
    });
  },
], [
  ["encodeJson", "nilToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRFbmNvZGVKc29uCgl9",
  function (_self) {
    return _uncheckedEncodeJson_1(_self);
  },
], [
  ["evaluatingIfNil", "questionMarkQuestionMark"],
  ["unused", "anObject"],
  "eyA6dW51c2VkIDphbk9iamVjdCB8CgkJYW5PYmplY3QKCX0=",
  function (_unused, _anObject) {
    return _anObject;
  },
], [
  ["ifNil"],
  ["self", "whenNil/0", "whenNotNil/0"],
  "eyA6c2VsZiA6d2hlbk5pbC8wIDp3aGVuTm90TmlsLzAgfAoJCXdoZW5OaWwoKQoJfQ==",
  function (_self, _whenNil_0, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNil_0, _whenNotNil_0",
    );
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNil_0, _whenNotNil_0",
    );

    return _whenNil_0();
  },
], [
  ["ifNil", "questionMark"],
  ["self", "whenNil/0"],
  "eyA6c2VsZiA6d2hlbk5pbC8wIHwKCQl3aGVuTmlsKCkKCX0=",
  function (_self, _whenNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNil_0",
    );

    return _whenNil_0();
  },
], [
  ["ifNotNil"],
  ["self", "whenNotNil/0", "whenNil/0"],
  "eyA6c2VsZiA6d2hlbk5vdE5pbC8wIDp3aGVuTmlsLzAgfAoJCXdoZW5OaWwoKQoJfQ==",
  function (_self, _whenNotNil_0, _whenNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNotNil_0, _whenNil_0",
    );
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNotNil_0, _whenNil_0",
    );

    return _whenNil_0();
  },
], [
  ["ifNotNil", "exclamationMarkQuestionMark"],
  ["self", "whenNotNil/0"],
  "eyA6c2VsZiA6d2hlbk5vdE5pbC8wIHwKCQluaWwKCX0=",
  function (_self, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNotNil_0",
    );

    return null;
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzTmlsCgl9",
  function (_self, _anObject) {
    return _isNil_1(_anObject);
  },
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  function (_unused) {
    return true;
  },
], [["isLiteral"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [["isNil"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [["isNotNil"], ["self"], "eyA6c2VsZiB8CgkJZmFsc2UKCX0=", function (_self) {
  return false;
}], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgPSBhbk9iamVjdAoJfQ==",
  function (_self, _anObject) {
    return _equalsSign_2(_self, _anObject);
  },
], [
  ["replaceNil"],
  ["unused", "anObject"],
  "eyA6dW51c2VkIDphbk9iamVjdCB8CgkJYW5PYmplY3QKCX0=",
  function (_unused, _anObject) {
    return _anObject;
  },
], [
  ["shallowCopy"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQluaWwKCX0=",
  function (_unused) {
    return null;
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ25pbCcKCX0=",
  function (_self) {
    return "nil";
  },
]]);
_declareMethodList_3(["@Object"], "Nil", [[
  ["evaluatingIfNil", "questionMarkQuestionMark"],
  ["self", "unused"],
  "eyA6c2VsZiA6dW51c2VkIHwKCQlzZWxmCgl9",
  function (_self, _unused) {
    return _self;
  },
], [
  ["ifNil", "questionMark"],
  ["self", "whenNil/0"],
  "eyA6c2VsZiA6d2hlbk5pbC8wIHwKCQlzZWxmCgl9",
  function (_self, _whenNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNil_0",
    );

    return _self;
  },
], [
  ["ifNil"],
  ["self", "whenNil/0", "whenNotNil/0"],
  "eyA6c2VsZiA6d2hlbk5pbC8wIDp3aGVuTm90TmlsLzAgfAoJCXdoZW5Ob3ROaWwoKQoJfQ==",
  function (_self, _whenNil_0, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNil_0, _whenNotNil_0",
    );
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNil_0, _whenNotNil_0",
    );

    return _whenNotNil_0();
  },
], [
  ["ifNotNil", "exclamationMarkQuestionMark"],
  ["self", "whenNotNil/0"],
  "eyA6c2VsZiA6d2hlbk5vdE5pbC8wIHwKCQl3aGVuTm90TmlsKCkKCX0=",
  function (_self, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNotNil_0",
    );

    return _whenNotNil_0();
  },
], [
  ["ifNotNil"],
  ["self", "whenNotNil/0", "whenNil/0"],
  "eyA6c2VsZiA6d2hlbk5vdE5pbC8wIDp3aGVuTmlsLzAgfAoJCXdoZW5Ob3ROaWwoKQoJfQ==",
  function (_self, _whenNotNil_0, _whenNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNotNil_0, _whenNil_0",
    );
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNotNil_0, _whenNil_0",
    );

    return _whenNotNil_0();
  },
], [["isNil"], ["self"], "eyA6c2VsZiB8CgkJZmFsc2UKCX0=", function (_self) {
  return false;
}], [["isNotNil"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [
  ["replaceNil"],
  ["self", "unused"],
  "eyA6c2VsZiA6dW51c2VkIHwKCQlzZWxmCgl9",
  function (_self, _unused) {
    return _self;
  },
]]);
