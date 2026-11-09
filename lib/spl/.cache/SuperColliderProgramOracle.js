sl.addType(
  false,
  "SuperColliderProgramOracle",
  "SuperColliderProgramOracle",
  ["@Object", "@SmallKansan"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "SuperColliderProgramOracle",
);

sl.copyTraitMethodsToType(
  "@SmallKansan",
  "SuperColliderProgramOracle",
);

sl.addMethodToExistingType(
  "SuperColliderProgramOracle",
  "SuperColliderProgramOracle",
  "openIn",
  ["self", "smallKansas", "event"],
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
                _atRandom_1(_superColliderProgramOracle),
              ),
              _event,
            );
          }, ["superColliderProgramOracle"]),
        );
      }, ["superColliderProgramIndex"]),
    );
  }, ["self", "smallKansas", "event"]),
  "{ :self :smallKansas :event |\n\t\tsystem.requestLibraryItem(\n\t\t\t'SuperColliderProgramIndex'\n\t\t).then { :superColliderProgramIndex |\n\t\t\tsystem.requestLibraryItem(\n\t\t\t\t'SuperColliderProgramOracle'\n\t\t\t).then { :superColliderProgramOracle |\n\t\t\t\tsmallKansas.addFrame(\n\t\t\t\t\tsmallKansas.SuperColliderProgramBrowser(\n\t\t\t\t\t\tsuperColliderProgramIndex,\n\t\t\t\t\t\tsuperColliderProgramOracle.atRandom\n\t\t\t\t\t),\n\t\t\t\t\tevent\n\t\t\t\t)\n\t\t\t}\n\t\t}\n\t}",
);
