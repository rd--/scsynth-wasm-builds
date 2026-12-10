/*  Requires: List  */

_declareMethodList_3(["List"], "AssociationList", [[
  ["assertIsAssociationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0Fzc29jaWF0aW9uTGlzdC5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5lcnJvcignbm90IEFzc29jaWF0aW9uTGlzdCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isAssociationList_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "not AssociationList");
      }, []),
    );
  }, ["self"]),
], [
  ["associations"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnRJc0Fzc29jaWF0aW9uTGlzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _assertIsAssociationList_1(_self);
  }, ["self"]),
], [
  ["associationsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYXNzZXJ0SXNBc3NvY2lhdGlvbkxpc3QuZG8oYUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(_assertIsAssociationList_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmFzc2VydElzQXNzb2NpYXRpb25MaXN0LmtleXMuaW5jbHVkZXMoa2V5KQoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _includes_2(_keys_1(_assertIsAssociationList_1(_self)), _key);
  }, ["self", "key"]),
], [
  ["isAssociationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzQXNzb2NpYXRpb24vMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isAssociation_1);
  }, ["self"]),
], [
  ["keySelect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYXNzZXJ0SXNBc3NvY2lhdGlvbkxpc3Quc2VsZWN0IHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaC5rZXkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _select_2(
      _assertIsAssociationList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_1(_key_1(_each));
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["keyType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlzLmVsZW1lbnRUeXBlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _elementType_1(_keys_1(_self));
  }, ["self"]),
], [
  ["keys"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5hc3NlcnRJc0Fzc29jaWF0aW9uTGlzdAoJCS5jb2xsZWN0KGtleS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_assertIsAssociationList_1(_self), _key_1);
  }, ["self"]),
], [
  ["keysAndValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5hc3NlcnRJc0Fzc29jaWF0aW9uTGlzdAoJCS5jb2xsZWN0KGtleUFuZFZhbHVlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_assertIsAssociationList_1(_self), _keyAndValue_1);
  }, ["self"]),
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYKCQkuYXNzZXJ0SXNBc3NvY2lhdGlvbkxpc3QKCQkuZG8geyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoLmtleSwgZWFjaC52YWx1ZSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _do_2(
      _assertIsAssociationList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_key_1(_each), _value_1(_each));
      }, ["each"]),
    );
  }, ["self", "aFunction/2"]),
], [
  ["keysDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYua2V5cy5kbyhhRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(_keys_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["valueType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXMuZWxlbWVudFR5cGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _elementType_1(_values_1(_self));
  }, ["self"]),
], [
  ["values"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnRJc0Fzc29jaWF0aW9uTGlzdC5jb2xsZWN0KHZhbHVlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_assertIsAssociationList_1(_self), _value_1);
  }, ["self"]),
], [
  ["valuesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudmFsdWVzLmRvKGFGdW5jdGlvbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(_values_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
]]);
