/*  Requires: LinkedList  */

_declareType_6(
  "Stack",
  false,
  "Stack",
  ["@Object", "@Copy", "@Store", "@Equal"],
  ["linkedList"],
  "LinkedList",
);
_declareMethodList_3(["Stack"], "Stack", [[
  ["errorEmptyStack"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignU3RhY2sgaXMgZW1wdHknKQoJfQ==",
  function (_self) {
    return _error_2(_self, "Stack is empty");
  },
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5rZWRMaXN0LmlzRW1wdHkKCX0=",
  function (_self) {
    return _isEmpty_1(_linkedList_1(_self));
  },
], [
  ["isEqualBy"],
  ["self", "aStack", "aFunction/2"],
  "eyA6c2VsZiA6YVN0YWNrIDphRnVuY3Rpb24vMiB8CgkJYVN0YWNrLmlzU3RhY2sgJiB7CgkJCWFGdW5jdGlvbihzZWxmLmxpbmtlZExpc3QsIGFTdGFjay5saW5rZWRMaXN0KQoJCX0KCX0=",
  function (_self, _aStack, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aStack, _aFunction_2",
    );

    return _ampersand_2(_isStack_1(_aStack), function () {
      return _aFunction_2(_linkedList_1(_self), _linkedList_1(_aStack));
    });
  },
], [
  ["isNotEmptyCheck"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3JFbXB0eVN0YWNrCgkJfQoJfQ==",
  function (_self) {
    return _ifTrue_2(_isEmpty_1(_self), function () {
      return _errorEmptyStack_1(_self);
    });
  },
], [
  ["peek"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3QgPSBzZWxmLmxpbmtlZExpc3Q7CgkJbGlzdC5pc0VtcHR5LmlmIHsKCQkJbmlsCgkJfSB7CgkJCWxpc3QuZmlyc3QKCQl9Cgl9",
  function (_self) {
    let _list = _linkedList_1(_self);
    return _if_3(_isEmpty_1(_list), function () {
      return null;
    }, function () {
      return _first_1(_list);
    });
  },
], [
  ["popInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3QgPSBzZWxmLmxpbmtlZExpc3Q7CgkJbGlzdC5pc0VtcHR5LmlmIHsKCQkJbmlsCgkJfSB7CgkJCWxpc3QucmVtb3ZlRmlyc3QhCgkJfQoJfQ==",
  function (_self) {
    let _list = _linkedList_1(_self);
    return _if_3(_isEmpty_1(_list), function () {
      return null;
    }, function () {
      return _removeFirstInPlace_1(_list);
    });
  },
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5rZWRMaXN0IDo9IHNlbGYubGlua2VkTGlzdC5jb3B5Cgl9",
  function (_self) {
    return _linkedListMutateInPlace_2(_self, _copy_1(_linkedList_1(_self)));
  },
], [
  ["pushInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYubGlua2VkTGlzdC5hZGRGaXJzdCEoYW5PYmplY3QpOwoJCWFuT2JqZWN0Cgl9",
  function (_self, _anObject) {
    _addFirstInPlace_2(_linkedList_1(_self), _anObject);
    return _anObject;
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5rZWRMaXN0LnNpemUKCX0=",
  function (_self) {
    return _size_1(_linkedList_1(_self));
  },
]]);
_declareMethodList_3(["Void"], "Stack", [[
  ["Stack"],
  [],
  "ewoJCXVuY2hlY2tlZFN0YWNrKExpbmtlZExpc3QoKSkKCX0=",
  function () {
    return _uncheckedStack_1(_LinkedList_0());
  },
]]);
