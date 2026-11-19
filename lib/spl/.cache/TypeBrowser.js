/*  Requires: ColumnBrowser SmallKansas  */

sl.addType(
  false,
  "TypeBrowser",
  "TypeBrowser",
  ["@Object", "@SmallKansan"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "TypeBrowser",
);

sl.copyTraitMethodsToType(
  "@SmallKansan",
  "TypeBrowser",
);

sl.addMethodToExistingType(
  "TypeBrowser",
  "TypeBrowser",
  "openIn",
  ["self", "smallKansas", "event"],
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(_smallKansas, _TypeBrowser_1(_smallKansas), _event);
  }, ["self", "smallKansas", "event"]),
  "{ :self :smallKansas :event |\n\t\tsmallKansas.addFrame(smallKansas.TypeBrowser, event)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "SmallKansas",
  "TypeBrowser",
  "TypeBrowser",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _typeNames = _indicesSorted_1(_typeDictionary_1(_system));
    let _selectedMethod = null;
    return _ColumnBrowser_9(
      _self,
      "Type Browser",
      "text/plain",
      false,
      true,
      [1n, 3n],
      null,
      sl.annotateFunction(function (_accepted) {
        /* Statements */
        return _definitionMutateInPlace_2(_selectedMethod, _accepted);
      }, ["accepted"]),
      sl.annotateFunction(function (_browser, _path) {
        /* Statements */
        return _caseOf_2(_size_1(_path), [
          _hyphenMinusGreaterThanSign_2(
            0n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(_browser, "");
              return _typeNames;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              _setStatus_2(
                _browser,
                _commaSeparated_1(_typeTraits_2(_system, _at_2(_path, 1n))),
              );
              return _indicesSorted_1(
                _methodDictionary_1(
                  _at_2(_typeDictionary_1(_system), _at_2(_path, 1n)),
                ),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              _selectedMethod = _at_2(
                _methodDictionary_1(
                  _at_2(_typeDictionary_1(_system), _at_2(_path, 1n)),
                ),
                _at_2(_path, 2n),
              );
              _setStatus_2(_browser, _provenance_1(_selectedMethod));
              return _definition_1(_selectedMethod);
            }, []),
          ),
        ]);
      }, ["browser", "path"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet typeNames = system.typeDictionary.indicesSorted;\n\t\tlet selectedMethod = nil;\n\t\tself.ColumnBrowser('Type Browser', 'text/plain', false, true, [1, 3], nil) { :accepted |\n\t\t\tselectedMethod.definition := accepted\n\t\t} { :browser :path |\n\t\t\tpath.size.caseOf([\n\t\t\t\t0 -> {\n\t\t\t\t\tbrowser.setStatus('');\n\t\t\t\t\ttypeNames\n\t\t\t\t},\n\t\t\t\t1 -> {\n\t\t\t\t\tbrowser.setStatus(system.typeTraits(path[1]).commaSeparated);\n\t\t\t\t\tsystem.typeDictionary[path[1]].methodDictionary.indicesSorted\n\t\t\t\t},\n\t\t\t\t2 -> {\n\t\t\t\t\tselectedMethod := system.typeDictionary[path[1]].methodDictionary[path[2]];\n\t\t\t\t\tbrowser.setStatus(selectedMethod.provenance);\n\t\t\t\t\tselectedMethod.definition\n\t\t\t\t}\n\t\t\t])\n\t\t}\n\t}",
);
