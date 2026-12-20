/*  Requires: List  */

_declareMethodList_3(["List"], "AssociationList", [[
  ["assertIsAssociationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0Fzc29jaWF0aW9uTGlzdC5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJc2VsZi5lcnJvcignbm90IEFzc29jaWF0aW9uTGlzdCcpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isAssociationList_1(_self), function () {
      return _self;
    }, function () {
      return _error_2(_self, "not AssociationList");
    });
  },
], [
  ["associations"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnRJc0Fzc29jaWF0aW9uTGlzdAoJfQ==",
  function (_self) {
    return _assertIsAssociationList_1(_self);
  },
], [
  ["associationsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYXNzZXJ0SXNBc3NvY2lhdGlvbkxpc3QuZG8oYUZ1bmN0aW9uLzEpCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_assertIsAssociationList_1(_self), _aFunction_1);
  },
], [
  ["atKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmFzc2VydElzQXNzb2NpYXRpb25MaXN0LmRldGVjdExhc3QgeyA6ZWFjaCB8CgkJCWVhY2gua2V5ID0ga2V5CgkJfS52YWx1ZQoJfQ==",
  function (_self, _key) {
    return _value_1(
      _detectLast_2(_assertIsAssociationList_1(_self), function (_each) {
        return _equalsSign_2(_key_1(_each), _key);
      }),
    );
  },
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmFzc2VydElzQXNzb2NpYXRpb25MaXN0LmtleXMuaW5jbHVkZXMoa2V5KQoJfQ==",
  function (_self, _key) {
    return _includes_2(_keys_1(_assertIsAssociationList_1(_self)), _key);
  },
], [
  ["isAssociationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzQXNzb2NpYXRpb24vMSkKCX0=",
  function (_self) {
    return _allSatisfy_2(_self, _isAssociation_1);
  },
], [
  ["keySelect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYXNzZXJ0SXNBc3NvY2lhdGlvbkxpc3Quc2VsZWN0IHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaC5rZXkpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _select_2(_assertIsAssociationList_1(_self), function (_each) {
      return _aFunction_1(_key_1(_each));
    });
  },
], [
  ["keyType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlzLmVsZW1lbnRUeXBlCgl9",
  function (_self) {
    return _elementType_1(_keys_1(_self));
  },
], [
  ["keys"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5hc3NlcnRJc0Fzc29jaWF0aW9uTGlzdAoJCS5jb2xsZWN0KGtleS8xKQoJfQ==",
  function (_self) {
    return _collect_2(_assertIsAssociationList_1(_self), _key_1);
  },
], [
  ["keysAndValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5hc3NlcnRJc0Fzc29jaWF0aW9uTGlzdAoJCS5jb2xsZWN0KGtleUFuZFZhbHVlLzEpCgl9",
  function (_self) {
    return _collect_2(_assertIsAssociationList_1(_self), _keyAndValue_1);
  },
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYKCQkuYXNzZXJ0SXNBc3NvY2lhdGlvbkxpc3QKCQkuZG8geyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoLmtleSwgZWFjaC52YWx1ZSkKCQl9Cgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _do_2(_assertIsAssociationList_1(_self), function (_each) {
      return _aFunction_2(_key_1(_each), _value_1(_each));
    });
  },
], [
  ["keysDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYua2V5cy5kbyhhRnVuY3Rpb24vMSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_keys_1(_self), _aFunction_1);
  },
], [
  ["valueType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXMuZWxlbWVudFR5cGUKCX0=",
  function (_self) {
    return _elementType_1(_values_1(_self));
  },
], [
  ["values"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnRJc0Fzc29jaWF0aW9uTGlzdC5jb2xsZWN0KHZhbHVlLzEpCgl9",
  function (_self) {
    return _collect_2(_assertIsAssociationList_1(_self), _value_1);
  },
], [
  ["valuesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudmFsdWVzLmRvKGFGdW5jdGlvbi8xKQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_values_1(_self), _aFunction_1);
  },
]]);
