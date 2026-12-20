_declareTrait_2("@Exception", "Error");
_declareMethodList_3(["@Exception"], "Error", [[
  ["description"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNDYXVzZS5pZiB7CgkJCVtzZWxmLm5hbWUsIHNlbGYubWVzc2FnZVRleHQsIHNlbGYuY2F1c2VUZXh0XQoJCX0gewoJCQlbc2VsZi5uYW1lLCBzZWxmLm1lc3NhZ2VUZXh0XQoJCX0uc3RyaW5nSW50ZXJjYWxhdGUoJzogJykKCX0=",
  function (_self) {
    return _stringIntercalate_2(
      _if_3(_hasCause_1(_self), function () {
        return [_name_1(_self), _messageText_1(_self), _causeText_1(_self)];
      }, function () {
        return [_name_1(_self), _messageText_1(_self)];
      }),
      ": ",
    );
  },
], [
  ["hasCause"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXVzZS5pc05vdE5pbAoJfQ==",
  function (_self) {
    return _isNotNil_1(_cause_1(_self));
  },
], [["isError"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [
  ["isException"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  function (_self) {
    return true;
  },
], [
  ["shallowCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaG91bGROb3RJbXBsZW1lbnQoJ3NoYWxsb3dDb3B5JykKCX0=",
  function (_self) {
    return _shouldNotImplement_2(_self, "shallowCopy");
  },
]]);
_declareMethodList_3(["@Object"], "Error", [[
  ["isException"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  function (_self) {
    return false;
  },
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
  function (_self) {
    return _self.cause;
  },
], [
  ["causeText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXVzZS5pc0Vycm9yLmlmIHsKCQkJc2VsZi5jYXVzZS5kZXNjcmlwdGlvbgoJCX0gewoJCQlzZWxmLmNhdXNlLnByaW50U3RyaW5nCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isError_1(_cause_1(_self)), function () {
      return _description_1(_cause_1(_self));
    }, function () {
      return _printString_1(_cause_1(_self));
    });
  },
], [
  ["messageText"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm1lc3NhZ2U7PgoJfQ==",
  function (_self) {
    return _self.message;
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIF9zZWxmLm5hbWU7PgoJfQ==",
  function (_self) {
    return _self.name;
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJypFcnJvciogJyArKyBzZWxmLmRlc2NyaXB0aW9uCgl9",
  function (_self) {
    return _plusSignPlusSign_2("*Error* ", _description_1(_self));
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydjYXVzZScsICdtZXNzYWdlVGV4dCcsICduYW1lJ10KCX0=",
  function (_self) {
    return ["cause", "messageText", "name"];
  },
], [
  ["signal"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogdGhyb3coX3NlbGYpOz4KCX0=",
  function (_self) {
    throw _self;
  },
]]);
_declareMethodList_3(["@Object"], "Error", [[
  ["shouldNotImplement"],
  ["self", "signature"],
  "eyA6c2VsZiA6c2lnbmF0dXJlIHwKCQlzZWxmLmVycm9yKHNpZ25hdHVyZSArKyAnOiBzaG91bGQgbm90IGltcGxlbWVudCcpCgl9",
  function (_self, _signature) {
    return _error_2(
      _self,
      _plusSignPlusSign_2(_signature, ": should not implement"),
    );
  },
], [
  ["typeResponsibility"],
  ["self", "signature"],
  "eyA6c2VsZiA6c2lnbmF0dXJlIHwKCQlzZWxmLmVycm9yKHNpZ25hdHVyZSArKyAnOiB0eXBlIHJlc3BvbnNpYmlsaXR5JykKCX0=",
  function (_self, _signature) {
    return _error_2(
      _self,
      _plusSignPlusSign_2(_signature, ": type responsibility"),
    );
  },
], [
  ["unimplementedCase"],
  ["self", "signature"],
  "eyA6c2VsZiA6c2lnbmF0dXJlIHwKCQlzZWxmLmVycm9yKHNpZ25hdHVyZSArKyAnOiB1bmltcGxlbWVudGVkIGNhc2UnKQoJfQ==",
  function (_self, _signature) {
    return _error_2(
      _self,
      _plusSignPlusSign_2(_signature, ": unimplemented case"),
    );
  },
]]);
_declareMethodList_3(["String"], "Error", [[
  ["Error"],
  ["self", "cause"],
  "eyA6c2VsZiA6Y2F1c2UgfAoJCTxwcmltaXRpdmU6IHJldHVybiBFcnJvcihfc2VsZiwge2NhdXNlOiBfY2F1c2V9KTs+Cgl9",
  function (_self, _cause) {
    return Error(_self, { cause: _cause });
  },
], [
  ["Error"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIEVycm9yKF9zZWxmKTs+Cgl9",
  function (_self) {
    return Error(_self);
  },
], [
  ["error"],
  ["self"],
  "eyA6c2VsZiB8CgkJRXJyb3Ioc2VsZikuc2lnbmFsCgl9",
  function (_self) {
    return _signal_1(_Error_1(_self));
  },
]]);
_declareMethodList_3(["Void"], "Error", [[
  ["Error"],
  [],
  "ewoJCUVycm9yKCdVbmtub3duIGVycm9yJykKCX0=",
  function () {
    return _Error_1("Unknown error");
  },
]]);
