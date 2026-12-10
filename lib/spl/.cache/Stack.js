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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "Stack is empty");
  }, ["self"]),
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5rZWRMaXN0LmlzRW1wdHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isEmpty_1(_linkedList_1(_self));
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "aStack", "aFunction/2"],
  "eyA6c2VsZiA6YVN0YWNrIDphRnVuY3Rpb24vMiB8CgkJYVN0YWNrLmlzU3RhY2sgJiB7CgkJCWFGdW5jdGlvbihzZWxmLmxpbmtlZExpc3QsIGFTdGFjay5saW5rZWRMaXN0KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aStack, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aStack, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isStack_1(_aStack),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_2(_linkedList_1(_self), _linkedList_1(_aStack));
      }, []),
    );
  }, ["self", "aStack", "aFunction/2"]),
], [
  ["isNotEmptyCheck"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3JFbXB0eVN0YWNrCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifTrue_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _errorEmptyStack_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["peek"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3QgPSBzZWxmLmxpbmtlZExpc3Q7CgkJbGlzdC5pc0VtcHR5LmlmIHsKCQkJbmlsCgkJfSB7CgkJCWxpc3QuZmlyc3QKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _list = _linkedList_1(_self);
    return _if_3(
      _isEmpty_1(_list),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _first_1(_list);
      }, []),
    );
  }, ["self"]),
], [
  ["popInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3QgPSBzZWxmLmxpbmtlZExpc3Q7CgkJbGlzdC5pc0VtcHR5LmlmIHsKCQkJbmlsCgkJfSB7CgkJCWxpc3QucmVtb3ZlRmlyc3QhCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _list = _linkedList_1(_self);
    return _if_3(
      _isEmpty_1(_list),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeFirstInPlace_1(_list);
      }, []),
    );
  }, ["self"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5rZWRMaXN0IDo9IHNlbGYubGlua2VkTGlzdC5jb3B5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linkedListMutateInPlace_2(_self, _copy_1(_linkedList_1(_self)));
  }, ["self"]),
], [
  ["pushInPlace"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYubGlua2VkTGlzdC5hZGRGaXJzdCEoYW5PYmplY3QpOwoJCWFuT2JqZWN0Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    _addFirstInPlace_2(_linkedList_1(_self), _anObject);
    return _anObject;
  }, ["self", "anObject"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5saW5rZWRMaXN0LnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_linkedList_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "Stack", [[
  ["Stack"],
  [],
  "ewoJCXVuY2hlY2tlZFN0YWNrKExpbmtlZExpc3QoKSkKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    return _uncheckedStack_1(_LinkedList_0());
  }, []),
]]);
