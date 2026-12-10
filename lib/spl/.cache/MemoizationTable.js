_declareType_6(
  "MemoizationTable",
  false,
  "MemoizationTable",
  ["@Object", "@Do", "@Collection"],
  ["memoizedFunction", "table"],
  "Function",
);
_declareMethodList_3(["MemoizationTable"], "MemoizationTable", [[
  ["at"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLnRhYmxlLmF0SWZBYnNlbnQoa2V5KSB7CgkJCWxldCBmLzEgPSBzZWxmLm1lbW9pemVkRnVuY3Rpb247CgkJCWxldCB2YWx1ZSA9IGYoa2V5KTsKCQkJc2VsZi50YWJsZS5wdXQhKGtleSwgdmFsdWUpOwoJCQl2YWx1ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _atIfAbsent_3(
      _table_1(_self),
      _key,
      sl.annotateFunction(function () {
        /* Statements */
        let _f_1 = _memoizedFunction_1(_self);
        sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
        let _value = _f_1(_key);
        _putInPlace_3(_table_1(_self), _key, _value);
        return _value;
      }, []),
    );
  }, ["self", "key"]),
], [
  ["atAll"],
  ["self", "keys"],
  "eyA6c2VsZiA6a2V5cyB8CgkJa2V5cy5jb2xsZWN0IHsgOmtleSB8CgkJCXNlbGYuYXQoa2V5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _keys) {
    /* Statements */
    return _collect_2(
      _keys,
      sl.annotateFunction(function (_key) {
        /* Statements */
        return _at_2(_self, _key);
      }, ["key"]),
    );
  }, ["self", "keys"]),
], [
  ["atAllPath"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IFtrZXlzXSA9IG9wZXJhbmQ7CgkJc2VsZi5hdEFsbChrZXlzKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_operand, 1n);
    let _keys = _at_2(__SplVar1, 1n);
    return _atAll_2(_self, _keys);
  }, ["self", "operand"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudGFibGUuZG8oYUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(_table_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50YWJsZS5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_table_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "MemoizationTable", [[
  ["Dictionary"],
  ["self"],
  "eyA6c2VsZiB8CgkJTWVtb2l6YXRpb25UYWJsZSgKCQkJc2VsZiwKCQkJRGljdGlvbmFyeSgpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _MemoizationTable_2(_self, _Dictionary_0());
  }, ["self"]),
], [
  ["Map"],
  ["self"],
  "eyA6c2VsZiB8CgkJTWVtb2l6YXRpb25UYWJsZSgKCQkJc2VsZiwKCQkJTWFwKCkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _MemoizationTable_2(_self, _Map_0());
  }, ["self"]),
], [
  ["MemoizationTable"],
  ["self", "table"],
  "eyA6c2VsZiA6dGFibGUgfAoJCXVuY2hlY2tlZE1lbW9pemF0aW9uVGFibGUoCgkJCXNlbGYsCgkJCXRhYmxlCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _table) {
    /* Statements */
    return _uncheckedMemoizationTable_2(_self, _table);
  }, ["self", "table"]),
]]);
