_declareType_6(
  "SuperColliderProgramOracle",
  false,
  "SuperColliderProgramOracle",
  ["@Object", "@SmallKansan"],
  [],
  null,
);
_declareMethodList_3(
  ["SuperColliderProgramOracle"],
  "SuperColliderProgramOracle",
  [[
    ["openIn"],
    ["self", "smallKansas", "event"],
    "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzeXN0ZW0ucmVxdWVzdExpYnJhcnlJdGVtKAoJCQknU3VwZXJDb2xsaWRlclByb2dyYW1JbmRleCcKCQkpLnRoZW4geyA6c3VwZXJDb2xsaWRlclByb2dyYW1JbmRleCB8CgkJCXN5c3RlbS5yZXF1ZXN0TGlicmFyeUl0ZW0oCgkJCQknU3VwZXJDb2xsaWRlclByb2dyYW1PcmFjbGUnCgkJCSkudGhlbiB7IDpzdXBlckNvbGxpZGVyUHJvZ3JhbU9yYWNsZSB8CgkJCQlzbWFsbEthbnNhcy5hZGRGcmFtZSgKCQkJCQlzbWFsbEthbnNhcy5TdXBlckNvbGxpZGVyUHJvZ3JhbUJyb3dzZXIoCgkJCQkJCXN1cGVyQ29sbGlkZXJQcm9ncmFtSW5kZXgsCgkJCQkJCXN1cGVyQ29sbGlkZXJQcm9ncmFtT3JhY2xlLnJhbmRvbUVsZW1lbnQKCQkJCQkpLAoJCQkJCWV2ZW50CgkJCQkpCgkJCX0KCQl9Cgl9",
    sl.annotateFunction(function (_self, _smallKansas, _event) {
      /* Statements */
      return _then_2(
        _requestLibraryItem_2(_system, "SuperColliderProgramIndex"),
        sl.annotateFunction(function (_superColliderProgramIndex) {
          /* Statements */
          return _then_2(
            _requestLibraryItem_2(_system, "SuperColliderProgramOracle"),
            sl.annotateFunction(function (_superColliderProgramOracle) {
              /* Statements */
              return _addFrame_3(
                _smallKansas,
                _SuperColliderProgramBrowser_3(
                  _smallKansas,
                  _superColliderProgramIndex,
                  _randomElement_1(_superColliderProgramOracle),
                ),
                _event,
              );
            }, ["superColliderProgramOracle"]),
          );
        }, ["superColliderProgramIndex"]),
      );
    }, ["self", "smallKansas", "event"]),
  ]],
);
