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
  sl.annotateFunction(function (_unused, _operand) {
    /* Statements */
    return _ifNil_3(
      _operand,
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
    );
  }, ["unused", "operand"]),
], [
  ["encodeJson", "nilToJson"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi51bmNoZWNrZWRFbmNvZGVKc29uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedEncodeJson_1(_self);
  }, ["self"]),
], [
  ["evaluatingIfNil", "questionMarkQuestionMark"],
  ["unused", "anObject"],
  "eyA6dW51c2VkIDphbk9iamVjdCB8CgkJYW5PYmplY3QKCX0=",
  sl.annotateFunction(function (_unused, _anObject) {
    /* Statements */
    return _anObject;
  }, ["unused", "anObject"]),
], [
  ["ifNil"],
  ["self", "whenNil/0", "whenNotNil/0"],
  "eyA6c2VsZiA6d2hlbk5pbC8wIDp3aGVuTm90TmlsLzAgfAoJCXdoZW5OaWwoKQoJfQ==",
  sl.annotateFunction(function (_self, _whenNil_0, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNil_0, _whenNotNil_0",
    );
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNil_0, _whenNotNil_0",
    ); /* Statements */
    return _whenNil_0();
  }, ["self", "whenNil/0", "whenNotNil/0"]),
], [
  ["ifNil", "questionMark"],
  ["self", "whenNil/0"],
  "eyA6c2VsZiA6d2hlbk5pbC8wIHwKCQl3aGVuTmlsKCkKCX0=",
  sl.annotateFunction(function (_self, _whenNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNil_0",
    ); /* Statements */
    return _whenNil_0();
  }, ["self", "whenNil/0"]),
], [
  ["ifNotNil"],
  ["self", "whenNotNil/0", "whenNil/0"],
  "eyA6c2VsZiA6d2hlbk5vdE5pbC8wIDp3aGVuTmlsLzAgfAoJCXdoZW5OaWwoKQoJfQ==",
  sl.annotateFunction(function (_self, _whenNotNil_0, _whenNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNotNil_0, _whenNil_0",
    );
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNotNil_0, _whenNil_0",
    ); /* Statements */
    return _whenNil_0();
  }, ["self", "whenNotNil/0", "whenNil/0"]),
], [
  ["ifNotNil", "exclamationMarkQuestionMark"],
  ["self", "whenNotNil/0"],
  "eyA6c2VsZiA6d2hlbk5vdE5pbC8wIHwKCQluaWwKCX0=",
  sl.annotateFunction(function (_self, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNotNil_0",
    ); /* Statements */
    return null;
  }, ["self", "whenNotNil/0"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlzTmlsCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isNil_1(_anObject);
  }, ["self", "anObject"]),
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isLiteral"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["isNil"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["isNotNil"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
], [
  ["isSimilar", "tilde"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYgPSBhbk9iamVjdAoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSign_2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["replaceNil"],
  ["unused", "anObject"],
  "eyA6dW51c2VkIDphbk9iamVjdCB8CgkJYW5PYmplY3QKCX0=",
  sl.annotateFunction(function (_unused, _anObject) {
    /* Statements */
    return _anObject;
  }, ["unused", "anObject"]),
], [
  ["shallowCopy"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQluaWwKCX0=",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return null;
  }, ["unused"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ25pbCcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return "nil";
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Nil", [[
  ["evaluatingIfNil", "questionMarkQuestionMark"],
  ["self", "unused"],
  "eyA6c2VsZiA6dW51c2VkIHwKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _unused) {
    /* Statements */
    return _self;
  }, ["self", "unused"]),
], [
  ["ifNil", "questionMark"],
  ["self", "whenNil/0"],
  "eyA6c2VsZiA6d2hlbk5pbC8wIHwKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _whenNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNil_0",
    ); /* Statements */
    return _self;
  }, ["self", "whenNil/0"]),
], [
  ["ifNil"],
  ["self", "whenNil/0", "whenNotNil/0"],
  "eyA6c2VsZiA6d2hlbk5pbC8wIDp3aGVuTm90TmlsLzAgfAoJCXdoZW5Ob3ROaWwoKQoJfQ==",
  sl.annotateFunction(function (_self, _whenNil_0, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNil_0, _whenNotNil_0",
    );
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNil_0, _whenNotNil_0",
    ); /* Statements */
    return _whenNotNil_0();
  }, ["self", "whenNil/0", "whenNotNil/0"]),
], [
  ["ifNotNil", "exclamationMarkQuestionMark"],
  ["self", "whenNotNil/0"],
  "eyA6c2VsZiA6d2hlbk5vdE5pbC8wIHwKCQl3aGVuTm90TmlsKCkKCX0=",
  sl.annotateFunction(function (_self, _whenNotNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNotNil_0",
    ); /* Statements */
    return _whenNotNil_0();
  }, ["self", "whenNotNil/0"]),
], [
  ["ifNotNil"],
  ["self", "whenNotNil/0", "whenNil/0"],
  "eyA6c2VsZiA6d2hlbk5vdE5pbC8wIDp3aGVuTmlsLzAgfAoJCXdoZW5Ob3ROaWwoKQoJfQ==",
  sl.annotateFunction(function (_self, _whenNotNil_0, _whenNil_0) {
    sl.splArityCheck(
      _whenNotNil_0,
      0,
      "Function definition: _self, _whenNotNil_0, _whenNil_0",
    );
    sl.splArityCheck(
      _whenNil_0,
      0,
      "Function definition: _self, _whenNotNil_0, _whenNil_0",
    ); /* Statements */
    return _whenNotNil_0();
  }, ["self", "whenNotNil/0", "whenNil/0"]),
], [
  ["isNil"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
], [
  ["isNotNil"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["replaceNil"],
  ["self", "unused"],
  "eyA6c2VsZiA6dW51c2VkIHwKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _unused) {
    /* Statements */
    return _self;
  }, ["self", "unused"]),
]]);
