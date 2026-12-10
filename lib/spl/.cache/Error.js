_declareTrait_2("@Exception", "Error");
_declareMethodList_3(["@Exception"], "Error", [[
  ["description"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNDYXVzZS5pZiB7CgkJCVtzZWxmLm5hbWUsIHNlbGYubWVzc2FnZVRleHQsIHNlbGYuY2F1c2VUZXh0XQoJCX0gewoJCQlbc2VsZi5uYW1lLCBzZWxmLm1lc3NhZ2VUZXh0XQoJCX0uc3RyaW5nSW50ZXJjYWxhdGUoJzogJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringIntercalate_2(
      _if_3(
        _hasCause_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return [_name_1(_self), _messageText_1(_self), _causeText_1(_self)];
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return [_name_1(_self), _messageText_1(_self)];
        }, []),
      ),
      ": ",
    );
  }, ["self"]),
], [
  ["hasCause"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXVzZS5pc05vdE5pbAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNotNil_1(_cause_1(_self));
  }, ["self"]),
], [
  ["isError"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["isException"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ3NoYWxsb3dDb3B5JykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shouldNotImplement_2(_self, "shallowCopy");
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Error", [[
  ["isException"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
]]);
_declareType_6(
  "Error",
  true,
  "Error",
  ["@Object", "@Equal", "@Exception"],
  [],
  null,
);
_declareMethodList_3(["Error"], "Error", []);
_declareType_6(
  "ReferenceError",
  true,
  "Error",
  ["@Object", "@Exception"],
  [],
  null,
);
_declareMethodList_3(["ReferenceError"], "Error", []);
_declareType_6("TypeError", true, "Error", ["@Object", "@Exception"], [], null);
_declareMethodList_3(["TypeError"], "Error", []);
_declareMethodList_3(["Error", "ReferenceError", "TypeError"], "Error", [[
  ["cause"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLmNhdXNlOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cause;
  }, ["self"]),
], [
  ["causeText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXVzZS5pc0Vycm9yLmlmIHsKCQkJc2VsZi5jYXVzZS5kZXNjcmlwdGlvbgoJCX0gewoJCQlzZWxmLmNhdXNlLnByaW50U3RyaW5nCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isError_1(_cause_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _description_1(_cause_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _printString_1(_cause_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["messageText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm1lc3NhZ2U7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.message;
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5hbWU7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJypFcnJvciogJyArKyBzZWxmLmRlc2NyaXB0aW9uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2("*Error* ", _description_1(_self));
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydjYXVzZScsICdtZXNzYWdlVGV4dCcsICduYW1lJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["cause", "messageText", "name"];
  }, ["self"]),
], [
  ["signal"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogdGhyb3coX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    throw _self;
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Error", [[
  ["shouldNotImplement"],
  ["self", "signature"],
  "eyA6c2VsZiA6c2lnbmF0dXJlIHwKCQlzZWxmLmVycm9yKHNpZ25hdHVyZSArKyAnOiBzaG91bGQgbm90IGltcGxlbWVudCcpCgl9",
  sl.annotateFunction(function (_self, _signature) {
    /* Statements */
    return _error_2(
      _self,
      _plusSignPlusSign_2(_signature, ": should not implement"),
    );
  }, ["self", "signature"]),
], [
  ["typeResponsibility"],
  ["self", "signature"],
  "eyA6c2VsZiA6c2lnbmF0dXJlIHwKCQlzZWxmLmVycm9yKHNpZ25hdHVyZSArKyAnOiB0eXBlIHJlc3BvbnNpYmlsaXR5JykKCX0=",
  sl.annotateFunction(function (_self, _signature) {
    /* Statements */
    return _error_2(
      _self,
      _plusSignPlusSign_2(_signature, ": type responsibility"),
    );
  }, ["self", "signature"]),
], [
  ["unimplementedCase"],
  ["self", "signature"],
  "eyA6c2VsZiA6c2lnbmF0dXJlIHwKCQlzZWxmLmVycm9yKHNpZ25hdHVyZSArKyAnOiB1bmltcGxlbWVudGVkIGNhc2UnKQoJfQ==",
  sl.annotateFunction(function (_self, _signature) {
    /* Statements */
    return _error_2(
      _self,
      _plusSignPlusSign_2(_signature, ": unimplemented case"),
    );
  }, ["self", "signature"]),
]]);
_declareMethodList_3(["String"], "Error", [[
  ["Error"],
  ["self", "cause"],
  "eyA6c2VsZiA6Y2F1c2UgfAoJCTxwcmltaXRpdmU6IHJldHVybiBFcnJvcihfc2VsZiwge2NhdXNlOiBfY2F1c2V9KTs+Cgl9",
  sl.annotateFunction(function (_self, _cause) {
    /* Primitive */
    return Error(_self, { cause: _cause });
  }, ["self", "cause"]),
], [
  ["Error"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIEVycm9yKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Error(_self);
  }, ["self"]),
], [
  ["error"],
  ["self"],
  "eyA6c2VsZiB8CgkJRXJyb3Ioc2VsZikuc2lnbmFsCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _signal_1(_Error_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "Error", [[
  ["Error"],
  [],
  "ewoJCUVycm9yKCdVbmtub3duIGVycm9yJykKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    return _Error_1("Unknown error");
  }, []),
]]);
