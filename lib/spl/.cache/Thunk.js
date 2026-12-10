_declareType_6("Thunk", false, "Thunk", ["@Object"], [
  "nullaryFunction",
  "result",
], null);
_declareMethodList_3(["Thunk"], "Thunk", [[
  ["apply", "nullaryApply"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mb3JjZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _force_1(_self);
  }, ["self"]),
], [
  ["force"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXN1bHQuaWZOaWwgewoJCQlsZXQgYW5zd2VyID0gc2VsZi5yZXN1bHQgOj0gc2VsZi5udWxsYXJ5RnVuY3Rpb24ubnVsbGFyeUFwcGx5OwoJCQlzZWxmLm51bGxhcnlGdW5jdGlvbiA6PSBuaWw7CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifNil_2(
      _result_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _resultMutateInPlace_2(
          _self,
          _nullaryApply_1(_nullaryFunction_1(_self)),
        );
        _nullaryFunctionMutateInPlace_2(_self, null);
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["isEvaluated"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXN1bHQuaXNOb3ROaWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isNotNil_1(_result_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "Thunk", [[
  ["thunk"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQkoc2VsZi8wLmFyZ3VtZW50Q291bnQgPSAwKS5pZkZhbHNlIHsKCQkJc2VsZi8wLmVycm9yKCd0aHVuaycpCgkJfTsKCQl1bmNoZWNrZWRUaHVuayhzZWxmLzApCgl9",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    _ifFalse_2(
      _equalsSign_2(_argumentCount_1(_self_0), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self_0, "thunk");
      }, []),
    );
    return _uncheckedThunk_1(_self_0);
  }, ["self/0"]),
], [
  ["uncheckedThunk"],
  ["self/0"],
  "eyA6c2VsZi8wIHwKCQluZXdUaHVuaygpLmluaXRpYWxpemVTbG90cyhzZWxmLzAsIG5pbCkKCX0=",
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(
      _self_0,
      0,
      "Function definition: _self_0",
    ); /* Statements */
    return _initializeSlots_3(_newThunk_0(), _self_0, null);
  }, ["self/0"]),
]]);
